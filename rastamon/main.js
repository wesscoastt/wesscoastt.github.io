import{$ as bi,A as Uh,Aa as ma,B as Kn,Ba as bf,C as gr,Ca as _f,D as oa,Da as Mf,E as Uo,Ea as Ho,F as Fo,G as is,Ga as Vh,H as Ge,Ha as Sf,I as kn,J as la,K as ko,L as of,M as lf,N as ca,O as Ui,P as cf,Q as bt,R as Ns,S as An,T as zo,U as Fh,V as Oo,X as de,Y as xr,Z as oi,_ as hf,a as Is,aa as un,b as ur,ba as uf,c as he,ca as Fi,d as Yn,da as kh,e as dr,ea as df,f as yi,fa as ff,g as nf,ga as pf,h as Lo,ha as Se,i as sf,ia as mf,j as Ls,ja as gf,k as fr,ka as zh,l as rf,la as xf,m as ie,ma as Oh,n as hn,na as Bh,o as Po,oa as Hh,p as oe,pa as ha,q as ns,qa as ua,r as Dn,ra as M,s as Dh,sa as da,t as af,ta as Bo,u as Ps,ua as fa,v as $n,va as li,w as No,wa as Gh,x as Do,xa as vf,y as pr,ya as pa,z as mr,za as yf}from"./chunks/chunk-NOEC5HCR.js";import"./chunks/chunk-DCANE7XH.js";var fp=0,Lu=1,pp=2;var Ys=1,mp=2,qr=3,Ai=0,Ke=1,mn=2,$s=0,Xr=1,oo=2,Pu=3,Nu=4,gp=5;var Ks=100,xp=101,vp=102,yp=103,bp=104,_p=200,Mp=201,Sp=202,wp=203,Du=204,Uu=205,Ep=206,Tp=207,Ap=208,Rp=209,Cp=210,Ip=211,Lp=212,Pp=213,Np=214,_l=0,Ml=1,Sl=2,Nr=3,wl=4,El=5,Tl=6,Al=7,Fu=0,Dp=1,Up=2,Ri=0,ku=1,zu=2,Ou=3,Bu=4,Hu=5,Gu=6,Vu=7,bu="attached",Fp="detached",Wu=300,Ji=301,ms=302,lo=303,co=304,ls=1e3,Zn=1001,Rl=1002,qe=1003,rc=1004;var qu=1005;var $e=1006,kp=1007;var Js=1008;var gn=1009,Xu=1010,Yu=1011,Yr=1012,ac=1013,gi=1014,Un=1015,Wn=1016,oc=1017,lc=1018,Zs=1020,$u=35902,Ku=35899,Ju=1021,Zu=1022,In=1023,wi=1026,Ci=1027,gs=1028,cc=1029,xs=1030,hc=1031;var uc=1033,ho=33776,uo=33777,fo=33778,po=33779,dc=35840,fc=35841,pc=35842,mc=35843,gc=36196,xc=37492,vc=37496,yc=37488,bc=37489,mo=37490,_c=37491,Mc=37808,Sc=37809,wc=37810,Ec=37811,Tc=37812,Ac=37813,Rc=37814,Cc=37815,Ic=37816,Lc=37817,Pc=37818,Nc=37819,Dc=37820,Uc=37821,Fc=36492,kc=36494,zc=36495,Oc=36283,Bc=36284,go=36285,Hc=36286;var Ra=2300,Cl=2301,yl=2302,_u=2303,Mu=2400,Su=2401,wu=2402;var zp=3200;var Gc=0,Op=1,Zi="",dn="srgb",Ca="srgb-linear",Ia="linear",Re="srgb";var bl=7680;var Bp=519,Hp=512,Gp=513,Vp=514,ju=515,Wp=516,qp=517,Qu=518,td=519,Xp=35044,xo=35048;var ed="300 es",jn=2e3,Dr=2001;function g0(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var x0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(x0.Float16Array=Float16Array);function v0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function La(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Yp(){let r=La("canvas");return r.style.display="block",r}var wf={},Ur=null;function nd(...r){let t="THREE."+r.shift();Ur?Ur("log",t,...r):console.log(t,...r)}function $p(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Wt(...r){r=$p(r);let t="THREE."+r.shift();if(Ur)Ur("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Zt(...r){r=$p(r);let t="THREE."+r.shift();if(Ur)Ur("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Si(...r){let t=r.join(" ");t in wf||(wf[t]=!0,Wt(...r))}function Kp(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Jp={[_l]:_l,[Sl]:Tl,[wl]:wl,[Nr]:El,[Ml]:Ml,[Tl]:Sl,[Al]:Al,[El]:Nr},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wh=Math.PI/180,Il=180/Math.PI;function js(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[r&255]+yn[r>>8&255]+yn[r>>16&255]+yn[r>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function fe(r,t,e){return Math.max(t,Math.min(e,r))}function y0(r,t){return(r%t+t)%t}function qh(r,t,e){return(1-e)*r+e*t}function Vc(r){return Math.pow(2,Math.floor(Math.log2(r)))}function id(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function b0(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=id(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function _0(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=id(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=s[a+0],f=s[a+1],p=s[a+2],x=s[a+3];if(d!==x||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let E=Math.acos(g),w=Math.sin(E);m=Math.sin(m*E)/w,o=Math.sin(o*E)/w,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o;let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],u=s[a+1],f=s[a+2],p=s[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),u=l(n/2),f=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ef.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ef.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),d=2*(s*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xh=new D,Ef=new en,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],E=i[1],w=i[4],y=i[7],b=i[2],_=i[5],v=i[8];return s[0]=a*x+o*E+l*b,s[3]=a*g+o*w+l*_,s[6]=a*m+o*y+l*v,s[1]=c*x+h*E+d*b,s[4]=c*g+h*w+d*_,s[7]=c*m+h*y+d*v,s[2]=u*x+f*E+p*b,s[5]=u*g+f*w+p*_,s[8]=u*m+f*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yh.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yh.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yh=new Kt,Tf=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M0(){let r={enabled:!0,workingColorSpace:Ca,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Re&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(i.r=Pr(i.r),i.g=Pr(i.g),i.b=Pr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zi?Ia:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ca]:{primaries:t,whitePoint:n,transfer:Ia,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),r}var ye=M0();function Vi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Pr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var vr,Ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vr===void 0&&(vr=La("canvas")),vr.width=t.width,vr.height=t.height;let i=vr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=La("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Vi(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vi(e[n]/255)*255):e[n]=Vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},S0=0,Fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push($h(i[a].image)):s.push($h(i[a]))}else s=$h(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function $h(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ll.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var w0=0,Kh=new D,Rn=class r extends Ei{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Zn,i=Zn,s=$e,a=Js,o=In,l=gn,c=r.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=js(),this.name="",this.source=new Fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kh).x}get height(){return this.source.getSize(Kh).y}get depth(){return this.source.getSize(Kh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case Rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case Rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Wu;Rn.DEFAULT_ANISOTROPY=1;var pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(f+1)/2,b=(m+1)/2,_=(h+u)/4,v=(d+x)/4,S=(p+g)/4;return w>y&&w>b?w<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(w),i=_/n,s=v/n):y>b?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=_/i,s=S/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=v/s,i=S/s),this.set(n,i,s,e),this}let E=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(g-p)/E,this.y=(d-x)/E,this.z=(u-h)/E,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pl=class extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Rn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Fr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Pl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pa=class extends Rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends Rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Dt=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,a,o,l,c,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,d,u,f,p,x,g)}set(t,e,n,i,s,a,o,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/yr.setFromMatrixColumn(t,0).length(),s=1/yr.setFromMatrixColumn(t,1).length(),a=1/yr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(E0,t,T0)}lookAt(t,e,n){let i=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ss.crossVectors(n,zn),ss.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ss.crossVectors(n,zn)),ss.normalize(),Go.crossVectors(zn,ss),i[0]=ss.x,i[4]=Go.x,i[8]=zn.x,i[1]=ss.y,i[5]=Go.y,i[9]=zn.y,i[2]=ss.z,i[6]=Go.z,i[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],E=n[3],w=n[7],y=n[11],b=n[15],_=i[0],v=i[4],S=i[8],T=i[12],C=i[1],I=i[5],P=i[9],N=i[13],F=i[2],z=i[6],H=i[10],B=i[14],$=i[3],G=i[7],j=i[11],at=i[15];return s[0]=a*_+o*C+l*F+c*$,s[4]=a*v+o*I+l*z+c*G,s[8]=a*S+o*P+l*H+c*j,s[12]=a*T+o*N+l*B+c*at,s[1]=h*_+d*C+u*F+f*$,s[5]=h*v+d*I+u*z+f*G,s[9]=h*S+d*P+u*H+f*j,s[13]=h*T+d*N+u*B+f*at,s[2]=p*_+x*C+g*F+m*$,s[6]=p*v+x*I+g*z+m*G,s[10]=p*S+x*P+g*H+m*j,s[14]=p*T+x*N+g*B+m*at,s[3]=E*_+w*C+y*F+b*$,s[7]=E*v+w*I+y*z+b*G,s[11]=E*S+w*P+y*H+b*j,s[15]=E*T+w*N+y*B+b*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],E=l*f-c*u,w=o*f-c*d,y=o*u-l*d,b=a*f-c*h,_=a*u-l*h,v=a*d-o*h;return e*(x*E-g*w+m*y)-n*(p*E-g*b+m*_)+i*(p*w-x*b+m*v)-s*(p*y-x*_+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+i*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],E=e*o-n*a,w=e*l-i*a,y=e*c-s*a,b=n*l-i*o,_=n*c-s*o,v=i*c-s*l,S=h*x-d*p,T=h*g-u*p,C=h*m-f*p,I=d*g-u*x,P=d*m-f*x,N=u*m-f*g,F=E*N-w*P+y*I+b*C-_*T+v*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/F;return t[0]=(o*N-l*P+c*I)*z,t[1]=(i*P-n*N-s*I)*z,t[2]=(x*v-g*_+m*b)*z,t[3]=(u*_-d*v-f*b)*z,t[4]=(l*C-a*N-c*T)*z,t[5]=(e*N-i*C+s*T)*z,t[6]=(g*y-p*v-m*w)*z,t[7]=(h*v-u*y+f*w)*z,t[8]=(a*P-o*C+c*S)*z,t[9]=(n*C-e*P-s*S)*z,t[10]=(p*_-x*y+m*E)*z,t[11]=(d*y-h*_-f*E)*z,t[12]=(o*T-a*I-l*S)*z,t[13]=(e*I-n*T+i*S)*z,t[14]=(x*w-p*b-g*E)*z,t[15]=(h*b-d*w+u*E)*z,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,p=s*d,x=a*h,g=a*d,m=o*d,E=l*c,w=l*h,y=l*d,b=n.x,_=n.y,v=n.z;return i[0]=(1-(x+m))*b,i[1]=(f+y)*b,i[2]=(p-w)*b,i[3]=0,i[4]=(f-y)*_,i[5]=(1-(u+m))*_,i[6]=(g+E)*_,i[7]=0,i[8]=(p+w)*v,i[9]=(g-E)*v,i[10]=(1-(u+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=yr.set(i[0],i[1],i[2]).length(),o=yr.set(i[4],i[5],i[6]).length(),l=yr.set(i[8],i[9],i[10]).length();s<0&&(a=-a),ci.copy(this);let c=1/a,h=1/o,d=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,e.setFromRotationMatrix(ci),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,s,a,o=jn,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===jn)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Dr)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=jn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===jn)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===Dr)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},yr=new D,ci=new Dt,E0=new D(0,0,0),T0=new D(1,1,1),ss=new D,Go=new D,zn=new D,Rf=new Dt,Cf=new en,Hn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},A0=0,If=new D,br=new en,ki=new Dt,Vo=new D,ga=new D,R0=new D,C0=new en,Lf=new D(1,0,0),Pf=new D(0,1,0),Nf=new D(0,0,1),Df={type:"added"},I0={type:"removed"},_r={type:"childadded",child:null},Jh={type:"childremoved",child:null},Zh=!0,jh=!0,_n=class r extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new D,e=new Hn,n=new en,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Kt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=Zh,this.matrixWorldAutoUpdate=jh,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(Lf,t)}rotateY(t){return this.rotateOnAxis(Pf,t)}rotateZ(t){return this.rotateOnAxis(Nf,t)}translateOnAxis(t,e){return If.copy(t).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lf,t)}translateY(t){return this.translateOnAxis(Pf,t)}translateZ(t){return this.translateOnAxis(Nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vo.copy(t):Vo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ga,Vo,this.up):ki.lookAt(Vo,ga,this.up),this.quaternion.setFromRotationMatrix(ki),i&&(ki.extractRotation(i.matrixWorld),br.setFromRotationMatrix(ki),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Df),_r.child=t,this.dispatchEvent(_r),_r.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(I0),Jh.child=t,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Df),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,t,R0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,C0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh=t}};_n.DEFAULT_UP=new D(0,1,0);var we=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},L0={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(L0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function Qh(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ye.workingColorSpace){if(t=y0(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Qh(a,s,t+1/3),this.g=Qh(a,s,t),this.b=Qh(a,s,t-1/3)}return ye.colorSpaceToWorking(this,i),this}setStyle(t,e=dn){function n(s){s!==void 0&&parseFloat(s)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=Zp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return ye.workingToColorSpace(bn.copy(this),t),Math.round(fe(bn.r*255,0,255))*65536+Math.round(fe(bn.g*255,0,255))*256+Math.round(fe(bn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(bn.copy(this),e);let n=bn.r,i=bn.g,s=bn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=dn){ye.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,i=bn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Ds),hi.s===0&&(hi.h=Ds.h),Ds.s===0&&(Ds.h=hi.h);let n=qh(hi.h,Ds.h,e),i=qh(hi.s,Ds.s,e),s=qh(hi.l,Ds.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Vt;Vt.NAMES=Zp;var Bs=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new D,zi=new D,tu=new D,Oi=new D,Mr=new D,Sr=new D,Uf=new D,eu=new D,nu=new D,iu=new D,su=new pe,ru=new pe,au=new pe,Da=class r{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ui.subVectors(t,e),i.cross(ui);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ui.subVectors(i,e),zi.subVectors(n,e),tu.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(zi),l=ui.dot(tu),c=zi.dot(zi),h=zi.dot(tu),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return su.setScalar(0),ru.setScalar(0),au.setScalar(0),su.fromBufferAttribute(t,e),ru.fromBufferAttribute(t,n),au.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(su,s.x),a.addScaledVector(ru,s.y),a.addScaledVector(au,s.z),a}static isFrontFacing(t,e,n,i){return ui.subVectors(n,e),zi.subVectors(t,e),ui.cross(zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ui.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;Mr.subVectors(i,n),Sr.subVectors(s,n),eu.subVectors(t,n);let l=Mr.dot(eu),c=Sr.dot(eu);if(l<=0&&c<=0)return e.copy(n);nu.subVectors(t,i);let h=Mr.dot(nu),d=Sr.dot(nu);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Mr,a);iu.subVectors(t,s);let f=Mr.dot(iu),p=Sr.dot(iu);if(p>=0&&f<=p)return e.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Sr,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Uf.subVectors(s,i),o=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(Uf,o);let m=1/(g+x+u);return a=x*m,o=u*m,e.copy(n).addScaledVector(Mr,a).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,di):di.fromBufferAttribute(s,a),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(t.matrixWorld),this.union(Wo)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xa),qo.subVectors(this.max,xa),wr.subVectors(t.a,xa),Er.subVectors(t.b,xa),Tr.subVectors(t.c,xa),!ou(P0,wr,Er,Tr,qo)))return!1;rs.subVectors(Er,wr),as.subVectors(Tr,Er),Us.subVectors(wr,Tr);let e=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Us.z,Us.y,rs.z,0,-rs.x,as.z,0,-as.x,Us.z,0,-Us.x,-rs.y,rs.x,0,-as.y,as.x,0,-Us.y,Us.x,0];return ou(e,wr,Er,Tr,qo)?(Xo.crossVectors(rs,as),e=[Xo.x,Xo.y,Xo.z],ou(e,wr,Er,Tr,qo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bi=[new D,new D,new D,new D,new D,new D,new D,new D],di=new D,Wo=new Cn,wr=new D,Er=new D,Tr=new D,rs=new D,as=new D,Us=new D,xa=new D,qo=new D,Xo=new D,Fs=new D,P0=[1,0,0,0,1,0,0,0,1];function ou(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Fs.fromArray(r,s);let o=i.x*Math.abs(Fs.x)+i.y*Math.abs(Fs.y)+i.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qe=new D,Yo=new ct,N0=0,Ce=class extends Ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xp,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?id(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):b0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_0(t,this.array)}};var Ua=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fa=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var It=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},D0=new Cn,va=new D,lu=new D,pn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):D0.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;va.subVectors(t,this.center);let e=va.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(va,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(va.copy(t.center).add(lu)),this.expandByPoint(va.copy(t.center).sub(lu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},U0=0,Jn=new Dt,cu=new _n,Ar=new D,On=new Cn,ya=new Cn,_i=new D,$o=new D,Ko=new D,me=class r extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(g0(t)?Fa:Ua)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return cu.lookAt(t),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];On.setFromBufferAttribute(s),this.morphTargetsRelative?($o.addVectors(this.boundingBox.min,On.min),Ko.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint($o),this.boundingBox.expandByPoint(Ko)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];ya.setFromBufferAttribute(o),this.morphTargetsRelative?($o.addVectors(On.min,ya.min),Ko.addVectors(On.max,ya.max),On.expandByPoint($o),On.expandByPoint(Ko)):(On.expandByPoint(ya.min),On.expandByPoint(ya.max))}On.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)_i.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(_i));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_i.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(t,c),_i.add(Ar)),i=Math.max(i,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new D,l[T]=new D;let h=new D,d=new D,u=new D,f=new ct,p=new ct,x=new ct,g=new D,m=new D;function E(T,C,I){c[T]=c[C]=c[I]=1,h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,I),f.fromBufferAttribute(s,T),p.fromBufferAttribute(s,C),x.fromBufferAttribute(s,I),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(P),o[T].add(g),o[C].add(g),o[I].add(g),l[T].add(m),l[C].add(m),l[I].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,C=w.length;T<C;++T){let I=w[T],P=I.start,N=I.count;for(let F=P,z=Math.min(t.count,P+N);F<z;F+=3)E(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new D,b=new D,_=new D,v=new D;function S(T){_.fromBufferAttribute(i,T),v.copy(_);let C=o[T];y.copy(C),y.sub(_.multiplyScalar(_.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),b.crossVectors(v,C);let P=b.dot(l[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,P)}for(let T=0,C=n.count;T<C;++T)c[T]&&S(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new D,s=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_i.fromBufferAttribute(t,e),_i.normalize(),t.setXYZ(e,_i.x,_i.y,_i.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Ce(u,h,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hu=new D,F0=new D,k0=new Kt,fi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=hu.subVectors(n,e).cross(F0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(hu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||k0.getNormalMatrix(t),i=this.coplanarPoint(hu).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},z0=0,Wi=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Xr,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Du,this.blendDst=Uu,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hi=new D,uu=new D,Jo=new D,Zo=new D,zr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){uu.copy(t).add(e).multiplyScalar(.5),Jo.copy(e).sub(t).normalize(),Zo.copy(this.origin).sub(uu);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Jo),o=Zo.dot(this.direction),l=-Zo.dot(Jo),c=Zo.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=s*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(uu).addScaledVector(Jo,u),f}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),i=Hi.dot(Hi)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,E=n.y-a.y,w=n.z-a.z,y=Math.abs(l),b=Math.abs(c),_=Math.abs(h),v,S,T,C,I,P,N,F,z,H,B,$;if(y>=b&&y>=_?(T=l,P=d,z=p,$=m,l>=0?(v=c,S=h,C=u,I=f,N=x,F=g,H=E,B=w):(v=h,S=c,C=f,I=u,N=g,F=x,H=w,B=E)):b>=_?(T=c,P=u,z=x,$=E,c>=0?(v=h,S=l,C=f,I=d,N=g,F=p,H=w,B=m):(v=l,S=h,C=d,I=f,N=p,F=g,H=m,B=w)):(T=h,P=f,z=g,$=w,h>=0?(v=l,S=c,C=d,I=u,N=p,F=x,H=m,B=E):(v=c,S=l,C=u,I=d,N=x,F=p,H=E,B=m)),T===0)return null;let G=v/T,j=S/T,at=1/T,st=C-G*P,Ft=I-j*P,X=N-G*z,ft=F-j*z,At=H-G*$,Bt=B-j*$,vt=At*ft-Bt*X,Ht=st*Bt-Ft*At,Ae=X*Ft-ft*st;if(i){if(vt<0||Ht<0||Ae<0)return null}else if((vt<0||Ht<0||Ae<0)&&(vt>0||Ht>0||Ae>0))return null;let Gt=vt+Ht+Ae;if(Gt===0)return null;let se=at*(vt*P+Ht*z+Ae*$);return(Gt>0?se<0:se>0)?null:this.at(se/Gt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cs=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ff=new Dt,ks=new zr,jo=new pn,kf=new D,Qo=new D,tl=new D,el=new D,zf=new D,Of=new D,Bf=new D,nl=new ct,il=new ct,sl=new ct,du=new pe,rl=new pe,Hf=new D,al=new D,te=class extends _n{constructor(t=new me,e=new cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){rl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(du.fromBufferAttribute(a[c],e),o?rl.addScaledVector(du,d):rl.addScaledVector(du.sub(n),d))}n.add(rl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),ks.copy(t.ray).recast(t.near),!(jo.containsPoint(ks.origin)===!1&&(ks.intersectSphere(jo,kf)===null||ks.origin.distanceToSquared(kf)>(t.far-t.near)**2))&&(Ff.copy(s).invert(),ks.copy(t.ray).applyMatrix4(Ff),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],E=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=E,b=w;y<b;y+=3){let _=o.getX(y),v=o.getX(y+1),S=o.getX(y+2);i=ol(this,m,t,n,c,h,d,_,v,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let E=o.getX(g),w=o.getX(g+1),y=o.getX(g+2);i=ol(this,a,t,n,c,h,d,E,w,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],E=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=E,b=w;y<b;y+=3){let _=y,v=y+1,S=y+2;i=ol(this,m,t,n,c,h,d,_,v,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let E=g,w=g+1,y=g+2;i=ol(this,a,t,n,c,h,d,E,w,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function O0(r,t,e,n,i,s,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===Ai,o),l===null)return null;al.copy(o),al.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(al);return c<e.near||c>e.far?null:{distance:c,point:al.clone(),object:r}}function ol(r,t,e,n,i,s,a,o,l,c){r.getVertexAttribute("position",o,Qo),r.getVertexAttribute("position",l,tl),r.getVertexAttribute("position",c,el);let h=O0(r,t,e,n,Qo,tl,el,Hf);if(h){let d=new D;Da.getBarycoord(Hf,Qo,tl,el,d),i&&(r.getVertexAttribute("uv",o,nl),r.getVertexAttribute("uv",l,il),r.getVertexAttribute("uv",c,sl),h.uv=new ct().addScaledVector(nl,d.x).addScaledVector(il,d.y).addScaledVector(sl,d.z)),s&&(r.getVertexAttribute("uv1",o,nl),r.getVertexAttribute("uv1",l,il),r.getVertexAttribute("uv1",c,sl),h.uv1=new ct().addScaledVector(nl,d.x).addScaledVector(il,d.y).addScaledVector(sl,d.z)),a&&(r.getVertexAttribute("normal",o,zf),r.getVertexAttribute("normal",l,Of),r.getVertexAttribute("normal",c,Bf),h.normal=new D().addScaledVector(zf,d.x).addScaledVector(Of,d.y).addScaledVector(Bf,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};Da.getNormal(Qo,tl,el,u.normal),h.face=u,h.barycoord=d}return h}var ba=new pe,Gf=new pe,Vf=new pe,Wf=new pe,_a=new pe,ll=new D,fu=new pn,qf=new Dt,pu=new zr,ka=class extends te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bu,this.bindMatrix=new Dt,this.bindMatrixInverse=new Dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ll),this.boundingBox.expandByPoint(ll)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ll),this.boundingSphere.expandByPoint(ll)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fu.copy(this.boundingSphere),fu.applyMatrix4(i),t.ray.intersectsSphere(fu)!==!1&&(qf.copy(i).invert(),pu.copy(t.ray).applyMatrix4(qf),!(this.boundingBox!==null&&pu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,pu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(_a.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,_a),n.x=_a.x,n.y=_a.y,n.z=_a.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new pe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===bu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Gf.fromBufferAttribute(i.attributes.skinIndex,t),Vf.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(ba.copy(e),e.set(0,0,0,0)):(ba.set(e.x,e.y,e.z,1),e.set(0,0,0)),ba.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Vf.getComponent(s);if(a!==0){let o=Gf.getComponent(s);Wf.copy(ba).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Wf,a)}}return e.isVector4&&(e.w=ba.w),e.applyMatrix4(this.bindMatrixInverse)}},Or=class extends _n{constructor(){super(),this.isBone=!0,this.type="Bone"}},pi=class extends Rn{constructor(t=null,e=1,n=1,i,s,a,o,l,c=qe,h=qe,d,u){super(null,a,o,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xf=new Dt,B0=new Dt,za=class r{constructor(t=[],e=[]){this.uuid=js(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Dt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Dt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){let o=t[s]?t[s].matrixWorld:B0;Xf.multiplyMatrices(o,e[s]),Xf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new pi(e,t,t,In,Un);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],a=e[s];a===void 0&&(Wt("Skeleton: No bone found with UUID:",s),a=new Or),this.bones.push(a),this.boneInverses.push(new Dt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},qi=class extends Ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rr=new Dt,Yf=new Dt,cl=[],$f=new Cn,H0=new Dt,Ma=new te,Sa=new pn,mi=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,H0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),$f.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union($f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),Sa.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Sa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(n),t.ray.intersectsSphere(Sa)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Rr),Yf.multiplyMatrices(n,Rr),Ma.matrixWorld=Yf,Ma.raycast(t,cl);for(let a=0,o=cl.length;a<o;a++){let l=cl[a];l.instanceId=s,l.object=this,e.push(l)}cl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new pi(new Float32Array(i*this.count),i,this.count,gs,Un));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zs=new pn,G0=new ct(.5,.5),hl=new D,Ti=class{constructor(t=new fi,e=new fi,n=new fi,i=new fi,s=new fi,a=new fi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],x=s[9],g=s[10],m=s[11],E=s[12],w=s[13],y=s[14],b=s[15];if(i[0].setComponents(c-a,f-h,m-p,b-E).normalize(),i[1].setComponents(c+a,f+h,m+p,b+E).normalize(),i[2].setComponents(c+o,f+d,m+x,b+w).normalize(),i[3].setComponents(c-o,f-d,m-x,b-w).normalize(),n)i[4].setComponents(l,u,g,y).normalize(),i[5].setComponents(c-l,f-u,m-g,b-y).normalize();else if(i[4].setComponents(c-l,f-u,m-g,b-y).normalize(),e===jn)i[5].setComponents(c+l,f+u,m+g,b+y).normalize();else if(e===Dr)i[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=G0.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(hl.x=i.normal.x>0?t.max.x:t.min.x,hl.y=i.normal.y>0?t.max.y:t.min.y,hl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(hl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kf=new Dt,Dl=class r{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];Kf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ti),n[i].setFromProjectionMatrix(Kf,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ti),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Ul=class extends Wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fl=new D,kl=new D,Jf=new Dt,wa=new zr,ul=new pn,mu=new D,Zf=new D,zl=class extends _n{constructor(t=new me,e=new Ul){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Fl.fromBufferAttribute(e,i-1),kl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Fl.distanceTo(kl);t.setAttribute("lineDistance",new It(n,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(i),ul.radius+=s,t.ray.intersectsSphere(ul)===!1)return;Jf.copy(i).invert(),wa.copy(t.ray).applyMatrix4(Jf);let o=s/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),E=h.getX(x+1),w=dl(this,t,wa,l,m,E,x);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=dl(this,t,wa,l,x,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=dl(this,t,wa,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=dl(this,t,wa,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function dl(r,t,e,n,i,s,a){let o=r.geometry.attributes.position;if(Fl.fromBufferAttribute(o,i),kl.fromBufferAttribute(o,s),e.distanceSqToSegment(Fl,kl,mu,Zf)>n)return;mu.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(mu);if(!(c<t.near||c>t.far))return{distance:c,point:Zf.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var jf=new D,Qf=new D,Oa=class extends zl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)jf.fromBufferAttribute(e,i),Qf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+jf.distanceTo(Qf);t.setAttribute("lineDistance",new It(n,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ba=class extends Rn{constructor(t=[],e=Ji,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hs=class extends Rn{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Rn{constructor(t,e,n=gi,i,s,a,o=qe,l=qe,c,h=wi,d=1){if(h!==wi&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ha=class extends Xi{constructor(t,e=gi,n=Ji,i,s,a=qe,o=qe,l,c=wi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ga=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hs=class r extends me{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(d,2));function p(x,g,m,E,w,y,b,_,v,S,T){let C=y/v,I=b/S,P=y/2,N=b/2,F=_/2,z=v+1,H=S+1,B=0,$=0,G=new D;for(let j=0;j<H;j++){let at=j*I-N;for(let st=0;st<z;st++){let Ft=st*C-P;G[x]=Ft*E,G[g]=at*w,G[m]=F,c.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[m]=_>0?1:-1,h.push(G.x,G.y,G.z),d.push(st/v),d.push(1-j/S),B+=1}}for(let j=0;j<S;j++)for(let at=0;at<v;at++){let st=u+at+z*j,Ft=u+at+z*(j+1),X=u+(at+1)+z*(j+1),ft=u+(at+1)+z*j;l.push(st,Ft,ft),l.push(Ft,X,ft),$+=6}o.addGroup(f,$,T),f+=$,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Va=class r extends me{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new D,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(o,3)),this.setAttribute("uv",new It(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Br=class r extends me{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;E(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(f,2));function E(){let y=new D,b=new D,_=0,v=(e-t)/n;for(let S=0;S<=s;S++){let T=[],C=S/s,I=C*(e-t)+t;for(let P=0;P<=i;P++){let N=P/i,F=N*l+o,z=Math.sin(F),H=Math.cos(F);b.x=I*z,b.y=-C*n+g,b.z=I*H,d.push(b.x,b.y,b.z),y.set(z,v,H).normalize(),u.push(y.x,y.y,y.z),f.push(N,1-C),T.push(p++)}x.push(T)}for(let S=0;S<i;S++)for(let T=0;T<s;T++){let C=x[T][S],I=x[T+1][S],P=x[T+1][S+1],N=x[T][S+1];(t>0||T!==0)&&(h.push(C,I,N),_+=3),(e>0||T!==s-1)&&(h.push(I,P,N),_+=3)}c.addGroup(m,_,0),m+=_}function w(y){let b=p,_=new ct,v=new D,S=0,T=y===!0?t:e,C=y===!0?1:-1;for(let P=1;P<=i;P++)d.push(0,g*C,0),u.push(0,C,0),f.push(.5,.5),p++;let I=p;for(let P=0;P<=i;P++){let F=P/i*l+o,z=Math.cos(F),H=Math.sin(F);v.x=T*H,v.y=g*C,v.z=T*z,d.push(v.x,v.y,v.z),u.push(0,C,0),_.x=z*.5+.5,_.y=H*.5*C+.5,f.push(_.x,_.y),p++}for(let P=0;P<i;P++){let N=b+P,F=I+P;y===!0?h.push(F,F+1,N):h.push(F+1,F,N),S+=3}c.addGroup(m,S,y===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);let h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new ct:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],s=[],a=[],o=new D,l=new Dt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new D)}s[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(fe(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(fe(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hr=class extends Gn{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ol=class extends Hr{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sd(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(s){let a=s*s,o=a*s;return r+t*s+e*a+n*o}}}var tp=new D,ep=new D,gu=new sd,xu=new sd,vu=new sd,Gr=class extends Gn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(ep.subVectors(i[0],i[1]).add(i[0]),c=ep);let d=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(tp.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=tp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),gu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),xu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),vu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(gu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),xu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),vu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(gu.calc(l),xu.calc(l),vu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function np(r,t,e,n,i){let s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function V0(r,t){let e=1-r;return e*e*t}function W0(r,t){return 2*(1-r)*r*t}function q0(r,t){return r*r*t}function Ta(r,t,e,n){return V0(r,t)+W0(r,e)+q0(r,n)}function X0(r,t){let e=1-r;return e*e*e*t}function Y0(r,t){let e=1-r;return 3*e*e*r*t}function $0(r,t){return 3*(1-r)*r*r*t}function K0(r,t){return r*r*r*t}function Aa(r,t,e,n,i){return X0(r,t)+Y0(r,e)+$0(r,n)+K0(r,i)}var Wa=class extends Gn{constructor(t=new ct,e=new ct,n=new ct,i=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ct){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Aa(t,i.x,s.x,a.x,o.x),Aa(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bl=class extends Gn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Aa(t,i.x,s.x,a.x,o.x),Aa(t,i.y,s.y,a.y,o.y),Aa(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends Gn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends Gn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Gn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Ta(t,i.x,s.x,a.x),Ta(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Gn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Ta(t,i.x,s.x,a.x),Ta(t,i.y,s.y,a.y),Ta(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(np(o,l.x,c.x,h.x,d.x),np(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ct().fromArray(i))}return this}},Gl=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:Gr,CubicBezierCurve:Wa,CubicBezierCurve3:Bl,EllipseCurve:Hr,LineCurve:qa,LineCurve3:Hl,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:Ya,SplineCurve:$a}),Vl=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Gl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Yi=class extends Vl{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qa(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Xa(this.currentPoint.clone(),new ct(t,e),new ct(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){let o=new Wa(this.currentPoint.clone(),new ct(t,e),new ct(n,i),new ct(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $a(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){let c=new Hr(t,e,n,i,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$i=class extends Yi{constructor(t){super(t),this.uuid=js(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Yi().fromJSON(i))}return this}};function J0(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=jp(r,0,i,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=eg(r,t,s,e)),r.length>80*e){o=r[0],l=r[1];let h=o,d=l;for(let u=e;u<i;u+=e){let f=r[u],p=r[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ka(s,a,e,o,l,c,0),a}function jp(r,t,e,n,i){let s;if(i===dg(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=ip(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=ip(a/n|0,r[a],r[a+1],s);return s&&Vr(s,s.next)&&(Za(s),s=s.next),s}function Gs(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Vr(e,e.next)||We(e.prev,e,e.next)===0)){if(Za(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ka(r,t,e,n,i,s,a){if(!r)return;!a&&s&&ag(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?j0(r,n,i,s):Z0(r)){t.push(l.i,r.i,c.i),Za(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=Q0(Gs(r),t),Ka(r,t,e,n,i,s,2)):a===2&&tg(r,t,e,n,i,s):Ka(Gs(r),t,e,n,i,s,1);break}}}function Z0(r){let t=r.prev,e=r,n=r.next;if(We(t,e,n)>=0)return!1;let i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,s,a),d=Math.min(o,l,c),u=Math.max(i,s,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ea(i,o,s,l,a,c,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function j0(r,t,e,n){let i=r.prev,s=r,a=r.next;if(We(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,d=s.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),x=Math.max(o,l,c),g=Math.max(h,d,u),m=Eu(f,p,t,e,n),E=Eu(x,g,t,e,n),w=r.prevZ,y=r.nextZ;for(;w&&w.z>=m&&y&&y.z<=E;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=g&&w!==i&&w!==a&&Ea(o,h,l,d,c,u,w.x,w.y)&&We(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Ea(o,h,l,d,c,u,y.x,y.y)&&We(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=g&&w!==i&&w!==a&&Ea(o,h,l,d,c,u,w.x,w.y)&&We(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=E;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Ea(o,h,l,d,c,u,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Q0(r,t){let e=r;do{let n=e.prev,i=e.next.next;!Vr(n,i)&&tm(n,e,e.next,i)&&Ja(n,i)&&Ja(i,n)&&(t.push(n.i,e.i,i.i),Za(e),Za(e.next),e=r=i),e=e.next}while(e!==r);return Gs(e)}function tg(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cg(a,o)){let l=em(a,o);a=Gs(a,a.next),l=Gs(l,l.next),Ka(a,t,e,n,i,s,0),Ka(l,t,e,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function eg(r,t,e,n){let i=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:r.length,c=jp(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(lg(c))}i.sort(ng);for(let s=0;s<i.length;s++)e=ig(i[s],e);return e}function ng(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function ig(r,t){let e=sg(r,t);if(!e)return t;let n=em(e,r);return Gs(n,n.next),Gs(e,e.next)}function sg(r,t){let e=t,n=r.x,i=r.y,s=-1/0,a;if(Vr(r,e))return e;do{if(Vr(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qp(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Ja(e,r)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&rg(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function rg(r,t){return We(r.prev,r,t.prev)<0&&We(t.next,r,r.next)<0}function ag(r,t,e,n){let i=r;do i.z===0&&(i.z=Eu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,og(i)}function og(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return r}function Eu(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function lg(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Qp(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function Ea(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&Qp(r,t,e,n,i,s,a,o)}function cg(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!hg(r,t)&&(Ja(r,t)&&Ja(t,r)&&ug(r,t)&&(We(r.prev,r,t.prev)||We(r,t.prev,t))||Vr(r,t)&&We(r.prev,r,r.next)>0&&We(t.prev,t,t.next)>0)}function We(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Vr(r,t){return r.x===t.x&&r.y===t.y}function tm(r,t,e,n){let i=pl(We(r,t,e)),s=pl(We(r,t,n)),a=pl(We(e,n,r)),o=pl(We(e,n,t));return!!(i!==s&&a!==o||i===0&&fl(r,e,t)||s===0&&fl(r,n,t)||a===0&&fl(e,r,n)||o===0&&fl(e,t,n))}function fl(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function pl(r){return r>0?1:r<0?-1:0}function hg(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&tm(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Ja(r,t){return We(r.prev,r,r.next)<0?We(r,t,r.next)>=0&&We(r,r.prev,t)>=0:We(r,t,r.prev)<0||We(r,r.next,t)<0}function ug(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function em(r,t){let e=Tu(r.i,r.x,r.y),n=Tu(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function ip(r,t,e,n){let i=Tu(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Za(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Tu(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dg(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var Au=class{static triangulate(t,e,n=2){return J0(t,e,n)}},Os=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];sp(t),rp(n,t);let a=t.length;e.forEach(sp);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,rp(n,e[l]);let o=Au.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function sp(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function rp(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var us=class r extends me{constructor(t=new $i([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new It(i,3)),this.setAttribute("uv",new It(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:fg,w,y=!1,b,_,v,S;if(m){w=m.getSpacedPoints(h),y=!0,u=!1;let tt=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,tt),_=new D,v=new D,S=new D}u||(g=0,f=0,p=0,x=0);let T=o.extractPoints(c),C=T.shape,I=T.holes;!Os.isClockWise(C)&&(C=C.reverse());for(let tt=0,ht=I.length;tt<ht;tt++){let rt=I[tt];Os.isClockWise(rt)&&(I[tt]=rt.reverse())}function N(tt){let rt=10000000000000001e-36,_t=tt[0];for(let ot=1;ot<=tt.length;ot++){let Xt=ot%tt.length,Ct=tt[Xt],Yt=Ct.x-_t.x,$t=Ct.y-_t.y,le=Yt*Yt+$t*$t,O=Math.max(Math.abs(Ct.x),Math.abs(Ct.y),Math.abs(_t.x),Math.abs(_t.y)),Ze=rt*O*O;if(le<=Ze){tt.splice(Xt,1),ot--;continue}_t=Ct}}N(C),I.forEach(N);let F=I.length,z=C;for(let tt=0;tt<F;tt++){let ht=I[tt];C=C.concat(ht)}function H(tt,ht,rt){return ht||Zt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ht,rt)}let B=C.length;function $(tt,ht,rt){let _t,ot,Xt,Ct=tt.x-ht.x,Yt=tt.y-ht.y,$t=rt.x-tt.x,le=rt.y-tt.y,O=Ct*Ct+Yt*Yt,Ze=Ct*le-Yt*$t;if(Math.abs(Ze)>Number.EPSILON){let ge=Math.sqrt(O),De=Math.sqrt($t*$t+le*le),ut=ht.x-Yt/ge,Xe=ht.y+Ct/ge,Jt=rt.x-le/De,ee=rt.y+$t/De,L=((Jt-ut)*le-(ee-Xe)*$t)/(Ct*le-Yt*$t);_t=ut+Ct*L-tt.x,ot=Xe+Yt*L-tt.y;let A=_t*_t+ot*ot;if(A<=2)return new ct(_t,ot);Xt=Math.sqrt(A/2)}else{let ge=!1;Ct>Number.EPSILON?$t>Number.EPSILON&&(ge=!0):Ct<-Number.EPSILON?$t<-Number.EPSILON&&(ge=!0):Math.sign(Yt)===Math.sign(le)&&(ge=!0),ge?(_t=-Yt,ot=Ct,Xt=Math.sqrt(O)):(_t=Ct,ot=Yt,Xt=Math.sqrt(O/2))}return new ct(_t/Xt,ot/Xt)}let G=[];for(let tt=0,ht=z.length,rt=ht-1,_t=tt+1;tt<ht;tt++,rt++,_t++)rt===ht&&(rt=0),_t===ht&&(_t=0),G[tt]=$(z[tt],z[rt],z[_t]);let j=[],at,st=G.concat();for(let tt=0,ht=F;tt<ht;tt++){let rt=I[tt];at=[];for(let _t=0,ot=rt.length,Xt=ot-1,Ct=_t+1;_t<ot;_t++,Xt++,Ct++)Xt===ot&&(Xt=0),Ct===ot&&(Ct=0),at[_t]=$(rt[_t],rt[Xt],rt[Ct]);j.push(at),st=st.concat(at)}let Ft;if(g===0)Ft=Os.triangulateShape(z,I);else{let tt=[],ht=[];for(let rt=0;rt<g;rt++){let _t=rt/g,ot=f*Math.cos(_t*Math.PI/2),Xt=p*Math.sin(_t*Math.PI/2)+x;for(let Ct=0,Yt=z.length;Ct<Yt;Ct++){let $t=H(z[Ct],G[Ct],Xt);Ht($t.x,$t.y,-ot),_t===0&&tt.push($t)}for(let Ct=0,Yt=F;Ct<Yt;Ct++){let $t=I[Ct];at=j[Ct];let le=[];for(let O=0,Ze=$t.length;O<Ze;O++){let ge=H($t[O],at[O],Xt);Ht(ge.x,ge.y,-ot),_t===0&&le.push(ge)}_t===0&&ht.push(le)}}Ft=Os.triangulateShape(tt,ht)}let X=Ft.length,ft=p+x;for(let tt=0;tt<B;tt++){let ht=u?H(C[tt],st[tt],ft):C[tt];y?(v.copy(b.normals[0]).multiplyScalar(ht.x),_.copy(b.binormals[0]).multiplyScalar(ht.y),S.copy(w[0]).add(v).add(_),Ht(S.x,S.y,S.z)):Ht(ht.x,ht.y,0)}for(let tt=1;tt<=h;tt++)for(let ht=0;ht<B;ht++){let rt=u?H(C[ht],st[ht],ft):C[ht];y?(v.copy(b.normals[tt]).multiplyScalar(rt.x),_.copy(b.binormals[tt]).multiplyScalar(rt.y),S.copy(w[tt]).add(v).add(_),Ht(S.x,S.y,S.z)):Ht(rt.x,rt.y,d/h*tt)}for(let tt=g-1;tt>=0;tt--){let ht=tt/g,rt=f*Math.cos(ht*Math.PI/2),_t=p*Math.sin(ht*Math.PI/2)+x;for(let ot=0,Xt=z.length;ot<Xt;ot++){let Ct=H(z[ot],G[ot],_t);Ht(Ct.x,Ct.y,d+rt)}for(let ot=0,Xt=I.length;ot<Xt;ot++){let Ct=I[ot];at=j[ot];for(let Yt=0,$t=Ct.length;Yt<$t;Yt++){let le=H(Ct[Yt],at[Yt],_t);y?Ht(le.x,le.y+w[h-1].y,w[h-1].x+rt):Ht(le.x,le.y,d+rt)}}}At(),Bt();function At(){let tt=i.length/3;if(u){let ht=0,rt=B*ht;for(let _t=0;_t<X;_t++){let ot=Ft[_t];Ae(ot[2]+rt,ot[1]+rt,ot[0]+rt)}ht=h+g*2,rt=B*ht;for(let _t=0;_t<X;_t++){let ot=Ft[_t];Ae(ot[0]+rt,ot[1]+rt,ot[2]+rt)}}else{for(let ht=0;ht<X;ht++){let rt=Ft[ht];Ae(rt[2],rt[1],rt[0])}for(let ht=0;ht<X;ht++){let rt=Ft[ht];Ae(rt[0]+B*h,rt[1]+B*h,rt[2]+B*h)}}n.addGroup(tt,i.length/3-tt,0)}function Bt(){let tt=i.length/3,ht=0;vt(z,ht),ht+=z.length;for(let rt=0,_t=I.length;rt<_t;rt++){let ot=I[rt];vt(ot,ht),ht+=ot.length}n.addGroup(tt,i.length/3-tt,1)}function vt(tt,ht){let rt=tt.length;for(;--rt>=0;){let _t=rt,ot=rt-1;ot<0&&(ot=tt.length-1);for(let Xt=0,Ct=h+g*2;Xt<Ct;Xt++){let Yt=B*Xt,$t=B*(Xt+1),le=ht+_t+Yt,O=ht+ot+Yt,Ze=ht+ot+$t,ge=ht+_t+$t;Gt(le,O,Ze,ge)}}}function Ht(tt,ht,rt){l.push(tt),l.push(ht),l.push(rt)}function Ae(tt,ht,rt){se(tt),se(ht),se(rt);let _t=i.length/3,ot=E.generateTopUV(n,i,_t-3,_t-2,_t-1);zt(ot[0]),zt(ot[1]),zt(ot[2])}function Gt(tt,ht,rt,_t){se(tt),se(ht),se(_t),se(ht),se(rt),se(_t);let ot=i.length/3,Xt=E.generateSideWallUV(n,i,ot-6,ot-3,ot-2,ot-1);zt(Xt[0]),zt(Xt[1]),zt(Xt[3]),zt(Xt[1]),zt(Xt[2]),zt(Xt[3])}function se(tt){i.push(l[tt*3+0]),i.push(l[tt*3+1]),i.push(l[tt*3+2])}function zt(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pg(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Gl[i.type]().fromJSON(i)),new r(n,t.options)}},fg={generateTopUV:function(r,t,e,n,i){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ct(s,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-d),new ct(u,1-p),new ct(x,1-m)]:[new ct(o,1-l),new ct(h,1-d),new ct(f,1-p),new ct(g,1-m)]}};function pg(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vs=class r extends me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let E=m*u-a;for(let w=0;w<c;w++){let y=w*d-s;p.push(y,-E,0),x.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<o;E++){let w=E+c*m,y=E+c*(m+1),b=E+1+c*(m+1),_=E+1+c*m;f.push(w,y,_),f.push(y,b,_)}this.setIndex(f),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},ja=class r extends me{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/i,f=new D,p=new ct;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=s+g/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let E=m+g,w=E,y=E+n+1,b=E+n+2,_=E+1;o.push(w,y,_),o.push(y,b,_)}}this.setIndex(o),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ki=class r extends me{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,u=new D,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let E=[],w=m/n,y=a+w*o,b=t*Math.cos(y),_=Math.sqrt(t*t-b*b),v=0;m===0&&a===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let T=S/e,C=i+T*s;d.x=-_*Math.cos(C),d.y=b,d.z=_*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(T+v,1-w),E.push(c++)}h.push(E)}for(let m=0;m<n;m++)for(let E=0;E<e;E++){let w=h[m][E+1],y=h[m][E],b=h[m+1][E],_=h[m+1][E+1];(m!==0||a>0)&&f.push(w,y,_),(m!==n-1||l<Math.PI)&&f.push(y,b,_)}this.setIndex(f),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qa=class r extends me{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new D,f=new D,p=new D;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=i;m++){let E=m/i*s;f.x=(t+e*Math.cos(g))*Math.cos(E),f.y=(t+e*Math.cos(g))*Math.sin(E),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(E),u.y=t*Math.sin(E),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,E=(i+1)*(x-1)+g-1,w=(i+1)*(x-1)+g,y=(i+1)*x+g;l.push(m,E,y),l.push(E,w,y)}this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var to=class r extends me{constructor(t=new Ya(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new ct,h=new D,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(f,2));function x(){for(let w=0;w<e;w++)g(w);g(s===!1?e:0),E(),m()}function g(w){h=t.getPointAt(w/e,h);let y=a.normals[w],b=a.binormals[w];for(let _=0;_<=i;_++){let v=_/i*Math.PI*2,S=Math.sin(v),T=-Math.cos(v);l.x=T*y.x+S*b.x,l.y=T*y.y+S*b.y,l.z=T*y.z+S*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=e;w++)for(let y=1;y<=i;y++){let b=(i+1)*(w-1)+(y-1),_=(i+1)*w+(y-1),v=(i+1)*w+y,S=(i+1)*(w-1)+y;p.push(b,_,S),p.push(_,v,S)}}function E(){for(let w=0;w<=e;w++)for(let y=0;y<=i;y++)c.x=w/e,c.y=y/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Gl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Qs(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(ap(i))i.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(ap(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Mn(r){let t={};for(let e=0;e<r.length;e++){let n=Qs(r[e]);for(let i in n)t[i]=n[i]}return t}function ap(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function mg(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function rd(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var nm={clone:Qs,merge:Mn},gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gg,this.fragmentShader=xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=mg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Dt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wl=class extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var eo=class extends Wi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Vt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ql=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xl=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cr(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ml(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var ds=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends ds{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mu,endingEnd:Mu}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Su:s=t,o=2*e-n;break;case wu:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Su:a=t,l=2*n-e;break;case wu:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,E=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,w=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let b=0;b!==o;++b)s[b]=m*a[h+b]+E*a[c+b]+w*a[l+b]+y*a[d+b];return s}},$l=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},Kl=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Jl=class extends ds{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(i-e),x=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*x+a[l+g]*p;return s}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*u+p*2,E=d[m],w=d[m+1],y=t*u+p*2,b=h[y],_=h[y+1],v=yg(n,e,E,b,i);s[p]=im(v,x,w,_,g)}return s}};function im(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function vg(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function yg(r,t,e,n,i){let s=(r-t)/(i-t);for(let a=0;a<8;a++){let o=im(s,t,e,n,i)-r;if(Math.abs(o)<1e-10)break;let l=vg(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Vn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cr(e,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cr(t.times,Array),values:Cr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ml(t.settings)&&(n.settings={inTangents:Cr(t.settings.inTangents,Array),outTangents:Cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ra:e=this.InterpolantFactoryMethodDiscrete;break;case Cl:e=this.InterpolantFactoryMethodLinear;break;case yl:e=this.InterpolantFactoryMethodSmooth;break;case _u:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return yl;case this.InterpolantFactoryMethodBezier:return _u}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ml(this.settings)&&(op(this.settings.inTangents,t),op(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ml(this.settings)&&(lp(this.settings.inTangents,t),lp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&v0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yl,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ml(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function op(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function lp(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Cl;var fs=class extends Vn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Ra;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};Zl.prototype.ValueTypeName="color";var jl=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};jl.prototype.ValueTypeName="number";var Ql=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)en.slerpFlat(s,0,a,c-o,a,c,l);return s}},no=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Vn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Ra;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};tc.prototype.ValueTypeName="vector";var ec=class{constructor(t,e,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sm=new ec,nc=class{constructor(t){this.manager=t!==void 0?t:sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var io=class extends _n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ws=class extends io{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yu=new Dt,cp=new D,hp=new D,ic=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ti,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cp.setFromMatrixPosition(t.matrixWorld),e.position.copy(cp),hp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){yu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yu,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(yu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gl=new D,xl=new en,Mi=new D,so=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gl,xl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(gl,xl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Mi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},os=new D,up=new ct,dp=new ct,fn=class extends so{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(Wh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,up,dp),e.subVectors(dp,up)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wh*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ro=class extends so{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ru=class extends ic{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Ru}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xs=class extends me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ir=-90,Lr=1,Wr=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new fn(Ir,Lr,t,e);i.layers=this.layers,this.add(i);let s=new fn(Ir,Lr,t,e);s.layers=this.layers,this.add(s);let a=new fn(Ir,Lr,t,e);a.layers=this.layers,this.add(a);let o=new fn(Ir,Lr,t,e);o.layers=this.layers,this.add(o);let l=new fn(Ir,Lr,t,e);l.layers=this.layers,this.add(l);let c=new fn(Ir,Lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sc=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ad="\\[\\]\\.:\\/",bg=new RegExp("["+ad+"]","g"),od="[^"+ad+"]",_g="[^"+ad.replace("\\.","")+"]",Mg=/((?:WC+[\/:])*)/.source.replace("WC",od),Sg=/(WCOD+)?/.source.replace("WCOD",_g),wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",od),Eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",od),Tg=new RegExp("^"+Mg+Sg+wg+Eg+"$"),Ag=["material","materials","bones","map"],vl=["__proto__","constructor","prototype"],Cu=class{constructor(t,e,n){let i=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bg,"")}static parseTrackName(t){let e=Tg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Ag.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(vl.includes(n)||vl.includes(e.objectIndex)||vl.includes(i)||vl.includes(s)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Cu;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q1=new Float32Array(1);var Iu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};var Gi=Rg();function Rg(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function Cg(r){Math.abs(r)>65504&&Wt("DataUtils.toHalfFloat(): Value out of range."),r=fe(r,-65504,65504),Gi.floatView[0]=r;let t=Gi.uint32View[0],e=t>>23&511;return Gi.baseTable[e]+((t&8388607)>>Gi.shiftTable[e])}function Ig(r){let t=r>>10;return Gi.uint32View[0]=Gi.mantissaTable[Gi.offsetTable[t]+(r&1023)]+Gi.exponentTable[t],Gi.floatView[0]}var ao=class{static toHalfFloat(t){return Cg(t)}static fromHalfFloat(t){return Ig(t)}};function ld(r,t,e,n){let i=Lg(n);switch(e){case Ju:return r*t;case gs:return r*t/i.components*i.byteLength;case cc:return r*t/i.components*i.byteLength;case xs:return r*t*2/i.components*i.byteLength;case hc:return r*t*2/i.components*i.byteLength;case Zu:return r*t*3/i.components*i.byteLength;case In:return r*t*4/i.components*i.byteLength;case uc:return r*t*4/i.components*i.byteLength;case ho:case uo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case fc:case mc:return Math.max(r,16)*Math.max(t,8)/4;case dc:case pc:return Math.max(r,8)*Math.max(t,8)/2;case gc:case xc:case yc:case bc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case vc:case mo:case _c:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case wc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Fc:case kc:case zc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Oc:case Bc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case go:case Hc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lg(r){switch(r){case gn:case Xu:return{byteLength:1,components:1};case Yr:case Yu:case Wn:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case gi:case ac:case Un:return{byteLength:4,components:1};case $u:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Tm(){let r=null,t=!1,e=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Ng(r){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let p=1;p<u.length;p++){let x=u[f],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];r.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var Dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ug=`#ifdef USE_ALPHAHASH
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
#endif`,Fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gg=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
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
#endif`,$g=`#ifdef USE_BUMPMAP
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
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,sx=`vec3 transformedNormal = objectNormal;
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
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ox=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",hx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ux=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_x=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ex=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ix=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Lx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Px=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ux=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vx=`#if defined( USE_POINTS_UV )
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
#endif`,Wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nv=`#ifdef USE_NORMALMAP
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
#endif`,iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,av=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,cv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,vv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bv=`#ifdef USE_SKINNING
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
#endif`,_v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,Sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ev=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Av=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rv=`#ifdef USE_TRANSMISSION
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dv=`uniform sampler2D t2D;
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`#include <common>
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
}`,Bv=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hv=`#define DISTANCE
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
}`,Gv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qv=`uniform float scale;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,Yv=`#include <common>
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
}`,$v=`uniform vec3 diffuse;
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
}`,Kv=`#define LAMBERT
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
}`,Jv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Zv=`#define MATCAP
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
}`,jv=`#define MATCAP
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
}`,Qv=`#define NORMAL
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
}`,ty=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ey=`#define PHONG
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
}`,ny=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,iy=`#define STANDARD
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
}`,sy=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,ry=`#define TOON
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
}`,ay=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,oy=`uniform float size;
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,hy=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,uy=`uniform float rotation;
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
}`,dy=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Dg,alphahash_pars_fragment:Ug,alphamap_fragment:Fg,alphamap_pars_fragment:kg,alphatest_fragment:zg,alphatest_pars_fragment:Og,aomap_fragment:Bg,aomap_pars_fragment:Hg,batching_pars_vertex:Gg,batching_vertex:Vg,begin_vertex:Wg,beginnormal_vertex:qg,bsdfs:Xg,iridescence_fragment:Yg,bumpmap_pars_fragment:$g,clipping_planes_fragment:Kg,clipping_planes_pars_fragment:Jg,clipping_planes_pars_vertex:Zg,clipping_planes_vertex:jg,color_fragment:Qg,color_pars_fragment:tx,color_pars_vertex:ex,color_vertex:nx,common:ix,defaultnormal_vertex:sx,displacementmap_pars_vertex:rx,displacementmap_vertex:ax,emissivemap_fragment:ox,emissivemap_pars_fragment:lx,colorspace_fragment:cx,colorspace_pars_fragment:hx,envmap_fragment:ux,envmap_common_pars_fragment:dx,envmap_pars_fragment:fx,envmap_pars_vertex:px,envmap_physical_pars_fragment:Ex,envmap_vertex:mx,fog_vertex:gx,fog_pars_vertex:xx,fog_fragment:vx,fog_pars_fragment:yx,gradientmap_pars_fragment:bx,lightmap_pars_fragment:_x,lights_lambert_fragment:Mx,lights_lambert_pars_fragment:Sx,lights_pars_begin:wx,lights_toon_fragment:Tx,lights_toon_pars_fragment:Ax,lights_phong_fragment:Rx,lights_phong_pars_fragment:Cx,lights_physical_fragment:Ix,lights_physical_pars_fragment:Lx,lights_fragment_begin:Px,lights_fragment_maps:Nx,lights_fragment_end:Dx,lightprobes_pars_fragment:Ux,logdepthbuf_fragment:Fx,logdepthbuf_pars_fragment:kx,logdepthbuf_pars_vertex:zx,logdepthbuf_vertex:Ox,map_fragment:Bx,map_pars_fragment:Hx,map_particle_fragment:Gx,map_particle_pars_fragment:Vx,metalnessmap_fragment:Wx,metalnessmap_pars_fragment:qx,morphinstance_vertex:Xx,morphcolor_vertex:Yx,morphnormal_vertex:$x,morphtarget_pars_vertex:Kx,morphtarget_vertex:Jx,normal_fragment_begin:Zx,normal_fragment_maps:jx,normal_pars_fragment:Qx,normal_pars_vertex:tv,normal_vertex:ev,normalmap_pars_fragment:nv,clearcoat_normal_fragment_begin:iv,clearcoat_normal_fragment_maps:sv,clearcoat_pars_fragment:rv,iridescence_pars_fragment:av,opaque_fragment:ov,packing:lv,premultiplied_alpha_fragment:cv,project_vertex:hv,dithering_fragment:uv,dithering_pars_fragment:dv,roughnessmap_fragment:fv,roughnessmap_pars_fragment:pv,shadowmap_pars_fragment:mv,shadowmap_pars_vertex:gv,shadowmap_vertex:xv,shadowmask_pars_fragment:vv,skinbase_vertex:yv,skinning_pars_vertex:bv,skinning_vertex:_v,skinnormal_vertex:Mv,specularmap_fragment:Sv,specularmap_pars_fragment:wv,tonemapping_fragment:Ev,tonemapping_pars_fragment:Tv,transmission_fragment:Av,transmission_pars_fragment:Rv,uv_pars_fragment:Cv,uv_pars_vertex:Iv,uv_vertex:Lv,worldpos_vertex:Pv,background_vert:Nv,background_frag:Dv,backgroundCube_vert:Uv,backgroundCube_frag:Fv,cube_vert:kv,cube_frag:zv,depth_vert:Ov,depth_frag:Bv,distance_vert:Hv,distance_frag:Gv,equirect_vert:Vv,equirect_frag:Wv,linedashed_vert:qv,linedashed_frag:Xv,meshbasic_vert:Yv,meshbasic_frag:$v,meshlambert_vert:Kv,meshlambert_frag:Jv,meshmatcap_vert:Zv,meshmatcap_frag:jv,meshnormal_vert:Qv,meshnormal_frag:ty,meshphong_vert:ey,meshphong_frag:ny,meshphysical_vert:iy,meshphysical_frag:sy,meshtoon_vert:ry,meshtoon_frag:ay,points_vert:oy,points_frag:ly,shadow_vert:cy,shadow_frag:hy,sprite_vert:uy,sprite_frag:dy},bo=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ba(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new hs(5,5,5),s=new Ve({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:$s});s.uniforms.tEquirect.value=e;let a=new te(i,s),o=e.minFilter;return e.minFilter===Js&&(e.minFilter=$e),new Wr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}},Xc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new te(new hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ji||t.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=am(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=am(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yc(r,t,e){return new bo(r,{minFilter:Js,generateMipmaps:t,type:Wn,colorSpace:Ca,depthBuffer:e})}function Kr(r,t,e){return new Ve({name:r,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:Ke,blending:$s,depthTest:!1,depthWrite:!1})}function rm(r){return Kr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function am(r){return Kr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fy=256,om=256,py=512,ud=class{constructor(t){this._cubeMapGenerator=new Xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Vc(6/s),16),fy),o=Math.min(2*a,om),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Yc(a,!1,!1),n.texture.minFilter=$e);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=my());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ji||t.mapping===ms?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Vc(i),om),py);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yc(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function my(){return Kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var wt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Li={basic:{uniforms:Mn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Mn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Mn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Mn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Mn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Mn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Mn([wt.points,wt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Mn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Mn([wt.common,wt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Mn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Mn([wt.sprite,wt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Mn([wt.common,wt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Mn([wt.lights,wt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Li.physical={uniforms:Mn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Wc={r:0,b:0,g:0},gy=new Dt,Am=new Kt;Am.set(-1,0,0,0,1,0,0,0,1);function xy(r,t,e,n,i,s){let a=new Vt(0),o=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let v=_.mapping;(v===Ji||v===ms||v===lo||v===co)&&b.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=g(b):_=t.get(_)}return _}function g(b){let _=b.background,v=f.get(b);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(b,v));let S=b.backgroundBlurriness;if(v.texture!==_||v.version!==_.pmremVersion||v.blurriness!==S){let T=_.image;if(!(T&&(_.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new ud(r)),v.renderTarget=p.fromTexture(_,S,v.renderTarget),v.texture!==_&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),_.addEventListener("dispose",v.onTextureDispose),v.texture=_),v.version=_.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function m(b){let _=!1,v=x(b);v===null?w(a,o):v&&v.isColor&&(w(v,1),_=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function E(b,_){let v=x(_);v&&v.isCubeTexture?(c===void 0&&(c=new te(new hs(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:Qs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gy.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Am),c.material.toneMapped=ye.getTransfer(v.colorSpace)!==Re,(h!==v||d!==v.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new te(new Vs(2,2),new Ve({name:"BackgroundMaterial",uniforms:Qs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ye.getTransfer(v.colorSpace)!==Re,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=r.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function w(b,_){b.getRGB(Wc,rd(r)),e.buffers.color.setClear(Wc.r,Wc.g,Wc.b,_,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),o=_,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,w(a,o)},render:m,addToRenderList:E,dispose:y}}function vy(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,a=!1;function o(I,P,N,F,z){let H=!1,B=d(I,F,N,P);s!==B&&(s=B,c(s.object)),H=f(I,F,N,z),H&&p(I,F,N,z),z!==null&&t.update(z,r.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(I,P,N,F),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return r.createVertexArray()}function c(I){return r.bindVertexArray(I)}function h(I){return r.deleteVertexArray(I)}function d(I,P,N,F){let z=F.wireframe===!0,H=n[P.id];H===void 0&&(H={},n[P.id]=H);let B=I.isInstancedMesh===!0?I.id:0,$=H[B];$===void 0&&($={},H[B]=$);let G=$[N.id];G===void 0&&(G={},$[N.id]=G);let j=G[z];return j===void 0&&(j=u(l()),G[z]=j),j}function u(I){let P=[],N=[],F=[];for(let z=0;z<e;z++)P[z]=0,N[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:F,object:I,attributes:{},index:null}}function f(I,P,N,F){let z=s.attributes,H=P.attributes,B=0,$=N.getAttributes();for(let G in $)if($[G].location>=0){let at=z[G],st=H[G];if(st===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(st=I.instanceColor)),at===void 0||at.attribute!==st||st&&at.data!==st.data)return!0;B++}return s.attributesNum!==B||s.index!==F}function p(I,P,N,F){let z={},H=P.attributes,B=0,$=N.getAttributes();for(let G in $)if($[G].location>=0){let at=H[G];at===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(at=I.instanceColor));let st={};st.attribute=at,at&&at.data&&(st.data=at.data),z[G]=st,B++}s.attributes=z,s.attributesNum=B,s.index=F}function x(){let I=s.newAttributes;for(let P=0,N=I.length;P<N;P++)I[P]=0}function g(I){m(I,0)}function m(I,P){let N=s.newAttributes,F=s.enabledAttributes,z=s.attributeDivisors;N[I]=1,F[I]===0&&(r.enableVertexAttribArray(I),F[I]=1),z[I]!==P&&(r.vertexAttribDivisor(I,P),z[I]=P)}function E(){let I=s.newAttributes,P=s.enabledAttributes;for(let N=0,F=P.length;N<F;N++)P[N]!==I[N]&&(r.disableVertexAttribArray(N),P[N]=0)}function w(I,P,N,F,z,H,B){B===!0?r.vertexAttribIPointer(I,P,N,z,H):r.vertexAttribPointer(I,P,N,F,z,H)}function y(I,P,N,F){x();let z=F.attributes,H=N.getAttributes(),B=P.defaultAttributeValues;for(let $ in H){let G=H[$];if(G.location>=0){let j=z[$];if(j===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){let at=j.normalized,st=j.itemSize,Ft=t.get(j);if(Ft===void 0)continue;let X=Ft.buffer,ft=Ft.type,At=Ft.bytesPerElement,Bt=ft===r.INT||ft===r.UNSIGNED_INT||j.gpuType===ac;if(j.isInterleavedBufferAttribute){let vt=j.data,Ht=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Ae=j.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Gt=0;Gt<G.locationSize;Gt++)m(G.location+Gt,vt.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Gt=0;Gt<G.locationSize;Gt++)g(G.location+Gt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let Gt=0;Gt<G.locationSize;Gt++)w(G.location+Gt,st/G.locationSize,ft,at,Ht*At,(Ae+st/G.locationSize*Gt)*At,Bt)}else{if(j.isInstancedBufferAttribute){for(let vt=0;vt<G.locationSize;vt++)m(G.location+vt,j.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let vt=0;vt<G.locationSize;vt++)g(G.location+vt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let vt=0;vt<G.locationSize;vt++)w(G.location+vt,st/G.locationSize,ft,at,st*At,st/G.locationSize*vt*At,Bt)}}else if(B!==void 0){let at=B[$];if(at!==void 0)switch(at.length){case 2:r.vertexAttrib2fv(G.location,at);break;case 3:r.vertexAttrib3fv(G.location,at);break;case 4:r.vertexAttrib4fv(G.location,at);break;default:r.vertexAttrib1fv(G.location,at)}}}}E()}function b(){T();for(let I in n){let P=n[I];for(let N in P){let F=P[N];for(let z in F){let H=F[z];for(let B in H)h(H[B].object),delete H[B];delete F[z]}}delete n[I]}}function _(I){if(n[I.id]===void 0)return;let P=n[I.id];for(let N in P){let F=P[N];for(let z in F){let H=F[z];for(let B in H)h(H[B].object),delete H[B];delete F[z]}}delete n[I.id]}function v(I){for(let P in n){let N=n[P];for(let F in N){let z=N[F];if(z[I.id]===void 0)continue;let H=z[I.id];for(let B in H)h(H[B].object),delete H[B];delete z[I.id]}}}function S(I){for(let P in n){let N=n[P],F=I.isInstancedMesh===!0?I.id:0,z=N[F];if(z!==void 0){for(let H in z){let B=z[H];for(let $ in B)h(B[$].object),delete B[$];delete z[H]}delete N[F],Object.keys(N).length===0&&delete n[P]}}}function T(){C(),a=!0,s!==i&&(s=i,c(s.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function yy(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function by(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==In&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==gn&&v!==Un&&!S&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),E=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=r.getParameter(r.MAX_SAMPLES),_=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:y,maxSamples:b,samples:_}}function _y(r){let t=this,e=null,n=0,i=!1,s=!1,a=new fi,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=r.get(d);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{let E=s?0:n,w=E*4,y=m.clippingState||null;l.value=y,y=h(p,u,w,f);for(let b=0;b!==w;++b)y[b]=e[b];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,y=f;w!==x;++w,y+=4)a.copy(d[w]).applyMatrix4(E,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var lm=256,My=3,Sy=20,Rm=256,Cm=16,wy=3,Ey=new D,Ty=new Vt,$c=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:a=256,position:o=Ey}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Ty));let g=new Wr(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lm,Vc(t))}_fromTexture(t,e){t.mapping===Ji||t.mapping===ms?this._setSize(t.image.length===0?lm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yc(t,!1,!1),n=Math.log2(t)-My;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ay(),this._integrationMaterial=Ry());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Cm);for(let a=0;a<=n;a++){let o=r.lodToRoughness(a,n);if(a>n-wy)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Rm*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cy());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function Ay(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ry(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cy(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Iy(r){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===lo||f===co)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new bo(p.height);return x.fromEquirectangularTexture(r,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===lo||f===co,x=f===Ji||f===ms;if(p||x){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new $c(r)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let E=u.image;return p&&E&&E.height>0||x&&E&&l(E)?(n===null&&(n=new $c(r)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===lo?u.mapping=Ji:f===co&&(u.mapping=ms),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Ly(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Si("WebGLRenderer: "+n+" extension not supported."),i}}}function Py(r,t,e,n){let i={},s=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],r.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let E=x!==null?x.count:g.count-1,w=g.count>=65535?Fa:Ua,y=new w(Math.ceil(E/3)*6,1),b=y.array;if(x!==null){let v=x.array;m=x.version;for(let S=0,T=0;S<E;S+=3){let C=v[S+0],I=v[S+1],P=v[S+2];b[T++]=C,b[T++]=I,b[T++]=I,b[T++]=P,b[T++]=P,b[T++]=C}}else{m=g.version;for(let v=0,S=0;v<E;v+=3){let T=v+0,C=v+1,I=v+2;b[S++]=T,b[S++]=C,b[S++]=C,b[S++]=I,b[S++]=I,b[S++]=T}}y.version=m;let _=s.get(p);_&&t.remove(_),s.set(p,y)}function u(p){let x=s.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Ny(r,t,e){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){r.drawElements(n,u,s,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(r.drawElementsInstanced(n,u,s,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Dy(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Uy(r,t,e){let n=new WeakMap,i=new pe;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let T=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let y=o.attributes.position.count*w,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let _=new Float32Array(y*b*4*d),v=new Pa(_,y,b,d);v.type=Un,v.needsUpdate=!0;let S=w*4;for(let C=0;C<d;C++){let I=g[C],P=m[C],N=E[C],F=y*b*4*C;for(let z=0;z<I.count;z++){let H=z*S;f===!0&&(i.fromBufferAttribute(I,z),_[F+H+0]=i.x,_[F+H+1]=i.y,_[F+H+2]=i.z,_[F+H+3]=0),p===!0&&(i.fromBufferAttribute(P,z),_[F+H+4]=i.x,_[F+H+5]=i.y,_[F+H+6]=i.z,_[F+H+7]=0),x===!0&&(i.fromBufferAttribute(N,z),_[F+H+8]=i.x,_[F+H+9]=i.y,_[F+H+10]=i.z,_[F+H+11]=N.itemSize===4?i.w:1)}}u={count:d,texture:v,size:new ct(y,b)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Fy(r,t,e,n,i){let s=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ky={[ku]:"LINEAR_TONE_MAPPING",[zu]:"REINHARD_TONE_MAPPING",[Ou]:"CINEON_TONE_MAPPING",[Bu]:"ACES_FILMIC_TONE_MAPPING",[Gu]:"AGX_TONE_MAPPING",[Vu]:"NEUTRAL_TONE_MAPPING",[Hu]:"CUSTOM_TONE_MAPPING"};function zy(r,t,e,n,i,s){let a=new Bn(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new me;h.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new It([0,2,0,0,2,0],2));let d=new Wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new te(h,d),f=new ro(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,E=null,w=[],y=!1,b=performance.now();this.setSize=function(_,v){a.setSize(_,v),o!==null&&o.setSize(_,v),l!==null&&l.setSize(_,v);for(let S=0;S<w.length;S++){let T=w[S];T.setSize&&T.setSize(_,v)}},this.setEffects=function(_){w=_,y=w.length>0&&w[0].isRenderPass===!0;let v=a.width,S=a.height;w.length>0&&o===null&&(o=new Bn(v,S,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(v,S,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&w.some(C=>C.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Xi(v,S),s===!0&&(c.format=Ci,c.type=Zs)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let C=0;C<w.length;C++){let I=w[C];I.setSize&&I.setSize(v,S),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(_,v){if(g||_.toneMapping===Ri&&w.length===0)return!1;if(E=v,v!==null){let S=v.width,T=v.height;(a.width!==S||a.height!==T)&&this.setSize(S,T)}return y===!1&&_.setRenderTarget(a),m=_.toneMapping,_.toneMapping=Ri,!0},this.hasRenderPass=function(){return y},this.end=function(_){_.toneMapping=m,g=!0;let v=performance.now(),S=(v-b)/1e3;b=v;let T=a,C=o;for(let I=0;I<w.length;I++){let P=w[I];P.enabled!==!1&&(P.render(_,C,T,S),P.needsSwap!==!1&&(T=C,C=C===o?l:o))}if(p!==_.outputColorSpace||x!==_.toneMapping){p=_.outputColorSpace,x=_.toneMapping,d.defines={},ye.getTransfer(p)===Re&&(d.defines.SRGB_TRANSFER="");let I=ky[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,_.setRenderTarget(E),_.render(u,f),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Im=new Rn,Lm=new Xi(1,1),Pm=new Ha(1),Nm=new Pa,Dm=new Nl,Um=new Ba,cm=[],hm=[],um=new Float32Array(16),dm=new Float32Array(9),fm=new Float32Array(4);function Jr(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=cm[i];if(s===void 0&&(s=new Float32Array(i),cm[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function nn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function sn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Jc(r,t){let e=hm[t];e===void 0&&(e=new Int32Array(t),hm[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Oy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function By(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;r.uniform2fv(this.addr,t),sn(e,t)}}function Hy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;r.uniform3fv(this.addr,t),sn(e,t)}}function Gy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;r.uniform4fv(this.addr,t),sn(e,t)}}function Vy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;fm.set(n),r.uniformMatrix2fv(this.addr,!1,fm),sn(e,n)}}function Wy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;dm.set(n),r.uniformMatrix3fv(this.addr,!1,dm),sn(e,n)}}function qy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;um.set(n),r.uniformMatrix4fv(this.addr,!1,um),sn(e,n)}}function Xy(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Yy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;r.uniform2iv(this.addr,t),sn(e,t)}}function $y(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;r.uniform3iv(this.addr,t),sn(e,t)}}function Ky(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;r.uniform4iv(this.addr,t),sn(e,t)}}function Jy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Zy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;r.uniform2uiv(this.addr,t),sn(e,t)}}function jy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;r.uniform3uiv(this.addr,t),sn(e,t)}}function Qy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;r.uniform4uiv(this.addr,t),sn(e,t)}}function Zc(r){return r.version===0&&(r.compareFunction=td,r.needsUpdate=!0),r}function tb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Zc(Lm):s=Im,e.setTexture2D(t||s,i)}function eb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Dm,i)}function nb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Zc(Pm):s=Um,e.setTextureCube(t||s,i)}function ib(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Nm,i)}function sb(r){switch(r){case 5126:return Oy;case 35664:return By;case 35665:return Hy;case 35666:return Gy;case 35674:return Vy;case 35675:return Wy;case 35676:return qy;case 5124:case 35670:return Xy;case 35667:case 35671:return Yy;case 35668:case 35672:return $y;case 35669:case 35673:return Ky;case 5125:return Jy;case 36294:return Zy;case 36295:return jy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return nb;case 36289:case 36303:case 36311:case 36292:return ib}}function rb(r,t){r.uniform1fv(this.addr,t)}function ab(r,t){let e=Jr(t,this.size,2);r.uniform2fv(this.addr,e)}function ob(r,t){let e=Jr(t,this.size,3);r.uniform3fv(this.addr,e)}function lb(r,t){let e=Jr(t,this.size,4);r.uniform4fv(this.addr,e)}function cb(r,t){let e=Jr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function hb(r,t){let e=Jr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function ub(r,t){let e=Jr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function db(r,t){r.uniform1iv(this.addr,t)}function fb(r,t){r.uniform2iv(this.addr,t)}function pb(r,t){r.uniform3iv(this.addr,t)}function mb(r,t){r.uniform4iv(this.addr,t)}function gb(r,t){r.uniform1uiv(this.addr,t)}function xb(r,t){r.uniform2uiv(this.addr,t)}function vb(r,t){r.uniform3uiv(this.addr,t)}function yb(r,t){r.uniform4uiv(this.addr,t)}function bb(r,t,e){let n=this.cache,i=t.length,s=Jc(e,i);nn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Zc(Lm):a=Im;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,s[o])}function _b(r,t,e){let n=this.cache,i=t.length,s=Jc(e,i);nn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Dm,s[a])}function Mb(r,t,e){let n=this.cache,i=t.length,s=Jc(e,i);nn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Zc(Pm):a=Um;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,s[o])}function Sb(r,t,e){let n=this.cache,i=t.length,s=Jc(e,i);nn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Nm,s[a])}function wb(r){switch(r){case 5126:return rb;case 35664:return ab;case 35665:return ob;case 35666:return lb;case 35674:return cb;case 35675:return hb;case 35676:return ub;case 5124:case 35670:return db;case 35667:case 35671:return fb;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return xb;case 36295:return vb;case 36296:return yb;case 35678:case 36198:case 36298:case 36306:case 35682:return bb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return Mb;case 36289:case 36303:case 36311:case 36292:return Sb}}var dd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sb(e.type)}},fd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wb(e.type)}},pd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(t,e[o.id],n)}}},cd=/(\w+)(\])?(\[|\.)?/g;function pm(r,t){r.seq.push(t),r.map[t.id]=t}function Eb(r,t,e){let n=r.name,i=n.length;for(cd.lastIndex=0;;){let s=cd.exec(n),a=cd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){pm(e,c===void 0?new dd(o,r,t):new fd(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new pd(o),pm(e,d)),e=d}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Eb(o,l,this)}let i=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function mm(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Tb=37297,Ab=0;function Rb(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var gm=new Kt;function Cb(r){ye._getMatrix(gm,ye.workingColorSpace,r);let t=`mat3( ${gm.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(r)){case Ia:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function xm(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Rb(r.getShaderSource(t),o)}else return s}function Ib(r,t){let e=Cb(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lb={[ku]:"Linear",[zu]:"Reinhard",[Ou]:"Cineon",[Bu]:"ACESFilmic",[Gu]:"AgX",[Vu]:"Neutral",[Hu]:"Custom"};function Pb(r,t){let e=Lb[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qc=new D;function Nb(){ye.getLuminanceCoefficients(qc);let r=qc.x.toFixed(4),t=qc.y.toFixed(4),e=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Db(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function Ub(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fb(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function yo(r){return r!==""}function vm(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ym(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kb=/^[ \t]*#include +<([\w\d./]+)>/gm;function md(r){return r.replace(kb,zb)}function zb(r,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return md(e)}var Ob=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bm(r){return r.replace(Ob,Bb)}function Bb(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function _m(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Hb={[Ys]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function Gb(r){return Hb[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vb={[ms]:"ENVMAP_MODE_REFRACTION"};function Wb(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Vb[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qb={[Fu]:"ENVMAP_BLENDING_MULTIPLY",[Dp]:"ENVMAP_BLENDING_MIX",[Up]:"ENVMAP_BLENDING_ADD"};function Xb(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":qb[r.combine]||"ENVMAP_BLENDING_NONE"}function Yb(r,t,e,n){let i=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Gb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wb(e),d=Xb(e),u=Db(e),f=Ub(s),p=i.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(yo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(yo).join(`
`),g.length>0&&(g+=`
`)):(x=[_m(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),g=[_m(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?ue.tonemapping_pars_fragment:"",e.toneMapping!==Ri?Pb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Ib("linearToOutputTexel",e.outputColorSpace),Nb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yo).join(`
`)),a=md(a),a=vm(a,e),a=ym(a,e),o=md(o),o=vm(o,e),o=ym(o,e),a=bm(a),o=bm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=m+x+a,w=m+g+o,y=mm(i,i.VERTEX_SHADER,E),b=mm(i,i.FRAGMENT_SHADER,w);i.attachShader(p,y),i.attachShader(p,b),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function _(C){if(r.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",P=i.getShaderInfoLog(y)||"",N=i.getShaderInfoLog(b)||"",F=I.trim(),z=P.trim(),H=N.trim(),B=!0,$=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,y,b);else{let G=xm(i,y,"vertex"),j=xm(i,b,"fragment");Zt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+G+`
`+j)}else F!==""?Wt("WebGLProgram: Program Info Log:",F):(z===""||H==="")&&($=!1);$&&(C.diagnostics={runnable:B,programLog:F,vertexShader:{log:z,prefix:x},fragmentShader:{log:H,prefix:g}})}i.deleteShader(y),i.deleteShader(b),v=new $r(i,p),S=Fb(i,p)}let v;this.getUniforms=function(){return v===void 0&&_(this),v};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(p,Tb)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ab++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}var $b=0,gd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xd(t),e.set(t,n)),n}},xd=class{constructor(t){this.id=$b++,this.code=t,this.usedTimes=0}};function Kb(r){return r===xs||r===mo||r===go}function Jb(r,t,e,n,i,s){let a=new Na,o=new gd,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,T,C,I,P){let N=C.fog,F=I.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||z,H),$=u[v.type],G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&Wt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,at=j!==void 0?j.length:0,st=0;F.morphAttributes.position!==void 0&&(st=1),F.morphAttributes.normal!==void 0&&(st=2),F.morphAttributes.color!==void 0&&(st=3);let Ft,X,ft,At;if($){let St=Li[$];Ft=St.vertexShader,X=St.fragmentShader}else{Ft=v.vertexShader,X=v.fragmentShader;let St=o.getVertexShaderStage(v),ce=o.getFragmentShaderStage(v);o.update(v,St,ce),ft=St.id,At=ce.id}let Bt=r.getRenderTarget(),vt=r.state.buffers.depth.getReversed(),Ht=I.isInstancedMesh===!0,Ae=I.isBatchedMesh===!0,Gt=!!v.map,se=!!v.matcap,zt=!!B,tt=zt&&B.isPMREMTexture===!0,ht=!!v.aoMap,rt=!!v.lightMap,_t=!!v.bumpMap&&v.wireframe===!1,ot=!!v.normalMap,Xt=!!v.displacementMap,Ct=!!v.emissiveMap,Yt=!!v.metalnessMap,$t=!!v.roughnessMap,le=v.anisotropy>0,O=v.clearcoat>0,Ze=v.diffuseRoughness>0,ge=v.dispersion>0,De=v.retroreflectivity>0,ut=v.iridescence>0,Xe=v.sheen>0,Jt=v.transmission>0,ee=le&&!!v.anisotropyMap,L=O&&!!v.clearcoatMap,A=O&&!!v.clearcoatNormalMap,V=O&&!!v.clearcoatRoughnessMap,et=Ze&&!!v.diffuseRoughnessMap,Q=ut&&!!v.iridescenceMap,dt=ut&&!!v.iridescenceThicknessMap,mt=Xe&&!!v.sheenColorMap,J=Xe&&!!v.sheenRoughnessMap,Z=!!v.specularMap,pt=!!v.specularColorMap,Lt=!!v.specularIntensityMap,U=Jt&&!!v.transmissionMap,K=Jt&&!!v.thicknessMap,nt=!!v.gradientMap,lt=!!v.alphaMap,yt=v.alphaTest>0,Mt=!!v.alphaHash,jt=!!v.extensions,it=Ri;v.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(it=r.toneMapping);let ae=tt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ot={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:Ft,fragmentShader:X,defines:v.defines,customVertexShaderID:ft,customFragmentShaderID:At,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:Ae,batchingColor:Ae&&I._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&I.instanceColor!==null,instancingMorph:Ht&&I.morphTexture!==null,outputColorSpace:Bt===null?r.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Gt,matcap:se,envMap:zt,envMapMode:zt&&B.mapping,envMapPMREM:tt,envMapMaxLod:tt?ae.length-1:null,envMapSize:tt?ae[0].width:null,aoMap:ht,lightMap:rt,bumpMap:_t,normalMap:ot,displacementMap:Xt,emissiveMap:Ct,normalMapObjectSpace:ot&&v.normalMapType===Op,normalMapTangentSpace:ot&&v.normalMapType===Gc,packedNormalMap:ot&&v.normalMapType===Gc&&Kb(v.normalMap.format),metalnessMap:Yt,roughnessMap:$t,anisotropy:le,anisotropyMap:ee,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:V,diffuseRoughness:Ze,diffuseRoughnessMap:et,dispersion:ge,retroreflection:De,iridescence:ut,iridescenceMap:Q,iridescenceThicknessMap:dt,sheen:Xe,sheenColorMap:mt,sheenRoughnessMap:J,specularMap:Z,specularColorMap:pt,specularIntensityMap:Lt,transmission:Jt,transmissionMap:U,thicknessMap:K,gradientMap:nt,opaque:v.transparent===!1&&v.blending===Xr&&v.alphaToCoverage===!1,alphaMap:lt,alphaTest:yt,alphaHash:Mt,combine:v.combine,mapUv:Gt&&f(v.map.channel),aoMapUv:ht&&f(v.aoMap.channel),lightMapUv:rt&&f(v.lightMap.channel),bumpMapUv:_t&&f(v.bumpMap.channel),normalMapUv:ot&&f(v.normalMap.channel),displacementMapUv:Xt&&f(v.displacementMap.channel),emissiveMapUv:Ct&&f(v.emissiveMap.channel),metalnessMapUv:Yt&&f(v.metalnessMap.channel),roughnessMapUv:$t&&f(v.roughnessMap.channel),anisotropyMapUv:ee&&f(v.anisotropyMap.channel),clearcoatMapUv:L&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(v.sheenRoughnessMap.channel),specularMapUv:Z&&f(v.specularMap.channel),specularColorMapUv:pt&&f(v.specularColorMap.channel),specularIntensityMapUv:Lt&&f(v.specularIntensityMap.channel),transmissionMapUv:U&&f(v.transmissionMap.channel),thicknessMapUv:K&&f(v.thicknessMap.channel),alphaMapUv:lt&&f(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ot||le),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Gt||lt),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&ot===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:st,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(St=>St.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&T.length>0,shadowMapType:r.shadowMap.type,toneMapping:it,decodeVideoTexture:Gt&&v.map.isVideoTexture===!0&&ye.getTransfer(v.map.colorSpace)===Re,decodeVideoTextureEmissive:Ct&&v.emissiveMap.isVideoTexture===!0&&ye.getTransfer(v.emissiveMap.colorSpace)===Re,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===mn,flipSided:v.side===Ke,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:jt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&v.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)S.push(T),S.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(g(S,v),m(S,v)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function E(v){let S=u[v.type],T;if(S){let C=Li[S];T=nm.clone(C.uniforms)}else T=v.uniforms;return T}function w(v,S){let T=h.get(S);return T!==void 0?++T.usedTimes:(T=new Yb(r,S,v,i),c.push(T),h.set(S,T)),T}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function _(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:E,acquireProgram:w,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:_}}function Zb(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function jb(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Mm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Sm(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,g,m){let E=r[t];return E===void 0?(E={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},r[t]=E):(E.id=u.id,E.object=u,E.geometry=f,E.material=p,E.materialVariant=a(u),E.groupOrder=x,E.renderOrder=u.renderOrder,E.z=g,E.group=m),t++,E}function l(u,f,p,x,g,m,E){E.reversedDepth===!0&&(g=-g);let w=o(u,f,p,x,g,m);p.transmission>0?n.push(w):p.transparent===!0?i.push(w):e.push(w)}function c(u,f,p,x,g,m){let E=o(u,f,p,x,g,m);p.transmission>0?n.unshift(E):p.transparent===!0?i.unshift(E):e.unshift(E)}function h(u,f){e.length>1&&e.sort(u||jb),n.length>1&&n.sort(f||Mm),i.length>1&&i.sort(f||Mm)}function d(){for(let u=t,f=r.length;u<f;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:h}}function Qb(){let r=new WeakMap;function t(n,i){let s=r.get(n),a;return s===void 0?(a=new Sm,r.set(n,[a])):i>=s.length?(a=new Sm,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function t1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Vt};break;case"SpotLight":e={position:new D,direction:new D,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function e1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var n1=0;function i1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function s1(r){let t=new t1,e=e1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new D,s=new Dt,a=new Dt;function o(c){let h=0,d=0,u=0,f=0,p=0,x=0,g=0,m=0,E=0,w=0,y=0,b=0,_=0,v=0,S=0,T=0;c.sort(i1);for(let I=0,P=c.length;I<P;I++){let N=c[I],F=N.color,z=N.intensity,H=N.distance,B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===xs?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=F.r*z,d+=F.g*z,u+=F.b*z;else if(N.isSunLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,j=e.get(N);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=B;let at=G.getViewportCount();for(let st=0;st<at;st++)n.sunShadowMatrix[x+st]=G.getMatrix(st),n.sunShadowCascade[x+st]=G._cascadeData[st];x+=at,p++}n.sun[f]=$,f++}else if(N.isDirectionalLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,j=e.get(N);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=N.shadow.matrix,b++}n.directional[g]=$,g++}else if(N.isSpotLight){let $=t.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(F).multiplyScalar(z),$.distance=H,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[E]=$;let G=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,G.updateMatrices(N),N.castShadow&&T++),n.spotLightMatrix[E]=G.matrix,N.castShadow){let j=e.get(N);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,n.spotShadow[E]=j,n.spotShadowMap[E]=B,v++}E++}else if(N.isRectAreaLight){let $=t.get(N);$.color.copy(F).multiplyScalar(z),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=$,w++}else if(N.isPointLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let G=N.shadow,j=e.get(N);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,j.shadowCameraNear=G.camera.near,j.shadowCameraFar=G.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=N.shadow.matrix,_++}n.point[m]=$,m++}else if(N.isHemisphereLight){let $=t.get(N);$.skyColor.copy(N.color).multiplyScalar(z),$.groundColor.copy(N.groundColor).multiplyScalar(z),n.hemi[y]=$,y++}}w>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==E||C.rectAreaLength!==w||C.hemiLength!==y||C.numSunShadows!==p||C.numDirectionalShadows!==b||C.numPointShadows!==_||C.numSpotShadows!==v||C.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=E,n.rectArea.length=w,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,C.sunLength=f,C.directionalLength=g,C.pointLength=m,C.spotLength=E,C.rectAreaLength=w,C.hemiLength=y,C.numSunShadows=p,C.numDirectionalShadows=b,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=S,n.version=n1++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let E=0,w=c.length;E<w;E++){let y=c[E];if(y.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),u++}else if(y.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function wm(r){let t=new s1(r),e=[],n=[],i=[];function s(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function r1(r){let t=new WeakMap;function e(i,s=0){let a=t.get(i),o;return a===void 0?(o=new wm(r),t.set(i,[o])):s>=a.length?(o=new wm(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var a1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],c1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Em=new Dt,vo=new D,hd=new D;function h1(r,t,e){let n=new Ti,i=new ct,s=new ct,a=new pe,o=new ql,l=new Xl,c={},h=e.maxTextureSize,d={[Ai]:Ke,[Ke]:Ai,[mn]:mn},u=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:a1,fragmentShader:o1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new me;p.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new te(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let m=this.type;this.render=function(_,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===mp&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let T=r.getRenderTarget(),C=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),P=r.state;P.setBlending($s),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=m!==this.type;N&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(z=>z.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,z=_.length;F<z;F++){let H=_[F],B=H.shadow;if(B===void 0){Wt("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let $=B.getFrameExtents();i.multiply($),s.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/$.x),i.x=s.x*$.x,B.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/$.y),i.y=s.y*$.y,B.mapSize.y=s.y));let G=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===qr){if(H.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Bn(i.x,i.y,{format:xs,type:Wn,minFilter:$e,magFilter:$e,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new Xi(i.x,i.y,Un),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=wi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=qe,B.map.depthTexture.magFilter=qe}else H.isPointLight?(B.map=new bo(i.x),B.map.depthTexture=new Ha(i.x,gi)):(B.map=new Bn(i.x,i.y),B.map.depthTexture=new Xi(i.x,i.y,gi)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=wi,this.type===Ys?(B.map.depthTexture.compareFunction=G?Qu:ju,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=qe,B.map.depthTexture.magFilter=qe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let j=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,S);let at=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let st=0;st<j;st++){let Ft=B.getCamera(st);if(H.isPointLight){let X=B.camera,ft=B.matrix,At=H.distance||X.far;At!==X.far&&(X.far=At,X.updateProjectionMatrix()),vo.setFromMatrixPosition(H.matrixWorld),X.position.copy(vo),hd.copy(X.position),hd.add(l1[st]),X.up.copy(c1[st]),X.lookAt(hd),X.updateMatrixWorld(),ft.makeTranslation(-vo.x,-vo.y,-vo.z),Em.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Em,X.coordinateSystem,X.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,st),r.clear();else{st===0&&(r.setRenderTarget(B.map),r.clear());let X=B.getViewport(st);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),P.viewport(a)}n=B.getFrustum(st),y(v,S,Ft,H,at,this.type)}B.isPointLightShadow!==!0&&this.type===qr&&E(B,S),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(T,C,I)};function E(_,v){let S=t.update(x);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new Bn(i.x,i.y,{format:xs,type:Wn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,r.setRenderTarget(_.mapPass),r.clear(),r.renderBufferDirect(v,null,S,u,x,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,r.setRenderTarget(_.map),r.clear(),r.renderBufferDirect(v,null,S,f,x,null)}function w(_,v,S,T){let C=null,I=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)C=I;else if(C=S.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=C.uuid,N=v.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let z=F[N];z===void 0&&(z=C.clone(),F[N]=z,v.addEventListener("dispose",b)),C=z}if(C.visible=v.visible,C.wireframe=v.wireframe,T===qr?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=r.properties.get(C);P.light=S}return C}function y(_,v,S,T,C,I){if(_.visible===!1)return;if(_.layers.test(C)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&I===qr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);let F=t.update(_),z=_.material;if(Array.isArray(z)){let H=F.groups;for(let B=0,$=H.length;B<$;B++){let G=H[B],j=z[G.materialIndex];if(j&&j.visible){let at=w(_,j,T,I);_.onBeforeShadow(r,_,v,S,F,at,G),r.renderBufferDirect(S,null,F,at,_,G),_.onAfterShadow(r,_,v,S,F,at,G)}}}else if(z.visible){let H=w(_,z,T,I);_.onBeforeShadow(r,_,v,S,F,H,null),r.renderBufferDirect(S,null,F,H,_,null),_.onAfterShadow(r,_,v,S,F,H,null)}}let N=_.children;for(let F=0,z=N.length;F<z;F++)y(N[F],v,S,T,C,I)}function b(_){_.target.removeEventListener("dispose",b);for(let S in c){let T=c[S],C=_.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function u1(r,t){function e(){let U=!1,K=new pe,nt=null,lt=new pe(0,0,0,0);return{setMask:function(yt){nt!==yt&&!U&&(r.colorMask(yt,yt,yt,yt),nt=yt)},setLocked:function(yt){U=yt},setClear:function(yt,Mt,jt,it,ae){ae===!0&&(yt*=it,Mt*=it,jt*=it),K.set(yt,Mt,jt,it),lt.equals(K)===!1&&(r.clearColor(yt,Mt,jt,it),lt.copy(K))},reset:function(){U=!1,nt=null,lt.set(-1,0,0,0)}}}function n(){let U=!1,K=!1,nt=null,lt=null,yt=null;return{setReversed:function(Mt){if(K!==Mt){let jt=t.get("EXT_clip_control");Mt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),K=Mt;let it=yt;yt=null,this.setClear(it)}},getReversed:function(){return K},setTest:function(Mt){Mt?vt(r.DEPTH_TEST):Ht(r.DEPTH_TEST)},setMask:function(Mt){nt!==Mt&&!U&&(r.depthMask(Mt),nt=Mt)},setFunc:function(Mt){if(K&&(Mt=Jp[Mt]),lt!==Mt){switch(Mt){case _l:r.depthFunc(r.NEVER);break;case Ml:r.depthFunc(r.ALWAYS);break;case Sl:r.depthFunc(r.LESS);break;case Nr:r.depthFunc(r.LEQUAL);break;case wl:r.depthFunc(r.EQUAL);break;case El:r.depthFunc(r.GEQUAL);break;case Tl:r.depthFunc(r.GREATER);break;case Al:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}lt=Mt}},setLocked:function(Mt){U=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,K&&(Mt=1-Mt),r.clearDepth(Mt))},reset:function(){U=!1,nt=null,lt=null,yt=null,K=!1}}}function i(){let U=!1,K=null,nt=null,lt=null,yt=null,Mt=null,jt=null,it=null,ae=null;return{setTest:function(Ot){U||(Ot?vt(r.STENCIL_TEST):Ht(r.STENCIL_TEST))},setMask:function(Ot){K!==Ot&&!U&&(r.stencilMask(Ot),K=Ot)},setFunc:function(Ot,St,ce){(nt!==Ot||lt!==St||yt!==ce)&&(r.stencilFunc(Ot,St,ce),nt=Ot,lt=St,yt=ce)},setOp:function(Ot,St,ce){(Mt!==Ot||jt!==St||it!==ce)&&(r.stencilOp(Ot,St,ce),Mt=Ot,jt=St,it=ce)},setLocked:function(Ot){U=Ot},setClear:function(Ot){ae!==Ot&&(r.clearStencil(Ot),ae=Ot)},reset:function(){U=!1,K=null,nt=null,lt=null,yt=null,Mt=null,jt=null,it=null,ae=null}}}let s=new e,a=new n,o=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,E=null,w=null,y=null,b=null,_=null,v=null,S=new Vt(0,0,0),T=0,C=!1,I=null,P=null,N=null,F=null,z=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=$>=2);let j=null,at={},st=r.getParameter(r.SCISSOR_BOX),Ft=r.getParameter(r.VIEWPORT),X=new pe().fromArray(st),ft=new pe().fromArray(Ft);function At(U,K,nt,lt){let yt=new Uint8Array(4),Mt=r.createTexture();r.bindTexture(U,Mt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let jt=0;jt<nt;jt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(K,0,r.RGBA,1,1,lt,0,r.RGBA,r.UNSIGNED_BYTE,yt):r.texImage2D(K+jt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,yt);return Mt}let Bt={};Bt[r.TEXTURE_2D]=At(r.TEXTURE_2D,r.TEXTURE_2D,1),Bt[r.TEXTURE_CUBE_MAP]=At(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[r.TEXTURE_2D_ARRAY]=At(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Bt[r.TEXTURE_3D]=At(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(r.DEPTH_TEST),a.setFunc(Nr),ot(!1),Xt(Lu),vt(r.CULL_FACE),rt($s);function vt(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function Ht(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Ae(U,K){return U===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===K&&u[r.READ_FRAMEBUFFER]===K?!1:(r.bindFramebuffer(r.FRAMEBUFFER,K),u[r.DRAW_FRAMEBUFFER]=K,u[r.READ_FRAMEBUFFER]=K,!0):u[U]===K?!1:(r.bindFramebuffer(U,K),u[U]=K,!0)}function Gt(U){return U===r.FRAMEBUFFER&&(U=r.DRAW_FRAMEBUFFER),u[U]||null}function se(U,K){let nt=p,lt=!1;if(U){nt=f.get(K),nt===void 0&&(nt=[],f.set(K,nt));let yt=U.textures;if(nt.length!==yt.length||nt[0]!==r.COLOR_ATTACHMENT0){for(let Mt=0,jt=yt.length;Mt<jt;Mt++)nt[Mt]=r.COLOR_ATTACHMENT0+Mt;nt.length=yt.length,lt=!0}}else nt[0]!==r.BACK&&(nt[0]=r.BACK,lt=!0);lt&&r.drawBuffers(nt)}function zt(U){return x!==U?(r.useProgram(U),x=U,!0):!1}let tt={[Ks]:r.FUNC_ADD,[xp]:r.FUNC_SUBTRACT,[vp]:r.FUNC_REVERSE_SUBTRACT};tt[yp]=r.MIN,tt[bp]=r.MAX;let ht={[_p]:r.ZERO,[Mp]:r.ONE,[Sp]:r.SRC_COLOR,[Du]:r.SRC_ALPHA,[Cp]:r.SRC_ALPHA_SATURATE,[Ap]:r.DST_COLOR,[Ep]:r.DST_ALPHA,[wp]:r.ONE_MINUS_SRC_COLOR,[Uu]:r.ONE_MINUS_SRC_ALPHA,[Rp]:r.ONE_MINUS_DST_COLOR,[Tp]:r.ONE_MINUS_DST_ALPHA,[Ip]:r.CONSTANT_COLOR,[Lp]:r.ONE_MINUS_CONSTANT_COLOR,[Pp]:r.CONSTANT_ALPHA,[Np]:r.ONE_MINUS_CONSTANT_ALPHA};function rt(U,K,nt,lt,yt,Mt,jt,it,ae,Ot){if(U===$s){g===!0&&(Ht(r.BLEND),g=!1);return}if(g===!1&&(vt(r.BLEND),g=!0),U!==gp){if(U!==m||Ot!==C){if((E!==Ks||b!==Ks)&&(r.blendEquation(r.FUNC_ADD),E=Ks,b=Ks),Ot)switch(U){case Xr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case oo:r.blendFunc(r.ONE,r.ONE);break;case Pu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Nu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Zt("WebGLState: Invalid blending: ",U);break}else switch(U){case Xr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case oo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Pu:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",U);break}w=null,y=null,_=null,v=null,S.set(0,0,0),T=0,m=U,C=Ot}return}yt=yt||K,Mt=Mt||nt,jt=jt||lt,(K!==E||yt!==b)&&(r.blendEquationSeparate(tt[K],tt[yt]),E=K,b=yt),(nt!==w||lt!==y||Mt!==_||jt!==v)&&(r.blendFuncSeparate(ht[nt],ht[lt],ht[Mt],ht[jt]),w=nt,y=lt,_=Mt,v=jt),(it.equals(S)===!1||ae!==T)&&(r.blendColor(it.r,it.g,it.b,ae),S.copy(it),T=ae),m=U,C=!1}function _t(U,K){U.side===mn?Ht(r.CULL_FACE):vt(r.CULL_FACE);let nt=U.side===Ke;K&&(nt=!nt),ot(nt),U.blending===Xr&&U.transparent===!1?rt($s):rt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let lt=U.stencilWrite;o.setTest(lt),lt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?vt(r.SAMPLE_ALPHA_TO_COVERAGE):Ht(r.SAMPLE_ALPHA_TO_COVERAGE)}function ot(U){I!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),I=U)}function Xt(U){U!==fp?(vt(r.CULL_FACE),U!==P&&(U===Lu?r.cullFace(r.BACK):U===pp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ht(r.CULL_FACE),P=U}function Ct(U){U!==N&&(B&&r.lineWidth(U),N=U)}function Yt(U,K,nt){U?(vt(r.POLYGON_OFFSET_FILL),(F!==K||z!==nt)&&(F=K,z=nt,a.getReversed()&&(K=-K,nt=-nt),r.polygonOffset(K,nt))):Ht(r.POLYGON_OFFSET_FILL)}function $t(U){U?vt(r.SCISSOR_TEST):Ht(r.SCISSOR_TEST)}function le(U){U===void 0&&(U=r.TEXTURE0+H-1),j!==U&&(r.activeTexture(U),j=U)}function O(U,K,nt){nt===void 0&&(j===null?nt=r.TEXTURE0+H-1:nt=j);let lt=at[nt];lt===void 0&&(lt={type:void 0,texture:void 0},at[nt]=lt),(lt.type!==U||lt.texture!==K)&&(j!==nt&&(r.activeTexture(nt),j=nt),r.bindTexture(U,K||Bt[U]),lt.type=U,lt.texture=K)}function Ze(){let U=at[j];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ge(){try{r.compressedTexImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function De(){try{r.compressedTexImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function ut(){try{r.texSubImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Xe(){try{r.texSubImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Jt(){try{r.compressedTexSubImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function ee(){try{r.compressedTexSubImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function L(){try{r.texStorage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function A(){try{r.texStorage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function V(){try{r.texImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function et(){try{r.texImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Q(U){return d[U]!==void 0?d[U]:r.getParameter(U)}function dt(U,K){d[U]!==K&&(r.pixelStorei(U,K),d[U]=K)}function mt(U){X.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),X.copy(U))}function J(U){ft.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),ft.copy(U))}function Z(U,K){let nt=c.get(K);nt===void 0&&(nt=new WeakMap,c.set(K,nt));let lt=nt.get(U);lt===void 0&&(lt=r.getUniformBlockIndex(K,U.name),r.uniformBlockBinding(K,lt,lt),nt.set(U,lt))}function pt(U,K,nt){let yt=c.get(K).get(U);l[yt]!==nt&&(r.bindBufferBase(r.UNIFORM_BUFFER,yt,nt),l[yt]=nt)}function Lt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,at={},u={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,E=null,w=null,y=null,b=null,_=null,v=null,S=new Vt(0,0,0),T=0,C=!1,I=null,P=null,N=null,F=null,z=null,X.set(0,0,r.canvas.width,r.canvas.height),ft.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:vt,disable:Ht,bindFramebuffer:Ae,getBoundFramebuffer:Gt,drawBuffers:se,useProgram:zt,setBlending:rt,setMaterial:_t,setFlipSided:ot,setCullFace:Xt,setLineWidth:Ct,setPolygonOffset:Yt,setScissorTest:$t,activeTexture:le,bindTexture:O,unbindTexture:Ze,compressedTexImage2D:ge,compressedTexImage3D:De,texImage2D:V,texImage3D:et,pixelStorei:dt,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:pt,texStorage2D:L,texStorage3D:A,texSubImage2D:ut,texSubImage3D:Xe,compressedTexSubImage2D:Jt,compressedTexSubImage3D:ee,scissor:mt,viewport:J,reset:Lt}}function d1(r,t,e,n,i,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,A){return g?new OffscreenCanvas(L,A):La("canvas")}function E(L,A,V){let et=1,Q=ee(L);if((Q.width>V||Q.height>V)&&(et=V/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let dt=Math.floor(et*Q.width),mt=Math.floor(et*Q.height);u===void 0&&(u=m(dt,mt));let J=A?m(dt,mt):u;return J.width=dt,J.height=mt,J.getContext("2d").drawImage(L,0,0,dt,mt),Wt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+dt+"x"+mt+")."),J}else return"data"in L&&Wt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function w(L){return L.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function y(L){r.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(L,A,V,et,Q,dt=!1){if(L!==null){if(r[L]!==void 0)return r[L];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let mt;et&&(mt=t.get("EXT_texture_norm16"),mt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=A;if(A===r.RED&&(V===r.FLOAT&&(J=r.R32F),V===r.HALF_FLOAT&&(J=r.R16F),V===r.UNSIGNED_BYTE&&(J=r.R8),V===r.UNSIGNED_SHORT&&mt&&(J=mt.R16_EXT),V===r.SHORT&&mt&&(J=mt.R16_SNORM_EXT)),A===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.R8UI),V===r.UNSIGNED_SHORT&&(J=r.R16UI),V===r.UNSIGNED_INT&&(J=r.R32UI),V===r.BYTE&&(J=r.R8I),V===r.SHORT&&(J=r.R16I),V===r.INT&&(J=r.R32I)),A===r.RG&&(V===r.FLOAT&&(J=r.RG32F),V===r.HALF_FLOAT&&(J=r.RG16F),V===r.UNSIGNED_BYTE&&(J=r.RG8),V===r.UNSIGNED_SHORT&&mt&&(J=mt.RG16_EXT),V===r.SHORT&&mt&&(J=mt.RG16_SNORM_EXT)),A===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RG8UI),V===r.UNSIGNED_SHORT&&(J=r.RG16UI),V===r.UNSIGNED_INT&&(J=r.RG32UI),V===r.BYTE&&(J=r.RG8I),V===r.SHORT&&(J=r.RG16I),V===r.INT&&(J=r.RG32I)),A===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RGB8UI),V===r.UNSIGNED_SHORT&&(J=r.RGB16UI),V===r.UNSIGNED_INT&&(J=r.RGB32UI),V===r.BYTE&&(J=r.RGB8I),V===r.SHORT&&(J=r.RGB16I),V===r.INT&&(J=r.RGB32I)),A===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),V===r.UNSIGNED_INT&&(J=r.RGBA32UI),V===r.BYTE&&(J=r.RGBA8I),V===r.SHORT&&(J=r.RGBA16I),V===r.INT&&(J=r.RGBA32I)),A===r.RGB&&(V===r.UNSIGNED_SHORT&&mt&&(J=mt.RGB16_EXT),V===r.SHORT&&mt&&(J=mt.RGB16_SNORM_EXT),V===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),A===r.RGBA){let Z=dt?Ia:ye.getTransfer(Q);V===r.FLOAT&&(J=r.RGBA32F),V===r.HALF_FLOAT&&(J=r.RGBA16F),V===r.UNSIGNED_BYTE&&(J=Z===Re?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT&&mt&&(J=mt.RGBA16_EXT),V===r.SHORT&&mt&&(J=mt.RGBA16_SNORM_EXT),V===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(L,A){let V;return L?A===null||A===gi||A===Zs?V=r.DEPTH24_STENCIL8:A===Un?V=r.DEPTH32F_STENCIL8:A===Yr&&(V=r.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===gi||A===Zs?V=r.DEPTH_COMPONENT24:A===Un?V=r.DEPTH_COMPONENT32F:A===Yr&&(V=r.DEPTH_COMPONENT16),V}function S(L,A){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==qe&&L.minFilter!==$e?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function T(L){let A=new WeakRef(L);n.get(L).__ref=A,p.add(A),x.register(L,A,A)}function C(L){let A=n.get(L).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function I(L){N(L.target)}function P(L){F(L.target)}function N(L){L.removeEventListener("dispose",I),C(L),H(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function F(L){L.removeEventListener("dispose",P),C(L),$(L)}function z(){for(let L of p){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?F(A):N(A))}p.clear(),d.clear()}function H(L){let A=n.get(L);if(A.__webglInit===void 0)return;let V=L.source,et=f.get(V);if(et){let Q=et[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(L),Object.keys(et).length===0&&f.delete(V)}n.remove(L)}function B(L){let A=n.get(L);r.deleteTexture(A.__webglTexture);let V=L.source,et=f.get(V);delete et[A.__cacheKey],a.memory.textures--}function $(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let V=L.depthTexture;if(V&&V.renderTarget===L&&N(V),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(A.__webglFramebuffer[Q]))for(let dt=0;dt<A.__webglFramebuffer[Q].length;dt++)r.deleteFramebuffer(A.__webglFramebuffer[Q][dt]);else r.deleteFramebuffer(A.__webglFramebuffer[Q]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[Q])}else{if(Array.isArray(A.__webglFramebuffer))for(let Q=0;Q<A.__webglFramebuffer.length;Q++)r.deleteFramebuffer(A.__webglFramebuffer[Q]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Q=0;Q<A.__webglColorRenderbuffer.length;Q++)A.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[Q]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let et=L.textures;for(let Q=0,dt=et.length;Q<dt;Q++){let mt=n.get(et[Q]);mt.__webglTexture&&(r.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(L)}let G=0;function j(){G=0}function at(){return G}function st(L){G=L}function Ft(){let L=G;return L>=i.maxTextures&&Wt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,L}function X(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ft(L,A){let V=n.get(L);if(L.isVideoTexture&&Xe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){let et=L.image;if(et===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(V,L,A);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+A)}function At(L,A){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){rt(V,L,A);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+A)}function Bt(L,A){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){rt(V,L,A);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+A)}function vt(L,A){let V=n.get(L);if(L.version>0&&V.__version!==L.version){_t(V,L,A);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+A)}let Ht={[ls]:r.REPEAT,[Zn]:r.CLAMP_TO_EDGE,[Rl]:r.MIRRORED_REPEAT},Ae={[qe]:r.NEAREST,[rc]:r.NEAREST_MIPMAP_NEAREST,[qu]:r.NEAREST_MIPMAP_LINEAR,[$e]:r.LINEAR,[kp]:r.LINEAR_MIPMAP_NEAREST,[Js]:r.LINEAR_MIPMAP_LINEAR},Gt={[Hp]:r.NEVER,[td]:r.ALWAYS,[Gp]:r.LESS,[ju]:r.LEQUAL,[Vp]:r.EQUAL,[Qu]:r.GEQUAL,[Wp]:r.GREATER,[qp]:r.NOTEQUAL};function se(L,A){let V=A.magFilter,et=A.minFilter;if(A.type===Un&&A.format!==wi&&A.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((V!==qe||et!==qe&&et!==rc)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=qe,et=et!==qe&&et!==$e&&A.mipmaps.length>0?rc:qe),r.texParameteri(L,r.TEXTURE_WRAP_S,Ht[A.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,Ht[A.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,Ht[A.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,Ae[V]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,Ae[et]),A.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,Gt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===qe||A.minFilter!==qu&&A.minFilter!==Js||A.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function zt(L,A){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",I),T(A));let et=A.source,Q=f.get(et);Q===void 0&&(Q={},f.set(et,Q));let dt=X(A);if(dt!==L.__cacheKey){Q[dt]===void 0&&(Q[dt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[dt].usedTimes++;let mt=Q[L.__cacheKey];mt!==void 0&&(Q[L.__cacheKey].usedTimes--,mt.usedTimes===0&&B(A)),L.__cacheKey=dt,L.__webglTexture=Q[dt].texture}return V}function tt(L,A,V){return Math.floor(Math.floor(L/V)/A)}function ht(L,A,V,et){let dt=L.updateRanges;if(dt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,A.width,A.height,V,et,A.data);else{dt.sort((Lt,U)=>Lt.start-U.start);let mt=0;for(let Lt=1;Lt<dt.length;Lt++){let U=dt[mt],K=dt[Lt],nt=U.start+U.count,lt=tt(K.start,A.width,4),yt=tt(U.start,A.width,4);K.start<=nt+1&&lt===yt&&tt(K.start+K.count-1,A.width,4)===lt?U.count=Math.max(U.count,K.start+K.count-U.start):(++mt,dt[mt]=K)}dt.length=mt+1;let J=e.getParameter(r.UNPACK_ROW_LENGTH),Z=e.getParameter(r.UNPACK_SKIP_PIXELS),pt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,A.width);for(let Lt=0,U=dt.length;Lt<U;Lt++){let K=dt[Lt],nt=Math.floor(K.start/4),lt=Math.ceil(K.count/4),yt=nt%A.width,Mt=Math.floor(nt/A.width),jt=lt,it=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(r.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(r.TEXTURE_2D,0,yt,Mt,jt,it,V,et,A.data)}L.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,J),e.pixelStorei(r.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(r.UNPACK_SKIP_ROWS,pt)}}function rt(L,A,V){let et=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(et=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(et=r.TEXTURE_3D);let Q=zt(L,A),dt=A.source;e.bindTexture(et,L.__webglTexture,r.TEXTURE0+V);let mt=n.get(dt);if(dt.version!==mt.__version||Q===!0){if(e.activeTexture(r.TEXTURE0+V),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let it=ye.getPrimaries(ye.workingColorSpace),ae=A.colorSpace===Zi?null:ye.getPrimaries(A.colorSpace),Ot=A.colorSpace===Zi||it===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment);let Z=E(A.image,!1,i.maxTextureSize);Z=Jt(A,Z);let pt=s.convert(A.format,A.colorSpace),Lt=s.convert(A.type),U=_(A.internalFormat,pt,Lt,A.normalized,A.colorSpace,A.isVideoTexture);se(et,A);let K,nt=A.mipmaps,lt=A.isVideoTexture!==!0,yt=mt.__version===void 0||Q===!0,Mt=dt.dataReady,jt=S(A,Z);if(A.isDepthTexture)U=v(A.format===Ci,A.type),yt&&(lt?e.texStorage2D(r.TEXTURE_2D,1,U,Z.width,Z.height):e.texImage2D(r.TEXTURE_2D,0,U,Z.width,Z.height,0,pt,Lt,null));else if(A.isDataTexture)if(nt.length>0){lt&&yt&&e.texStorage2D(r.TEXTURE_2D,jt,U,nt[0].width,nt[0].height);for(let it=0,ae=nt.length;it<ae;it++)K=nt[it],lt?Mt&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,K.width,K.height,pt,Lt,K.data):e.texImage2D(r.TEXTURE_2D,it,U,K.width,K.height,0,pt,Lt,K.data);A.generateMipmaps=!1}else lt?(yt&&e.texStorage2D(r.TEXTURE_2D,jt,U,Z.width,Z.height),Mt&&ht(A,Z,pt,Lt)):e.texImage2D(r.TEXTURE_2D,0,U,Z.width,Z.height,0,pt,Lt,Z.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){lt&&yt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,jt,U,nt[0].width,nt[0].height,Z.depth);for(let it=0,ae=nt.length;it<ae;it++)if(K=nt[it],A.format!==In)if(pt!==null)if(lt){if(Mt)if(A.layerUpdates.size>0){let Ot=ld(K.width,K.height,A.format,A.type);for(let St of A.layerUpdates){let ce=K.data.subarray(St*Ot/K.data.BYTES_PER_ELEMENT,(St+1)*Ot/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,St,K.width,K.height,1,pt,ce)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,K.width,K.height,Z.depth,pt,K.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,it,U,K.width,K.height,Z.depth,0,K.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Mt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,K.width,K.height,Z.depth,pt,Lt,K.data):e.texImage3D(r.TEXTURE_2D_ARRAY,it,U,K.width,K.height,Z.depth,0,pt,Lt,K.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{lt&&yt&&e.texStorage2D(r.TEXTURE_2D,jt,U,nt[0].width,nt[0].height);for(let it=0,ae=nt.length;it<ae;it++)K=nt[it],A.format!==In?pt!==null?lt?Mt&&e.compressedTexSubImage2D(r.TEXTURE_2D,it,0,0,K.width,K.height,pt,K.data):e.compressedTexImage2D(r.TEXTURE_2D,it,U,K.width,K.height,0,K.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Mt&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,K.width,K.height,pt,Lt,K.data):e.texImage2D(r.TEXTURE_2D,it,U,K.width,K.height,0,pt,Lt,K.data)}else if(A.isDataArrayTexture)if(lt){if(yt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,jt,U,Z.width,Z.height,Z.depth),Mt)if(A.layerUpdates.size>0){let it=ld(Z.width,Z.height,A.format,A.type);for(let ae of A.layerUpdates){let Ot=Z.data.subarray(ae*it/Z.data.BYTES_PER_ELEMENT,(ae+1)*it/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ae,Z.width,Z.height,1,pt,Lt,Ot)}A.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,pt,Lt,Z.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,U,Z.width,Z.height,Z.depth,0,pt,Lt,Z.data);else if(A.isData3DTexture)lt?(yt&&e.texStorage3D(r.TEXTURE_3D,jt,U,Z.width,Z.height,Z.depth),Mt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,pt,Lt,Z.data)):e.texImage3D(r.TEXTURE_3D,0,U,Z.width,Z.height,Z.depth,0,pt,Lt,Z.data);else if(A.isFramebufferTexture){if(yt)if(lt)e.texStorage2D(r.TEXTURE_2D,jt,U,Z.width,Z.height);else{let it=Z.width,ae=Z.height;for(let Ot=0;Ot<jt;Ot++)e.texImage2D(r.TEXTURE_2D,Ot,U,it,ae,0,pt,Lt,null),it>>=1,ae>>=1}}else if(A.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let it=r.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==it){it.appendChild(Z),d.add(A),it.onpaint=ce=>{let je=ce.changedElements;for(let ri of d)je.includes(ri.image)&&(ri.needsUpdate=!0)},it.requestPaint();return}let ae;try{ae=it.getElementImageDefaultSize(Z)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;it.requestPaint();return}let Ot=Math.ceil(ae.width),St=Math.ceil(ae.height);if(Ot===0||St===0)return;(yt||L.__width!==Ot||L.__height!==St)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Ot,St,0,r.RGBA,r.UNSIGNED_BYTE,null),L.__width=Ot,L.__height=St),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,Z,{width:Ot,height:St}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(nt.length>0){if(lt&&yt){let it=ee(nt[0]);e.texStorage2D(r.TEXTURE_2D,jt,U,it.width,it.height)}for(let it=0,ae=nt.length;it<ae;it++)K=nt[it],lt?Mt&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,pt,Lt,K):e.texImage2D(r.TEXTURE_2D,it,U,pt,Lt,K);A.generateMipmaps=!1}else if(lt){if(yt){let it=ee(Z);e.texStorage2D(r.TEXTURE_2D,jt,U,it.width,it.height)}Mt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,pt,Lt,Z)}else e.texImage2D(r.TEXTURE_2D,0,U,pt,Lt,Z);w(A)&&A.mipmapsAutoUpdate===!0&&y(et),mt.__version=dt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function _t(L,A,V){if(A.image.length!==6)return;let et=zt(L,A),Q=A.source;e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+V);let dt=n.get(Q);if(Q.version!==dt.__version||et===!0){e.activeTexture(r.TEXTURE0+V);let mt=ye.getPrimaries(ye.workingColorSpace),J=A.colorSpace===Zi?null:ye.getPrimaries(A.colorSpace),Z=A.colorSpace===Zi||mt===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let pt=A.isCompressedTexture||A.image[0].isCompressedTexture,Lt=A.image[0]&&A.image[0].isDataTexture,U=[];for(let St=0;St<6;St++)!pt&&!Lt?U[St]=E(A.image[St],!0,i.maxCubemapSize):U[St]=Lt?A.image[St].image:A.image[St],U[St]=Jt(A,U[St]);let K=U[0],nt=s.convert(A.format,A.colorSpace),lt=s.convert(A.type),yt=_(A.internalFormat,nt,lt,A.normalized,A.colorSpace),Mt=A.isVideoTexture!==!0,jt=dt.__version===void 0||et===!0,it=Q.dataReady,ae=S(A,K);se(r.TEXTURE_CUBE_MAP,A);let Ot;if(A.isDepthTexture){if(yt=v(A.format===Ci,A.type),jt)if(Mt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,yt,K.width,K.height);else for(let St=0;St<6;St++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,K.width,K.height,0,nt,lt,null)}else if(pt){Mt&&jt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ae,yt,K.width,K.height);for(let St=0;St<6;St++){Ot=U[St].mipmaps;for(let ce=0;ce<Ot.length;ce++){let je=Ot[ce];A.format!==In?nt!==null?Mt?it&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce,0,0,je.width,je.height,nt,je.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce,yt,je.width,je.height,0,je.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?it&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce,0,0,je.width,je.height,nt,lt,je.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce,yt,je.width,je.height,0,nt,lt,je.data)}}}else{if(Ot=A.mipmaps,Mt&&jt){Ot.length>0&&ae++;let St=ee(U[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ae,yt,St.width,St.height)}for(let St=0;St<6;St++)if(Lt){Mt?it&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,U[St].width,U[St].height,nt,lt,U[St].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,U[St].width,U[St].height,0,nt,lt,U[St].data);for(let ce=0;ce<Ot.length;ce++){let ri=Ot[ce].image[St].image;Mt?it&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce+1,0,0,ri.width,ri.height,nt,lt,ri.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce+1,yt,ri.width,ri.height,0,nt,lt,ri.data)}}else{Mt?it&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,nt,lt,U[St]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,nt,lt,U[St]);for(let ce=0;ce<Ot.length;ce++){let je=Ot[ce];Mt?it&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce+1,0,0,nt,lt,je.image[St]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce+1,yt,nt,lt,je.image[St])}}}w(A)&&A.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),dt.__version=Q.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ot(L,A,V,et,Q,dt){let mt=s.convert(V.format,V.colorSpace),J=s.convert(V.type),Z=_(V.internalFormat,mt,J,V.normalized,V.colorSpace),pt=n.get(A),Lt=n.get(V);if(Lt.__renderTarget=A,!pt.__hasExternalTextures){let U=Math.max(1,A.width>>dt),K=Math.max(1,A.height>>dt);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?e.texImage3D(Q,dt,Z,U,K,A.depth,0,mt,J,null):e.texImage2D(Q,dt,Z,U,K,0,mt,J,null)}e.bindFramebuffer(r.FRAMEBUFFER,L),ut(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,et,Q,Lt.__webglTexture,0,De(A)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,et,Q,Lt.__webglTexture,dt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Xt(L,A,V){if(r.bindRenderbuffer(r.RENDERBUFFER,L),A.depthBuffer){let et=A.depthTexture,Q=et&&et.isDepthTexture?et.type:null,dt=v(A.stencilBuffer,Q),mt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ut(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,De(A),dt,A.width,A.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,De(A),dt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,dt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,mt,r.RENDERBUFFER,L)}else{let et=A.textures;for(let Q=0;Q<et.length;Q++){let dt=et[Q],mt=s.convert(dt.format,dt.colorSpace),J=s.convert(dt.type),Z=_(dt.internalFormat,mt,J,dt.normalized,dt.colorSpace);ut(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,De(A),Z,A.width,A.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,De(A),Z,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Z,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ct(L,A,V){let et=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(A.depthTexture);Q.__renderTarget=A;let dt=et?A.depthTexture.image[0]:A.depthTexture.image;(!Q.__webglTexture||dt.width!==A.width||dt.height!==A.height)&&(dt.width=A.width,dt.height=A.height,A.depthTexture.needsUpdate=!0),et?vt(A.depthTexture,0):ft(A.depthTexture,0);let mt=Q.__webglTexture,J=De(A),Z=et?r.TEXTURE_CUBE_MAP_POSITIVE_X+V:r.TEXTURE_2D,pt=A.depthTexture.format===Ci?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(A.depthTexture.format===wi)ut(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pt,Z,mt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,pt,Z,mt,0);else if(A.depthTexture.format===Ci)ut(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pt,Z,mt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,pt,Z,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(L){let A=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let et=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),et){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=et}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(V)for(let et=0;et<6;et++)Ct(A.__webglFramebuffer[et],L,et);else L.texture.mipmaps.length>0?Ct(A.__webglFramebuffer[0],L,0):Ct(A.__webglFramebuffer,L,0);else if(V){A.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[et]),A.__webglDepthbuffer[et]===void 0)A.__webglDepthbuffer[et]=r.createRenderbuffer(),Xt(A.__webglDepthbuffer[et],L,!1);else{let Q=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=A.__webglDepthbuffer[et];r.bindRenderbuffer(r.RENDERBUFFER,dt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,dt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),Xt(A.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,dt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,dt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function $t(L,A,V){let et=n.get(L);A!==void 0&&ot(et.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Yt(L)}function le(L){let A=L.texture,V=n.get(L),et=n.get(A);L.addEventListener("dispose",P),T(L);let Q=L.textures,dt=L.isWebGLCubeRenderTarget===!0,mt=Q.length>1;if(mt||(et.__webglTexture===void 0&&(et.__webglTexture=r.createTexture()),et.__version=A.version,a.memory.textures++),dt){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(A.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let Z=0;Z<A.mipmaps.length;Z++)V.__webglFramebuffer[J][Z]=r.createFramebuffer()}else V.__webglFramebuffer[J]=r.createFramebuffer()}else{if(A.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<A.mipmaps.length;J++)V.__webglFramebuffer[J]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(mt)for(let J=0,Z=Q.length;J<Z;J++){let pt=n.get(Q[J]);pt.__webglTexture===void 0&&(pt.__webglTexture=r.createTexture(),a.memory.textures++)}if(L.samples>0&&ut(L)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let Z=Q[J];V.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let pt=s.convert(Z.format,Z.colorSpace),Lt=s.convert(Z.type),U=_(Z.internalFormat,pt,Lt,Z.normalized,Z.colorSpace,L.isXRRenderTarget===!0),K=De(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,K,U,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,V.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),Xt(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(dt){e.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture),se(r.TEXTURE_CUBE_MAP,A);for(let J=0;J<6;J++)if(A.mipmaps.length>0)for(let Z=0;Z<A.mipmaps.length;Z++)ot(V.__webglFramebuffer[J][Z],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else ot(V.__webglFramebuffer[J],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(A)?y(r.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let J=0,Z=Q.length;J<Z;J++){let pt=Q[J],Lt=n.get(pt),U=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(U,Lt.__webglTexture),se(U,pt),ot(V.__webglFramebuffer,L,pt,r.COLOR_ATTACHMENT0+J,U,0),w(pt)&&y(U)}e.unbindTexture()}else{let J=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(J=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),se(J,A),A.mipmaps.length>0)for(let Z=0;Z<A.mipmaps.length;Z++)ot(V.__webglFramebuffer[Z],L,A,r.COLOR_ATTACHMENT0,J,Z);else ot(V.__webglFramebuffer,L,A,r.COLOR_ATTACHMENT0,J,0);w(A)?y(J):A.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Yt(L)}function O(L){let A=L.textures;for(let V=0,et=A.length;V<et;V++){let Q=A[V];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let dt=b(L),mt=n.get(Q).__webglTexture;e.bindTexture(dt,mt),y(dt),e.unbindTexture()}}}let Ze=[];function ge(L){if(L.samples>0){if(ut(L)===!1){let A=L.textures,V=L.width,et=L.height,Q=r.COLOR_BUFFER_BIT,dt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=n.get(L),J=A.length>1;if(J)for(let pt=0;pt<A.length;pt++)e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let pt=0;pt<A.length;pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Lt=n.get(A[pt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Lt,0)}r.blitFramebuffer(0,0,V,et,0,0,V,et,Q,r.NEAREST),l===!0&&(Ze.length=0,Ze.push(r.COLOR_ATTACHMENT0+pt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ze.push(dt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let pt=0;pt<A.length;pt++){e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Lt=n.get(A[pt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,Lt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function De(L){return Math.min(i.maxSamples,L.samples)}function ut(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Xe(L){let A=a.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function Jt(L,A){let V=L.colorSpace,et=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Ca&&V!==Zi&&(ye.getTransfer(V)===Re?(et!==In||Q!==gn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",V)),A}function ee(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=j,this.getTextureUnits=at,this.setTextureUnits=st,this.setTexture2D=ft,this.setTexture2DArray=At,this.setTexture3D=Bt,this.setTextureCube=vt,this.rebindTextures=$t,this.setupRenderTarget=le,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=ut,this.dispose=z}function f1(r,t){function e(n,i=Zi){let s,a=ye.getTransfer(i);if(n===gn)return r.UNSIGNED_BYTE;if(n===oc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===$u)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xu)return r.BYTE;if(n===Yu)return r.SHORT;if(n===Yr)return r.UNSIGNED_SHORT;if(n===ac)return r.INT;if(n===gi)return r.UNSIGNED_INT;if(n===Un)return r.FLOAT;if(n===Wn)return r.HALF_FLOAT;if(n===Ju)return r.ALPHA;if(n===Zu)return r.RGB;if(n===In)return r.RGBA;if(n===wi)return r.DEPTH_COMPONENT;if(n===Ci)return r.DEPTH_STENCIL;if(n===gs)return r.RED;if(n===cc)return r.RED_INTEGER;if(n===xs)return r.RG;if(n===hc)return r.RG_INTEGER;if(n===uc)return r.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(a===Re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ho)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ho)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===fc||n===pc||n===mc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===dc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===vc||n===yc||n===bc||n===mo||n===_c)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===gc||n===xc)return a===Re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===vc)return a===Re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===yc)return s.COMPRESSED_R11_EAC;if(n===bc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===mo)return s.COMPRESSED_RG11_EAC;if(n===_c)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic||n===Lc||n===Pc||n===Nc||n===Dc||n===Uc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Mc)return a===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return a===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wc)return a===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return a===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return a===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return a===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return a===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return a===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return a===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lc)return a===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return a===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return a===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return a===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return a===Re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===kc||n===zc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Fc)return a===Re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===Bc||n===go||n===Hc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Oc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Bc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===go)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var p1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m1=`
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

}`,vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ve({vertexShader:p1,fragmentShader:m1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yd=class extends Ei{constructor(t,e){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new vd,m={},E=e.getContextAttributes(),w=null,y=null,b=[],_=[],v=new ct,S=null,T=null,C=new fn;C.viewport=new pe;let I=new fn;I.viewport=new pe;let P=[C,I],N=new sc,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ft=b[X];return ft===void 0&&(ft=new kr,b[X]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(X){let ft=b[X];return ft===void 0&&(ft=new kr,b[X]=ft),ft.getGripSpace()},this.getHand=function(X){let ft=b[X];return ft===void 0&&(ft=new kr,b[X]=ft),ft.getHandSpace()};function H(X){let ft=_.indexOf(X.inputSource);if(ft===-1)return;let At=b[ft];At!==void 0&&(At.update(X.inputSource,X.frame,c||a),At.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",$);for(let X=0;X<b.length;X++){let ft=_[X];ft!==null&&(_[X]=null,b[X].disconnect(ft))}F=null,z=null,g.reset();for(let X in m)delete m[X];if(t.setRenderTarget(w),f=null,u=null,d=null,i=null,y=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),T!==null){let X=T.camera;X.fov=T.fov,X.zoom=T.zoom,X.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",B),i.addEventListener("inputsourceschange",$),E.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Bt=null,vt=null;E.depth&&(vt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=E.stencil?Ci:wi,Bt=E.stencil?Zs:gi);let Ht={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ht),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Bn(u.textureWidth,u.textureHeight,{format:In,type:gn,depthTexture:new Xi(u.textureWidth,u.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let At={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,At),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Bn(f.framebufferWidth,f.framebufferHeight,{format:In,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ft.setContext(i),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(X){for(let ft=0;ft<X.removed.length;ft++){let At=X.removed[ft],Bt=_.indexOf(At);Bt>=0&&(_[Bt]=null,b[Bt].disconnect(At))}for(let ft=0;ft<X.added.length;ft++){let At=X.added[ft],Bt=_.indexOf(At);if(Bt===-1){for(let Ht=0;Ht<b.length;Ht++)if(Ht>=_.length){_.push(At),Bt=Ht;break}else if(_[Ht]===null){_[Ht]=At,Bt=Ht;break}if(Bt===-1)break}let vt=b[Bt];vt&&vt.connect(At)}}function G(X,ft){ft===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ft.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let ft=X.near,At=X.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(At=g.depthFar)),N.near=I.near=C.near=ft,N.far=I.far=C.far=At,(F!==N.near||z!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,z=N.far),N.layers.mask=X.layers.mask|6,C.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let Bt=X.parent,vt=N.cameras;G(N,Bt);for(let Ht=0;Ht<vt.length;Ht++)G(vt[Ht],Bt);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),T===null&&X.isPerspectiveCamera&&(T={camera:X,fov:X.fov,zoom:X.zoom}),j(X,N,Bt)};function j(X,ft,At){At===null?X.matrix.copy(ft.matrixWorld):(X.matrix.copy(At.matrixWorld),X.matrix.invert(),X.matrix.multiply(ft.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ft.projectionMatrix),X.projectionMatrixInverse.copy(ft.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Il*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(X){return m[X]};let at=null;function st(X,ft){if(h=ft.getViewerPose(c||a),p=ft,h!==null){let At=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Bt=!1;At.length!==N.cameras.length&&(N.cameras.length=0,Bt=!0);for(let Gt=0;Gt<At.length;Gt++){let se=At[Gt],zt=null;if(f!==null)zt=f.getViewport(se);else{let ht=d.getViewSubImage(u,se);zt=ht.viewport,Gt===0&&(t.setRenderTargetTextures(y,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(y))}let tt=P[Gt];tt===void 0&&(tt=new fn,tt.layers.enable(Gt),tt.viewport=new pe,P[Gt]=tt),tt.matrix.fromArray(se.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(se.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(zt.x,zt.y,zt.width,zt.height),Gt===0&&(N.matrix.copy(tt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Bt===!0&&N.cameras.push(tt)}let vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Gt=d.getDepthInformation(At[0]);Gt&&Gt.isValid&&Gt.texture&&g.init(Gt,i.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Gt=0;Gt<At.length;Gt++){let se=At[Gt].camera;if(se){let zt=m[se];zt||(zt=new Ga,m[se]=zt);let tt=d.getCameraImage(se);zt.sourceTexture=tt}}}}for(let At=0;At<b.length;At++){let Bt=_[At],vt=b[At];Bt!==null&&vt!==void 0&&vt.update(Bt,ft,c||a)}at&&at(X,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}let Ft=new Tm;Ft.setAnimationLoop(st),this.setAnimationLoop=function(X){at=X},this.dispose=function(){}}},g1=new Dt,Fm=new Kt;Fm.set(-1,0,0,0,1,0,0,0,1);function x1(r,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,rd(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,E,w,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,E,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ke&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ke&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let E=t.get(m),w=E.envMap,y=E.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(g1.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Fm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,E,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*E,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,E){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let E=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function v1(r,t,e,n){let i={},s={};function a(E,w){let y=w.program;n.uniformBlockBinding(E,y,i[E.id])}function o(E,w){let y=i[E.id];y===void 0&&(p(E),y=l(E),i[E.id]=y,E.addEventListener("dispose",g));let b=w.program;n.updateUBOMapping(E,b);let _=t.render.frame;s[E.id]!==_&&(c(E),s[E.id]=_)}function l(E){let w=r.createBuffer(),y=E.__size,b=E.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,y,b),r.bindBuffer(r.UNIFORM_BUFFER,null),w}function c(E){let w=i[E.id],y=E.uniforms,b=E.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let _=0,v=y.length;_<v;_++){let S=y[_];if(Array.isArray(S))for(let T=0,C=S.length;T<C;T++)h(S[T],_,T,b);else h(S,_,0,b)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(E,w,y,b){if(u(E,w,y,b)===!0){let _=E.__offset,v=E.value;if(Array.isArray(v)){let S=0;for(let T=0;T<v.length;T++){let C=v[T],I=x(C,!0);d(C,E.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,E.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,_,E.__data)}}function d(E,w,y){typeof E=="number"||typeof E=="boolean"?w[y]=E:E.isMatrix3?(w[y]=E.elements[0],w[y+1]=E.elements[1],w[y+2]=E.elements[2],w[y+3]=0,w[y+4]=E.elements[3],w[y+5]=E.elements[4],w[y+6]=E.elements[5],w[y+7]=0,w[y+8]=E.elements[6],w[y+9]=E.elements[7],w[y+10]=E.elements[8],w[y+11]=0):ArrayBuffer.isView(E)?w.set(E.subarray(0,w.length-y),y):E.toArray(w,y)}function u(E,w,y,b){let _=E.value,v=w+"_"+y;if(Array.isArray(_)){b[v]===void 0&&(b[v]=[]);let S=b[v],T=!1;for(let C=0;C<_.length;C++)f(_[C],S,C)===!0&&(T=!0);return T}return f(_,b,v)}function f(E,w,y){if(w[y]===void 0)return typeof E=="number"||typeof E=="boolean"?w[y]=E:ArrayBuffer.isView(E)?w[y]=E.slice():w[y]=E.clone(),!0;{let b=w[y];if(typeof E=="number"||typeof E=="boolean"){if(b!==E)return w[y]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(b.equals(E)===!1)return b.copy(E),!0}}return!1}function p(E){let w=E.uniforms,y=0,b=16;for(let v=0,S=w.length;v<S;v++){let T=Array.isArray(w[v])?w[v]:[w[v]];for(let C=0,I=T.length;C<I;C++){let P=T[C],N=Array.isArray(P.value)?P.value:[P.value],F=Array.isArray(w[v])||Array.isArray(P.value),z=y;for(let B=0,$=N.length;B<$;B++){let G=N[B],j=x(G,F),at=y%b,st=at%j.boundary,Ft=at+st;y+=st,Ft!==0&&b-Ft<j.storage&&(y+=b-Ft),B===0&&(z=y),y+=j.storage}let H=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new H((y-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}let _=y%b;return _>0&&(y+=b-_),E.__size=y,E.__cache={},this}function x(E,w){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=16,y.storage=48):E.isMatrix4?(y.boundary=16,y.storage=64):E.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(y.boundary=16,y.storage=E.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",E),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(E){let w=E.target;w.removeEventListener("dispose",g),r.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function m(){for(let E in i)r.deleteBuffer(i[E]);i={},s={}}return{bind:a,update:o,dispose:m}}var y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function b1(){return Ii===null&&(Ii=new pi(y1,16,16,xs,Wn),Ii.name="DFG_LUT",Ii.minFilter=$e,Ii.magFilter=$e,Ii.wrapS=Zn,Ii.wrapT=Zn,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Kc=class{constructor(t={}){let{canvas:e=Yp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([uc,hc,cc]),m=new Set([gn,gi,Yr,Zs,oc,lc]),E=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,_=null,v=[],S=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,P=null,N=null,F=null,z=null;this._outputColorSpace=dn;let H=0,B=0,$=null,G=-1,j=null,at=new pe,st=new pe,Ft=null,X=new Vt(0),ft=0,At=e.width,Bt=e.height,vt=1,Ht=null,Ae=null,Gt=new pe(0,0,At,Bt),se=new pe(0,0,At,Bt),zt=!1,tt=new Ti,ht=new Dl,rt=!1,_t=!1,ot=new Dt,Xt=new D,Ct=new pe,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function le(){return $===null?vt:1}let O=n;function Ze(R,k){return e.getContext(R,k)}let ge,De,ut,Xe,Jt,ee,L,A,V,et,Q,dt,mt,J,Z,pt,Lt,U,K,nt,lt,yt,Mt;try{let R={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",St,!1),O===null){let k="webgl2";if(O=Ze(k,R),O===null)throw Ze(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(R){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Zt("WebGLRenderer: "+R.message),R}function jt(){ge=new Ly(O),ge.init(),lt=new f1(O,ge),De=new by(O,ge,t,lt),ut=new u1(O,ge),De.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),N=O.createFramebuffer(),F=O.createFramebuffer(),z=O.createFramebuffer(),Xe=new Dy(O),Jt=new Zb,ee=new d1(O,ge,ut,Jt,De,lt,Xe),L=new Iy(C),A=new Ng(O),yt=new vy(O,A),V=new Py(O,A,Xe,yt),et=new Fy(O,V,A,yt,Xe),U=new Uy(O,De,ee),Z=new _y(Jt),Q=new Jb(C,L,ge,De,yt,Z),dt=new x1(C,Jt),mt=new Qb,J=new r1(ge),Lt=new xy(C,L,ut,et,p,l),pt=new h1(C,et,De),Mt=new v1(O,Xe,De,ut),K=new yy(O,ge,Xe),nt=new Ny(O,ge,Xe),Xe.programs=Q.programs,C.capabilities=De,C.extensions=ge,C.properties=Jt,C.renderLists=mt,C.shadowMap=pt,C.state=ut,C.info=Xe}x!==gn&&(T=new zy(x,e.width,e.height,o,i,s));let it=new yd(C,O);this.xr=it,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=ge.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ge.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(R){R===void 0||R===vt||(vt=R,this.setSize(At,Bt,!1))},this.getSize=function(R){return R.set(At,Bt)},this.setSize=function(R,k,Y=!0){if(it.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=R,Bt=k,e.width=Math.floor(R*vt),e.height=Math.floor(k*vt),Y===!0&&(e.style.width=R+"px",e.style.height=k+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(At*vt,Bt*vt).floor()},this.setDrawingBufferSize=function(R,k,Y){At=R,Bt=k,vt=Y,e.width=Math.floor(R*Y),e.height=Math.floor(k*Y),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(x===gn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(at)},this.getViewport=function(R){return R.copy(Gt)},this.setViewport=function(R,k,Y,W){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,k,Y,W),ut.viewport(at.copy(Gt).multiplyScalar(le()).round())},this.getScissor=function(R){return R.copy(se)},this.setScissor=function(R,k,Y,W){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,k,Y,W),ut.scissor(st.copy(se).multiplyScalar(le()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(R){ut.setScissorTest(zt=R)},this.setOpaqueSort=function(R){Ht=R},this.setTransparentSort=function(R){Ae=R},this.getClearColor=function(R){return R.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,Y=!0){let W=0;if(R){let q=!1;if($!==null){let gt=$.texture.format;q=g.has(gt)}if(q){let gt=$.texture.type,Pt=m.has(gt),xt=Lt.getClearColor(),Et=Lt.getClearAlpha(),qt=xt.r,Qt=xt.g,ve=xt.b;Pt?(E[0]=qt,E[1]=Qt,E[2]=ve,E[3]=Et,O.clearBufferuiv(O.COLOR,0,E)):(w[0]=qt,w[1]=Qt,w[2]=ve,w[3]=Et,O.clearBufferiv(O.COLOR,0,w))}else W|=O.COLOR_BUFFER_BIT}k&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",St,!1),T!==null&&T.dispose(),Lt.dispose(),mt.dispose(),J.dispose(),ee.dispose(),Jt.dispose(),L.dispose(),et.dispose(),V.dispose(),yt.dispose(),Mt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",Xd),it.removeEventListener("sessionend",Yd),As.stop()};function ae(R){R.preventDefault(),nd("WebGLRenderer: Context Lost."),I=!0}function Ot(){nd("WebGLRenderer: Context Restored."),I=!1;let R=Xe.autoReset,k=pt.enabled,Y=pt.autoUpdate,W=pt.needsUpdate,q=pt.type;jt(),Xe.autoReset=R,pt.enabled=k,pt.autoUpdate=Y,pt.needsUpdate=W,pt.type=q}function St(R){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ce(R){let k=R.target;k.removeEventListener("dispose",ce),je(k)}function je(R){ri(R),Jt.remove(R)}function ri(R){let k=Jt.get(R).programs;k!==void 0&&(k.forEach(function(Y){Q.releaseProgram(Y)}),(R.isShaderMaterial||R.isNodeMaterial)&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,Y,W,q,gt){k===null&&(k=Yt);let Pt=q.isMesh&&q.matrixWorld.determinantAffine()<0,xt=f0(R,k,Y,W,q);ut.setMaterial(W,Pt);let Et=Y.index,qt=1;if(W.wireframe===!0){if(Et=V.getWireframeAttribute(Y),Et===void 0)return;qt=2}let Qt=Y.drawRange,ve=Y.attributes.position,kt=Qt.start*qt,xe=(Qt.start+Qt.count)*qt;gt!==null&&(kt=Math.max(kt,gt.start*qt),xe=Math.min(xe,(gt.start+gt.count)*qt)),Et!==null?(kt=Math.max(kt,0),xe=Math.min(xe,Et.count)):ve!=null&&(kt=Math.max(kt,0),xe=Math.min(xe,ve.count));let Ye=xe-kt;if(Ye<0||Ye===1/0)return;yt.setup(q,W,xt,Y,Et);let ke,Ue=K;if(Et!==null&&(ke=A.get(Et),Ue=nt,Ue.setIndex(ke)),q.isMesh)W.wireframe===!0?(ut.setLineWidth(W.wireframeLinewidth*le()),Ue.setMode(O.LINES)):Ue.setMode(O.TRIANGLES);else if(q.isLine){let xn=W.linewidth;xn===void 0&&(xn=1),ut.setLineWidth(xn*le()),q.isLineSegments?Ue.setMode(O.LINES):q.isLineLoop?Ue.setMode(O.LINE_LOOP):Ue.setMode(O.LINE_STRIP)}else q.isPoints?Ue.setMode(O.POINTS):q.isSprite&&Ue.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Ue.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let xn=q._multiDrawStarts,Nt=q._multiDrawCounts,Tn=q._multiDrawCount,Te=Et?A.get(Et).bytesPerElement:1,Rs=Jt.get(W).currentProgram.getUniforms();for(let vn=0;vn<Tn;vn++)Rs.setValue(O,"_gl_DrawID",vn),Ue.render(xn[vn]/Te,Nt[vn])}else if(q.isInstancedMesh)Ue.renderInstances(kt,Ye,q.count);else if(Y.isInstancedBufferGeometry){let xn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Nt=Math.min(Y.instanceCount,xn);Ue.renderInstances(kt,Ye,Nt)}else Ue.render(kt,Ye)};function qd(R,k,Y,W){P!==null&&R.isNodeMaterial&&P.setObject(W,R),rt===!0&&Z.setState(R,Y,!1),R.transparent===!0&&R.side===mn&&R.forceSinglePass===!1?(R.side=Ke,R.needsUpdate=!0,aa(R,k,W),R.side=Ai,R.needsUpdate=!0,aa(R,k,W),R.side=mn):aa(R,k,W)}this.compile=function(R,k,Y=null){Y===null&&(Y=R),P!==null&&P.renderStart(R,k,Y),_=J.get(Y),_.init(k),S.push(_),Y.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),R!==Y&&R.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights(),P!==null&&P.updateLights(_.state.lightsArray),_t=this.localClippingEnabled,rt=Z.init(this.clippingPlanes,_t),rt===!0&&Z.setGlobalState(this.clippingPlanes,k),P!==null&&pt.render(_.state.shadowsArray,Y,k);let W=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let gt=q.material;if(gt)if(Array.isArray(gt))for(let Pt=0;Pt<gt.length;Pt++){let xt=gt[Pt];qd(xt,Y,k,q),W.add(xt)}else qd(gt,Y,k,q),W.add(gt)}),_=S.pop(),P!==null&&P.renderEnd(),W},this.compileAsync=function(R,k,Y=null){let W=this.compile(R,k,Y);return new Promise(q=>{function gt(){if(W.forEach(function(Pt){let Et=Jt.get(Pt).currentProgram;(Et===void 0||Et.isReady())&&W.delete(Pt)}),W.size===0){q(R);return}setTimeout(gt,10)}ge.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Ph=null;function u0(R){Ph&&Ph(R)}function Xd(){As.stop()}function Yd(){As.start()}let As=new Tm;As.setAnimationLoop(u0),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(R){Ph=R,it.setAnimationLoop(R),R===null?As.stop():As.start()},it.addEventListener("sessionstart",Xd),it.addEventListener("sessionend",Yd),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(R,k);let Y=it.enabled===!0&&it.isPresenting===!0,W=T!==null&&($===null||Y)&&T.begin(C,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(k),k=it.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,k,$),_=J.get(R,S.length),_.init(k),_.state.textureUnits=ee.getTextureUnits(),S.push(_),ot.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ht.setFromArrayCamera(k):tt.setFromProjectionMatrix(ot,jn,k.reversedDepth),_t=this.localClippingEnabled,rt=Z.init(this.clippingPlanes,_t),b=mt.get(R,v.length),b.init(),v.push(b),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Pt=C.xr.getDepthSensingMesh();Pt!==null&&Nh(Pt,k,-1/0,C.sortObjects)}Nh(R,k,0,C.sortObjects),b.finish(),P!==null&&P.updateLights(_.state.lightsArray),C.sortObjects===!0&&b.sort(Ht,Ae),$t=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,$t&&Lt.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),rt===!0&&Z.beginShadows();let q=_.state.shadowsArray;if(pt.render(q,R,k),rt===!0&&Z.endShadows(),(W&&T.hasRenderPass())===!1){let Pt=b.opaque,xt=b.transmissive;if(_.setupLights(),k.isArrayCamera){let Et=k.cameras;if(xt.length>0)for(let qt=0,Qt=Et.length;qt<Qt;qt++){let ve=Et[qt];Kd(Pt,xt,R,ve)}$t&&Lt.render(R);for(let qt=0,Qt=Et.length;qt<Qt;qt++){let ve=Et[qt];$d(b,R,ve,ve.viewport)}}else xt.length>0&&Kd(Pt,xt,R,k),$t&&Lt.render(R),$d(b,R,k)}$!==null&&B===0&&(ee.updateMultisampleRenderTarget($),ee.updateRenderTargetMipmap($)),W&&T.end(C),R.isScene===!0&&R.onAfterRender(C,R,k),yt.resetDefaultState(),G=-1,j=null,S.pop(),S.length>0?(_=S[S.length-1],ee.setTextureUnits(_.state.textureUnits),rt===!0&&Z.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,P!==null&&P.renderEnd()};function Nh(R,k,Y,W){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){let Pt=k.isArrayCamera?ht:tt;if(!R.frustumCulled||R.intersectsFrustum(Pt)){W&&Ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ot);let xt=et.update(R),Et=R.material;Et.visible&&b.push(R,xt,Et,Y,Ct.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let Pt=k.isArrayCamera?ht:tt;if(!R.frustumCulled||R.intersectsFrustum(Pt)){let xt=et.update(R),Et=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ct.copy(R.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ct.copy(xt.boundingSphere.center)),Ct.applyMatrix4(R.matrixWorld).applyMatrix4(ot)),Array.isArray(Et)){let qt=xt.groups;for(let Qt=0,ve=qt.length;Qt<ve;Qt++){let kt=qt[Qt],xe=Et[kt.materialIndex];xe&&xe.visible&&b.push(R,xt,xe,Y,Ct.z,kt,k)}}else Et.visible&&b.push(R,xt,Et,Y,Ct.z,null,k)}}}let gt=R.children;for(let Pt=0,xt=gt.length;Pt<xt;Pt++)Nh(gt[Pt],k,Y,W)}function $d(R,k,Y,W){let{opaque:q,transmissive:gt,transparent:Pt}=R;_.setupLightsView(Y),rt===!0&&Z.setGlobalState(C.clippingPlanes,Y),W&&ut.viewport(at.copy(W)),q.length>0&&Co(q,k,Y),gt.length>0&&Co(gt,k,Y),Pt.length>0&&Co(Pt,k,Y),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Kd(R,k,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[W.id]===void 0){let kt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[W.id]=new Bn(1,1,{generateMipmaps:!0,type:kt?Wn:gn,minFilter:Js,samples:Math.max(4,De.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let gt=_.state.transmissionRenderTarget[W.id],Pt=W.viewport||at;gt.setSize(Pt.z*C.transmissionResolutionScale,Pt.w*C.transmissionResolutionScale);let xt=C.getRenderTarget(),Et=C.getActiveCubeFace(),qt=C.getActiveMipmapLevel();C.setRenderTarget(gt),C.getClearColor(X),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),$t&&Lt.render(Y);let Qt=C.toneMapping;C.toneMapping=Ri;let ve=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),_.setupLightsView(W),rt===!0&&Z.setGlobalState(C.clippingPlanes,W),Co(R,Y,W),ee.updateMultisampleRenderTarget(gt),ee.updateRenderTargetMipmap(gt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let xe=0,Ye=k.length;xe<Ye;xe++){let ke=k[xe],{object:Ue,geometry:xn,material:Nt,group:Tn}=ke;if(Nt.side===mn&&Ue.layers.test(W.layers)){let Te=Nt.side;Nt.side=Ke,Nt.needsUpdate=!0,Jd(Ue,Y,W,xn,Nt,Tn),Nt.side=Te,Nt.needsUpdate=!0,kt=!0}}kt===!0&&(ee.updateMultisampleRenderTarget(gt),ee.updateRenderTargetMipmap(gt))}C.setRenderTarget(xt,Et,qt),C.setClearColor(X,ft),ve!==void 0&&(W.viewport=ve),C.toneMapping=Qt}function Co(R,k,Y){let W=k.isScene===!0?k.overrideMaterial:null;for(let q=0,gt=R.length;q<gt;q++){let Pt=R[q],{object:xt,geometry:Et,group:qt}=Pt,Qt=Pt.material;Qt.allowOverride===!0&&W!==null&&(Qt=W),xt.layers.test(Y.layers)&&Jd(xt,k,Y,Et,Qt,qt)}}function Jd(R,k,Y,W,q,gt){P!==null&&q.isNodeMaterial&&P.setObject(R,q),R.onBeforeRender(C,k,Y,W,q,gt),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(C,k,Y,W,R,gt),q.transparent===!0&&q.side===mn&&q.forceSinglePass===!1?(q.side=Ke,q.needsUpdate=!0,C.renderBufferDirect(Y,k,W,q,R,gt),q.side=Ai,q.needsUpdate=!0,C.renderBufferDirect(Y,k,W,q,R,gt),q.side=mn):C.renderBufferDirect(Y,k,W,q,R,gt),R.onAfterRender(C,k,Y,W,q,gt)}function Zd(R){let k=0;for(let Y of R)Y.texture!==null&&k++;return k}function aa(R,k,Y){k.isScene!==!0&&(k=Yt);let W=Jt.get(R),q=_.state.lights,gt=_.state.shadowsArray,Pt=q.state.version,xt=Q.getParameters(R,q.state,gt,k,Y,_.state.lightProbeGridArray),Et=Q.getProgramCacheKey(xt),qt=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let Qt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=L.get(R.envMap||W.environment,Qt),W.envMapRotation=W.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",ce),qt=new Map,W.programs=qt,W.programVariants=new Map);let ve=qt.get(Et);if(ve!==void 0){if(W.currentProgram===ve&&W.lightsStateVersion===Pt)return Qd(R,xt),ve}else xt.uniforms=Q.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,Y,xt),R.onBeforeCompile(xt,C),ve=Q.acquireProgram(xt,Et),qt.set(Et,ve),W.uniforms=xt.uniforms;let kt=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=Z.uniform),Qd(R,xt),W.needsLights=m0(R),W.lightsStateVersion=Pt,W.needsLights&&(kt.ambientLightColor.value=q.state.ambient,kt.sunLights.value=q.state.sun,kt.sunLightShadows.value=q.state.sunShadow,kt.directionalLights.value=q.state.directional,kt.directionalLightShadows.value=q.state.directionalShadow,kt.spotLights.value=q.state.spot,kt.spotLightShadows.value=q.state.spotShadow,kt.rectAreaLights.value=q.state.rectArea,kt.ltc_1.value=q.state.rectAreaLTC1,kt.ltc_2.value=q.state.rectAreaLTC2,kt.pointLights.value=q.state.point,kt.pointLightShadows.value=q.state.pointShadow,kt.hemisphereLights.value=q.state.hemi,kt.sunShadowMatrix.value=q.state.sunShadowMatrix,kt.sunShadowCascade.value=q.state.sunShadowCascade,kt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,kt.spotLightMatrix.value=q.state.spotLightMatrix,kt.spotLightMap.value=q.state.spotLightMap,kt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Zd(_.state.lightProbeGridArray),W.currentProgram=ve,W.uniformsList=null,ve}function d0(R,k,Y,W,q){let gt=Jt.get(R),Pt=gt.currentProgram.id+","+W+","+q,xt=gt.programVariants.get(Pt);return xt===void 0?(xt=aa(R,k,Y),gt.programVariants.set(Pt,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=W,gt.toneMapping=q),xt}function jd(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=$r.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Qd(R,k){let Y=Jt.get(R);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function f0(R,k,Y,W,q){k.isScene!==!0&&(k=Yt),ee.resetTextureUnits();let gt=k.fog,Pt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,xt=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ye.workingColorSpace,Et=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,qt=L.get(W.envMap||Pt,Et),Qt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ve=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),kt=!!Y.morphAttributes.position,xe=!!Y.morphAttributes.normal,Ye=!!Y.morphAttributes.color,ke=Ri;W.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ke=C.toneMapping);let Ue=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,xn=Ue!==void 0?Ue.length:0,Nt=Jt.get(W),Tn=_.state.lights;if(rt===!0&&(_t===!0||R!==j)){let Oe=R===j&&W.id===G;Z.setState(W,R,Oe)}let Te=!1,Rs=!1;W.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Tn.state.version||q.isBatchedMesh&&Nt.batching===!1||!q.isBatchedMesh&&Nt.batching===!0||q.isBatchedMesh&&Nt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Nt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Nt.instancing===!1||!q.isInstancedMesh&&Nt.instancing===!0||q.isSkinnedMesh&&Nt.skinning===!1||!q.isSkinnedMesh&&Nt.skinning===!0||q.isInstancedMesh&&Nt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Nt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Nt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Nt.instancingMorph===!1&&q.morphTexture!==null||Nt.envMap!==qt||W.fog===!0&&Nt.fog!==gt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Z.numPlanes||Nt.numIntersection!==Z.numIntersection)||Nt.vertexAlphas!==Qt||Nt.vertexTangents!==ve||Nt.morphTargets!==kt||Nt.morphNormals!==xe||Nt.morphColors!==Ye||Nt.morphTargetsCount!==xn||Nt.numLightProbeGrids!==Zd(_.state.lightProbeGridArray)?Te=!0:(Nt.outputColorSpace!==xt||Nt.toneMapping!==ke)&&(Rs=!0):(Te=!0,Nt.__version=W.version);let vn=Nt.currentProgram;(Te===!0||Rs===!0)&&(vn=Rs===!0?d0(W,k,q,xt,ke):aa(W,k,q),P&&W.isNodeMaterial&&P.onUpdateProgram(W,vn,Nt));let Io=!1,es=!1,Cs=!1,Me=vn.getUniforms(),rn=Nt.uniforms;if(ut.useProgram(vn.program)&&(Io=!0,es=!0,Cs=!0),W.id!==G&&(G=W.id,es=!0),Io||j!==R){ut.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Me.setValue(O,"projectionMatrix",R.projectionMatrix),Me.setValue(O,"viewMatrix",R.matrixWorldInverse);let tn=Me.map.cameraPosition;tn!==void 0&&tn.setValue(O,Xt.setFromMatrixPosition(R.matrixWorld)),De.logarithmicDepthBuffer&&Me.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Me.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),j!==R&&(j=R,es=!0,Cs=!0)}if(Nt.needsLights&&(Tn.state.sunShadowMap.length>0&&Me.setValue(O,"sunShadowMap",Tn.state.sunShadowMap,ee),Tn.state.directionalShadowMap.length>0&&Me.setValue(O,"directionalShadowMap",Tn.state.directionalShadowMap,ee),Tn.state.spotShadowMap.length>0&&Me.setValue(O,"spotShadowMap",Tn.state.spotShadowMap,ee),Tn.state.pointShadowMap.length>0&&Me.setValue(O,"pointShadowMap",Tn.state.pointShadowMap,ee)),q.isSkinnedMesh){Me.setOptional(O,q,"bindMatrix"),Me.setOptional(O,q,"bindMatrixInverse");let Oe=q.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Me.setValue(O,"boneTexture",Oe.boneTexture,ee))}q.isBatchedMesh&&(Me.setOptional(O,q,"batchingTexture"),Me.setValue(O,"batchingTexture",q._matricesTexture,ee),Me.setOptional(O,q,"batchingIdTexture"),Me.setValue(O,"batchingIdTexture",q._indirectTexture,ee),Me.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&Me.setValue(O,"batchingColorTexture",q._colorsTexture,ee));let ai=Y.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&U.update(q,Y,vn),(es||Nt.receiveShadow!==q.receiveShadow)&&(Nt.receiveShadow=q.receiveShadow,Me.setValue(O,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(rn.envMapIntensity.value=k.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=b1()),es){if(Me.setValue(O,"toneMappingExposure",C.toneMappingExposure),Nt.needsLights&&p0(rn,Cs),gt&&W.fog===!0&&dt.refreshFogUniforms(rn,gt),dt.refreshMaterialUniforms(rn,W,vt,Bt,_.state.transmissionRenderTarget[R.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Oe=y,tn=0;for(let vi of _.state.lightProbeGridArray)vi.texture!==null&&(Oe.textures[tn]=vi.texture,Oe.min[tn]=vi.boundingBox.min,Oe.max[tn]=vi.boundingBox.max,Oe.resolution[tn]=vi.resolution,Oe.intensity[tn]=vi.intensity,tn++);for(let vi in Oe)Oe[vi].length=tn;rn.probesSH.value=Oe.textures,rn.probesMin.value=Oe.min,rn.probesMax.value=Oe.max,rn.probesResolution.value=Oe.resolution,rn.probesIntensity.value=Oe.intensity}$r.upload(O,jd(Nt),rn,ee)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&($r.upload(O,jd(Nt),rn,ee),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Me.setValue(O,"center",q.center),Me.setValue(O,"modelViewMatrix",q.modelViewMatrix),Me.setValue(O,"normalMatrix",q.normalMatrix),Me.setValue(O,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Oe=W.uniformsGroups;for(let tn=0,vi=Oe.length;tn<vi;tn++){let ef=Oe[tn];Mt.update(ef,vn),Mt.bind(ef,vn)}}return vn}function p0(R,k){R.ambientLightColor.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function m0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,k,Y){let W=Jt.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Jt.get(R.texture).__webglTexture=k,Jt.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let Y=Jt.get(R);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,Y=0){$=R,H=k,B=Y;let W=null,q=!1,gt=!1;if(R){let xt=Jt.get(R);if(xt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(O.FRAMEBUFFER,xt.__webglFramebuffer),at.copy(R.viewport),st.copy(R.scissor),Ft=R.scissorTest,ut.viewport(at),ut.scissor(st),ut.setScissorTest(Ft),G=-1;return}else if(xt.__webglFramebuffer===void 0)ee.setupRenderTarget(R);else if(xt.__hasExternalTextures)ee.rebindTextures(R,Jt.get(R.texture).__webglTexture,Jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Qt=R.depthTexture;if(xt.__boundDepthTexture!==Qt){if(Qt!==null&&Jt.has(Qt)&&(R.width!==Qt.image.width||R.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(R)}}let Et=R.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(gt=!0);let qt=Jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[k])?W=qt[k][Y]:W=qt[k],q=!0):R.samples>0&&ee.useMultisampledRTT(R)===!1?W=Jt.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?W=qt[Y]:W=qt,at.copy(R.viewport),st.copy(R.scissor),Ft=R.scissorTest}else at.copy(Gt).multiplyScalar(vt).round(),st.copy(se).multiplyScalar(vt).round(),Ft=zt;if(Y!==0&&(W=N),ut.bindFramebuffer(O.FRAMEBUFFER,W)&&ut.drawBuffers(R,W),ut.viewport(at),ut.scissor(st),ut.setScissorTest(Ft),q){let xt=Jt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,xt.__webglTexture,Y)}else if(gt){let xt=k;for(let Et=0;Et<R.textures.length;Et++){let qt=Jt.get(R.textures[Et]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Et,qt.__webglTexture,Y,xt)}}else if(R!==null&&Y!==0){let xt=Jt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xt.__webglTexture,Y)}G=-1};function tf(R){let k=Jt.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=De.textureFormatReadable(R.format),k.__typeReadable=De.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,Y,W,q,gt,Pt,xt=0){if(!(R&&R.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt]),Array.isArray(Et)&&(Et=Et[0]),Et){let qt=ut.getBoundFramebuffer(O.READ_FRAMEBUFFER);ut.bindFramebuffer(O.READ_FRAMEBUFFER,Et);try{let Qt=R.textures[xt],ve=Qt.format,kt=Qt.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xt);let xe=tf(Qt);if(xe.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-W&&Y>=0&&Y<=R.height-q&&O.readPixels(k,Y,W,q,lt.convert(ve),lt.convert(kt),gt)}finally{ut.bindFramebuffer(O.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,k,Y,W,q,gt,Pt,xt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(k>=0&&k<=R.width-W&&Y>=0&&Y<=R.height-q){let qt=ut.getBoundFramebuffer(O.READ_FRAMEBUFFER);ut.bindFramebuffer(O.READ_FRAMEBUFFER,Et);let Qt=R.textures[xt],ve=Qt.format,kt=Qt.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xt);let xe=tf(Qt);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ye),O.bufferData(O.PIXEL_PACK_BUFFER,gt.byteLength,O.STREAM_READ),O.readPixels(k,Y,W,q,lt.convert(ve),lt.convert(kt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(O.READ_FRAMEBUFFER,qt);let ke=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Kp(O,ke,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ye),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,gt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ye),O.deleteSync(ke),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,Y=0){let W=Math.pow(2,-Y),q=Math.floor(R.image.width*W),gt=Math.floor(R.image.height*W),Pt=k!==null?k.x:0,xt=k!==null?k.y:0;ee.setTexture2D(R,0),ut.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Pt,xt,q,gt),ut.unbindTexture()},this.copyTextureToTexture=function(R,k,Y=null,W=null,q=0,gt=0){let Pt,xt,Et,qt,Qt,ve,kt,xe,Ye,ke=R.isCompressedTexture?R.mipmaps[gt]:R.image;if(Y!==null)Pt=Y.max.x-Y.min.x,xt=Y.max.y-Y.min.y,Et=Y.isBox3?Y.max.z-Y.min.z:1,qt=Y.min.x,Qt=Y.min.y,ve=Y.isBox3?Y.min.z:0;else{let Me=Math.pow(2,-q);Pt=Math.floor(R.width*Me),xt=Math.floor(R.height*Me),R.isDataArrayTexture?Et=ke.depth:R.isData3DTexture?Et=Math.floor(ke.depth*Me):Et=1,qt=0,Qt=0,ve=0}W!==null?(kt=W.x,xe=W.y,Ye=W.z):(kt=0,xe=0,Ye=0);let Ue=lt.convert(k.format),xn=lt.convert(k.type),Nt;k.isData3DTexture?(ee.setTexture3D(k,0),Nt=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ee.setTexture2DArray(k,0),Nt=O.TEXTURE_2D_ARRAY):(ee.setTexture2D(k,0),Nt=O.TEXTURE_2D),ut.activeTexture(O.TEXTURE0),ut.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),ut.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ut.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);let Tn=ut.getParameter(O.UNPACK_ROW_LENGTH),Te=ut.getParameter(O.UNPACK_IMAGE_HEIGHT),Rs=ut.getParameter(O.UNPACK_SKIP_PIXELS),vn=ut.getParameter(O.UNPACK_SKIP_ROWS),Io=ut.getParameter(O.UNPACK_SKIP_IMAGES);ut.pixelStorei(O.UNPACK_ROW_LENGTH,ke.width),ut.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ke.height),ut.pixelStorei(O.UNPACK_SKIP_PIXELS,qt),ut.pixelStorei(O.UNPACK_SKIP_ROWS,Qt),ut.pixelStorei(O.UNPACK_SKIP_IMAGES,ve);let es=R.isDataArrayTexture||R.isData3DTexture,Cs=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let Me=Jt.get(R),rn=Jt.get(k),ai=Jt.get(Me.__renderTarget),Oe=Jt.get(rn.__renderTarget);ut.bindFramebuffer(O.READ_FRAMEBUFFER,ai.__webglFramebuffer),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let tn=0;tn<Et;tn++)es&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.get(R).__webglTexture,q,ve+tn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.get(k).__webglTexture,gt,Ye+tn)),O.blitFramebuffer(qt,Qt,qt+Pt,Qt+xt,kt,xe,kt+Pt,xe+xt,O.DEPTH_BUFFER_BIT,O.NEAREST);ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||Jt.has(R)){let Me=Jt.get(R),rn=Jt.get(k);ut.bindFramebuffer(O.READ_FRAMEBUFFER,F),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let ai=0;ai<Et;ai++)es?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Me.__webglTexture,q,ve+ai):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Me.__webglTexture,q),Cs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rn.__webglTexture,gt,Ye+ai):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rn.__webglTexture,gt),q!==0?O.blitFramebuffer(qt,Qt,qt+Pt,Qt+xt,kt,xe,kt+Pt,xe+xt,O.COLOR_BUFFER_BIT,O.NEAREST):Cs?O.copyTexSubImage3D(Nt,gt,kt,xe,Ye+ai,qt,Qt,Pt,xt):O.copyTexSubImage2D(Nt,gt,kt,xe,qt,Qt,Pt,xt);ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Cs?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Nt,gt,kt,xe,Ye,Pt,xt,Et,Ue,xn,ke.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(Nt,gt,kt,xe,Ye,ke.width,ke.height,Et,Ue,ke.data):O.texSubImage3D(Nt,gt,kt,xe,Ye,Pt,xt,Et,Ue,xn,ke):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,gt,kt,xe,Pt,xt,Ue,xn,ke.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,gt,kt,xe,ke.width,ke.height,Ue,ke.data):O.texSubImage2D(O.TEXTURE_2D,gt,kt,xe,Pt,xt,Ue,xn,ke);ut.pixelStorei(O.UNPACK_ROW_LENGTH,Tn),ut.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te),ut.pixelStorei(O.UNPACK_SKIP_PIXELS,Rs),ut.pixelStorei(O.UNPACK_SKIP_ROWS,vn),ut.pixelStorei(O.UNPACK_SKIP_IMAGES,Io),gt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&O.generateMipmap(Nt),ut.unbindTexture()},this.initRenderTarget=function(R){Jt.get(R).__webglFramebuffer===void 0&&ee.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ee.setTextureCube(R,0):R.isData3DTexture?ee.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ee.setTexture2DArray(R,0):ee.setTexture2D(R,0),ut.unbindTexture()},this.resetState=function(){H=0,B=0,$=null,ut.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var bd=new Vt(2757680),Tt={time:{value:0},wind:{value:1},night:{value:0},wet:{value:0},rim:{value:new Vt(16773320)},res:{value:new ct(1280,720)},ink:{value:1},sun:{value:new D(.5,.8,.3)},push:{value:new pe(0,0,0,0)},fogC:{value:new Vt(12575722)},fogK:{value:.0021},eye:{value:new D}},_1=(()=>{let t=new Uint8Array(1024);for(let n=0;n<256;n++){let i=n/255*2-1,s=Math.min(1,Math.max(0,(i-0)/.07)),a=s*s*(3-2*s),o=Math.min(1,Math.max(0,(i-.74)/.05)),l=a*.93+o*.07;t[n*4]=t[n*4+1]=t[n*4+2]=Math.round(l*255),t[n*4+3]=255}let e=new pi(t,256,1);return e.magFilter=e.minFilter=$e,e.needsUpdate=!0,e})(),tr={value:(()=>{let r=new Uint8Array(65536),t=12345;for(let n=0;n<r.length;n++)t=Math.imul(t,1664525)+1013904223>>>0,r[n]=t>>>24;let e=new pi(r,256,256,gs);return e.wrapS=e.wrapT=ls,e.magFilter=e.minFilter=$e,e.needsUpdate=!0,e})()},ji="uniform sampler2D tN;float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(tN,(i+f+.5)*.00390625).r;} float fb(vec2 p){return vn(p)*.55+vn(p*2.1+7.)*.3+vn(p*4.3-3.)*.15;}",_d="float fd=length(vW-uEye);float fa=1.-exp(-pow(fd*uFogK,1.35));fa*=mix(1.,.72,smoothstep(8.,70.,vW.y));outgoingLight=mix(outgoingLight,uFogC,clamp(fa,0.,.93));";function an(r={}){let t=r.kind??"model",e=new eo({color:16777215,gradientMap:_1,side:r.double?mn:Ai,map:r.map??null,alphaTest:r.cut??0,transparent:!!r.transparent}),n={uFlash:{value:0},uGlow:{value:r.glow??0},uTint:{value:new Vt(1,1,1)},uFade:{value:1},...r.uniforms??{}};return e.userData.u=n,e.userData.toon=!0,e.customProgramCacheKey=()=>"toon:"+[t,r.cut??0,r.sway??0,r.rim??1,(r.head??"").length,(r.body??"").length,(r.vert??"").length,(r.late??"").length,(r.norm??"").length,r.body?.slice(0,40)].join("|"),e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uTime:Tt.time,uWind:Tt.wind,uNight:Tt.night,uWet:Tt.wet,uRimC:Tt.rim,uSun:Tt.sun,uPush:Tt.push,uFogC:Tt.fogC,uFogK:Tt.fogK,uEye:Tt.eye,tN:tr,...n});let s=t==="model"||t==="kit";i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uWind;uniform vec4 uPush;varying vec3 vW;varying vec3 vWN;${s?"attribute vec4 aA;attribute vec4 aB;varying vec3 vA;varying vec3 vB;varying float vM;varying float vS;varying vec2 vK;varying vec3 vL;":""}${r.vhead??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${s?"vA=aA.rgb;vB=aB.rgb;vM=aB.a;vS=aA.a*255.;vL=position;"+(t==="kit"?"vK=uv;":"vK=vec2(0.);"):""}${r.sway?`{vec3 o=vec3(0.);
#ifdef USE_INSTANCING
o=instanceMatrix[3].xyz;
#endif
float k=${r.sway.toFixed(3)}*max(0.,transformed.y);float a=uTime*1.35+o.x*.21+o.z*.17;transformed.x+=(sin(a)+.45*sin(a*2.3+transformed.y))*k*uWind;transformed.z+=(cos(a*.83)+.4*sin(a*1.9+transformed.x))*k*uWind*.7;}`:""}${r.vert??""}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vec4 wp4=vec4(transformed,1.);
#ifdef USE_INSTANCING
wp4=instanceMatrix*wp4;
#endif
vW=(modelMatrix*wp4).xyz;vWN=inverseTransformDirection(transformedNormal,viewMatrix);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime,uNight,uWet,uFlash,uGlow,uFade,uFogK;uniform vec3 uRimC,uSun,uTint,uFogC,uEye;varying vec3 vW;varying vec3 vWN;${s?"varying vec3 vA;varying vec3 vB;varying float vM;varying float vS;varying vec2 vK;varying vec3 vL;":""}float gEmit=0.;vec3 gGlow=vec3(0.);${ji}vec3 lin(vec3 c){return pow(c,vec3(2.2));}${r.head??""}`).replace("#include <color_fragment>",`#include <color_fragment>
if(uFade<.995){float dt=fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))));if(dt>uFade)discard;}
${t==="model"?"float mk=(vM-.502)*.398;float aw=max(fwidth(mk),.0006);diffuseColor.rgb=lin(mix(vA,vB,smoothstep(-aw,aw,mk)))*uTint;if(vS>8.5&&vS<9.5)gEmit=.75+.12*sin(uTime*5.+vL.y*9.);":""}${t==="kit"?M1:""}${r.body??""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(r.norm??"")).replace("#include <opaque_fragment>",`{vec3 V=normalize(vViewPosition);float fr=1.-max(0.,dot(normal,V));vec3 sv=normalize((viewMatrix*vec4(uSun,0.)).xyz);float rl=smoothstep(.66,.74,fr)*smoothstep(-.25,.35,dot(normal,sv)+.2);outgoingLight+=rl*uRimC*(diffuseColor.rgb*.55+.05)*${(r.rim??1).toFixed(2)}*(1.-uNight*.55);${t==="model"||t==="plain"?"outgoingLight+=(diffuseColor.rgb+vec3(.045,.022,.02))*mix(vec3(.13,.12,.15),vec3(.3,.28,.36),uNight);":""}outgoingLight+=gGlow+diffuseColor.rgb*gEmit+diffuseColor.rgb*uGlow;outgoingLight=mix(outgoingLight,vec3(1.,.97,.9),uFlash);${r.late??""}${_d}}
#include <opaque_fragment>`)},e}var M1=`float kd=floor(vM*255./25.+.5);vec3 ca=lin(vA),cb=lin(vB);diffuseColor.rgb=ca;
if(kd==1.){float r=vK.y/.24;float i=floor(r),f=fract(r);float e=fwidth(r);float ln=1.-smoothstep(.05,.05+e*1.5,f);float tone=h21(vec2(i,floor(vK.x/2.3+h21(vec2(i,3.))*5.)));diffuseColor.rgb=ca*(.88+.2*tone);float gr=vn(vec2(vK.x*1.3+i*9.,vK.y*26.));diffuseColor.rgb*=1.-.13*step(.72,gr);diffuseColor.rgb=mix(diffuseColor.rgb,ca*.42,ln*(1.-smoothstep(.25,.9,e)));float pl=fb(vW.xz*.7+vW.y*.9);diffuseColor.rgb=mix(diffuseColor.rgb,cb,smoothstep(.74,.76,pl)*.55);}
else if(kd==2.){float r=vK.x/.19;float w=sin(r*6.2831);float fw=1.-smoothstep(.3,1.1,fwidth(r));diffuseColor.rgb=ca*(1.+(.17*smoothstep(.1,.35,w)-.2*smoothstep(.45,.7,-w))*fw);float ru=fb(vec2(vK.x*1.1,vK.y*.34)+floor(vK.x/1.6)*3.7);diffuseColor.rgb=mix(diffuseColor.rgb,cb*(.86+.14*w*fw),smoothstep(.53,.56,ru));float sh=fract(vK.y/1.7);diffuseColor.rgb*=1.-.28*(1.-smoothstep(.015,.03,sh));}
else if(kd==3.){float r=vK.y/.34;float j=floor(r);float st=vn(vec2(vK.x*17.+j*5.,r*1.5));diffuseColor.rgb=mix(ca,cb,smoothstep(.45,.5,st));diffuseColor.rgb*=1.-.3*(1.-smoothstep(.0,.22,fract(r+.12*vn(vec2(vK.x*5.,j)))));}
else if(kd==4.){vec2 q=vK/vec2(.72,.42);q.x+=mod(floor(q.y),2.)*.5+.15*vn(floor(q.yy));vec2 c=floor(q),f=fract(q);float ed=min(min(f.x,1.-f.x)*1.7,min(f.y,1.-f.y));diffuseColor.rgb=ca*(.82+.3*h21(c));diffuseColor.rgb=mix(ca*.5,diffuseColor.rgb,smoothstep(.05,.05+fwidth(q.y)*1.5,ed+.03*vn(vK*9.)));diffuseColor.rgb=mix(diffuseColor.rgb,cb,smoothstep(.62,.64,fb(vW.xz*.8+vW.y*.5)));}
else if(kd==5.){float n=uNight;diffuseColor.rgb=mix(ca,lin(vec3(1.,.77,.38)),n*.9);gGlow=lin(vec3(1.,.66,.26))*n*.9;}
else if(kd==6.){float s=fract(vK.y*3.);diffuseColor.rgb=mix(ca,cb,step(.5,s));}
else if(kd==7.){float s=sin((vK.x*9.+vK.y*16.)*3.1416);diffuseColor.rgb=mix(ca,cb,smoothstep(.2,.5,s));}
else if(kd==8.){gGlow=ca*(.35+.9*uNight);}
diffuseColor.rgb*=uTint;`;function Pi(r={}){let t={uRes:Tt.res,uPx:{value:r.px??2.4},uInk:{value:bd},uK:Tt.ink,uTime:Tt.time,uWind:Tt.wind,uFogC:Tt.fogC,uFar:{value:r.far??60},uFade:{value:1}};return new Ve({side:Ke,uniforms:t,vertexShader:`uniform vec2 uRes;uniform float uPx,uK,uTime,uWind,uFar;varying float vF;${r.kit?"attribute vec3 aS;":""}
#include <common>
#include <skinning_pars_vertex>
void main(){
#include <beginnormal_vertex>
${r.kit?"objectNormal=aS;":""}
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <begin_vertex>
#include <skinning_vertex>
${r.sway?`{vec3 o=vec3(0.);
#ifdef USE_INSTANCING
o=instanceMatrix[3].xyz;
#endif
float k=${r.sway.toFixed(3)}*max(0.,transformed.y);float a=uTime*1.35+o.x*.21+o.z*.17;transformed.x+=(sin(a)+.45*sin(a*2.3+transformed.y))*k*uWind;transformed.z+=(cos(a*.83)+.4*sin(a*1.9+transformed.x))*k*uWind*.7;}`:""}vec4 p=vec4(transformed,1.);vec3 n=objectNormal;
#ifdef USE_INSTANCING
p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
#endif
vec4 mv=modelViewMatrix*p;gl_Position=projectionMatrix*mv;vec3 vn=normalize(normalMatrix*n);float d=-mv.z;vF=smoothstep(uFar,uFar*.55,d);float w=uPx*uK*vF*clamp(9./max(d,1.),.38,1.25);vec2 dir=vn.xy/max(length(vn.xy),.15);gl_Position.xy+=dir*w*2./uRes*gl_Position.w;gl_Position.z+=.00004*gl_Position.w;}`,fragmentShader:`uniform vec3 uInk,uFogC;uniform float uFade;varying float vF;void main(){if(vF<.03)discard;if(uFade<.995){float dt=fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))));if(dt>uFade)discard;}gl_FragColor=vec4(mix(uFogC,uInk,.55+.45*vF),1.);
#include <colorspace_fragment>
}`})}function km(r,t,e){let n=new me,i=(l,c,h,d=!0)=>n.setAttribute(l,new Ce(c,h,d)),s=new Int16Array(r,t+e.P,e.n*3),a=new Float32Array(e.n*3),o=e.R/32767;for(let l=0;l<a.length;l++)a[l]=s[l]*o;return i("position",a,3,!1),i("normal",new Int8Array(r,t+e.N,e.n*4),4),i("aA",new Uint8Array(r,t+e.A,e.n*4),4),i("aB",new Uint8Array(r,t+e.B,e.n*4),4),i("skinIndex",new Uint8Array(r,t+e.J,e.n*4),4,!1),i("skinWeight",new Uint8Array(r,t+e.W,e.n*4),4),e.U!==void 0&&i("aU",new Uint8Array(r,t+e.U,e.n*4),4),n.setIndex(new Ce(e.wide?new Uint32Array(r,t+e.I,e.i):new Uint16Array(r,t+e.I,e.i),1)),n.boundingSphere=new pn(new D(0,e.R*.45,0),e.R*1.25),n}function vs(r){let t=new DataView(r).getUint32(0,!0);return JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,t))).map(n=>({name:n.name,meta:n.meta,face:n.face,bones:n.bones,geo:km(r,4+t,n.geo),fg:n.fg?km(r,4+t,n.fg):null}))}var Qc={none:[0,0,0],smile:[.55,.5,0],grin:[.7,.42,0],smirk:[.05,.35,1],flat:[0,-.05,0],cat:[0,.3,2],sad:[0,-.4,0],fang:[.5,.45,3]},S1=`varying vec4 vF;uniform vec3 uIris,uWhite,uLid,uBrowC;uniform vec4 uOrb;uniform vec4 uGaze;uniform vec4 uMouth;uniform vec4 uMood;
float sd(float d){float w=fwidth(d);return smoothstep(w,-w,d);}
vec4 eye(vec2 p,float side){p*=uOrb.w;float bx=uOrb.w>1.2?1.:0.;vec3 K=vec3(.027,.008,.032);vec4 o=vec4(0.);
float r=length(p*vec2(1.06,1.));float in1=r-.86;vec3 c=uWhite*mix(1.,.8,smoothstep(.1,.75,p.y+.12*p.x));
vec2 q=p-vec2(uGaze.x*.3-side*.06,uGaze.y*.24-.02);float ir=.52*uOrb.x;float e=length(q);c=mix(c,K,sd(e-ir-.045));vec3 ic=mix(uIris*1.35,uIris*.5,smoothstep(-.35,.35,q.y));c=mix(c,ic,sd(e-ir));
float pu=uOrb.y<.5?e-ir*.56:uOrb.y<1.5?length(q*vec2(3.2,1.))-ir*.86:uOrb.y<2.5?max(abs(q.x)-ir*.72,abs(q.y)-ir*.24):e-ir*.3;c=mix(c,K,sd(pu));
c=mix(c,vec3(1.),sd(length(q-vec2(-.2,.25)*uOrb.x)-.155*uOrb.x));c=mix(c,vec3(1.),.85*sd(length(q-vec2(.17,-.2)*uOrb.x)-.07*uOrb.x));
float cl=uGaze.z,hp=uGaze.w;float top=mix(.98,-.34,cl)-.16*p.x*p.x-(p.x*side)*uMood.x*.42-max(0.,uMood.x)*.16;float lt=top-p.y;c=mix(c,uLid,sd(lt));c=mix(c,K,sd(abs(lt)-.055)*step(.02,cl+abs(uMood.x)+.0));if(bx>.5)c=mix(c,K,sd(abs(r-.84)-.07)*step(0.,p.y));
float bot=-1.05+hp*.86-.28*hp*p.x*p.x*2.2;float lb=p.y-bot;c=mix(c,uLid,sd(lb)*step(.02,hp));c=mix(c,K,sd(abs(lb)-.055)*step(.02,hp));
if(uMood.w>.5){float a=atan(q.y,q.x),sp=length(q);float s=fract(a/6.2831+sp*1.9-uTime*.9);c=mix(uWhite,K,smoothstep(.42,.5,s)*smoothstep(1.,.9,s));}
o=vec4(mix(c,K,sd(-(in1+.085))),sd(r-.98));
if(cl>.97&&hp<.5){float cv=abs(p.y+.12-.3*p.x*p.x+.1)-.075;o=vec4(mix(uLid,K,sd(cv)*step(abs(p.x),.86)),sd(r-.98));}
if(bx>.5){float by=1.16+uMood.y*.16+(p.x*side)*(uMood.x*.34+.1)-.1*p.x*p.x;float th=.15*(1.-.55*smoothstep(.2,1.05,-p.x*side));float b=max(abs(p.y-by)-th,abs(p.x)-.95);o=mix(o,vec4(uBrowC,1.),sd(b));}
return o;}
vec4 mouthy(vec2 p){if(uMouth.w<0.)return vec4(0.);vec3 K=vec3(.027,.008,.032);float op=uMouth.x,cu=uMouth.y,st=uMouth.w;float W=.9;p.y+=cu*.35;float sk=st>.5&&st<1.5?p.x*.28:0.;float x=p.x/W;
float up=cu*(x*x)-.0+sk;if(st>1.5&&st<2.5)up=.26*abs(sin(x*3.1416))*-1.+.16+cu*.2*x*x;float lo=up-op*1.25*sqrt(max(0.,1.-x*x))-.0;
float e=max(abs(p.x)-W,0.);float ins=max(p.y-up,lo-p.y);float a=max(ins-.07,abs(p.x)-W);vec4 o=vec4(K,sd(a));if(op<.04){float l=max(abs(p.y-up)-.085*(1.-.55*x*x),abs(p.x)-W);return vec4(K,sd(l));}
vec3 c=vec3(.33,.03,.06);float ty=lo+op*.5;c=mix(c,vec3(.86,.27,.3),sd(length((p-vec2(0.,lo+op*.16))*vec2(.95,1.5/max(.4,op)))-.52));
if(uMouth.z>.5){float tl=up-min(.3,op*.42);float t=sd(tl-p.y);vec3 tc=vec3(1.,.95,.83);tc=mix(tc,uMood.z>.5?vec3(.62,.86,.95)*(.75+.6*step(.5,fract(p.x*7.+p.y*3.))):tc,uMood.z);float g=abs(fract(p.x*uMouth.z*.55)-.5);tc=mix(K*3.,tc,smoothstep(.02,.07,g));if(st>2.5){t=0.;for(int s=-1;s<2;s+=2){vec2 f=p-vec2(float(s)*.46,up);t=max(t,sd(max(abs(f.x)*1.6+f.y*-.55-.16,f.y)));}tc=vec3(1.,.95,.83);}c=mix(c,tc,t);}
c=mix(K,c,sd(ins+.05));o.rgb=c;return o;}`,jc=r=>new Vt().setHex(r,dn);function w1(r){let[t,e,n]=Qc[r.mouth??"smile"]??Qc.smile,i={round:0,slit:1,bar:2,dot:3}[r.pupil??"round"];return an({kind:"plain",rim:0,cut:.5,vhead:"attribute vec4 aU;varying vec4 vF;",vert:"vF=aU;",head:S1,body:"{vec2 p=vF.xy*2.-1.;float k=floor(vF.z*2.55+.5);vec4 f=k>1.5?mouthy(p):eye(p,k<.5?-1.:1.);if(f.a<.5)discard;diffuseColor=vec4(f.rgb,1.);}",uniforms:{uIris:{value:jc(r.iris)},uWhite:{value:jc(r.white??16775404)},uLid:{value:jc(r.lid)},uBrowC:{value:jc(r.brow??r.lid)},uOrb:{value:new pe(r.size??1,i,0,r.brow!==void 0?1.5:1.08)},uGaze:{value:new pe(0,0,r.sleepy?.36:0,0)},uMouth:{value:new pe(t,e,r.teeth??0,r.mouth==="none"?-1:n)},uMood:{value:new pe(0,0,0,0)}}})}var _o=class{u;spec;mood="calm";open=0;lookX=0;lookY=0;blink=1+Math.random()*3;b=0;lx=0;ly=0;m={a:0,br:0,lid:0,hp:0,op:0,cu:0};base;constructor(t,e){let n=t.userData.u;this.u=Object.fromEntries(Object.keys(n).map(i=>[i,n[i].value])),this.spec=e,this.base=Qc[e.mouth??"smile"]??Qc.smile}tick(t,e){let n=this.spec,i=n.sleepy?.36:n.size===.99?.24:0,[s,a]=this.base,o=n.brow!==void 0&&n.mouth==="grin"?.5:0,l=0,c=i,h=0,d=s*.8,u=a;switch(this.mood){case"happy":h=.8,l=.6,d=Math.max(.5,s),u=.6,c=Math.min(c,.1);break;case"angry":o=1.15,l=-.5,d=Math.max(.35,s*.8),u=-.3,c=.05;break;case"hurt":o=-.9,c=.98,d=.6,u=-.5;break;case"sleepy":c=.72,d=0,u=.1,l=.4;break;case"dizzy":d=.5,u=-.1;break;case"ko":c=1,d=.25,u=-.4;break;case"stoned":c=.55,h=.45,d=.1,u=.5,l=.5;break;case"talk":d=.15+.55*Math.abs(Math.sin(e*13)*Math.sin(e*5.3));break}d=Math.max(d,this.open),this.blink-=t,this.blink<0&&(this.blink=1.6+Math.random()*4,this.b=1),this.b=Math.max(0,this.b-t*7);let f=this.mood==="hurt"||this.mood==="ko"?0:Math.sin(Math.min(1,this.b)*Math.PI),p=1-Math.exp(-t*14),x=this.m;x.a+=(o-x.a)*p,x.br+=(l-x.br)*p,x.lid+=(c-x.lid)*p,x.hp+=(h-x.hp)*p,x.op+=(d-x.op)*(1-Math.exp(-t*24)),x.cu+=(u-x.cu)*p,this.lx+=(this.lookX-this.lx)*p,this.ly+=(this.lookY-this.ly)*p,this.u.uGaze.set(this.lx,this.ly,Math.max(x.lid,f),x.hp),this.u.uMood.x=x.a,this.u.uMood.y=x.br,this.u.uMood.w=this.mood==="dizzy"?1:0,this.u.uMouth.w>=0&&(this.u.uMouth.x=x.op,this.u.uMouth.y=x.cu)}},E1=null;function T1(r){let t=r.map(([i])=>{let s=new Or;return s.name=i,s}),e=r.map(i=>new D(i[2],i[3],i[4]));r.forEach(([,i],s)=>{t[s].position.copy(e[s]),i>=0&&(t[s].position.sub(e[i]),t[i].add(t[s]))});let n=t.map(i=>i.position.clone());return t[0].updateMatrixWorld(!0),{list:t,rest:n,skel:new za(t)}}function Zr(r,t=2.6){let e=new we,{list:n,rest:i,skel:s}=T1(r.bones),a=an({kind:"model"}),o=Pi({skin:!0,px:t,far:75});e.add(n[0]);let l=new Dt,c=(u,f,p=!1,x=0)=>{let g=new ka(u,f);return g.bind(s,l),g.frustumCulled=!1,g.castShadow=p,g.receiveShadow=!!p,g.renderOrder=x,e.add(g),g};c(r.geo,a,!0),c(r.geo,o);let h=null,d=null;return r.fg&&r.face&&(h=w1(r.face),c(r.fg,h,!1,1),d=new _o(h,r.face)),{root:e,bones:Object.fromEntries(n.map(u=>[u.name,u])),list:n,rest:i,skel:s,mats:{body:a,face:h,ink:o},face:d,h:r.meta.h??1.6,meta:r.meta,dispose(){e.removeFromParent(),s.dispose(),a.dispose(),h?.dispose(),o.dispose()}}}var ih=[5911576,3107658,3108784,11564830,8010394,9214115],eh=new Map,nh=new Map,Sd=(r,t=!1)=>{let e=new Map(r.map(n=>[n.name,n]));t?nh=e:eh=e,eh.size||(eh=e),nh.size||(nh=e)},zm=[{torso:[.92,1.02,.94],belly:[.86,1.04,.88],hips:[.94,1,.95],arm:[.9,1.02],leg:[.9,1.06],head:1.04,foot:1.02,hand:1.05},{torso:[1.24,1.04,1.22],belly:[1.1,1,1.12],hips:[1.08,1,1.1],arm:[1.38,1],leg:[1.22,.98],head:1.06,foot:1.16,hand:1.26},{torso:[1.26,1,1.36],belly:[1.5,1.02,1.72],hips:[1.38,1,1.5],arm:[1.28,.97],leg:[1.3,.9],head:1.1,foot:1.12,hand:1.14},{torso:[.98,1.14,.96],belly:[.86,1.16,.88],hips:[.92,1.02,.94],arm:[.88,1.18],leg:[.86,1.26],head:1,foot:1.14,hand:1.14},{torso:[1.12,.86,1.1],belly:[1.18,.82,1.2],hips:[1.14,.92,1.15],arm:[1.16,.84],leg:[1.16,.74],head:1.14,foot:1.08,hand:1.08}],sh={};for(let[r,t]of[[-1,"L"],[1,"R"]])sh["arm"+t]=new D(r*.16,-.22,0).normalize(),sh["fore"+t]=new D(r*.14,-.21,.03).normalize();function A1(r,t){return t==="chest"||t==="jch"||t==="jcape"?{g:r.torso,len:r.torso[1]}:t==="spine"?{g:r.belly,len:r.belly[1]}:t==="hips"?{g:r.hips,len:r.hips[1]}:t==="jcap2"?{g:[r.hips[0],1,1],len:r.torso[1]}:sh[t]?{g:[r.arm[0],r.arm[0],r.arm[0]],len:r.arm[1],ax:sh[t]}:/^(leg|shin)/.test(t)?{g:[r.leg[0],r.leg[1],r.leg[0]],len:r.leg[1]}:/^hand/.test(t)?{g:[r.hand,r.hand,r.hand],len:r.hand}:/^foot/.test(t)?{g:[r.foot,r.foot,r.foot],len:r.foot}:t==="neck"?{g:[(1+r.torso[0])/2,1,(1+r.torso[0])/2],len:1}:t==="root"?{g:[1,1,1],len:1}:{g:[r.head,r.head,r.head],len:r.head}}var Md=[.17,.194,.182],R1=new Kt,Ni=new D,th=new D;function C1(r,t=[]){let e=["base"],n=(i,s)=>{s&&s!=="none"&&e.push(i+":"+s)};(r.top==="shirt"||r.top==="stripe")&&e.push("torso"),e.push(r.legs==="long"||r.legs==="flare"?"ankle":"legskin"),n("hair",r.hair),n("hat",r.hat),n("top",r.top),n("legs",r.legs),n("shoes",r.shoes),n("face",r.face),n("extra",r.extra),n("beard",r.beard);for(let i of t)e.push("prop:"+i);return e}var I1=(r,t)=>{let e=[r>>16&255,r>>8&255,r&255],n=[255,226,200];return e.map((i,s)=>Math.round(i+(n[s]-i)*t))},Om=r=>[r>>16&255,r>>8&255,r&255];function Bm(r,t=[],e=!1){let n=e?nh:eh,i=C1(r,t).map(b=>n.get(b)).filter(Boolean),s=n.get("base"),a=zm[r.body]??zm[0],o=s.bones,l=o.map(b=>new D(b[2],b[3],b[4])),c=[],h=o.map(([b])=>{let _=A1(a,b);if(!_.ax)return new Kt().set(_.g[0],0,0,0,_.g[1],0,0,0,_.g[2]);let v=_.ax,S=_.g[0],T=_.len-S;return new Kt().set(S+T*v.x*v.x,T*v.x*v.y,T*v.x*v.z,T*v.x*v.y,S+T*v.y*v.y,T*v.y*v.z,T*v.x*v.z,T*v.y*v.z,S+T*v.z*v.z)});o.forEach(([,b],_)=>{c.push(b<0?l[_].clone():Ni.copy(l[_]).sub(l[b]).applyMatrix3(h[b]).add(c[b]).clone())});let d=o.findIndex(b=>b[0]==="footL"),u=.09*a.foot-c[d].y;for(let b=1;b<c.length;b++)c[b].y+=u;let f=b=>{let _=0,v=0;for(let{g:X}of b)_+=X.attributes.position.count,v+=X.index.count;let S=new Float32Array(_*3),T=new Int8Array(_*4),C=new Uint8Array(_*4),I=new Uint8Array(_*4),P=new Uint8Array(_*4),N=new Uint8Array(_*4),F=new Uint8Array(_*4),z=new Uint32Array(v),H=0,B=0,$=r.hat!=="none"&&r.hat!=="visor",G=Om(Ls[r.skin]),j=I1(Ls[r.skin],.32),at=X=>Om(fr[[0,0,r.c.hair,r.c.hat,r.c.top,r.c.legs,r.c.shoes,r.c.extra][X]]??16777215);for(let{g:X,n:ft}of b){let At=X.attributes.position.array,Bt=X.attributes.position.count,vt=X.attributes.skinIndex.array,Ht=X.attributes.skinWeight.array,Ae=X.attributes.aA.array,Gt=X.attributes.aB.array;T.set(X.attributes.normal.array,H*4),P.set(vt,H*4),N.set(Ht,H*4),X.attributes.aU&&F.set(X.attributes.aU.array,H*4);for(let zt=0;zt<Bt;zt++){if(Ni.set(At[zt*3],At[zt*3+1],At[zt*3+2]),$&&ft.startsWith("hair:")&&Ni.y>1.59){let Yt=Ni.y-1.55,$t=Math.hypot(Ni.x/Md[0],Yt/Md[1],(Ni.z+.005)/Md[2]);$t>1&&Ni.set(Ni.x/$t,1.55+Yt/$t,(Ni.z+.005)/$t-.005)}let tt=0,ht=0,rt=0;for(let Yt=0;Yt<4;Yt++){let $t=Ht[zt*4+Yt]/255;if(!$t)continue;let le=vt[zt*4+Yt];th.copy(Ni).sub(l[le]).applyMatrix3(h[le]).add(c[le]),tt+=th.x*$t,ht+=th.y*$t,rt+=th.z*$t}S[(H+zt)*3]=tt,S[(H+zt)*3+1]=ht,S[(H+zt)*3+2]=rt;let _t=Ae[zt*4+3],ot=(H+zt)*4,Xt=[Ae[zt*4],Ae[zt*4+1],Ae[zt*4+2]],Ct=[Gt[zt*4],Gt[zt*4+1],Gt[zt*4+2]];if(_t===11)Xt=G,Ct=ft==="base"?Ct.map((Yt,$t)=>Yt*G[$t]/255):G;else if(_t===54)Xt=at(4),Ct=G;else if(_t>10){let Yt=at(_t%10===1?2:_t>30?_t-30:_t-10);Xt=Xt.map(($t,le)=>$t*Yt[le]/255),ft==="top:shirt"&&r.c.top===4?Ct=[235,226,210]:_t<30&&(Ct=Ct.map(($t,le)=>$t*Yt[le]/255))}C[ot]=Xt[0],C[ot+1]=Xt[1],C[ot+2]=Xt[2],C[ot+3]=_t===9?9:0,I[ot]=Ct[0],I[ot+1]=Ct[1],I[ot+2]=Ct[2],I[ot+3]=Gt[zt*4+3]}let se=X.index.array;for(let zt=0;zt<se.length;zt++)z[B+zt]=se[zt]+H;H+=Bt,B+=se.length}let st=new me,Ft=(X,ft,At,Bt)=>st.setAttribute(X,new Ce(ft,At,Bt));return Ft("position",S,3,!1),Ft("normal",T,4,!0),Ft("aA",C,4,!0),Ft("aB",I,4,!0),Ft("skinIndex",P,4,!1),Ft("skinWeight",N,4,!0),b[0].g.attributes.aU&&Ft("aU",F,4,!0),st.setIndex(new Ce(_>65535?z:new Uint16Array(z),1)),st.boundingSphere=new pn(new D(0,.9,0),1.6),st},p=f(i.map(b=>({g:b.geo,n:b.name}))),x=f([{g:s.fg,n:"face"}]),g=fr[r.c.hair],m=r.hair==="none"||r.hair==="neon"?3809816:g,E=r.extra==="grill",w=Zr({name:"person",meta:{h:c[5].y+.36*a.head,gait:"person",top:c[5].y},face:{...s.face,size:.99,iris:ih[r.eyes]??ih[0],lid:Ls[r.skin],brow:m===15986658?14209224:m,mouth:E?"grin":"smile",teeth:7},bones:o.map((b,_)=>[b[0],b[1],c[_].x,c[_].y,c[_].z]),geo:p,fg:x});E&&w.face&&(w.face.u.uMood.z=1);let y=w.dispose;return w.dispose=()=>{y(),p.dispose(),x.dispose()},w}var on=ca+1;function Hm(r){let t=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,252))),e=256,n=new Float32Array(r,e,t.n*7);e+=n.byteLength;let i=new Int16Array(r,e,on*on);e+=i.byteLength+3&-4;let s=new Uint8Array(r,e,on*on);e+=s.byteLength+3&-4;let a=new Uint8Array(r.slice(e,e+on*on*4)),o=[];for(let x=0;x<t.n;x++){let g=x*7;o.push({k:t.names[n[g]],x:n[g+1],z:n[g+2],y:n[g+3],s:n[g+4],yaw:n[g+5],v:n[g+6]})}cf(i,o);let l=new Uint16Array(on*on),c=new Uint8Array(on*on*4);for(let x=0;x<on;x++)for(let g=0;g<on;g++){let m=x*on+g,E=i[m-(g?1:0)],w=i[m+(g<ca?1:0)],y=i[m-(x?on:0)],b=i[m+(x<ca?on:0)],_=(E-w)/200,v=(y-b)/200,S=1/Math.hypot(_,1,v);l[m]=ao.toHalfFloat(i[m]/100),c[m*4]=(_*S*.5+.5)*255,c[m*4+1]=(v*S*.5+.5)*255,c[m*4+2]=s[m],c[m*4+3]=255}let h=(x,g,m,E,w,y=.6)=>{let b=Math.hypot(m,E)/2+2,_=Math.sin(w),v=Math.cos(w);for(let S=Math.floor(g-b+Ui);S<=g+b+Ui;S++)for(let T=Math.floor(x-b+Ui);T<=x+b+Ui;T++){let C=T-Ui-x,I=S-Ui-g,P=Math.abs(C*v-I*_)-m/2,N=Math.abs(C*_+I*v)-E/2,F=Math.max(P,N),z=(S*on+T)*4+3;c[z]=Math.min(c[z],ie(F/y,0,1)*255)}};for(let x of Kn){h(x.x,x.z,x.w+.4,x.d+.4,x.yaw);let g=Math.sin(x.yaw),m=Math.cos(x.yaw),E=x.d/2+1.6;h(x.x+g*E,x.z+m*E,x.w+.4,3.6,x.yaw)}for(let x of Ge)h(x.x,x.z,3,3,0);for(let x of ko)h(x.x,x.z,2,2,0);h(24,-130,17,17,.3,5),h(kn.x,kn.z,13,13,0,1.5),h(mr.x,mr.z,10,10,.4,1.5),h(Uh.x,Uh.z,4,3,.25),h(0,168,5,10,0),h(is.x,is.z,is.w,is.len,is.yaw);let d=(x,g,m)=>{let E=new pi(x,on,on,g,m);return E.magFilter=E.minFilter=$e,E.wrapS=E.wrapT=Zn,E.unpackAlignment=1,E.needsUpdate=!0,E},u=d(l,gs,Wn),f=d(c,In,gn),p=d(a,In,gn);return{props:o,tH:u,tA:f,tK:p,uni:{tH:{value:u},tA:{value:f},tK:{value:p}}}}var Mo=`uniform sampler2D tH,tA,tK;vec2 luv(vec2 p){return (p+320.5)/641.;}
vec3 hx(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
vec3 meadow(vec2 p,float j){float n=fb(p*.045)+.1*vn(p*.9);vec3 c=mix(hx(92.,176.,62.),hx(138.,203.,72.),smoothstep(.52,.535,n));c=mix(c,hx(66.,152.,60.),smoothstep(.43,.415,n));vec3 d=mix(hx(52.,132.,62.),hx(74.,156.,60.),smoothstep(.5,.515,n));return mix(c,d,j);}
vec3 ground(vec2 p,float y,vec4 a,vec4 k,vec3 n,float near){float nz=vn(p*1.1)*.6+vn(p*3.7)*.4;vec3 c=meadow(p,smoothstep(.35,.65,k.g+(nz-.5)*.5));
float st=vn(vec2(p.x*2.6+p.y*.7,p.y*9.));c=mix(c,c*1.17,step(.74,st)*near);c=mix(c,c*.86,step(st,.2)*near);
float farm=step(.5,k.a+(nz-.5)*.25);if(farm>.5&&abs(p.x+128.)<36.5){float tz=(46.-p.y)/13.;float f=fract(tz);if(tz>0.&&tz<5.){float bed=smoothstep(.1,.11,f+(nz-.5)*.03)*smoothstep(.76,.75,f+(nz-.5)*.03);float fr=abs(fract(p.y/1.05)-.5);vec3 so=mix(hx(126.,68.,44.),hx(158.,92.,56.),smoothstep(.2,.24,fr+(nz-.5)*.12));so=mix(so,hx(94.,48.,38.),step(fr+(nz-.5)*.1,.09));c=mix(c,so,bed);}}
float pa=a.b+(nz-.5)*.35;vec3 pc=mix(hx(226.,178.,112.),hx(240.,200.,136.),smoothstep(.5,.52,vn(p*.55+3.)));float pb=vn(p*4.6);pc=mix(pc,hx(204.,150.,98.),step(.86,pb));pc=mix(pc,hx(248.,222.,170.),step(pb,.1));c=mix(c,c*.72,smoothstep(.3,.32,pa));c=mix(c,pc,smoothstep(.42,.44,pa));
float sa=max(k.r,smoothstep(2.1,1.2,y)*step(k.a,.8));vec3 sc=mix(hx(250.,225.,166.),hx(241.,207.,142.),smoothstep(.5,.52,fb(p*.11)));float rp=sin(p.y*3.4+vn(p*.5)*7.+p.x*.6);sc=mix(sc,sc*.93,step(.82,rp)*near);sc=mix(sc,hx(255.,240.,200.),step(.86,vn(p*7.))*near);float wet=smoothstep(.62,.5,y+(nz-.5)*.35);sc=mix(sc,hx(214.,166.,112.),wet);sc=mix(sc,hx(120.,190.,160.),smoothstep(-.3,-3.5,y));c=mix(c,sc,smoothstep(.5,.53,sa+(nz-.5)*.45));
float sl=1.-n.y;float ro=smoothstep(.3,.33,sl+(nz-.5)*.12);float ly=y*.55+fb(p*.13)*3.;float bd=fract(ly);vec3 rc=mix(hx(160.,128.,136.),hx(188.,154.,146.),smoothstep(.35,.38,vn(vec2(floor(ly)*7.,(p.x+p.y)*.18))));rc=mix(rc,hx(116.,86.,112.),step(bd,.1));rc=mix(rc,hx(214.,180.,158.),step(.9,bd));rc=mix(rc,meadow(p,.5),smoothstep(.57,.585,fb(p*.24+y*.16)+.05*vn(p*3.)));c=mix(c,rc,ro*smoothstep(-.5,.8,y));
return c;}`,Qn=40,rh=ca/Qn,ah=class{group=new we;lods=[];box=[];at=[];constructor(t){let e=an({kind:"ground",rim:0,uniforms:t.uni,vhead:Mo.split(`
`)[0].replace("tH,tA,tK","tH"),vert:"vec2 gp=(instanceMatrix*vec4(position,1.)).xz;transformed.y=texture2D(tH,luv(gp)).r-position.y*1.6;",head:Mo,body:"vec2 gp=vW.xz;vec4 ga=texture2D(tA,luv(gp));vec4 gk=texture2D(tK,luv(gp));vec3 gn=vec3(ga.r*2.-1.,0.,ga.g*2.-1.);gn.y=sqrt(max(.01,1.-gn.x*gn.x-gn.z*gn.z));float gd=length(vW-uEye);diffuseColor.rgb=ground(gp,vW.y,ga,gk,gn,smoothstep(75.,30.,gd));diffuseColor.rgb*=1.-uWet*.22;",norm:"{float rk=smoothstep(.28,.36,1.-gn.y);vec3 q=gn+rk*.55*(vec3(vn(vW.zy*.55),.5,vn(vW.xy*.55+9.))-.5);normal=normalize((viewMatrix*vec4(normalize(q),0.)).xyz);}"});for(let n of[Qn,Qn/2,Qn/5]){let i=[],s=[],a=n+1;for(let h=0;h<=n;h++)for(let d=0;d<=n;d++)i.push(d/n,0,h/n);for(let h=0;h<n;h++)for(let d=0;d<n;d++){let u=h*a+d;s.push(u,u+a,u+1,u+1,u+a,u+a+1)}let o=(h,d)=>{let u=i.length/3;i.push(i[h*3],1,i[h*3+2],i[d*3],1,i[d*3+2]),s.push(h,d,u,d,u+1,u,h,u,d,d,u,u+1)};for(let h=0;h<n;h++)o(h,h+1),o(n*a+h,n*a+h+1),o(h*a,h*a+a),o(h*a+n,h*a+a+n);let l=new me;l.setAttribute("position",new It(i,3)),l.setAttribute("normal",new It(i.map((h,d)=>d%3===1?1:0),3)),l.setIndex(s);let c=new mi(l,e,rh*rh);c.frustumCulled=!1,c.receiveShadow=!0,c.count=0,this.lods.push(c),this.group.add(c)}for(let n=0;n<rh;n++)for(let i=0;i<rh;i++){let s=i*Qn-Ui,a=n*Qn-Ui,o=1e9,l=-1e9;for(let c=0;c<=Qn;c+=5)for(let h=0;h<=Qn;h+=5){let d=bt(s+h,a+c);o=Math.min(o,d),l=Math.max(l,d)}l<-6||(this.at.push([s,a]),this.box.push(new Cn(new D(s,o-2,a),new D(s+Qn,l+1,a+Qn))))}}update(t,e){let n=[0,0,0],i=new Dt;this.box.forEach((s,a)=>{if(!e.intersectsBox(s))return;let o=s.distanceToPoint(t),l=o<55?0:o<130?1:2;i.makeScale(Qn,1,Qn).setPosition(this.at[a][0],0,this.at[a][1]),this.lods[l].setMatrixAt(n[l]++,i)}),this.lods.forEach((s,a)=>{s.count=n[a],s.instanceMatrix.needsUpdate=!0,s.visible=n[a]>0})}},oh=class{group=new we;u;constructor(t){this.u={...t.uni,tN:tr,uTime:Tt.time,uNight:Tt.night,uFogC:Tt.fogC,uFogK:Tt.fogK,uEye:Tt.eye,uSun:Tt.sun,uSunC:{value:new Vt(16773328)},uSky:{value:new Vt(8178664)},uWet:Tt.wet,uLag:{value:new D(No.x,No.z,No.r)}};let e=`varying vec3 vW;varying vec2 vR;uniform float uTime,uNight,uFogK,uWet;uniform vec3 uFogC,uEye,uSun,uSunC,uSky,uLag;${ji}${Mo.split("vec3 meadow")[0]}`,n=`varying vec3 vW;varying vec2 vR;uniform float uTime;void main(){vR=uv;vec3 p=position;vW=(modelMatrix*vec4(p,1.)).xyz;#SEA
gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,i=`float fd=length(vW-uEye);float fa=1.-exp(-pow(fd*uFogK,1.35));c=mix(c,uFogC,clamp(fa,0.,.93));gl_FragColor=vec4(c,al);
#include <colorspace_fragment>
}`,s=new Ve({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:n.replace("#SEA","vW.y+=.05*sin(uTime*.7+vW.x*.08+vW.z*.06);"),fragmentShader:e+`void main(){vec2 p=vW.xz;float h=abs(p.x)<320.&&abs(p.y)<320.?texture2D(tH,luv(p)).r:-9.;float d=vW.y-h;float n=fb(p*.05+vec2(uTime*.012,0.));float d2=d+(n-.5)*2.4*smoothstep(.2,2.,d);
vec3 c=hx(150.,238.,214.);c=mix(c,hx(70.,216.,200.),smoothstep(.42,.47,d2));c=mix(c,hx(34.,190.,192.),smoothstep(1.3,1.36,d2));c=mix(c,hx(20.,156.,186.),smoothstep(2.7,2.78,d2));c=mix(c,hx(16.,122.,170.),smoothstep(4.4,4.5,d2));c=mix(c,hx(12.,98.,150.),smoothstep(6.6,6.7,d2));
float far=length(p-uEye.xz);vec2 w=p*.72+vec2(vn(p*.45+uTime*.22),vn(p*.45-uTime*.18))*1.7;float web=min(abs(vn(w)-.5),abs(vn(w*1.3+17.)-.5)*1.25);float lw=fwidth(vn(w));c=mix(c,c*1.25+.04,(1.-smoothstep(.022,.04+lw,web))*smoothstep(4.5,.8,d2)*smoothstep(90.,30.,far));
float bl=vn(p*.3+vec2(vn(p*.6-uTime*.1),vn(p*.6+uTime*.12))*1.1);c=mix(c,c*.83,smoothstep(.6,.625,bl)*smoothstep(.5,1.2,d2));c=mix(c,c*1.16+.015,smoothstep(.3,.275,bl)*smoothstep(.5,1.2,d2));vec2 wv=vec2(p.x*.09,p.y*.55)+vec2(uTime*.05,uTime*.22);float cr=vn(wv+vn(p*.08)*2.);c=mix(c,c*.86,smoothstep(.66,.68,cr)*smoothstep(1.,3.,d2));c=mix(c,c*1.14+.02,smoothstep(.27,.25,cr)*smoothstep(1.,3.,d2));
vec3 V=normalize(uEye-vW);float fr=pow(1.-max(0.,V.y),4.);c=mix(c,uSky,fr*.55);c*=mix(1.,.3,uNight);c=mix(c,hx(20.,30.,84.)*.7,uNight*.5);
vec3 R=reflect(-V,vec3(0.,1.,0.));float sp=pow(max(0.,dot(normalize(R*vec3(1.,.55,1.)),normalize(uSun*vec3(1.,.55,1.)))),26.);float gl=vn(vec2(p.x*.55,p.y*2.1)+uTime*vec2(.3,.7));c+=uSunC*step(.93-sp*.5,gl)*smoothstep(.06,.3,sp)*.9;
float lg=smoothstep(uLag.z+6.,uLag.z-4.,length(p-uLag.xy));c=mix(c,c*vec3(.75,1.08,1.05),lg);c+=lg*uNight*hx(40.,255.,220.)*(.1+.5*(1.-smoothstep(.02,.05,web)));
float nn=vn(p*.8+uTime*.1);float ed=.13+.11*sin(uTime*.9+n*9.)+nn*.16;float fo=step(d,ed);float ph=fract(uTime*.11+n*1.3);float b2=abs(d-.15-ph*1.1);fo=max(fo,step(b2,.045*(1.-ph)+.01)*step(.34,nn)*step(ph,.86));c=mix(c,mix(vec3(1.,.99,.93),hx(120.,150.,220.),uNight*.75),fo);if(uWet>.05){vec2 rp=p*1.3;vec2 ri=floor(rp);float rt=fract(uTime*1.4+h21(ri));float rr=length(fract(rp)-.5-.25*(vec2(h21(ri+3.),h21(ri+7.))-.5));c+=.22*uWet*step(abs(rr-rt*.42),.03)*(1.-rt)*smoothstep(40.,10.,far);}
float al=max(fo,smoothstep(-.02,.9,d)*.45+.5);al=mix(al,1.,max(fr,smoothstep(2.,4.,d)));`+i}),a=new Vs(900,900,40,40).rotateX(-Math.PI/2),o=new te(a,s);o.renderOrder=2;let l=new te(new ja(440,2600,48,1).rotateX(-Math.PI/2),s);l.position.y=-.12,l.renderOrder=1,this.group.add(o,l);let c=[],h=[],d=6;for(let I=0;I<Ps.length-1;I++)for(let P=0;P<d;P++){let N=P/d,F=(I+N)/(Ps.length-1);c.push(new D(hn(Ps[I][0],Ps[I+1][0],N),lf(F)+.03,hn(Ps[I][1],Ps[I+1][1],N))),h.push(hn(3.6,8.5,F)+3.4)}for(;c.length&&c[c.length-1].y<.07;)c.pop(),h.pop();for(let I=0;I<3;I++)for(let P=1;P<c.length-1;P++)c[P].x=(c[P-1].x+c[P].x*2+c[P+1].x)/4,c[P].z=(c[P-1].z+c[P].z*2+c[P+1].z)/4;let u=[],f=[],p=[],x=0;c.forEach((I,P)=>{let N=c[Math.max(0,P-1)],F=c[Math.min(c.length-1,P+1)],z=Math.hypot(F.x-N.x,F.z-N.z),H=-(F.z-N.z)/z,B=(F.x-N.x)/z;P&&(x+=Math.hypot(I.x-N.x,I.z-N.z));for(let $=0;$<=4;$++){let G=($/2-1)*h[P];u.push(I.x+H*G,I.y,I.z+B*G),f.push($/2-1,x)}if(P)for(let $=0;$<4;$++){let G=(P-1)*5+$;p.push(G,G+1,G+5,G+1,G+6,G+5)}});let g=new me;g.setAttribute("position",new It(u,3)),g.setAttribute("uv",new It(f,2)),g.setIndex(p);let m=new Ve({transparent:!0,depthWrite:!1,side:mn,uniforms:this.u,vertexShader:n.replace("#SEA",""),fragmentShader:e+"void main(){vec2 p=vW.xz;float d=vW.y-texture2D(tH,luv(p)).r;if(d<-.02)discard;vec2 f=vec2(vR.x*5.,vR.y*.5-uTime*.75);float n=vn(f*vec2(1.,.55)+vn(p*.3)*1.5);vec3 c=mix(hx(120.,226.,210.),hx(44.,186.,190.),smoothstep(.3,.36,d+(n-.5)*.4));c=mix(c,hx(24.,146.,172.),smoothstep(.95,1.02,d+(n-.5)*.5));c=mix(c,c*1.25+.05,step(.73,n));c=mix(c,c*.85,step(n,.22));c*=mix(1.,.32,uNight);float fo=step(d,.1+.12*vn(p*1.3+vec2(0.,uTime*.4)));float up=smoothstep(14.,0.,vR.y);fo=max(fo,step(1.-up*.75,vn(p*.9-vec2(0.,uTime*1.1))));fo=max(fo,step(.91,n)*.9);c=mix(c,mix(vec3(1.,.99,.95),hx(130.,160.,225.),uNight*.7),fo);float al=max(fo,smoothstep(0.,.7,d)*.5+.42);"+i}),E=new te(g,m);E.renderOrder=2,E.frustumCulled=!1,this.group.add(E);let w=[],y=[],b=[],_=[[-142,$n.top+.25],[-130,$n.top+.22],[-122.6,$n.top+.15]];for(let I=1;I<=12;I++){let P=I/12;_.push([-122.6+6.4*Math.sqrt(P)*.9+P*.6,$n.top+.1-P*P*.35*25-P*.65*25])}let v=0;_.forEach(([I,P],N)=>{N&&(v+=Math.hypot(I-_[N-1][0],P-_[N-1][1]));let F=3.1+Math.max(0,N-3)*.11;for(let z=0;z<=6;z++){let H=z/3-1;w.push($n.x+H*F,P,I+(N>3?(1-H*H)*.9:0)),y.push(H,v)}if(N)for(let z=0;z<6;z++){let H=(N-1)*7+z;b.push(H,H+7,H+1,H+1,H+7,H+8)}});let S=new me;S.setAttribute("position",new It(w,3)),S.setAttribute("uv",new It(y,2)),S.setIndex(b);let T=new Ve({transparent:!0,side:mn,uniforms:this.u,vertexShader:n.replace("#SEA",""),fragmentShader:e+"void main(){float e=vR.x;float n=vn(vec2(e*6.,vR.y*.22-uTime*1.9));float m=vn(vec2(e*13.+4.,vR.y*.4-uTime*2.6));vec3 c=mix(hx(70.,196.,206.),hx(150.,232.,226.),smoothstep(.42,.46,n));c=mix(c,vec3(1.,1.,.97),smoothstep(.6,.63,m*.6+n*.5));c=mix(c,vec3(1.,1.,.97),smoothstep(.78,.84,abs(e)+m*.16));float b=smoothstep(30.,38.,vR.y);c=mix(c,vec3(1.),step(1.-b,m));c*=mix(1.,.4,uNight);if(abs(e)+m*.13>1.02)discard;float al=.94;"+i}),C=new te(S,T);C.renderOrder=3,this.group.add(C)}};var lh=[{t:0,top:1055306,hor:2902676,fog:2768774,sun:10466559,si:.95,amb:6979552,gnd:5914506,ai:1.1,cl:4873390,cs:2503535,rim:10470655},{t:.2,top:2304616,hor:9067166,fog:6967186,sun:11577599,si:.8,amb:8421592,gnd:8014470,ai:1.15,cl:10121908,cs:4865152,rim:14725375},{t:.255,top:5214168,hor:16759178,fog:16103840,sun:16760968,si:2,amb:12104940,gnd:14191232,ai:1.5,cl:16769208,cs:15241376,rim:16769192},{t:.34,top:3117024,hor:12577004,fog:12641508,sun:16772292,si:2.7,amb:12375295,gnd:14198928,ai:1.75,cl:16775920,cs:12111340,rim:16774352},{t:.5,top:2064348,hor:10805488,fog:11460842,sun:16774362,si:2.85,amb:12376319,gnd:14200976,ai:1.8,cl:16777215,cs:11061486,rim:16775388},{t:.66,top:3114708,hor:16769192,fog:15785136,sun:16768154,si:2.7,amb:12896500,gnd:14721152,ai:1.65,cl:16773324,cs:14723252,rim:16772272},{t:.75,top:4873400,hor:16751196,fog:15768180,sun:16751184,si:2.3,amb:12098272,gnd:14184586,ai:1.4,cl:16760960,cs:13130380,rim:16763016},{t:.81,top:2895736,hor:13131916,fog:9393296,sun:14192832,si:1.1,amb:9075928,gnd:8407178,ai:1.2,cl:14187164,cs:5914504,rim:16754888},{t:.87,top:1055306,hor:2902676,fog:2768774,sun:10466559,si:.95,amb:6979552,gnd:5914506,ai:1.1,cl:4873390,cs:2503535,rim:10470655},{t:1,top:1055306,hor:2902676,fog:2768774,sun:10466559,si:.95,amb:6979552,gnd:5914506,ai:1.1,cl:4873390,cs:2503535,rim:10470655}];function L1(){let r=document.createElement("canvas");r.width=2048,r.height=512;let t=r.getContext("2d"),e=Dn(77),n=(a,o,l,c)=>{t.fillStyle=`rgb(${c},${c},${c})`;for(let h of[a,a-2048,a+2048])t.beginPath(),t.ellipse(h,o,l*.46,l,0,0,7),t.fill()},i=(a,o,l,c)=>{let h=[];l*=.6;let d=Math.round(l/6);for(let u=0;u<d;u++){let f=u/(d-1)*2-1,p=c*Math.sqrt(Math.max(0,1-f*f))*(.55+.45*e());for(let x=0;x<=p;x+=15)h.push([a+f*l/2+(e()-.5)*7,o-x,(13+e()*17)*(1-.35*Math.abs(f))*(1-.25*x/c)])}t.save(),t.beginPath(),t.rect(0,0,2048,o+9),t.clip();for(let[u,f,p]of h)n(u,f,p,40);for(let[u,f,p]of h)n(u-p*.1,f-p*.2,p*.84,120);h.sort((u,f)=>f[1]-u[1]);for(let[u,f,p]of h)f<o-c*.12&&n(u-p*.2,f-p*.32,p*.66,210);for(let[u,f,p]of h)f<o-c*.3&&n(u-p*.3,f-p*.45,p*.42,255);t.restore()};for(let a=0;a<12;a++)i(a*171+e()*110,440+e()*20,120+e()*190,50+e()*165);for(let a=0;a<7;a++)i(e()*2048,150+e()*150,80+e()*110,20+e()*30);let s=new Hs(r);return s.wrapS=ls,s.generateMipmaps=!1,s.minFilter=$e,s}var ch=class{group=new we;sun=new qs(16777215,2.6);hemi=new Ws(16777215,16777215,1.6);dome;u;rain;night=0;wet=0;flash=0;res=34;ru;constructor(t){let e=()=>({value:new Vt});this.u={tN:tr,uTop:e(),uHor:e(),uCl:e(),uCs:e(),uSunC:e(),uSun:Tt.sun,uDir:{value:new D(0,1,0)},uTime:Tt.time,uNight:Tt.night,uCloud:{value:L1()},uCover:{value:0},uFogC:Tt.fogC};let n=new Ve({side:Ke,depthWrite:!1,depthTest:!1,uniforms:this.u,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;uniform vec3 uTop,uHor,uCl,uCs,uSunC,uDir,uFogC;uniform float uTime,uNight,uCover;uniform sampler2D uCloud;${ji}void main(){vec3 d=normalize(vD);float e=max(0.,d.y);vec3 c=mix(uHor,uTop,pow(smoothstep(-.02,.62,e),.72));c=mix(uFogC,c,smoothstep(-.01,.09,d.y));
float s=dot(d,uDir);c+=uSunC*(pow(max(0.,s),9.)*.2+pow(max(0.,s),70.)*.28)*(1.-uNight*.7)*(1.-uCover*.8);float disc=uNight>.5?.9988:.9982;float sd=smoothstep(disc,disc+.00025,s);vec3 moon=vec3(.9,.94,1.)*(1.-.16*step(.56,vn(d.xy*90.)));c=mix(c,uNight>.5?moon:vec3(1.,.97,.82)*1.05,sd*(1.-uCover));c=mix(c,uSunC,smoothstep(disc-.0011,disc-.0008,s)*(1.-sd)*.45*(1.-uCover));
if(uNight>.05&&e>.02){vec2 q=vec2(atan(d.x,d.z)*46.,d.y*64.);vec2 i=floor(q);float h=h21(i);vec2 o=vec2(h21(i+3.),h21(i+9.))*.6+.2;float r=length((fract(q)-o)*vec2(1.,.9));float tw=.6+.4*sin(uTime*2.+h*60.);c+=vec3(1.,.96,.86)*step(.84,h)*smoothstep(.09*h,.02,r)*tw*uNight*(1.-uCover);}
float az=atan(d.x,-d.z)/6.28318+.5;float v=(d.y+.02)/.62;if(v<1.&&v>0.){vec4 k=texture2D(uCloud,vec2(az*1.+uTime*.00045,pow(v,.8)));float a=smoothstep(.45,.6,k.a);float g=k.r;vec3 cc=mix(uCs,mix(uCs,uCl,.5),smoothstep(.3,.34,g));cc=mix(cc,mix(uCs,uCl,.86),smoothstep(.62,.66,g));cc=mix(cc,uCl*1.04,smoothstep(.9,.93,g));cc=mix(uHor,cc,smoothstep(0.,.16,v)*.75+.25);cc+=uSunC*pow(max(0.,s),14.)*.25;c=mix(c,cc,a*smoothstep(0.,.03,v));}
if(uCover>.01){float n=fb(vec2(az*22.+uTime*.02,d.y*5.));vec3 g=mix(uCs*.8,mix(uCs,uCl,.45),smoothstep(.45,.5,n));c=mix(c,g,uCover*.86);}gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});this.dome=new te(new Ki(10,48,32),n),this.dome.frustumCulled=!1,this.dome.renderOrder=-10;let i=this.sun.shadow;this.sun.castShadow=t>0,i.mapSize.set(t||512,t||512),i.normalBias=.05,i.bias=-4e-4,i.camera.near=1,i.camera.far=260,this.setRange(34);let s=1400,a=new Float32Array(s*6),o=new Float32Array(s*2),l=Dn(5);for(let h=0;h<s;h++){let d=l()*40,u=l()*22,f=l()*40;a.set([d,u,f,d,u,f],h*6),o[h*2+1]=1}let c=new me;c.setAttribute("position",new Ce(a,3)),c.setAttribute("aE",new Ce(o,1)),this.ru={uTime:Tt.time,uEye:Tt.eye,uA:{value:0}},this.rain=new Oa(c,new Ve({transparent:!0,depthWrite:!1,uniforms:this.ru,vertexShader:"attribute float aE;uniform float uTime;uniform vec3 uEye;void main(){vec3 p=position;p.y-=uTime*19.;p.x+=uTime*2.;p=mod(p-uEye,vec3(40.,22.,40.))-vec3(20.,9.,20.)+uEye;p.y+=aE*.85;p.x-=aE*.09;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform float uA;void main(){gl_FragColor=vec4(.86,.94,1.,uA*.5);}"})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.rain.renderOrder=6,this.group.add(this.dome,this.sun,this.sun.target,this.hemi,this.rain)}setRange(t){this.res=t;let e=this.sun.shadow.camera;e.left=-t,e.right=t,e.top=t,e.bottom=-t,e.updateProjectionMatrix()}a=new Vt;v=new D;update(t,e,n){let i=0;for(;i<lh.length-2&&lh[i+1].t<t;)i++;let s=lh[i],a=lh[i+1],o=Po(s.t,a.t,t),l=(v,S,T)=>v.set(S).lerp(this.a.set(T),o),c=this.u;l(c.uTop.value,s.top,a.top),l(c.uHor.value,s.hor,a.hor),l(c.uCl.value,s.cl,a.cl),l(c.uCs.value,s.cs,a.cs),l(c.uSunC.value,s.sun,a.sun),l(Tt.fogC.value,s.fog,a.fog),l(this.hemi.color,s.amb,a.amb),l(this.hemi.groundColor,s.gnd,a.gnd),l(Tt.rim.value,s.rim,a.rim);let h=1-Po(.2,.27,t)+Po(.77,.85,t);this.night=h,Tt.night.value=h;let d=(t-.23)/.56,u=d<0||d>1,f=u?((t<.5?t+1:t)-.79)/.44:d,p=hn(-1.25,1.25,f),x=.32+.62*Math.sin(Math.PI*f),g=c.uDir.value.set(-Math.sin(p)*Math.cos(x),Math.sin(x)*(u?.85:1),Math.cos(p)*Math.cos(x)*.82).normalize();Tt.sun.value.copy(g);let m=u?Math.min(1,Math.min(f,1-f)*14):Math.min(1,Math.min(f,1-f)*18+.15);c.uCover.value=e*.95,this.wet+=(e-this.wet)*.02,Tt.wet.value=this.wet,Tt.fogK.value=hn(.00175,.0042,e),Tt.fogC.value.lerp(this.a.set(h>.5?2898544:10467524),e*.6),this.sun.color.copy(c.uSunC.value),this.sun.intensity=hn(s.si,a.si,o)*m*(1-e*.6)+this.flash*5,this.hemi.intensity=hn(s.ai,a.ai,o)*(1-e*.12)+this.flash*2,this.flash*=.88,this.ru.uA.value=e,this.rain.visible=e>.02,Tt.wind.value=1+e*1.6;let E=this.res*2/this.sun.shadow.mapSize.x,w=this.v.copy(n);this.sun.target.position.copy(w),this.sun.position.copy(w).addScaledVector(g,120),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld();let y=this.sun.shadow.camera;y.position.copy(this.sun.position),y.lookAt(w),y.updateMatrixWorld();let b=w.clone().applyMatrix4(y.matrixWorldInverse),_=new D(Math.round(b.x/E)*E-b.x,Math.round(b.y/E)*E-b.y,0).transformDirection(y.matrixWorld).multiplyScalar(Math.hypot(Math.round(b.x/E)*E-b.x,Math.round(b.y/E)*E-b.y));isFinite(_.x)&&(this.sun.position.add(_),this.sun.target.position.add(_),this.sun.target.updateMatrixWorld())}};var wd=r=>{let t=new me;for(let e of["position","normal","aA","aB"])t.setAttribute(e,r.attributes[e]);return t.setIndex(r.index),t};function hh(r,t){let e=he[t],n=wd(r),i=r.attributes.aA.array.slice(),s=r.attributes.aB.array.slice(),a=[0,e.leaf,e.bud,e.hair].map(o=>[o>>16&255,o>>8&255,o&255]);for(let o=0;o<i.length;o+=4){let l=i[o+3];if(l>0&&l<4)for(let c=0;c<3;c++)i[o+c]=i[o+c]*a[l][c]/255,s[o+c]=s[o+c]*a[l][c]/255;i[o+3]=0}return n.setAttribute("aA",new Ce(i,4,!0)),n.setAttribute("aB",new Ce(s,4,!0)),n}var uh=class{near;line=null;far;shade=null;list;cut;n=[0,0,0];constructor(t,e,n,i,s,a,o,l){let c=(h,d)=>{let u=new mi(h,d,s.length);return u.frustumCulled=!1,u.count=0,u.instanceMatrix.setUsage(xo),l.add(u),u};if(this.list=s,this.cut=a,this.near=c(t,n),this.near.receiveShadow=!0,this.far=c(e,n),this.far.receiveShadow=!0,i&&(this.line=c(t,i),this.line.instanceMatrix=this.near.instanceMatrix),o){let h=this.shade=c(e,n);h.castShadow=!0,h.onBeforeRender=()=>{h.count=0},h.onBeforeShadow=()=>{h.count=this.n[2]}}}update(t,e,n,i,s){let a=0,o=0,l=0,c=(this.cut[0]*i)**2,h=(this.cut[1]*i)**2,d=s*s;for(let f of this.list){let p=(f.x-t.x)**2+(f.z-t.z)**2;p>h||(this.shade&&p<d&&this.shade.setMatrixAt(l++,f.m),n.center.set(f.x,f.y+f.r*.6,f.z),n.radius=f.r,e.intersectsSphere(n)&&(p<c?this.near.setMatrixAt(a++,f.m):this.far.setMatrixAt(o++,f.m)))}let u=(f,p)=>{f&&(f.count=p,f.visible=p>0,f.instanceMatrix.needsUpdate=!0)};u(this.near,a),u(this.line,a),u(this.far,o),u(this.shade,l),this.n=[a,o,l]}},P1={palm0:[26,330],palm1:[26,330],mango:[24,330],breadfruit:[24,330],fig:[30,330],banana:[24,190],bush:[20,130],hibiscus:[22,130],fern:[16,80],reed:[22,90],rock:[24,130],boulder:[34,300],driftwood:[26,120],standing:[60,300]},N1={palm0:.012,palm1:.01,mango:.007,breadfruit:.007,fig:.003,banana:.025,bush:.03,hibiscus:.03,fern:.05,reed:.07},Gm={palm0:9.5,palm1:11,mango:7,breadfruit:8,fig:13,banana:4,standing:5},dh=class{group=new we;bs=[];grass;gu;hi;lo;sph=new pn;quality=1;shadowR=42;herbs=new Map;herbMat;herbInk;constructor(t,e,n,i){this.hi=new Map(e.map(y=>[y.name,y])),this.lo=new Map(n.map(y=>[y.name,y]));let s=new Map,a=(y,b,_,v,S,T,C=S)=>{let I=new Dt().compose(new D(b,_,v),new en().setFromAxisAngle(new D(0,1,0),T),new D(S,C,S));(s.get(y)??s.set(y,[]).get(y)).push({x:b,y:_,z:v,r:(Gm[y]??1.7)*.62*S,m:I})};for(let y of t.props)a(y.k==="palm"?"palm"+(y.v>.5?1:0):y.k,y.x,y.y-.05,y.z,y.s,y.yaw);for(let y of ko)a("standing",y.x,bt(y.x,y.z)-.15,y.z,1,-y.yaw+Math.PI/2,y.h/4.1);this.herbMat=an({kind:"model",double:!0,sway:.05}),this.herbInk=Pi({px:1.9,far:24,sway:.05});for(let[y,b]of s){let _=N1[y]??0,v=!_;this.bs.push(new uh(wd(this.hi.get(y).geo),wd(this.lo.get(y).geo),an({kind:"model",double:!v,sway:_||void 0,rim:v?1:.8}),Pi({px:v?2.2:1.7,far:34,sway:_||void 0}),b,P1[y],(Gm[y]??0)>3||y==="boulder"||y==="bush"||y==="hibiscus",this.group))}let o=Dn(420),l=pr,c=new Map,h=["porchlight","sundaybest","quickfix","bassline","pepperpot","goldenhour","midnightcurfew","lowtide","bighead","backabush"];for(let y=0;y<l.steps;y++)for(let b=0;b<3;b++)for(let _=l.x-l.w/2+3;_<l.x+l.w/2-3;_+=1.9){let v=l.z0-(y+.22+b*.2)*l.run,S=Math.floor((_-l.x+l.w/2)/12.4),T=h[(S+y*3)%h.length];if(Ge.some(F=>Math.hypot(F.x-_,F.z-v)<3.6)||Math.abs(_+118)<2.4&&y<2||o()<.07)continue;let C=(S*7+y*5)%4===0?3:4,I=bt(_,v)-.03,P=.8+o()*.3;if(Math.abs(_- -96)<5&&Math.abs(v-34)<5)continue;let N=T+":"+C;(c.get(N)??c.set(N,[]).get(N)).push({x:_,y:I,z:v,r:1.1,m:new Dt().compose(new D(_+(o()-.5)*.3,I,v+(o()-.5)*.25),new en().setFromAxisAngle(new D(0,1,0),o()*6),new D(P,P,P))})}for(let y=0;y<90;y++){let b=o()*6.28,_=8+o()*120,v=(y%2?0:130)+Math.cos(b)*_,S=(y%2?60:0)+Math.sin(b)*_*.8,T=bt(v,S);if(T<2.5||T>24||Math.abs(v+128)<40&&S>-25&&S<50||t.props.some(N=>Math.hypot(N.x-v,N.z-S)<1))continue;let C=v>90?"backabush":S>90?"porchlight":y%3?"quickfix":"sundaybest",I=C+":4",P=.7+o()*.35;(c.get(I)??c.set(I,[]).get(I)).push({x:v,y:T,z:S,r:1.1,m:new Dt().compose(new D(v,T-.03,S),new en().setFromAxisAngle(new D(0,1,0),o()*6),new D(P,P,P))})}for(let[y,b]of c){let[_,v]=y.split(":"),S=this.herb(_,+v);this.bs.push(new uh(S.hi,S.lo,this.herbMat,this.herbInk,b,[9,120],!0,this.group))}let d=[],u=[],f=[];for(let y=0;y<5;y++){let b=y*2.4,_=.05+y*.045,v=Math.sin(b)*_*2.2,S=Math.cos(b)*_*2.2,T=.36+y%3*.12,C=Math.sin(b)*.14,I=Math.cos(b)*.14,P=Math.cos(b+1.2)*.042,N=Math.sin(b+1.2)*.042,F=d.length/3;d.push(v-P,0,S-N,v+P,0,S+N,v-P*.8+C*.35,T*.55,S-N*.8+I*.35,v+P*.8+C*.35,T*.55,S+N*.8+I*.35,v+C,T,S+I),u.push(0,0,.55,.55,1),f.push(F,F+1,F+2,F+1,F+3,F+2,F+2,F+3,F+4)}let p=new Xs;p.setAttribute("position",new It(d,3)),p.setAttribute("normal",new It(d.map((y,b)=>b%3===1?1:0),3)),p.setAttribute("aT",new It(u,1)),p.setIndex(f);let x=new Float32Array(i*4),g=Dn(9),m=64;for(let y=0;y<i;y++)x.set([g()*m,g()*m,g(),g()*6.28],y*4);p.setAttribute("aO",new qi(x,4)),this.gu={...t.uni,uS:{value:m},uC:{value:new ct}};let E=an({kind:"ground",rim:0,double:!0,uniforms:this.gu,vhead:`attribute float aT;attribute vec4 aO;uniform vec2 uC;uniform float uS;varying vec3 vG;varying float vT;uniform vec3 uEye;${ji}${Mo}`,vert:"vec2 gp=mod(aO.xy-uC,uS)-uS*.5+uC;vec4 ga=texture2D(tA,luv(gp));vec4 gk=texture2D(tK,luv(gp));float gy=texture2D(tH,luv(gp)).r;float nz=vn(gp*1.1)*.6+vn(gp*3.7)*.4;float ok=step(ga.b+(nz-.5)*.35,.28)*step(.9,ga.a)*step(gk.r,.25)*step(gk.b,.12)*step(gk.a,.3)*step(2.1,gy)*step(gy,24.);float dd=length(gp-uC);float fade=smoothstep(uS*.5,uS*.36,dd);float tall=(.75+.75*smoothstep(.5,.62,fb(gp*.06+5.)))*mix(1.,.4,smoothstep(54.,44.,length(gp-vec2(8.,116.))));tall+=.4*smoothstep(48.,20.,length(gp-vec2(-40.,-20.)));float sc=ok*fade*(.7+.6*aO.z)*tall;float cs=cos(aO.w),sn=sin(aO.w);vec3 q=transformed;q.xz=mat2(cs,sn,-sn,cs)*q.xz;q.xz*=min(1.,ok*9.)*(.8+.5*tall*.5);q.y*=sc;float w=uTime*1.7+gp.x*.22+gp.y*.16;q.x+=(sin(w)+.5*sin(w*2.3))*.07*aT*aT*uWind*sc;q.z+=cos(w*.8)*.05*aT*aT*uWind*sc;vec2 pv=gp-uPush.xy;float pd=length(pv);q.xz+=pv/max(pd,.1)*aT*.38*smoothstep(1.1,.2,pd)*uPush.z;q.y*=1.-.5*smoothstep(1.,.2,pd)*uPush.z;transformed=q+vec3(gp.x,gy,gp.y);vG=meadow(gp,smoothstep(.35,.65,gk.g+(nz-.5)*.5));vG=mix(vG*.9,vG*1.28+vec3(.02,.03,0.),aT);float fl=h21(floor(gp*7.));if(fl>.985&&aT>.9&&gk.g<.4)vG=fl>.995?vec3(1.,.5,.05):fl>.99?vec3(.9,.06,.2):vec3(1.,.9,.7);vT=aT;",head:"varying vec3 vG;varying float vT;",body:"diffuseColor.rgb=vG;",norm:"normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);"}),w=new te(p,E);w.frustumCulled=!1,w.receiveShadow=!0,this.grass=w,this.group.add(w)}herb(t,e){let n=t+":"+e,i=this.herbs.get(n);if(!i){let s=`herb:${he[t].form}:${e}`;this.herbs.set(n,i={hi:hh(this.hi.get(s).geo,t),lo:hh(this.lo.get(s).geo,t)})}return i}update(t,e,n){this.gu.uC.value.set(e.x,e.z);for(let i of this.bs)i.update(t,n,this.sph,this.quality,this.shadowR)}};var Sn=(r,t,e)=>new D(r,t,e),Vm=new Dt,fh=new Hn,jr=new en,Qr=Sn(1,1,1),Wm=new Map,er=(r,t)=>{let e=Wm.get(r);return e||Wm.set(r,e=t()),e},ti=class{P=[];N=[];T=[];A=[];B=[];Sm=[];I=[];st=[new Dt];wonk=.012;n=0;push(t=0,e=0,n=0,i=0,s=0,a=0){return this.st.push(this.top.clone().multiply(new Dt().compose(Sn(t,e,n),new en().setFromEuler(new Hn(s,i,a,"YXZ")),Qr))),this}pop(){return this.st.pop(),this}get top(){return this.st[this.st.length-1]}seed=1;r(){let t=Math.sin(this.seed++*127.1)*43758.5;return t-Math.floor(t)-.5}add(t,e,n){let i=n?Vm.multiplyMatrices(this.top,n):Vm.copy(this.top),s=new Kt().getNormalMatrix(i),a=t.attributes.position,o=t.attributes.normal,l=t.attributes.uv,c=this.n,h=new Map,d=m=>`${Math.round(a.getX(m)*500)},${Math.round(a.getY(m)*500)},${Math.round(a.getZ(m)*500)}`,u=new D,f=[e.c>>16&255,e.c>>8&255,e.c&255],p=e.c2??e.c,x=[p>>16&255,p>>8&255,p&255],g=(e.k??0)*25;for(let m=0;m<a.count;m++){let E=d(m),w=h.get(E);w||h.set(E,w=new D),u.fromBufferAttribute(o,m),(w.dot(u)<.999*w.length()||w.lengthSq()===0)&&w.add(u)}for(let m=0;m<a.count;m++)u.fromBufferAttribute(a,m).applyMatrix4(i),this.P.push(u.x,u.y,u.z),u.fromBufferAttribute(o,m).applyMatrix3(s).normalize(),this.N.push(u.x,u.y,u.z),u.copy(h.get(d(m))).applyMatrix3(s).normalize(),this.Sm.push(u.x,u.y,u.z),this.T.push(l?l.getX(m):0,l?l.getY(m):0),this.A.push(f[0],f[1],f[2],0),this.B.push(x[0],x[1],x[2],g);if(t.index)for(let m=0;m<t.index.count;m++)this.I.push(c+t.index.getX(m));else for(let m=0;m<a.count;m++)this.I.push(c+m);return this.n+=a.count,this}box(t,e,n,i,s,a,o,l=0,c=0,h=0,d=.03){let u=Math.min(d,i*.3,s*.3,a*.3),f=[i/2,s/2,a/2],p=[],x=[],g=[],m=[],E=Math.min(this.wonk,i*.05,s*.05,a*.05),w=Array.from({length:24},()=>this.r()*2*E),y=(v,S,T,C)=>{let I=[v*(f[0]-(C===0?0:u)),S*(f[1]-(C===1?0:u)),T*(f[2]-(C===2?0:u))],P=((v>0?1:0)+(S>0?2:0)+(T>0?4:0))*3;return[I[0]+w[P],I[1]+w[P+1],I[2]+w[P+2]]},b=(v,S)=>{let T=p.length/3,[C,I,P]=v,N=[I[0]-C[0],I[1]-C[1],I[2]-C[2]],F=[P[0]-C[0],P[1]-C[1],P[2]-C[2]],z=[N[1]*F[2]-N[2]*F[1],N[2]*F[0]-N[0]*F[2],N[0]*F[1]-N[1]*F[0]],H=z[0]*S[0]+z[1]*S[1]+z[2]*S[2]<0;for(let B of v){p.push(...B),x.push(...S);let $=Math.abs(S[1])>.8,G=Math.abs(S[0])>.6;$?i>a?g.push(B[0]+50,B[2]+50):g.push(B[2]+50,B[0]+50):g.push((G?B[2]:B[0])+50,B[1]+50)}for(let B=1;B<v.length-1;B++)H?m.push(T,T+B+1,T+B):m.push(T,T+B,T+B+1)};for(let v=0;v<3;v++)for(let S of[-1,1]){let T=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([I,P])=>v===0?y(S,I,P,0):v===1?y(I,S,P,1):y(I,P,S,2)),C=[0,0,0];C[v]=S,b(T,C)}if(u>.004){let v=Math.SQRT1_2;for(let S of[-1,1])for(let T of[-1,1]){b([y(-1,S,T,1),y(1,S,T,1),y(1,S,T,2),y(-1,S,T,2)],[0,S*v,T*v]),b([y(S,-1,T,0),y(S,1,T,0),y(S,1,T,2),y(S,-1,T,2)],[S*v,0,T*v]),b([y(S,T,-1,0),y(S,T,1,0),y(S,T,1,1),y(S,T,-1,1)],[S*v,T*v,0]);for(let C of[-1,1])b([y(S,T,C,0),y(S,T,C,1),y(S,T,C,2)],[S*.577,T*.577,C*.577])}}let _=new me;return _.setAttribute("position",new It(p,3)),_.setAttribute("normal",new It(x,3)),_.setAttribute("uv",new It(g,2)),_.setIndex(m),this.add(_,o,new Dt().compose(Sn(t,e,n),jr.setFromEuler(fh.set(c,l,h,"YXZ")),Qr))}cyl(t,e,n,i,s,a,o,l=10,c=0,h=0){let d=er(`c${i},${s},${a},${l}`,()=>{let u=new Br(s,i,a,l,1),f=u.attributes.uv;for(let p=0;p<f.count;p++)f.setXY(p,f.getX(p)*Math.PI*2*Math.max(i,s),f.getY(p)*a);return u});return this.add(d,o,new Dt().compose(Sn(t,e+(c||h?0:a/2),n),jr.setFromEuler(fh.set(c,0,h,"XYZ")),Qr))}beam(t,e,n,i,s=!1){let a=Sn(t[0],t[1],t[2]),o=Sn(e[0],e[1],e[2]),l=o.clone().sub(a),c=l.length(),h=s?er(`r${n},${c.toFixed(2)}`,()=>new Br(n/2,n/2,c,7)):er(`b${n},${c.toFixed(2)}`,()=>new hs(n,c,n));return this.add(h,i,new Dt().compose(a.add(o).multiplyScalar(.5),jr.setFromUnitVectors(Sn(0,1,0),l.normalize()),Qr))}tube(t,e,n,i=16,s=6,a=!1){let o=new Gr(t.map(d=>Sn(d[0],d[1],d[2])),a),l=new to(o,i,e,s,a),c=l.attributes.uv,h=o.getLength();for(let d=0;d<c.count;d++)c.setXY(d,c.getY(d),c.getX(d)*h*1.2);return this.add(l,n)}ball(t,e,n,i,s,a=1,o=10){return this.add(er(`s${i},${o}`,()=>new Ki(i,o,Math.max(5,o*.7|0))),s,new Dt().compose(Sn(t,e,n),jr.identity(),Sn(1,a,1)))}ring(t,e,n,i,s,a,o=Math.PI/2,l=0){return this.add(er(`t${i},${s}`,()=>new Qa(i,s,7,18)),a,new Dt().compose(Sn(t,e,n),jr.setFromEuler(fh.set(o,l,0,"YXZ")),Qr))}sheet(t,e,n,i,s,a){let o=[t,e,n,i].map(E=>Sn(E[0],E[1],E[2])),l=o[1].clone().sub(o[0]).cross(o[3].clone().sub(o[0])).normalize(),c=o[1].clone().sub(o[0]).normalize(),h=l.clone().cross(c).negate(),d=[],u=[],f=[],p=[],x=(E,w)=>{let y=d.length/3;for(let _ of E){d.push(_.x,_.y,_.z),u.push(w.x,w.y,w.z);let v=_.clone().sub(o[0]);f.push(v.dot(c)+30,Math.abs(v.dot(h))+30.02)}E[1].clone().sub(E[0]).cross(E[2].clone().sub(E[0])).dot(w)>0?p.push(y,y+1,y+2,y,y+2,y+3):p.push(y,y+2,y+1,y,y+3,y+2)},g=o.map(E=>E.clone().addScaledVector(l,-s));x(o,l),x(g,l.clone().negate());for(let E=0;E<4;E++){let w=(E+1)%4,y=o[w].clone().sub(o[E]).cross(l).normalize();x([o[E],o[w],g[w],g[E]],y)}let m=new me;return m.setAttribute("position",new It(d,3)),m.setAttribute("normal",new It(u,3)),m.setAttribute("uv",new It(f,2)),m.setIndex(p),this.add(m,a)}tri(t,e,n,i,s){return this.sheet(t,e,n,n,i,s)}fret(t,e,n,i=.3){let s=er("fret"+i,()=>{let g=new $i;g.moveTo(-.23,0),g.lineTo(.23,0),g.lineTo(.23,-i*.25),g.quadraticCurveTo(.1932,-i*.75,.059800000000000006,-i*.8),g.lineTo(0,-i*1.16),g.lineTo(-.059800000000000006,-i*.8),g.quadraticCurveTo(-.1932,-i*.75,-.23,-i*.25);let m=new Yi;m.absarc(0,-i*.44,i*.17,0,7,!0),g.holes.push(m);for(let w of[-1,1]){let y=new Yi;y.absarc(w*.46*.3,-i*.3,i*.1,0,7,!0),g.holes.push(y)}let E=new us(g,{depth:.045,bevelEnabled:!1,curveSegments:4});return E.translate(0,0,-.022),E}),a=Sn(t[0],t[1],t[2]),o=Sn(e[0],e[1],e[2]),l=o.clone().sub(a),c=l.length(),h=Math.max(1,Math.round(c/.46)),d=l.clone().normalize(),u=d.clone().cross(Sn(0,1,0)).normalize(),f=u.clone().cross(d),p=new Dt().makeBasis(d,f,u);for(let x=0;x<h;x++)this.add(s,n,new Dt().makeTranslation(a.x+l.x*(x+.5)/h,a.y+l.y*(x+.5)/h,a.z+l.z*(x+.5)/h).multiply(p).multiply(new Dt().makeScale(c/h/.46,1,1)));return this}brace(t,e,n,i,s,a=0){let o=er("brace",()=>{let c=new $i;c.moveTo(0,0),c.lineTo(.62,0),c.lineTo(.62,-.07),c.quadraticCurveTo(.14,-.12,.07,-.68),c.lineTo(0,-.68);let h=new Yi;h.absarc(.19,-.18,.085,0,7,!0),c.holes.push(h);let d=new us(c,{depth:.05,bevelEnabled:!1,curveSegments:5});return d.translate(0,0,-.025),d}),l=new Dt().compose(Sn(t,e,n),jr.setFromEuler(fh.set(0,i<0?a+Math.PI:a,0)),Qr);return this.add(o,s,l)}hull(t,e,n=.07){let s=(o,l,c,h,d=!1)=>{let u=[],f=[];t.forEach(([g,m,E,w])=>{for(let y of[-1,1])for(let b=o;b<=l;b++){let _=b/9,v=Math.pow(Math.sin(_*Math.PI/2),.62)*Math.max(0,m-h),S=E+h+(w-E-h)*Math.pow(_,1.7);u.push(y*v,S,g)}});let p=l-o+1;for(let g=0;g<t.length-1;g++)for(let m of[0,1])for(let E=0;E<p-1;E++){let w=g*2*p+m*p+E,y=w+2*p;m===1!==d?f.push(w,w+1,y,y,w+1,y+1):f.push(w,y,w+1,y,y+1,w+1)}let x=new me;x.setAttribute("position",new It(u,3)),x.setIndex(f),x.computeVertexNormals(),this.add(x,{c})},a=e.length;for(let o=0;o<a;o++)s(Math.round(o*9/a),Math.round((o+1)*9/a),e[o],0);s(0,9,9067068,n,!0);for(let o of[-1,1])this.tube(t.map(([l,c,,h])=>[o*(c-n/2),h,l]),n*.8,{c:16774102},t.length*4,6);return this}geo(){let t=new me,e=n=>{let i=new Int8Array(n.length);for(let s=0;s<n.length;s++)i[s]=Math.round(n[s]*127);return i};return t.setAttribute("position",new It(this.P,3)),t.setAttribute("normal",new Ce(e(this.N),3,!0)),t.setAttribute("aS",new Ce(e(this.Sm),3,!0)),t.setAttribute("uv",new It(this.T,2)),t.setAttribute("aA",new Ce(new Uint8Array(this.A),4,!0)),t.setAttribute("aB",new Ce(new Uint8Array(this.B),4,!0)),t.setIndex(this.n>65535?new Ce(new Uint32Array(this.I),1):new Ce(new Uint16Array(this.I),1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}};var ei=Math.PI/2,{sin:Ie,cos:En,abs:ph,max:Eo,min:ta}=Math,ln=16774102,wn={c:11039050,c2:8014900,k:1},ts={c:8212792,c2:6109740,k:1},be={c:9395518},Qi=14168623,ni=16761902,ys=3119685,nr={c:15257494,c2:12096346,k:7},ir=11818810,cn={c:3813956},ii=(r=16765040)=>({c:r,k:8}),qn=Dn(88),Td=class{c=document.createElement("canvas");g;x=4;y=4;row=0;P=[];N=[];T=[];I=[];constructor(){this.c.width=this.c.height=2048,this.g=this.c.getContext("2d")}add(t,e,n,i,s,a,o,l,c={},h=!0,d=0){let u=ta(190,900/n),f=Math.round(n*u),p=Math.round(i*u);this.x+f>2044&&(this.x=4,this.y+=this.row+6,this.row=0);let x=this.g,g=this.x,m=this.y;if(this.x+=f+6,this.row=Eo(this.row,p),m+p>2048){console.warn("sign sheet full",e);return}if(x.save(),x.translate(g,m),x.beginPath(),x.rect(0,0,f,p),x.clip(),x.fillStyle=c.bg??"#fff3d6",x.fillRect(0,0,f,p),c.edge!=="none"&&(x.strokeStyle=c.edge??"#2a1430",x.lineWidth=Eo(3,p*.035),x.strokeRect(p*.05,p*.05,f-p*.1,p*.9)),c.draw&&c.draw(x,f,p),e){let b=e.split(`
`),_=c.sub?.split(`
`)??[];x.textAlign="center",x.textBaseline="middle";let v=_.length?p*(.17+.13*(_.length-1)):0,S=(p*.84-v)/b.length;b.forEach((T,C)=>{let I=S*.84;x.font=`${I}px ${c.font??"Shrikhand"}`;let P=x.measureText(T).width;P>f*.88&&(I*=f*.88/P,x.font=`${I}px ${c.font??"Shrikhand"}`);let N=p*.08+S*(C+.54);x.fillStyle="rgba(42,20,48,.55)",c.fg!=="#2a1430"&&x.fillText(T,f/2+I*.05,N+I*.06),x.fillStyle=c.fg??"#e8336d",x.fillText(T,f/2,N)}),_.forEach((T,C)=>{let I=p*.125;x.font=`700 ${I}px "Alegreya Sans"`;let P=x.measureText(T).width;P>f*.88&&(x.font=`700 ${I*f*.88/P}px "Alegreya Sans"`),x.fillStyle=c.fg==="#fff3d6"?"#ffd76a":"#2a1430",x.fillText(T,f/2,p*.92-v+p*.13*(C+.6))})}x.restore(),h&&t.box(s-Ie(l)*.035,a,o-En(l)*.035,n+.1,i+.1,.06,ts,l,d),t.push(s,a,o,l,d);let E=t.top,w=new D(0,0,1).transformDirection(E),y=this.P.length/3;for(let[b,_]of[[0,0],[1,0],[1,1],[0,1]]){let v=new D((b-.5)*n,(_-.5)*i,.012).applyMatrix4(E);this.P.push(v.x,v.y,v.z),this.N.push(w.x,w.y,w.z),this.T.push((g+b*f)/2048,1-(m+(1-_)*p)/2048)}this.I.push(y,y+1,y+2,y,y+2,y+3),t.pop()}mesh(){let t=new me;t.setAttribute("position",new It(this.P,3)),t.setAttribute("normal",new It(this.N,3)),t.setAttribute("uv",new It(this.T,2)),t.setIndex(this.I);let e=new Hs(this.c);e.colorSpace=dn,e.anisotropy=4;let n=new te(t,an({kind:"plain",map:e,rim:0,glow:.12}));return n.receiveShadow=!0,n}},mh=class{group=new we;fades=[];signs=new Td;ferry=new we;glow;lamps=[];hang=[];cones=[];cone=[];constructor(t,e){let n=new Map,i=w=>{let y=n.get(w);return y||n.set(w,y=new ti),y},s=(w,y)=>`${Math.floor(w/28)},${Math.floor(y/28)}`;for(let w of Kn)this.building(i(s(w.x,w.z)),w);for(let w of gr){let y=i(s(w.x,w.z));y.push(w.x,bt(w.x,w.z),w.z,w.yaw),this.piece(y,w),y.pop()}this.jetty(i("jetty")),this.bridge(i("bridge")),this.terraces(i("terrace")),this.lounge(i("west")),this.yard(i("yard")),this.street(i("village"));let a=an({kind:"kit"}),o=Pi({px:2.1,kit:!0,far:70});for(let w of n.values())this.put(w,a,o,e);let l=new ti;this.boat(l);let c=l.geo(),h=new te(c,a),d=new te(c,o);h.castShadow=e,h.receiveShadow=!0,this.ferry.add(h,d),this.ferry.position.set(Fo.x,.1,Fo.z),this.ferry.rotation.y=Fo.yaw,this.group.add(this.ferry),this.group.add(this.signs.mesh());let u=new Map;for(let w of this.hang){let y=w.v+"|"+s(w.x,w.z);(u.get(y)??u.set(y,[]).get(y)).push(w)}let f=new Map,p=(w,y)=>{let b=w+y,_=f.get(b);return _||f.set(b,_=hh((y?t.lo:t.hi).get("bundle").geo,w)),_};for(let[w,y]of u)for(let b of[!1,!0]){let _=p(w.split("|")[0],b),v=new mi(_,t.herbMat,y.length),S=new mi(_,t.herbInk,y.length);y.forEach((T,C)=>{let I=new Dt().compose(new D(T.x,T.y,T.z),new en().setFromEuler(new Hn(T.up?0:Math.PI,T.yaw,0)),new D(T.s,T.s,T.s));v.setMatrixAt(C,I),S.setMatrixAt(C,I)}),v.computeBoundingSphere(),S.boundingSphere=v.boundingSphere,this.far(v,b?80:11,b?11:-99),this.far(S,b?30:11,b?11:-99),this.group.add(v,S)}let x=new Ve({transparent:!0,depthWrite:!1,blending:oo,uniforms:{uNight:Tt.night,uTime:Tt.time},vertexShader:"varying vec2 vP;varying vec3 vC;void main(){vP=position.xz;vC=instanceColor;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"uniform float uNight,uTime;varying vec2 vP;varying vec3 vC;void main(){float r=length(vP);float a=.34*smoothstep(1.,.97,r)+.3*smoothstep(.62,.6,r)+.3*smoothstep(.3,.28,r);gl_FragColor=vec4(vC*a*.42*uNight*(.96+.04*sin(uTime*7.)),1.);}"});this.glow=new mi(new Va(1,28).rotateX(-ei),x,this.lamps.length),this.lamps.forEach(([w,y,b,_,v],S)=>{this.glow.setMatrixAt(S,new Dt().makeScale(_,1,_).setPosition(w,y,b)),this.glow.setColorAt(S,new Vt(v))}),this.glow.frustumCulled=!1,this.glow.renderOrder=1,this.group.add(this.glow);let g=an({kind:"kit"}),m=new ti;m.cyl(0,0,0,.42,.16,.14,{c:2761779},18,ei).ball(0,0,.05,.15,{c:6971256},1,12);let E=m.geo();for(let[w,y,b,_,v]of this.cone){let S=new te(E,g);S.position.set(w,y,b),S.rotation.y=_,S.scale.setScalar(v),S.userData.s=v,this.cones.push(S),this.group.add(S)}}put(t,e,n,i){let s=t.geo(),a=new te(s,e),o=new te(s,n);return a.castShadow=i,a.receiveShadow=!0,this.far(o,72),this.group.add(a,o),a}cull=[];far(t,e,n=-999){this.cull.push([t,e,n])}lamp(t,e,n,i=3,s=16758874){this.lamps.push([t,e+.06,n,i,s])}update(t,e,n,i){for(let[s,a,o]of this.cull){let l=s.isInstancedMesh?s.boundingSphere:s.geometry.boundingSphere,c=l.center.distanceTo(Tt.eye.value)-l.radius;s.visible=c<a&&c>=o}this.ferry.position.y=.05+Ie(t*.8)*.09,this.ferry.rotation.z=Ie(t*.62)*.022,this.ferry.rotation.x=Ie(t*.5+1)*.012;for(let s of this.cones)s.scale.z=s.userData.s*(1+e*.9);for(let s of this.fades){let a=s.b.id===n?0:1;s.k+=(a-s.k)*ta(1,i*9);for(let o of s.mats)o.value=s.k}}window(t,e,n,i,s,a,o,l,c){t.push(e,n,i,s),t.box(0,0,.01,a+.2,o+.2,.1,{c:l}),t.box(0,0,.05,a,o,.07,{c:3099228,k:5},0,0,0,0);let h=Math.round(o/.17);for(let d=0;d<h;d++)t.box(0,-o/2+(d+.5)*o/h,.1,a,.035,.09,{c:l},0,.5,0,0);t.box(0,0,.11,.05,o,.05,{c:l},0,0,0,0);for(let d of[-1,1]){t.push(d*(a/2+.1),0,.09,d*-.28);let u=a*.46;t.box(d*u/2,0,0,u,o+.1,.05,{c});for(let f=0;f<7;f++)t.box(d*u/2,-o/2+.12+f*(o-.2)/6,.03,u*.74,.045,.03,{c,c2:c},0,.4,0,0);t.pop()}t.box(0,-o/2-.15,.1,a+.34,.07,.22,{c:l}),t.pop()}gable(t,e,n,i,s,a,o,l,c){let h=e/2+a,d=n/2+a,u=i-s*a/(n/2),f=o.k===3?.34:.07,p=()=>(qn()-.5)*.1;t.sheet([-h,u+p(),d],[h,u+p(),d],[h-p(),i+s,0],[-h,i+s+p(),0],f,o),t.sheet([h,u+p(),-d],[-h,u+p(),-d],[-h,i+s,0],[h,i+s,0],f,o),o.k===3?t.tube([[-h-.1,i+s+.04,0],[0,i+s+.1,0],[h+.1,i+s+.04,0]],.2,{c:12159562,c2:9397044,k:7},12,7):t.beam([-h-.05,i+s+.03,0],[h+.05,i+s+.03,0],.16,{c:9215654});for(let x of[-1,1]){l&&(t.tri([x*e/2,i,x*n/2],[x*e/2,i,-x*n/2],[x*e/2,i+s-.05,0],.16,l),t.ring(x*(e/2+.04),i+s*.42,0,.26,.05,{c},0,ei),t.ball(x*(e/2-.02),i+s*.42,0,.22,{c:3099228,k:5},1,10));for(let g of[-1,1])o.k!==3&&(t.beam([x*h,u-.03,g*d],[x*h,i+s-.03,0],.13,{c}),t.fret([x*(h+.02),u-.05,g*d*.96],[x*(h+.02),i+s-.12,0],{c},.26))}}rail(t,e,n,i,s=.85){let a=Math.hypot(n[0]-e[0],n[2]-e[2]),o=Eo(1,Math.round(a/1.05)),l=(c,h)=>[e[0]+(n[0]-e[0])*c,e[1]+h,e[2]+(n[2]-e[2])*c];t.beam(l(0,s),l(1,s),.09,i),t.beam(l(0,.14),l(1,.14),.07,i);for(let c=0;c<o;c++)t.beam(l(c/o,.14),l((c+1)/o,s),.05,i),t.beam(l(c/o,s),l((c+1)/o,.14),.05,i),c&&t.beam(l(c/o,.1),l(c/o,s),.06,i)}string(t,e,n,i,s,a,o=[16765040]){let l=p=>[e[0]+(n[0]-e[0])*p,e[1]+(n[1]-e[1])*p-i*4*p*(1-p),e[2]+(n[2]-e[2])*p];t.tube([l(0),l(.25),l(.5),l(.75),l(1)],.016,{c:4862016},12,4);let c=n[0]-e[0],h=n[2]-e[2],d=Math.hypot(c,h)||1,u=c/d,f=h/d;for(let p=0;p<s;p++){let x=l((p+.5)/s),g=o[p%o.length];a==="bulb"?(t.cyl(x[0],x[1]-.1,x[2],.03,.03,.08,{c:4862016},5),t.ball(x[0],x[1]-.17,x[2],.085,ii(g),1.15,7)):t.tri([x[0]-u*.15,x[1],x[2]-f*.15],[x[0]+u*.15,x[1],x[2]+f*.15],[x[0],x[1]-.36,x[2]],.012,{c:g})}}plant(t,e,n,i,s=1,a=5221951){t.cyl(e,n,i,.17*s,.23*s,.32*s,{c:13133887},9),t.ring(e,n+.32*s,i,.23*s,.03*s,{c:14252620});for(let o=0;o<9;o++){let l=o*2.4,c=.34*s,h=(.35+o%3*.16)*s;t.tri([e+En(l)*.05,n+.34*s,i-Ie(l)*.05],[e-En(l)*.05,n+.34*s,i+Ie(l)*.05],[e+Ie(l)*c,n+.34*s+h,i+En(l)*c],.014,{c:o%2?a:8832324})}}leaf(t,e,n,i=.06){for(let s=-3;s<=3;s++){let a=s*.46,o=e*(1-ph(s)*.2),l=new $i;l.moveTo(0,0),l.quadraticCurveTo(o*.15,o*.42,0,o),l.quadraticCurveTo(-o*.15,o*.42,0,0),t.push(0,0,s*.004,0,0,-a),t.add(new us(l,{depth:i,bevelEnabled:!1,curveSegments:5}),n),t.pop()}t.beam([0,0,i/2],[0,-e*.32,i/2],i,n)}building(t,e){let n=bt(e.x,e.z),i=e.lift,s=e.w,a=e.d,o={c:e.color,c2:e.color===16774102?15259824:wo(e.color,16774102,.32),k:1},l={c:e.trim},c=[3116931,3108768,8015776,15226495,4165450][e.id.charCodeAt(e.id.length-1)%5],h=e.kind==="lounge"?3.4:2,d=i+e.h,u=e.kind==="lounge"?{c:14199650,c2:11566910,k:3}:{c:wo(e.roof,14674156,.15),c2:e.roof===12079679||e.roof===11030588||e.roof===11561532?10466493:ir,k:2};t.push(e.x,n,e.z,e.yaw);let f=e.enter?new ti:t;f!==t&&f.push(e.x,n,e.z,e.yaw);let p=e.kind!=="longtable";if(e.kind==="longtable"){for(let b of[-1,1])for(let _ of[-1,1])t.box(b*(s/2-.2),d/2,_*(a/2-.2),.28,d,.28,be,b*.05),t.brace(b*(s/2-.34),d-.1,_*(a/2-.2),-b,l);t.beam([-s/2,d,a/2-.2],[s/2,d,a/2-.2],.2,l),t.beam([-s/2,d,-a/2+.2],[s/2,d,-a/2+.2],.2,l),this.gable(f,s,a,d,1.5,.8,u,null,e.trim),t.fret([-s/2,d-.08,a/2-.1],[s/2,d-.08,a/2-.1],l),t.box(0,.78,0,s-4,.1,1.25,wn);for(let b of[-1,0,1])for(let _ of[-1,1])t.box(b*(s/2-2.6),.38,_*.4,.12,.74,.12,be);for(let b of[-1,1]){t.box(0,.44,b*1.15,s-4.4,.08,.38,ts);for(let _ of[-1,1])t.box(_*3.4,.2,b*1.15,.1,.4,.3,be)}for(let b=0;b<9;b++){let _=-3.9+b*.98,v=Ie(b*9)*.3;b%3===0?(t.cyl(_,.83,v,.2,.2,.05,{c:ln},12),this.hang.push({...Ed(e,_,v),y:n+.88,v:Is[b].id,s:.8,up:!0,yaw:b})):b%3===1?t.cyl(_,.83,v,.09,.07,.26,{c:7319642},8):t.ball(_,.9,v,.12,{c:[16756782,16739159,10933834][b%3]})}this.string(t,[-s/2+.2,d-.25,a/2-.3],[s/2-.2,d-.25,-a/2+.3],.35,12,"bulb"),this.signs.add(t,"The Long Table",3.4,.7,0,d+.2,a/2+.02,0,{fg:"#fff3d6",bg:"#b8523f",sub:"Bring your own. Pass it left."}),this.lamp(...So(e,0,0,n),5.5),t.pop(),this.fades.push({b:e,mats:this.roof(f),k:1});return}if(i>0){for(let b=-s/2+.3;b<=s/2-.2;b+=(s-.6)/3)for(let _ of[-a/2+.3,0,a/2-.1,a/2+h-.2])t.box(b,i/2-.45,_,.3,i+.8,.3,{c:11048090,c2:8367690,k:4});t.box(0,i-.09,h/2,s,.18,a+h,wn),t.box(0,i-.14,a/2+h,s+.1,.2,.1,l)}let x=e.kind==="lounge",g=.2,m=(s-2.6)/2;t.box(0,i+e.h/2,-a/2,s,e.h,g,o,0,0,0,.02);for(let b of[-1,1])t.box(b*s/2,i+e.h/2,x?-a/4:0,g,e.h,x?a/2:a,o,0,0,0,.02);if(x){for(let b of[-1,1])t.box(b*(s/2-.2),i+e.h/2,a/2-.2,.3,e.h,.3,{c:e.trim});t.beam([-s/2,d-.1,a/2-.1],[s/2,d-.1,a/2-.1],.26,l)}else if(e.enter){for(let b of[-1,1])t.box(b*(2.6+m)/2,i+e.h/2,a/2,m,e.h,g,o,0,0,0,.02);t.box(0,i+e.h-.55,a/2,2.6,1.1,g,o,0,0,0,.02);for(let b of[-1,1])t.box(b*1.33,i+1.3,a/2+.05,.16,2.6,.24,l);t.box(0,i+2.6,a/2+.05,2.9,.18,.26,l);for(let b of[-1,1])this.window(t,b*(1.3+m/2),i+1.6,a/2+g/2,0,ta(1.2,m*.4),1.25,e.trim,c)}else{t.box(0,i+e.h/2,a/2,s,e.h,g,o,0,0,0,.02),t.box(0,i+1.12,a/2+.09,1.25,2.3,.14,l),t.box(0,i+1.08,a/2+.14,1,2.1,.1,{c,c2:c,k:1});for(let b=0;b<2;b++)t.box(0,i+.6+b,a/2+.2,.72,.74,.05,{c:wo(c,16777215,.16)});t.ball(.38,i+1.05,a/2+.22,.055,{c:ni},1,7);for(let b of[-1,1])this.window(t,b*s*.31,i+1.55,a/2+g/2,0,1,1.25,e.trim,c)}for(let b of[-1,1]){for(let _ of[-1,1])x&&_>0||t.box(b*(s/2+.02),i+e.h/2,_*(a/2+.02),.2,e.h,.2,l);x||this.window(t,b*(s/2+g/2),i+1.6,a*.08,b*ei,1.1,1.2,e.trim,c)}this.window(t,s*.25,i+1.6,-a/2-g/2,Math.PI,1.1,1.2,e.trim,c),this.window(t,-s*.25,i+1.6,-a/2-g/2,Math.PI,1.1,1.2,e.trim,c);let E=i+(x?e.h-.5:2.55),w=a/2+h-.14,y=[-s/2+.14,-1.55,1.55,s/2-.14];for(let b of y)t.box(b,(i+E)/2,w,.17,E-i,.17,l),t.box(b,i+.16,w,.26,.32,.26,l);y.forEach((b,_)=>{_<3&&t.brace(b+.07,E-.03,w,1,l),_&&t.brace(b-.07,E-.03,w,-1,l)}),t.beam([-s/2,E,w],[s/2,E,w],.17,l),t.fret([-s/2,E-.06,w+.09],[s/2,E-.06,w+.09],l,.3);for(let[b,_]of[[y[0],y[1]],[y[2],y[3]]])this.rail(t,[b,i,w],[_,i,w],l);for(let b of[-1,1])this.rail(t,[b*(s/2-.14),i,a/2+.12],[b*(s/2-.14),i,w],l);for(let b=0;b<3;b++)t.box(0,i*(1-(b+1)/3.4)-.06,a/2+h+.2+b*.4,2.7,.14,.46,{c:12100772,c2:9416282,k:4});if(f.sheet([-s/2-.35,E+.02,w+.5],[s/2+.35,E+.02,w+.5],[s/2+.35,d+.05-(x?0:.1),a/2-.1],[-s/2-.35,d+.05-(x?0:.1),a/2-.1],x?.28:.06,u),this.gable(f,s,a,d,x?2.5:1.75,.55,u,o,e.trim),p&&e.kind==="house"){if(this.plant(t,-s/2+.6,i,a/2+.6,1.1),this.plant(t,s/2-.7,i,a/2+.5,.9,4168250),e.id==="h1"||e.id==="h5"){t.box(-s*.3,i+.42,a/2+.7,.8,.08,.6,{c:3116931}),t.box(-s*.3,i+.8,a/2+.42,.8,.7,.08,{c:3116931},0,-.15);for(let _ of[-1,1])t.ring(-s*.3+_*.36,i+.12,a/2+.7,.42,.03,{c:3116931},0,ei)}let b={h1:"porchlight",h2:"lowtide",h3:"sundaybest",h4:"pepperpot",h5:"quickfix",h6:"bassline"}[e.id]??"porchlight";for(let _=0;_<3;_++)this.hang.push({...Ed(e,s*.18+_*.5,w-.35),y:n+E-.1,v:b,s:.95,up:!1,yaw:_});t.cyl(0,E-.34,a/2+.7,.11,.11,.22,ii(),8),this.lamp(...So(e,0,a/2+1.5,n+i),2.3)}this.inside(t,e,i,d,n),t.pop(),e.enter&&(f.pop(),this.fades.push({b:e,mats:this.roof(f),k:1}))}roof(t){let e=an({kind:"kit"}),n=Pi({px:2.1,kit:!0,far:70}),i=this.put(t,e,n,!0);return[e.userData.u.uFade,n.uniforms.uFade]}inside(t,e,n,i,s){let a=e.w,o=e.d,l=-o/2,c=l+2.5,h=this.signs;if(!e.enter)return;this.lamp(...So(e,0,o/2+1.5,s+n),3),this.lamp(...So(e,0,0,s+n),ta(a,o)*.48),e.kind!=="lounge"&&(t.box(0,n+.5,c,a-4.4,1,.75,ts),t.box(0,n+1.04,c,a-4.1,.1,.95,wn));for(let p of[1.25,1.95,2.65]){t.box(0,n+p,l+.32,a-1,.06,.42,wn);for(let x=-a/2+.9;x<a/2;x+=2.2)t.box(x,n+p-.12,l+.22,.07,.2,.2,wn)}for(let p of[-1,1])t.cyl(p*a*.22,i-.62,.4,.22,.05,.2,{c:15257494},10),t.ball(p*a*.22,i-.66,.4,.11,ii(),1,8),t.beam([p*a*.22,i-.4,.4],[p*a*.22,i+.6,.4],.025,cn);let d=(p,x=.42)=>{let g=0;for(let m of[1.28,1.98,2.68])for(let E=-a/2+.8;E<a/2-.7;E+=x)p(E,n+m,g++)},u=o/2+.16,f=(p,x,g,m,E=4.4)=>h.add(t,p,E,1.02,0,n+(e.kind==="lounge"?e.h+.05:3.02),e.kind==="lounge"?o/2+3.52:o/2+2.62,0,{bg:g,fg:m,sub:x},!0,-.08);if(e.kind==="shop"){f("High Tide Herb Co.","Est. whenever it was. You are late.","#1f5f3a","#fff3d6",5),d((p,x,g)=>{let m=Is[(g*5+(g/9|0))%11];t.cyl(p,x,l+.34,.13,.13,.3,{c:wo(m.bud,16777215,.35)},10),t.ball(p,x+.13,l+.38,.115,{c:m.bud,c2:m.leaf},1.1,7),t.cyl(p,x+.3,l+.34,.14,.14,.06,{c:14263361},10)});for(let p=0;p<13;p++)this.hang.push({...Ed(e,-a/2+.9+p*.93,p%2?1.1:2.3),y:s+i-.1,v:Is[p*3%11].id,s:1.25,up:!1,yaw:p*2});t.beam([-a/2,i-.1,1.1],[a/2,i-.1,1.1],.06,be),t.beam([-a/2,i-.1,2.3],[a/2,i-.1,2.3],.06,be),t.push(0,n+1.09,c),t.box(-1.6,.14,0,.5,.28,.4,{c:14263361}),t.cyl(-1.6,.28,0,.22,.25,.05,{c:13095898},12),t.box(1.5,.2,0,.6,.4,.5,{c:12079679});for(let p=0;p<3;p++)t.cyl(.2+p*.3,0,.1,.1,.1,.2,{c:16774102},9);t.pop(),t.push(0,i+.86,o/2+.42,0,-.02),this.leaf(t,.95,ii(7208810),.08),t.pop(),h.add(t,"Today",1.5,1.25,-a/2+1.5,n+1.5,u+0,0,{bg:"#2b2b38",fg:"#fff3d6",font:'"Alegreya Sans"',sub:`Everything is fresh
except Lennox`}),this.plant(t,a/2-.7,n,o/2-.7,1.5),this.plant(t,-a/2+.7,n,o/2-.7,1.4),t.ring(-a/2+2.5,n+.03,1.4,.9,.04,{c:12079679})}else if(e.kind==="cafe"){f("Patience Caf\xE9","Sit down. Shut up. Eat.","#fff3d6","#e8336d"),d((p,x,g)=>{if(g%4===3)t.cyl(p,x,l+.34,.1,.07,.34,{c:[14721088,14168623,7319642][g%3]},8);else if(g%4===1)for(let m=0;m<4;m++)t.cyl(p,x+m*.045,l+.34,.17,.17,.035,{c:m%2?ln:5880296},11);else t.cyl(p,x,l+.34,.1,.11,.2,{c:[16739159,ln,4175536][g%3]},9)},.48),t.push(-a/2+1.1,n,l+1.2),t.box(0,.5,0,1.3,1,.9,{c:5919334});for(let p of[-.3,.32])t.cyl(p,1,0,.22,.25,.34,{c:p<0?13095898:12079679},12),t.ring(p,1.34,0,.25,.025,cn);t.pop();for(let p=-1;p<2;p++)t.cyl(p*1.3,n,c+.95,.05,.05,.62,cn,6),t.cyl(p*1.3,n+.62,c+.95,.22,.22,.1,{c:15226495},12);h.add(t,"Menu",2.1,1.7,a/2-.14,n+2,1.4,-ei,{bg:"#2b2b38",fg:"#ffd76a",sub:`Saltfish fritter
The other fritter
What she is having
No.`}),t.box(-.6,n+1.2,c,.5,.3,.4,{c:14260798}),t.ball(.5,n+1.17,c,.15,{c:16756782}),t.ball(.75,n+1.16,c+.1,.14,{c:16739159})}else if(e.kind==="tailor"){f("Threadbare","Clothes. You clearly need some.","#4b2a6a","#ffd76a",3.9);let p=[15217517,16756782,1689537,7297973,5221951,16774102,16739159];d((x,g,m)=>t.cyl(x,g+.12,l+.5,.12,.12,.42,{c:p[m*3%7],c2:p[(m*5+1)%7],k:m%3?0:6},10,ei),.3);for(let x of[-1,1])t.push(x*(a/2-1),n,1.6),t.cyl(0,0,0,.25,.2,.06,cn,12),t.beam([0,0,0],[0,1,0],.05,cn),t.cyl(0,.95,0,.19,.25,.3,{c:x<0?1689537:15217517},11),t.cyl(0,1.25,0,.25,.2,.32,{c:x<0?1689537:15217517},11),t.ball(0,1.68,0,.1,be),t.pop();t.box(a/2-.25,n+1.3,-.6,.1,2.1,1,{c:ni}),t.box(a/2-.32,n+1.3,-.6,.05,1.9,.84,{c:12577006}),t.box(.6,n+1.2,c,.7,.26,.3,cn),h.add(t,"No refunds.",1.7,.8,0,n+3.2,l+.12,0,{bg:"#fff3d6",fg:"#4b2a6a",sub:"You wore it. We saw you."})}else if(e.kind==="ferry")f("Ferry Office","& Lost Property. Next ferry: soon come.","#1f5f7a","#fff3d6",4.6),d((p,x,g)=>{let m=g%6;m<2?t.box(p,x+.17,l+.36,.36,.32,.28,{c:[9065008,3116931,12079679][g%3]},Ie(g)*.1):m===2?t.ball(p,x+.13,l+.36,.13,{c:16765498}):m===3?t.beam([p-.1,x,l+.3],[p+.1,x+.55,l+.3],.05,{c:15217517}):m===4?t.cyl(p,x,l+.36,.12,.16,.22,{c:ln},9):t.box(p,x+.07,l+.36,.3,.14,.22,{c:7297973})},.46),t.cyl(a/2-.18,n+2.55,-.5,.42,.42,.1,{c:ln},20,0,ei),t.ring(a/2-.22,n+2.55,-.5,.42,.05,{c:12079679},0,ei),t.beam([a/2-.28,n+2.55,-.5],[a/2-.28,n+2.66,-.28],.05,cn),t.beam([a/2-.28,n+2.55,-.5],[a/2-.28,n+2.55,-.84],.04,cn),h.add(t,"Delayed",2,.9,0,n+3.1,l+.12,0,{bg:"#2b2b38",fg:"#ffb02e",sub:"10.15 from Port Regret. Since 1987."}),t.box(-1.2,n+1.14,c,.5,.1,.36,{c:ln}),t.cyl(.9,n+1.09,c,.08,.05,.14,cn,8),this.plant(t,a/2-.7,n,o/2-.7,1.2);else if(e.kind==="lounge"){let p=l+2.3;t.box(0,n+.55,p,a-5,1.1,.75,{c:4175536,c2:3116931,k:1}),t.box(0,n+1.12,p,a-4.7,.1,1,wn),t.fret([-a/2+2.5,n+1.05,p+.5],[a/2-2.5,n+1.05,p+.5],{c:ni},.3);let x=[14168623,16761902,3119685,7297973,14721088,5880296];d((g,m,E)=>{t.cyl(g,m,l+.34,.075,.075,.26,{c:x[E%6]},8),t.cyl(g,m+.26,l+.34,.03,.025,.14,{c:x[E%6]},6)},.27);for(let g=-2;g<3;g++)t.cyl(g*1.6,n,p+1.1,.05,.05,.66,cn,6),t.cyl(g*1.6,n+.66,p+1.1,.23,.23,.1,{c:g%2?Qi:ni},12);this.string(t,[-a/2,i-.3,o/2],[a/2,i-.3,o/2],.5,16,"bulb",[16765040,16747098,9109402]),this.string(t,[-a/2,i-.2,o/2+3],[a/2,i-.2,o/2+3],.45,18,"flag",[Qi,ni,ys]),f("The Low Tide Lounge","No requests. No refunds. No Gary.","#3a1f5a","#ffb02e",6.2);for(let g of[-5.6,5.6]){t.push(g,n,1.4,g<0?.5:-.5),t.box(0,.28,0,2.2,.4,.95,ts),t.box(0,.52,.05,2,.2,.8,{c:15226495}),t.box(0,.9,-.38,2.1,.7,.2,{c:15226495});for(let m of[-.6,.1,.7])t.box(m,.8,-.16,.44,.4,.16,{c:[16756782,1689537,10933834][(m*10+9|0)%3]},0,-.3,m*.2,.07);t.pop()}}}piece(t,e){let n=e.v??0,i=this.signs;switch(e.k){case"speaker":{let s=n?[16761902,14168623,3119685]:[14168623,16761902,4175536],a=(o,l,c,h,d,u)=>{t.box(o,l+h/2,0,c,h,1.15,{c:d,c2:wo(d,16777215,.2),k:1}),t.box(o,l+h/2,.56,c-.16,h-.16,.06,{c:3812159});let f=oa(e,o,.66);this.cone.push([f[0],bt(e.x,e.z)+l+h/2,f[1],e.yaw,u]),t.ring(o,l+h/2,.62,.42*u,.035,{c:13095898},0);for(let p of[-1,1])t.box(o+p*(c/2-.06),l+h/2,.58,.1,.24,.08,{c:13095898})};a(-.72,0,1.4,1.4,s[0],1.25),a(.72,0,1.4,1.4,s[1],1.25),a(-.7,1.42,1.3,1.1,s[2],1),a(.72,1.42,1.3,1.1,s[0],1),a(0,2.54,1.6,.8,s[1],.72),a(0,3.36,.9,.6,s[2],.5),t.beam([-1,2.5,-.5],[1.4,0,-1],.05,cn);break}case"boat":t.push(0,.18,0,0,0,.14),t.hull([[-2.6,.5,.12,.82],[-2.1,.74,.02,.74],[-.8,.9,0,.66],[.6,.88,0,.68],[1.7,.62,.06,.82],[2.4,.26,.2,1.02],[2.75,.03,.5,1.16]],n?[ln,16739159,16761902]:[ln,3116976,16747883]);for(let s of[-1.5,0,1.3])t.box(0,.5,s,1.5,.07,.32,wn);t.beam([-.5,.6,-1.6],[.35,.68,1.7],.06,wn),t.pop(),i.add(t,n?"Her Idea":"Second Wife",1.2,.26,.89,.63,-.4,ei,{bg:"#fff3d6",fg:"#1f5f7a",edge:"none"},!1,-.2);break;case"crates":{let s=(a,o,l,c,h)=>{t.push(a,o,l,h),t.box(0,c/2,0,c,c,c,{c:13145434,c2:11039039,k:1});for(let d of[-1,1])for(let u of[-1,1])t.box(d*c/2,c/2,u*c/2,.1,c+.04,.1,be),t.box(0,c/2+d*(c/2-.05),u*c/2,c,.1,.09,be);t.pop()};s(-.5,0,-.1,.95,.1),s(.52,0,.2,.8,-.25),s(-.3,.96,0,.72,.4),t.ring(.55,.84,.2,.26,.05,nr),t.ring(.55,.93,.2,.24,.05,nr),t.ball(1,.2,.9,.2,{c:16739159}),n&&i.add(t,"Not drugs",.62,.3,-.5,.5,.39,.1,{bg:"#c8955a",fg:"#2a1430",edge:"none"},!1);break}case"traps":for(let[s,a,o,l]of[[-.7,0,.2,1],[.6,.25,-.4,.85]]){t.push(s,0,a,o);for(let c=-3;c<=3;c++)t.tube([[-.5*l,0,c*.17*l],[-.38*l,.5*l,c*.17*l],[.38*l,.5*l,c*.17*l],[.5*l,0,c*.17*l]],.022,{c:13145434},8,4);for(let[c,h]of[[-.5,.05],[-.43,.32],[-.2,.53],[.2,.53],[.43,.32],[.5,.05]])t.beam([c*l,h*l,-.54*l],[c*l,h*l,.54*l],.04,{c:11566922});t.pop()}t.ball(-.1,.16,.9,.17,{c:16739159});break;case"domino":t.cyl(0,0,0,.1,.1,.7,be,7),t.cyl(0,.68,0,.52,.52,.08,{c:3116931},16);for(let s=0;s<9;s++)t.box(-.25+s%5*.13,.785,-.14+(s/5|0)*.2,.05,.03,.1,{c:ln},s*.7,0,0,.01);t.cyl(.3,.76,.2,.05,.04,.2,{c:9065008},8);break;case"bench":t.box(0,.43,0,e.w,.08,.5,{c:16747883,c2:13133903,k:1});for(let s of[-1,1])t.box(s*(e.w/2-.2),.2,0,.12,.4,.42,be);t.box(0,.82,-.25,e.w,.34,.07,{c:16747883,c2:13133903,k:1},0,-.14);for(let s of[-1,1])t.box(s*(e.w/2-.2),.6,-.24,.09,.6,.07,be,0,-.14);break;case"notice":for(let s of[-1,1])t.box(s*1.2,1.2,0,.16,2.4,.16,be);t.box(0,1.55,0,2.3,1.45,.12,wn),t.sheet([-1.5,2.4,.5],[1.5,2.4,.5],[1.5,2.72,0],[-1.5,2.72,0],.06,{c:10466493,c2:ir,k:2}),t.sheet([1.5,2.4,-.5],[-1.5,2.4,-.5],[-1.5,2.72,0],[1.5,2.72,0],.06,{c:10466493,c2:ir,k:2}),i.add(t,"LOST",.8,.62,-.66,1.84,.08,0,{bg:"#fff3d6",fg:"#d8322f",sub:"One ferry. Large."},!1),i.add(t,"Sound Clash",.95,.6,.3,1.86,.08,0,{bg:"#ffb02e",fg:"#3a1f5a",sub:"The bird is back"},!1),i.add(t,"Yoga",.6,.5,-.72,1.22,.08,0,{bg:"#dff2ea",fg:"#2f8f83",sub:"Cancelled. Crab."},!1),i.add(t,"For sale",.7,.55,.02,1.2,.08,0,{bg:"#fff3d6",fg:"#2a1430",sub:`Goat. Or swap
for no goat.`},!1),i.add(t,`Cedric
lied`,.58,.5,.74,1.2,.08,0,{bg:"#f7c6d6",fg:"#2a1430"},!1);break;case"billboard":for(let s of[-1,1])t.box(s*1.9,1.2,-.1,.18,2.6,.18,{c:15265520});t.box(0,2.75,-.06,4.8,2.3,.14,{c:15265520}),i.add(t,"",4.6,2.1,0,2.75,.04,0,{edge:"none",bg:"#e9f1ee",draw:(s,a,o)=>{let l=s.createLinearGradient(0,0,a,o);l.addColorStop(0,"#dfeee8"),l.addColorStop(1,"#b9d8cf"),s.fillStyle=l,s.fillRect(0,0,a,o),s.fillStyle="#6f9d90",s.textAlign="left",s.font=`500 ${o*.42}px "Alegreya Sans"`,s.fillText("calm",a*.07,o*.46),s.font=`500 ${o*.1}px "Alegreya Sans"`,s.fillText("by Calm Holdings",a*.08,o*.6),s.font=`400 ${o*.085}px "Alegreya Sans"`,s.fillText("All of the herb. None of the feeling.",a*.08,o*.75),s.fillText("Coming soon to your island, legally.",a*.08,o*.86),s.strokeStyle="#6f9d90",s.lineWidth=o*.03,s.beginPath(),s.arc(a*.8,o*.5,o*.27,.4,5.9),s.stroke(),s.save(),s.translate(a*.72,o*.68),s.rotate(-.25),s.fillStyle="#e8336d",s.font=`${o*.2}px Shrikhand`,s.textAlign="center",s.fillText("bollocks",0,0),s.restore()}},!1);break;case"tank":for(let s of[-1,1])for(let a of[-1,1])t.beam([s*.9,-.2,a*.9],[s*.75,1.7,a*.75],.16,be);t.box(0,1.72,0,2.1,.14,2.1,wn),t.cyl(0,1.8,0,.95,.95,1.5,{c:13095898,c2:ir,k:2},18),t.cyl(0,3.3,0,1,.1,.4,{c:10466493,c2:ir,k:2},18),t.tube([[.9,2,0],[1.3,1.9,0],[1.3,.4,0],[1.9,.2,.3]],.05,{c:12079679},14,6);break;case"spool":t.cyl(0,0,0,.7,.7,.08,wn,18),t.cyl(0,.08,0,.28,.28,.58,ts,12),t.cyl(0,.66,0,.75,.75,.09,wn,18),t.cyl(.2,.75,.1,.09,.07,.2,ii(),8),t.cyl(-.25,.75,-.1,.12,.15,.05,{c:15226495},10),t.beam([-.3,.82,-.1],[-.14,.84,-.02],.03,{c:ln}),this.lamp(e.x,bt(e.x,e.z),e.z,2.2);break;case"firepit":for(let s=0;s<10;s++){let a=s/10*6.28;t.ball(En(a)*.72,.1,Ie(a)*.72,.22,{c:s%2?10129304:8747656},.8,7)}for(let s=0;s<4;s++)t.beam([En(s*1.57)*.5,.05,Ie(s*1.57)*.5],[0,.5,0],.12,ts,!0);t.cyl(0,.05,0,.3,.02,.7,ii(16747054),7),t.cyl(.04,.05,.02,.18,.01,.95,ii(16765498),6),this.lamp(e.x,bt(e.x,e.z),e.z,4.6,16751178);break;case"fence":{let s=[10466493,11049354,9415093,11576730];for(let a=0;a<4;a++)t.box(-1.3+a*.87,.85+Ie(a*5+n*3)*.07,Ie(a*9+n)*.04,.9,1.75,.04,{c:s[(a+n)%4],c2:ir,k:2},Ie(a+n)*.03,0,Ie(a*3+n)*.03,0);for(let a of[-1,1])t.box(a*1.6,.95,-.1,.14,2.1,.14,be);t.beam([-1.7,1.35,-.08],[1.7,1.35,-.08],.08,be),t.beam([-1.7,.5,-.08],[1.7,.5,-.08],.08,be),n===1&&(t.push(-.1,.62,.06),this.leaf(t,.85,{c:ys},.03),t.pop()),n===2&&i.add(t,"Item one:",1.5,.8,.1,1.05,.06,0,{bg:"#2f9a45",fg:"#ffd76a",sub:"Sit. Pass. Speak. In that order."},!1);break}case"pot":for(let s=0;s<7;s++){let a=s/7*6.28;t.ball(En(a)*.48,.08,Ie(a)*.48,.17,{c:9076620},.8,7)}t.cyl(0,.02,0,.22,.02,.36,ii(16747054),7),t.ball(0,.52,0,.38,{c:4866642},.8,12),t.ring(0,.72,0,.33,.05,cn),t.cyl(0,.7,0,.3,.3,.03,{c:13133887},12);for(let s of[0,2.1,4.2])t.beam([En(s)*.62,0,Ie(s)*.62],[0,1.5,0],.05,be);this.lamp(e.x,bt(e.x,e.z),e.z,3.8,16751178);break;case"cart":{t.box(0,.62,0,2.9,.7,1,{c:ys,c2:2060085,k:1}),t.box(0,1,0,3.05,.09,1.15,wn);for(let a of[-1,1]){t.ring(a*.95,.42,.55,.38,.055,{c:Qi},0);for(let o=0;o<4;o++)t.beam([a*.95-En(o*.785)*.36,.42-Ie(o*.785)*.36,.55],[a*.95+En(o*.785)*.36,.42+Ie(o*.785)*.36,.55],.04,{c:ni});for(let o of[-1,1])t.beam([a*1.4,1,o*.5],[a*1.4,2.5,o*.5],.08,be)}let s=[Qi,ni,ys];for(let a=0;a<6;a++){let o=-1.7+a*.57;t.sheet([o,2.35,.95],[o+.57,2.35,.95],[o+.57,2.72,0],[o,2.72,0],.05,{c:s[a%3]}),t.sheet([o+.57,2.35,-.95],[o,2.35,-.95],[o,2.72,0],[o+.57,2.72,0],.05,{c:s[a%3]}),t.cyl(o+.285,2.33,.93,.28,.28,.04,{c:s[a%3]},10,ei)}for(let a=0;a<16;a++)t.ball(-1.25+a%8*.2,1.13+(a>7?.06:0),a>7?.12:.32,.115,{c:[16756782,7319642,15224879,11062335][a*7%4]},1,8);t.cyl(.95,1.04,0,.3,.34,.36,{c:4866642},14),t.cyl(.95,1.38,0,.31,.31,.03,{c:14263361},14),i.add(t,"Ital Kitchen",2.3,.5,0,.66,.52,0,{bg:"#2a1430",fg:"#ffd76a"},!1),i.add(t,"No salt. No meat. No landlord.",2.7,.3,0,2.12,.98,0,{bg:"#fff3d6",fg:"#1f6f35",edge:"none"},!0),this.lamp(...So({x:e.x,z:e.z,yaw:e.yaw},0,1,bt(e.x,e.z)),2.8),t.ball(1.3,2.2,.6,.1,ii());break}case"rack":for(let s of[-1,1])for(let a of[-1,1])t.beam([s*2.6,0,a*.5],[s*2.6,2.2,0],.1,be);t.beam([-2.7,2.15,0],[2.7,2.15,0],.1,be,!0),t.beam([-2.6,1.3,0],[2.6,1.3,0],.05,nr,!0);for(let s=0;s<10;s++){let a=oa(e,-2.3+s*.51,0);this.hang.push({x:a[0],z:a[1],y:bt(e.x,e.z)+2.1,v:Is[(s*(n?3:5)+n)%11].id,s:1.35,up:!1,yaw:s*1.3})}break;case"barrel":t.cyl(0,0,0,.3,.37,.45,{c:11039050,c2:8014900,k:1},12),t.cyl(0,.45,0,.37,.3,.45,{c:11039050,c2:8014900,k:1},12);for(let s of[.18,.72])t.ring(0,s,0,.35,.03,cn);this.hang.push({x:e.x,z:e.z,y:bt(e.x,e.z)+.86,v:["goldenhour","midnightcurfew","bassline"][n],s:1.7,up:!0,yaw:1});break;case"table":t.cyl(0,0,0,.3,.24,.06,cn,12),t.cyl(0,.05,0,.05,.05,.7,cn,7),t.cyl(0,.74,0,.52,.52,.06,{c:16747883},16),t.cyl(.15,.8,.1,.06,.05,.13,{c:ln},8),t.beam([0,.8,0],[0,2.3,0],.05,be,!0);for(let s=0;s<8;s++){let a=s/8*6.283,o=(s+1)/8*6.283;t.tri([En(o)*1.25,2,Ie(o)*1.25],[En(a)*1.25,2,Ie(a)*1.25],[0,2.42,0],.03,{c:s%2?ln:15217517})}break}}jetty(t){let e=Uo,n=e.w,i=e.top;for(let p=e.z0-6;p<e.z1-.1;p+=.44){let x=ta(1,Eo(0,(p-e.z0+6)/6)),g=(1-x)*bt(0,e.z0-6)+x*i;t.box((qn()-.5)*.1,g-.05,p+.2,n+qn()*.14,.09,.4,{c:[12091221,11039050,12618334,10250309][qn()*4|0]},(qn()-.5)*.02,0,0,.018)}for(let p of[-1,1]){t.beam([p*(n/2-.35),i-.2,e.z0-1],[p*(n/2-.35),i-.2,e.z1],.2,ts);for(let x=e.z0+1,g=0;x<e.z1;x+=5.2,g++){let m=ta(-.5,bt(p*n/2,x))-.6,E=i+.75-m+g%3*.12;t.cyl(p*(n/2+.06),m,x,.24,.2,E,{c:10250309,c2:8014900},9),t.cyl(p*(n/2+.06),m+E,x,.2,.15,.07,{c:14200968},9);for(let w=0;w<3;w++)t.ring(p*(n/2+.06),i+.28+w*.085,x,.225,.045,nr);t.beam([p*(n/2),i-.25,x],[p*(n/2),m+1,x+5.2],.12,ts)}}let s=i;for(let p=0;p<21;p++)t.box(0,s-.05,231.7+p*.43,12+qn()*.15,.09,.4,{c:[12091221,11039050,12618334][qn()*3|0]},0,0,0,.018);let a=[[-5.5,232.3],[5.5,232.3],[-5.5,240],[5.5,240],[0,240],[-5.5,236.1],[5.5,236.1]],o={c:ln},l=s+2.9;for(let[p,x]of a)t.cyl(p,-3,x,.25,.22,3+s,{c:10250309},9),t.box(p,s+1.45,x,.18,2.9,.18,{c:3116976}),t.box(p,s+.2,x,.28,.4,.28,o);for(let p of[232.3,240]){t.beam([-5.6,l,p],[5.6,l,p],.18,o),t.fret([-5.5,l-.06,p+(p>236?.1:-.1)],[5.5,l-.06,p+(p>236?.1:-.1)],o);for(let x of[-1,1])t.brace(x*5.4,l-.04,p,-x,o)}for(let p of[-5.5,5.5])t.beam([p,l,232.2],[p,l,240.1],.18,o),t.fret([p,l-.06,232.3],[p,l-.06,240],o),this.rail(t,[p,s,232.5],[p,s,236],o),this.rail(t,[p,s,236.2],[p,s,239.9],o);this.rail(t,[-5.4,s,240],[-.1,s,240],o),this.rail(t,[.1,s,240],[5.4,s,240],o);let c=231.3,h=241,d={c:11583430,c2:ir,k:2},u=l+1.9,f=236.15;t.sheet([-6.5,l-.1,h],[6.5,l-.1,h],[2.6,u,f],[-2.6,u,f],.07,d),t.sheet([6.5,l-.1,c],[-6.5,l-.1,c],[-2.6,u,f],[2.6,u,f],.07,d),t.tri([6.5,l-.1,h],[6.5,l-.1,c],[2.6,u,f],.07,d),t.tri([-6.5,l-.1,c],[-6.5,l-.1,h],[-2.6,u,f],.07,d),t.beam([-2.7,u+.04,f],[2.7,u+.04,f],.18,{c:9215654}),this.string(t,[-5.4,l-.2,232.4],[5.4,l-.2,239.9],.4,14,"bulb"),this.string(t,[5.4,l-.2,232.4],[-5.4,l-.2,239.9],.4,14,"bulb"),this.lamp(0,s,236,4.4),this.signs.add(t,"Welcome to Tambrin",4.6,.95,0,l+.36,231.55,Math.PI,{bg:"#1f5f7a",fg:"#fff3d6",sub:"Ferries: soon come. Complaints: also soon come."},!0,.1);for(let p=0;p<5;p++){let x=178+p*12,g=p%2?1:-1,m=g*2.3;t.beam([m,i,x],[m,i+2.7,x],.1,be,!0),t.beam([m,i+2.6,x],[m-g*.5,i+2.6,x],.06,be),t.cyl(m-g*.5,i+2.2,x,.11,.11,.28,ii(),8),t.cyl(m-g*.5,i+2.48,x,.15,.04,.12,cn,8),this.lamp(m-g*.6,i,x,2.1)}this.signs.add(t,"Soon Come",2.2,.6,-3.3,2.2,163.4,0,{bg:"#ffb02e",fg:"#3a1f5a",sub:"Population: enough"}),t.beam([-3.3,.5,163.34],[-3.3,2.2,163.34],.12,be)}boat(t){t.hull([[-5.2,1.5,-.6,1.35],[-4.6,1.75,-.9,1.25],[-2,2,-1,1.05],[1,1.95,-1,1.1],[3.4,1.4,-.85,1.4],[4.7,.7,-.5,1.75],[5.5,.05,.1,2.05]],[12079679,ln,4175536],.1),t.box(0,.62,-.6,3.5,.12,8.4,wn),t.box(0,1.6,-.4,2.3,1.9,2.6,{c:ln,c2:15257760,k:1}),t.box(0,2.64,-.3,2.8,.16,3.2,{c:16739159});for(let i of[-1,1]){t.box(i*1.17,1.95,-.4,.06,.62,1.9,{c:3099228,k:5});for(let s=0;s<3;s++)t.push(i*2.05,.75,-3.2+s*2.6,ei),t.ring(0,0,0,.34,.13,{c:3813956},0),t.pop();this.rail(t,[i*1.75,.7,-4.8],[i*1.95,.7,-2.2],{c:16761902},.95)}t.box(0,1.95,.92,1.8,.62,.06,{c:3099228,k:5}),t.cyl(0,2.7,-1,.32,.28,1.2,{c:16761902},12),t.cyl(0,3.4,-1,.3,.29,.25,{c:Qi},12),t.beam([0,2.6,.7],[0,5.2,.7],.09,be,!0),t.beam([-.8,4.4,.7],[.8,4.4,.7],.06,be,!0),this.string(t,[0,5.1,.7],[0,2,5.2],.2,9,"flag",[Qi,ni,ys]),t.ball(0,4.9,.7,.12,ii(16739159)),t.push(0,0,0),t.pop();let e=this.signs,n=new ti;t.push(0,0,0),t.pop()}bridge(t){let e=is,n=Eo(bt(e.x-11,e.z),bt(e.x+11,e.z),e.top)+.25;t.push(e.x,n,e.z,e.yaw);for(let i=-e.len/2;i<e.len/2;i+=.46)t.box(0,-.06,i+.2,e.w+qn()*.15,.1,.41,{c:[12091221,11039050,12618334][qn()*3|0]},(qn()-.5)*.03,0,0,.018);for(let i of[-1,1]){t.beam([i*(e.w/2-.3),-.24,-e.len/2],[i*(e.w/2-.3),-.24,e.len/2],.24,ts);for(let s=0;s<=6;s++){let a=-e.len/2+.3+s*(e.len-.6)/6;if(t.cyl(i*e.w/2,-3.2,a,.17,.14,4.3,{c:10250309},8),t.ring(i*e.w/2,.85,a,.16,.04,nr),s<6){let o=a+(e.len-.6)/6,l=(a+o)/2;t.tube([[i*e.w/2,.9,a],[i*e.w/2,.62,l],[i*e.w/2,.9,o]],.045,nr,8,6),t.tube([[i*e.w/2,.5,a],[i*e.w/2,.28,l],[i*e.w/2,.5,o]],.035,nr,8,6)}}}t.pop(),this.signs.add(t,"Backabush",1.9,.6,97.5,bt(97.5,42)+1.5,42,-1.1,{bg:"#1f5f3a",fg:"#fff3d6",sub:"Mind the chickens"}),t.beam([97.5,bt(97.5,42)-.2,42],[97.5,bt(97.5,42)+1.5,42],.12,be)}terraces(t){let e=pr,n={c:11573920,c2:8367690,k:4},i=e.x-e.w/2+1,s=e.x+e.w/2-1,a=-118;for(let c=0;c<e.steps;c++){let h=e.z0-(c+.88)*e.run,d=e.z0-(c+1)*e.run,u=e.y0+c*e.rise;for(let[f,p]of[[i,a-2],[a+2,s]])for(let x=f;x<p-.1;x+=(p-f)/Math.ceil((p-f)/7)){let g=x+(p-f)/Math.ceil((p-f)/7),m=(qn()-.5)*.2;t.sheet([x,u-.15,h+.25],[g,u-.15,h+.25],[g,u+e.rise+.12+m,d+.55],[x,u+e.rise+.12+m,d+.55],.5,n),t.box((x+g)/2,u+e.rise+.12,d+.35,g-x,.2,.6,{c:13153460,c2:9416282,k:4})}for(let f=0;f<7;f++)t.box(a,u+(f+.5)*e.rise/7-.1,h+.35-f*.3,3.6,.34,.42,{c:13153460,c2:9416282,k:4});for(let f of[-2,2])t.cyl(a+f,u-.1,h+.4,.26,.2,1.2,{c:11048090,c2:8367690,k:4},8);for(let f=i+1;f<s;f+=3.6)if(!(ph(f-a)<2.6)&&(t.beam([f,u+e.rise,d-.2],[f+(qn()-.5)*.12,u+e.rise+1,d-.2],.1,be,!0),f+3.6<s&&ph(f+3.6-a)>2.6&&!(f<a&&f+3.6>a)))for(let p of[.45,.85])t.beam([f,u+e.rise+p,d-.2],[f+3.6,u+e.rise+p,d-.2],.055,{c:11566922},!0)}for(let c of Ge){let h=bt(c.x,c.z);for(let d of[-1,1])t.box(c.x+d*1.35,h+.12,c.z,.14,.34,2.8,wn),t.box(c.x,h+.12,c.z+d*1.35,2.8,.34,.14,wn);t.box(c.x,h+.1,c.z,2.6,.26,2.6,{c:8013360,c2:6107940,k:3},0,0,0,.05)}this.signs.add(t,"Your bit",1.5,.62,-142.9,bt(-142.9,32.6)+1.15,32.6,.15,{bg:"#fff3d6",fg:"#1f6f35",sub:"Steal from it and you will be planted"}),t.beam([-142.9,bt(-142.9,32.6)-.1,32.55],[-142.9,bt(-142.9,32.6)+1.2,32.55],.1,be),this.signs.add(t,"The Terraces",2.4,.66,-88,bt(-88,45)+1.6,45,.9,{bg:"#1f6f35",fg:"#ffd76a",sub:"Smell it from here"}),t.beam([-88,bt(-88,45)-.1,44.96],[-88,bt(-88,45)+1.6,44.96],.12,be);let o=-122,l=30}lounge(t){let e=kn,n=bt(e.x,e.z);t.cyl(e.x,n-.35,e.z,e.r,e.r,.42,{c:11039050,c2:8014900,k:1},26),t.cyl(e.x,n+.07,e.z,e.r-.4,e.r-.4,.015,{c:14195298},26);for(let[a,o]of[[5.4,Qi],[3.8,ni],[2.2,ys]])t.ring(e.x,n+.085,e.z,a,.07,{c:o});let i=[];for(let a=0;a<7;a++){let o=a/7*6.283+.3,l=e.x+En(o)*8.2,c=e.z+Ie(o)*8.2,h=bt(l,c);t.beam([l,h-.3,c],[l+(qn()-.5)*.3,h+4.4,c],.17,be,!0),i.push([l,h+4.2,c])}for(let a=0;a<7;a++)this.string(t,i[a],i[(a+1)%7],.7,9,a%2?"bulb":"flag",a%2?[16765040,16747098,9109402]:[Qi,ni,ys]),a<4&&this.string(t,i[a],i[(a+3)%7],1,13,"bulb",[16765040,16747098,9109402]);this.lamp(e.x,n+.09,e.z,7.4,16752720),this.lamp(e.x-3,n+.1,e.z+2,3,16734858),this.lamp(e.x+3,n+.1,e.z-1,3,7012234);let s=[];for(let a=0;a<9;a++){let o=2.7+a*.47,l=la.x+En(o)*21,c=la.z+Ie(o)*19,h=bt(l,c);h<.6||(t.beam([l,h-.3,c],[l,h+3.4,c],.15,be,!0),t.ring(l,h+.15,c,.38,.15,{c:3813956}),s.push([l,h+3.2,c]))}for(let a=0;a<s.length-1;a++)this.string(t,s[a],s[a+1],.6,10,"flag",[16756782,15217517,1689537,ln])}yard(t){let e=mr.x,n=mr.z;for(let i=0;i<6;i++){let s=.1+i*.55,a=3.1,o=e+En(s)*a,l=n+Ie(s)*a+.6,c=bt(o,l);t.cyl(o,c-.1,l,.36,.33,.55,{c:9067840},11),t.cyl(o,c+.45,l,.33,.33,.025,{c:14200968},11)}for(let[i,s,a]of[[-4.6,-2.6,Qi],[-2.2,-4.9,ni],[3.4,-4,ys]]){let o=e+i,l=n+s,c=bt(o,l);t.beam([o,c,l],[o,c+4.6,l],.09,{c:13149530},!0),t.sheet([o,c+3.3,l],[o+1.3,c+3.2,l+.3],[o+1.35,c+4.4,l+.25],[o,c+4.5,l],.03,{c:a})}for(let i=0;i<6;i++)this.hang.push({x:e-2.6+i*1,z:n-5.5+ph(i-2.5)*.35,y:bt(e,n-5)+1.75,v:["backabush","sundaybest","porchlight"][i%3],s:1.1,up:!1,yaw:i});t.cyl(e+1.6,bt(e,n),n-1.4,.17,.24,.62,{c:9063214},11),t.ring(e+1.6,bt(e,n)+.5,n-1.4,.23,.03,{c:ni}),t.cyl(e+1.6,bt(e,n)+.62,n-1.4,.22,.22,.03,{c:ln},11)}street(t){let e=[[-5.6,156],[5.6,142],[-5.8,117],[6.2,103],[-5.6,97],[30,126],[46,114.5]];for(let[n,i]of e){let s=bt(n,i);t.beam([n,s-.2,i],[n+.06,s+3.3,i],.14,be,!0),t.tube([[n+.04,s+3.2,i],[n+.3,s+3.5,i],[n+.6,s+3.3,i]],.035,cn,8,5),t.cyl(n+.6,s+2.92,i,.15,.13,.32,ii(),8),t.cyl(n+.6,s+3.24,i,.2,.05,.14,cn,8),this.lamp(n+.5,s,i,3)}this.string(t,[-10.6,bt(-10.6,126)+3.1,124],[10.8,bt(10.8,126)+3.1,128],.8,20,"flag",[15217517,16756782,1689537,ln]),this.string(t,[-10.6,bt(-10.6,108)+3.2,110],[10.8,bt(10.8,112)+3.1,112],.8,18,"bulb");for(let[n,i,s]of[[-4,128,0],[-4.05,128.1,1]])if(!s){let a=bt(n,i);t.beam([n,a-.2,i],[n,a+2.6,i],.12,be),this.signs.add(t,"Lounge",1.2,.32,n-.5,a+2.35,i,.35,{bg:"#3a1f5a",fg:"#ffb02e",edge:"none"}),this.signs.add(t,"Shops",1.2,.32,n+.5,a+1.95,i,-.35,{bg:"#e8336d",fg:"#fff3d6",edge:"none"}),this.signs.add(t,"Away",1,.32,n-.3,a+1.55,i,.1,{bg:"#1f6f35",fg:"#fff3d6",edge:"none"})}}},Ed=(r,t,e)=>{let[n,i]=oa(r,t,e);return{x:n,z:i}},So=(r,t,e,n)=>{let[i,s]=oa(r,t,e);return[i,n,s]};function wo(r,t,e){let n=i=>Math.round((r>>i&255)*(1-e)+(t>>i&255)*e);return n(16)<<16|n(8)<<8|n(0)}function qm(){let r=new me,t=[],e=[],n=[],i=Dn(3),s=f=>{let p=new Vt(f);return[p.r,p.g,p.b]},a=(f,p,x,g,m,E,w,y,b,_)=>{let v=t.length/3,S=12,T=Array.from({length:5},()=>i()*6);for(let C=0;C<=S;C++){let I=C/S,P=x*(1-I)+E*I,N=g*Math.pow(I,1.75);for(let F=0;F<m;F++){let z=F/m*6.2832,H=(Ie(z*3+T[0])*.5+Ie(z*7+T[1])*.3+Ie(z*13+T[2])*.25)*_*(1-I*.6),B=P*(1+H*.6);t.push(f+En(z)*B,N-3+H*g*.1*Ie(I*3.14)-(C===S?6*(1+Ie(z*4)):0),p+Ie(z)*B),e.push(...s(I<.42+H*.3?w:I<.8+H*.25?y:b))}}for(let C=0;C<S;C++)for(let I=0;I<m;I++){let P=v+C*m+I,N=v+C*m+(I+1)%m;n.push(P,P+m,N,N,P+m,N+m)}};a(-60,-560,430,250,72,40,4165450,6261336,10119770,.2),a(-420,-420,190,62,40,20,4165450,5216848,5939278,.35),a(430,-380,220,78,44,24,3836490,5216848,5939278,.3),a(620,180,90,46,24,10,3836490,9075312,10128e3,.4),a(-560,260,120,34,28,16,3836490,5216848,5939278,.4),r.setAttribute("position",new It(t,3)),r.setAttribute("color",new It(e,3)),r.setIndex(n),r.computeVertexNormals();let o=an({kind:"plain",rim:.4,late:"float mist=smoothstep(60.,18.,vW.y+14.*vn(vW.xz*.02+uTime*.03));outgoingLight=mix(outgoingLight,uFogC*1.05,mist*.55);"});o.vertexColors=!0;let l=new te(r,o);l.frustumCulled=!1;let c=new we;c.add(l);let h=new ti;h.wonk=0,h.push(330,0,330,-.8),h.hull([[-34,5,-3,6],[-20,8,-4,5],[10,8,-4,5.5],[26,5,-3,7],[38,.2,0,10]],[16054519,16777215,12179663],.2);for(let f=0;f<4;f++)h.box(0,7.5+f*3,-6+f*1.5,13-f*2,2.9,40-f*8,{c:16777215},0,0,0,.3),h.box(0,7.6+f*3,-6+f*1.5,13.2-f*2,1.1,39-f*8,{c:7314832,k:5},0,0,0,0);h.cyl(0,19,-10,2,1.6,6,{c:12179663},14),h.pop();let d=h.geo(),u=new te(d,an({kind:"kit"}));return c.add(u),c}var Ad={low:{name:"low",dpr:.8,shadow:0,grass:2600,flora:.55,ink:!0,far:420},medium:{name:"medium",dpr:1,shadow:1024,grass:9e3,flora:.8,ink:!0,far:900},high:{name:"high",dpr:1.5,shadow:2048,grass:22e3,flora:1,ink:!0,far:1600}},gh=class{scene=new Bs;land;ground;water;sky;flora;village;q;beat=0;inside=null;fr=new Ti;pm=new Dt;constructor(t,e){this.q=e,this.land=Hm(t.land),this.ground=new ah(this.land),this.water=new oh(this.land),this.sky=new ch(e.shadow);let n=vs(t.plantsLo);this.flora=new dh(this.land,e.name==="low"?n:vs(t.plants),n,e.grass),this.flora.quality=e.flora,this.village=new mh(this.flora,e.shadow>0),this.scene.add(this.village.group,qm()),this.scene.add(this.sky.group,this.ground.group,this.water.group,this.flora.group)}update(t,e,n,i,s){Tt.time.value+=n,Tt.eye.value.copy(t.position),this.sky.update(i,s,e),this.water.u.uSky.value.copy(this.sky.u.uHor.value),this.water.u.uSunC.value.copy(this.sky.u.uSunC.value),t.updateMatrixWorld(),this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm),this.ground.update(t.position,this.fr),this.flora.update(t.position,e,this.fr),this.village.update(Tt.time.value,this.beat,this.inside,n)}},xh=async r=>{let t=await fetch("assets/"+r+".bin.gz");if(!t.ok)throw new Error("Could not load "+r);let e=await t.arrayBuffer(),n=new Uint8Array(e,0,2);return n[0]===31&&n[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e};var D1={hit:"Click",a1:"Right click",a2:"F",tune:"R",roll:"Space",use:"E",lead:"Q",tag0:"1",tag1:"2",tag2:"3",smoke:"G",menu:"Esc",map:"M",journal:"J",bag:"I",crew:"K",people:"P",chat:"Enter",emote:"B",lock:"C",low:"F",high:"J",photo:"H",jobs:"O",ok:"Enter",back:"Esc"},U1={hit:"X",a1:"Y",a2:"B",tune:"RB",roll:"A",use:"A",lead:"LB",tag0:"\u25C0",tag1:"\u25B2",tag2:"\u25B6",smoke:"\u25BC",menu:"Start",map:"View",emote:"LT",lock:"R3",low:"LB",high:"RB",ok:"A",back:"B"},Rd={KeyE:["use"],KeyF:["a2","low"],KeyR:["tune"],Space:["roll"],KeyQ:["lead"],Digit1:["tag0"],Digit2:["tag1"],Digit3:["tag2"],KeyG:["smoke"],Escape:["menu"],KeyM:["map"],KeyJ:["journal","high"],KeyI:["bag"],Tab:["bag"],KeyK:["crew"],KeyP:["people"],KeyO:["jobs"],Enter:["chat"],KeyT:["chat"],KeyB:["emote"],KeyC:["lock"],KeyH:["photo"],ArrowLeft:["low"],ArrowRight:["high"]},vh=class{x=0;y=0;run=!1;lookX=0;lookY=0;zoom=0;device="keys";on=()=>{};menu=()=>!1;typing=!1;dragging=!1;locked=!1;held=new Set;stick={x:0,y:0,on:!1};sens=1;invert=!1;rumble=!0;wantLock=!0;onDevice=()=>{};keys=new Set;pb=[];rep=0;el;runT=!1;constructor(t){this.el=t;let e=a=>{let o=a.target;return!!o&&(o.tagName==="INPUT"||o.tagName==="TEXTAREA"||o.tagName==="SELECT")&&o.type!=="range"&&o.type!=="checkbox"};addEventListener("keydown",a=>{if(!(a.metaKey||a.ctrlKey||a.altKey)){if(this.dev("keys"),e(a)){a.code==="Escape"&&(a.target.blur(),this.fire("back"),a.preventDefault());return}if(this.menu()){let o={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Escape:"back",Enter:"ok",Space:"ok",KeyE:"ok",PageUp:"prev",PageDown:"next",BracketLeft:"prev",BracketRight:"next"}[a.code];if(a.target?.type==="range"&&(o==="left"||o==="right"))return;if(o&&!(a.repeat&&(o==="ok"||o==="back")))a.preventDefault(),this.fire(o);else if(!o&&!a.repeat){for(let c of Rd[a.code]??[])if(["bag","map","journal","crew","people","jobs"].includes(c)){a.preventDefault(),this.fire(c);break}}return}if(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter"].includes(a.code)&&a.preventDefault(),this.keys.add(a.code),!a.repeat){for(let o of Rd[a.code]??[])if(this.held.add(o),this.fire(o)===!0)break}}}),addEventListener("keyup",a=>{this.keys.delete(a.code);for(let o of Rd[a.code]??[])this.held.delete(o)}),addEventListener("blur",()=>{this.keys.clear(),this.held.clear(),this.stick.on=!1,this.stick.x=this.stick.y=0});let n=0,i=0,s=0;t.addEventListener("pointerdown",a=>{if(a.pointerType!=="touch"&&(this.dev("keys"),document.activeElement?.blur?.(),!this.menu())){if(n=a.clientX,i=a.clientY,s=0,this.wantLock&&!this.locked&&a.button===0)try{t.requestPointerLock()?.catch?.(()=>{this.dragging=!0})}catch{this.dragging=!0}this.wantLock||(this.dragging=!0),a.button===0?(this.held.add("hit"),this.fire("hit")):a.button===2?(this.held.add("a1"),this.fire("a1")):a.button===1&&(a.preventDefault(),this.fire("lock"))}}),addEventListener("pointerup",a=>{a.pointerType!=="touch"&&(this.dragging=!1,a.button===0&&this.held.delete("hit"),a.button===2&&this.held.delete("a1"))}),addEventListener("pointermove",a=>{a.pointerType!=="touch"&&(this.locked?(this.lookX+=a.movementX*.0024,this.lookY+=a.movementY*.0024):this.dragging&&(this.lookX+=(a.clientX-n)*.005,this.lookY+=(a.clientY-i)*.005,n=a.clientX,i=a.clientY))}),document.addEventListener("pointerlockchange",()=>{let a=this.locked;this.locked=document.pointerLockElement===t,a&&!this.locked&&!this.menu()&&document.hasFocus()&&!this.letGo&&this.fire("menu"),this.letGo=!1}),t.addEventListener("contextmenu",a=>a.preventDefault()),t.addEventListener("wheel",a=>{this.zoom+=Math.sign(a.deltaY)},{passive:!0})}canvas(){return this.el}letGo=!1;release(){this.locked&&(this.letGo=!0,document.exitPointerLock()),this.keys.clear(),this.held.clear()}first(){matchMedia("(hover: none) and (pointer: coarse)").matches&&this.dev("touch")}dev(t){t!==this.device&&(this.device=t,document.documentElement.dataset.device=t,this.onDevice(t))}fire(t){return this.on(t)}label(t){return this.device==="pad"?U1[t]??"":this.device==="keys"?D1[t]??"":""}buzz(t,e=.5){this.rumble&&(this.device==="pad"?navigator.getGamepads?.().find(i=>i?.connected)?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.7}).catch?.(()=>{}):this.device==="touch"&&navigator.vibrate?.(Math.min(40,t*.4)))}tick(t){let e=this.keys,n=(e.has("KeyD")?1:0)-(e.has("KeyA")?1:0),i=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),s=e.has("ShiftLeft")||e.has("ShiftRight"),a=Math.hypot(n,i);a>1&&(n/=a,i/=a),this.stick.on&&(n=this.stick.x,i=this.stick.y,s=Math.hypot(n,i)>.92);let o=navigator.getGamepads?.().find(l=>l?.connected&&l.mapping==="standard")??navigator.getGamepads?.().find(l=>l?.connected);if(o){let l=x=>Math.abs(x)<.18?0:(x-Math.sign(x)*.18)/.82,c=l(o.axes[0]??0),h=-l(o.axes[1]??0),d=l(o.axes[2]??0),u=l(o.axes[3]??0),f=o.buttons.map(x=>x.pressed||x.value>.5),p=x=>f[x]&&!this.pb[x];if((c||h||d||u||f.some(Boolean))&&this.dev("pad"),this.menu()){let x=(f[15]?1:0)-(f[14]?1:0)||(Math.abs(c)>.6?Math.sign(c):0),g=(f[12]?1:0)-(f[13]?1:0)||(Math.abs(h)>.6?Math.sign(h):0);x||g?this.rep<=0?(this.rep=this.rep===0?.32:.11,this.fire(x>0?"right":x<0?"left":g>0?"up":"down"),this.rep):(this.rep-=t,this.rep<=0&&(this.rep=-1)):this.rep=0,p(0)&&this.fire("ok"),p(1)&&this.fire("back"),p(4)&&this.fire("prev"),p(5)&&this.fire("next"),p(9)&&this.fire("back")}else{if(c||h){n=c,i=h;let g=Math.hypot(n,i);g>1&&(n/=g,i/=g),s=g>.9||this.runT}this.lookX+=d*Math.abs(d)*t*3.4,this.lookY+=u*Math.abs(u)*t*2.3;let x=[[0,["use","roll"]],[1,["a2"]],[2,["hit"]],[3,["a1"]],[4,["low","lead"]],[5,["high","tune"]],[6,["emote"]],[7,["hit"]],[8,["map"]],[9,["menu"]],[11,["lock"]],[12,["tag1"]],[13,["smoke"]],[14,["low","tag0"]],[15,["high","tag2"]]];for(let[g,m]of x){if(p(g)){for(let E of m)if(this.held.add(E),this.fire(E)===!0)break}if(!f[g]&&this.pb[g])for(let E of m)this.held.delete(E)}p(10)&&(this.runT=!this.runT)}this.pb=f}this.x=n,this.y=i,this.run=s}};var Cd=kn,Id=Kn.find(r=>r.id==="lounge");var Xm={village:{bpm:74,swing:.14,root:45,prog:["0m","0m","5m","0m","0m","-2M","5m","7m"],k:["--------x-------","--------x-------","--------x-----x-","--------x-------"],s:["--------r-------","--------r---r---","--------r-------","--------r--r--r-"],h:["x-x-x-x-x-x-x-x-","x-xxx-x-x-xxx-o-"],bass:["1---1-3-5-------","--1-1---3-5-8---","1-----1-8-5-3---","1---5---1-3-5-7-"],skank:"----x-------x---",bubble:"--x--xx---x--xx-",lead:["5--3--1---------","--1-3-5---7-5---","8---7-5-3-------","----------------","5-5---3-1---7---"],rest:.45,tone:"melodica",echo:.34},wild:{bpm:66,swing:.1,root:43,prog:["0m","0m","-4M","-2M"],k:["x-------x-------"],s:["----------------","------------r---"],h:["----------------","----s-------s---"],bass:["1-------5---3---","1-----------7-5-","1---------------"],skank:"----------------",lead:["----5---3---1---","--------8---7---","----------------","1---3---5-------","----------------"],rest:.6,tone:"sine",echo:.5,hand:"L--l-h-hL--l-hhh"},night:{bpm:70,swing:.12,root:40,prog:["0m","0m","3M","5m","0m","0m","-2M","0m"],k:["x---x---x---x---","x---x---x---x-x-"],s:["--------r-------","--------r-----r-"],h:["--x---x---x---x-","-xx--xx--xx--xo-"],bass:["1--1--3---5-7---","--1---1-8---5-3-","1-----3-3-5-----","1--1--1---7-5-3-"],skank:"----x-------x---",lead:["8-----7---5-----","----------------","--3---5-7-------","----------------","----------------"],rest:.6,tone:"melodica",echo:.55},fight:{bpm:98,swing:.03,root:42,prog:["0m","0m","1M","0m"],k:["x--x--x-x--x--x-","x--x--x-x-xx--x-"],s:["---r--r----r--r-","---r--r----r-rr-"],h:["x-x-x-x-x-x-x-x-","xxx-xxx-xxx-xxo-"],bass:["1--1--1-8--1--3-","1--1--5-1--7--5-","1-1---1-1-3-5-8-"],skank:"--x---x---x---x-",lead:["1-1-3-1-5---3---","----------------","8-7-5-3---1-----","----------------","5---5-7-8-------"],rest:.35,tone:"horn",echo:.22},clash:{bpm:104,swing:.02,root:41,prog:["0m","0m","0m","1M","0m","0m","-2M","1M"],k:["x--x--x-x--x--x-","x--xx-x-x--xx-xx"],s:["---r--r----r--r-","---r--r-r--r-rrr"],h:["xxxxxxxxxxxxxxxx","x-xxx-xxx-xxx-xo"],bass:["1--1--1-1--1--8-","1-111---1-118-5-","1--1--7-5--5--3-"],skank:"--x---x---x---x-",lead:["8---8---8-7-5---","1-3-5-8---------","----------------","8-8-8-----7---5-"],rest:.25,tone:"horn",echo:.3},stones:{bpm:60,swing:.08,root:38,prog:["0m"],k:["x---------------"],s:["----------------"],h:["----------------"],bass:["1---------------","1-----------5---"],skank:"----------------",lead:["----------------","--------5-------","----------------","1-----------3---"],rest:.7,tone:"sine",echo:.65,hand:"L-------L---h---"}},sr=r=>440*2**((r-69)/12),F1=r=>ie(r,-.9,.9),yh=class{ac=null;beat=0;vol={music:.7,sfx:.85,amb:.7};on=!1;out;mus;fx;amb;echo;verb;noise;tune="village";want="village";gain=1;step=0;next=0;bar=0;kicks=[];R=Dn(420);timer=0;lx=0;lz=0;yaw=0;ducked=!1;wind;sea;rainG;bug;birdT=2;phrase=["","","",""];bassAt=0;muted=!1;lp;hold=0;radio="";start(){if(this.ac){this.ac.state==="suspended"&&this.ac.resume();return}let t=window.AudioContext??window.webkitAudioContext;if(!t)return;let e=this.ac=new t({latencyHint:"interactive"}),n=(y=1,b)=>{let _=e.createGain();return _.gain.value=y,b&&_.connect(b),_},i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=5,i.attack.value=.004,i.release.value=.18,i.connect(e.destination),this.out=n(.85,i),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=18e3,this.lp.connect(this.out),this.mus=n(0,this.lp),this.fx=n(this.vol.sfx,this.out),this.amb=n(this.vol.amb,this.out);let s=this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate),a=s.getChannelData(0),o=Dn(7);for(let y=0;y<a.length;y++)a[y]=o()*2-1;this.echo=n(1);let l=e.createDelay(2),c=n(.56),h=e.createBiquadFilter(),d=e.createBiquadFilter(),u=e.createStereoPanner();h.type="highpass",h.frequency.value=260,d.type="lowpass",d.frequency.value=2300,l.delayTime.value=.405,this.dl=l,this.echo.connect(l),l.connect(h),h.connect(d),d.connect(c),c.connect(l),d.connect(u),u.pan.value=.25,u.connect(this.lp);let f=e.sampleRate*1.7|0,p=e.createBuffer(2,f,e.sampleRate);for(let y=0;y<2;y++){let b=p.getChannelData(y);for(let _=0;_<f;_++)b[_]=(o()*2-1)*(1-_/f)**3.2*(_<400?_/400:1)}let x=e.createConvolver();x.buffer=p,this.verb=n(.5),this.verb.connect(x),x.connect(this.out);let g=(y,b,_,v=1)=>{let S=e.createBufferSource();S.buffer=s,S.loop=!0,S.playbackRate.value=v;let T=e.createBiquadFilter();T.type=_,T.frequency.value=y,T.Q.value=b;let C=n(0,this.amb);return S.connect(T),T.connect(C),S.start(0,o()*2),C};this.wind=g(420,.5,"bandpass",.5),this.sea=g(520,.4,"lowpass",.6),this.rainG=g(3200,.4,"bandpass");let m=e.createOscillator(),E=n(.5);m.frequency.value=.13;let w=n(1);this.sea.disconnect(),this.sea.connect(w),w.connect(this.amb),w.gain.value=.55,m.connect(E),E.connect(w.gain),m.start(),this.bug=n(0,this.amb);for(let[y,b]of[[4200,17],[4730,22.5]]){let _=e.createOscillator(),v=n(0),S=e.createOscillator(),T=n(.5);_.type="sine",_.frequency.value=y,S.type="square",S.frequency.value=b,S.connect(T),T.connect(v.gain),_.connect(v),v.connect(this.bug),_.start(),S.start()}this.next=e.currentTime+.1,this.on=!0,this.timer=window.setInterval(()=>this.band(),40),document.addEventListener("visibilitychange",()=>{this.ac&&(document.hidden?this.ac.suspend():this.ac.resume())})}dl;setVol(){if(!this.ac)return;let t=this.ac.currentTime;this.fx.gain.setTargetAtTime(this.vol.sfx,t,.05),this.amb.gain.setTargetAtTime(this.vol.amb,t,.05)}duck(t){this.ducked=t}band(){let t=this.ac;if(t.state==="running")for(this.next<t.currentTime-.3&&(this.next=t.currentTime+.05);this.next<t.currentTime+.16;){this.want!==this.tune&&(this.step%16===0||this.step%8===0&&/fight|clash/.test(this.want))&&(this.tune=this.want,this.step=0,this.bar=0,this.phrase=["","","",""],this.dl.delayTime.setTargetAtTime(60/Xm[this.tune].bpm*.75,this.next,.2));let e=Xm[this.tune],n=60/e.bpm/4;this.play(e,this.step,this.next),this.next+=n*(this.step%2===0?1+e.swing:1-e.swing),this.step++,this.step%16===0&&this.bar++}}env(t,e,n,i,s,a=0){let o=this.ac,l=o.createGain();if(l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(n,t+e),l.gain.exponentialRampToValueAtTime(8e-4,t+e+i),l.connect(s),a){let c=o.createGain();c.gain.value=a,l.connect(c),c.connect(this.echo)}return l}osc(t,e,n,i,s){let a=this.ac.createOscillator();return a.type=t,a.frequency.setValueAtTime(e,n),a.connect(s),a.start(n),a.stop(n+i),a}nz(t,e,n,i=1){let s=this.ac.createBufferSource();return s.buffer=this.noise,s.playbackRate.value=i,s.connect(n),s.start(t,Math.random()*1.5,e+.05),s}fil(t,e,n,i){let s=this.ac.createBiquadFilter();return s.type=t,s.frequency.value=e,s.Q.value=n,s.connect(i),s}play(t,e,n){let i=e%16,s=this.bar,a=this.R,o=this.mus,l=Math.floor(s/4),c=t.prog[s%t.prog.length],h=t.root+parseInt(c),d=c.endsWith("m"),u=Math.floor(s/8)%5,f=u===3,p=u===4&&s%8<2;if(i===0){let C=(I,P=0)=>I[(l*7+s*(P?3:1))%I.length];this.phrase=[C(t.bass,1),s%8>=4||u%2?t.lead[(s*5+u)%t.lead.length]:"",C(t.k),C(t.s)],a()<t.rest&&(this.phrase[1]="")}let[x,g,m,E]=this.phrase,w=C=>C==="1"?0:C==="3"?d?3:4:C==="5"?7:C==="7"?10:12,y=60/t.bpm/4;if(m[i]==="x"&&!p){let C=this.env(n,.002,.95,.24,o);this.osc("sine",128,n,.3,C).frequency.exponentialRampToValueAtTime(43,n+.09),this.kicks.push(n)}else t.hand?.[i]==="L"&&this.kicks.push(n);if(E[i]==="r"&&!p){let C=this.env(n,.001,.34,.09,o,f||i>10?.5:.08);this.nz(n,.12,this.fil("bandpass",2300,.8,C)),this.osc("square",610,n,.03,this.env(n,.001,.12,.025,o,f?.3:0)),this.osc("triangle",205,n,.09,this.env(n,.001,.3,.07,o))}let b=t.h[s%t.h.length][i];b!=="-"&&b&&this.nz(n,b==="o"?.22:.05,this.fil("highpass",7200,.5,this.env(n,.001,(b==="s"?.04:.085)*(i%4===2?1.25:.8),b==="o"?.2:.035,o)));let _=t.hand?.[i];if(_&&_!=="-"){let C=_==="L"||_==="l",I=C?74:208+a()*12,P=_==="L"?.55:_==="l"?.32:.2;this.osc("sine",I*1.5,n,.4,this.env(n,.002,P,C?.34:.13,o,C?0:.12)).frequency.exponentialRampToValueAtTime(I,n+.04),C||this.nz(n,.03,this.fil("bandpass",1100,1.5,this.env(n,.001,P*.5,.03,o)))}let v=x[i];if(v&&v!=="-"&&!(p&&i<8)){let C=1;for(;i+C<16&&x[i+C]==="-";)C++;let I=sr(h-12+w(v)),P=Math.min(C*y*.92,.9),N=this.env(n,.008,.62,P,o),F=this.fil("lowpass",420,1.2,N);this.osc("triangle",I,n,P+.1,F),this.osc("sine",I,n,P+.1,this.env(n,.006,.42,P,o))}let S=[0,d?3:4,7,12];if(t.skank[i]==="x"&&!(f&&a()<.5)){let C=this.env(n,.002,.17,.085,o,f?.9:t.echo*.5),I=this.fil("bandpass",1500,.6,C);for(let P of S){let N=this.osc("sawtooth",sr(h+12+P),n,.13,I);N.detune.value=(a()-.5)*9}this.nz(n,.02,this.fil("highpass",3e3,.5,this.env(n,.001,.05,.015,o)))}if(t.bubble?.[i]==="x"&&!f){let C=this.env(n,.004,.055,.07,o);for(let I of S.slice(0,3))this.osc("square",sr(h+12+I),n,.1,this.fil("lowpass",900,.5,C))}let T=g?.[i];if(T&&T!=="-"){let C=1;for(;i+C<16&&g[i+C]==="-";)C++;let I=Math.min(C*y*.95,1.1),P=sr(h+24+w(T)),N=this.env(n,.03,t.tone==="sine"?.1:.085,I,o,t.echo),F=this.fil("lowpass",t.tone==="horn"?2400:1700,1,N),z=this.osc(t.tone==="sine"?"sine":t.tone==="horn"?"sawtooth":"square",P,n,I+.1,F);z.frequency.setValueAtTime(P*.972,n),z.frequency.linearRampToValueAtTime(P,n+.05);let H=this.ac.createOscillator(),B=this.ac.createGain();H.frequency.value=5.2,B.gain.value=P*.009,H.connect(B),B.connect(z.frequency),H.start(n+.1),H.stop(n+I+.1),t.tone==="melodica"&&this.osc("sawtooth",P*1.003,n,I+.1,this.fil("lowpass",1300,1,this.env(n,.04,.03,I,o))),t.tone==="horn"&&this.osc("sawtooth",P*.75,n,I+.1,this.fil("lowpass",1700,1,this.env(n,.03,.05,I,o)))}if(i===0&&s%8===7&&a()<.7){let C=this.env(n,.2,.05,.9,o,.5);this.osc("sawtooth",300,n,1.2,this.fil("bandpass",900,3,C)).frequency.exponentialRampToValueAtTime(1500,n+1)}this.hold&&this.hold--}scene(t,e,n,i){if(!this.ac){this.beat*=Math.exp(-i*9);return}let s=this.ac.currentTime;for(;this.kicks.length&&this.kicks[0]<=s;)this.kicks.shift(),this.beat=1;this.beat*=Math.exp(-i*8),this.lx=t.x,this.lz=t.z,this.yaw=t.camYaw;let a=t.isle.sky.night,o=oe(t.x,t.z,Id.x,Id.z),l=oe(t.x,t.z,6,112),c=oe(t.x,t.z,24,-130),h=0;for(let x of t.wilds.values())x.s>=2&&x.s<=5&&oe(x.a.x,x.a.z,t.x,t.z)<20&&h++;this.want=t.clash&&oe(t.x,t.z,Cd.x,Cd.z)<70?"clash":t.duel||t.mode&&h?"fight":c<38?"stones":l<88||o<60?a>.5?"night":"village":"wild";let d=ie(1.25-o/90,.5,1.1),u=this.ducked?0:/fight|clash/.test(this.want)?.8:this.want==="wild"||this.want==="stones"?.55:.62*d+.1;this.gain+=(u-this.gain)*Math.min(1,i*(this.ducked?8:2)),this.mus.gain.setTargetAtTime(this.gain*this.vol.music*(t.talking?.45:1),s,.06);let f=t.my?.eff?2400:18e3;this.lp.frequency.setTargetAtTime(t.ui?.blocked()&&!t.talking?Math.min(f,2600):f,s,.25);let p=ie(1.1-Math.abs(t.z-190)/75,t.y<3?.12:.02,1);if(this.sea.gain.setTargetAtTime(p*.32,s,.3),this.wind.gain.setTargetAtTime(.05+ie(t.y/60,0,.14),s,.5),this.rainG.gain.setTargetAtTime(n*(t.isle.inside?.07:.2),s,.5),this.bug.gain.setTargetAtTime(a*.011*(l<60?.5:1),s,.6),this.birdT-=i,this.birdT<0){this.birdT=1.5+Math.random()*5;let x=Math.random()*6.28,g=t.x+Math.cos(x)*14,m=t.z+Math.sin(x)*14;a<.4&&n<.5?this.bird(g,m):a>.5&&this.frog(g,m)}}spot(t,e,n=1,i=42){let s=oe(t,e,this.lx,this.lz);if(s>i)return null;let a=Math.atan2(t-this.lx,e-this.lz)-this.yaw;return{v:n*(1-s/i)**1.6,p:F1(-Math.sin(a)*Math.min(1,s/7))}}to(t,e,n=.12){let i=this.ac,s=i.createStereoPanner(),a=i.createGain();if(s.pan.value=t,a.gain.value=e,a.connect(s),s.connect(this.fx),n){let o=i.createGain();o.gain.value=n,s.connect(o),o.connect(this.verb)}return a}bird(t,e){let n=this.spot(t,e,.5);if(!n)return;let i=this.to(n.p,n.v,.5),s=this.ac.currentTime,a=2+Math.random()*4|0,o=1900+Math.random()*1700;for(let l=0;l<a;l++){let c=s+l*(.09+Math.random()*.07);this.osc("sine",o,c,.1,this.env(c,.01,.09,.06,i)).frequency.exponentialRampToValueAtTime(o*(Math.random()<.5?1.5:.7),c+.07)}}frog(t,e){let n=this.spot(t,e,.5);if(!n)return;let i=this.to(n.p,n.v,.4),s=this.ac.currentTime,a=900+Math.random()*900;for(let[o,l]of[[0,1],[.13,1.42]])this.osc("sine",a*l,s+o,.16,this.env(s+o,.008,.1,.12,i)).frequency.linearRampToValueAtTime(a*l*1.06,s+o+.1)}sfx(t,e=1){this.ac&&this.on&&this.make(t,this.to(0,e),this.ac.currentTime)}at(t,e,n){if(!this.ac||!this.on)return;let i=this.spot(e,n);i&&i.v>.02&&this.make(t,this.to(i.p,i.v),this.ac.currentTime)}foot(t,e){if(!this.ac)return;let n=this.ac.currentTime,i=this.to((Math.random()-.5)*.2,e*.5,.04),s=t==="wood"?420:t==="sand"?900:t==="wet"?1500:1300;this.nz(n,.08,this.fil(t==="wood"?"lowpass":"bandpass",s*(.85+Math.random()*.3),.8,this.env(n,.004,t==="sand"?.13:.16,t==="wet"?.12:.06,i)),t==="sand"?.6:1),t==="wood"&&this.osc("sine",150,n,.06,this.env(n,.002,.22,.05,i))}bell(t,e,n,i,s){for(let[a,o]of[[1,1],[2.01,.4],[3.02,.18]])this.osc("sine",t*a,e,n+.1,this.env(e,.003,i*o,n/a**.5,s))}drumS(t,e,n,i,s){this.osc("sine",t*1.7,e,i+.1,this.env(e,.002,n,i,s)).frequency.exponentialRampToValueAtTime(t,e+.035),this.nz(e,.03,this.fil("bandpass",t*7,1,this.env(e,.001,n*.35,.025,s)))}make(t,e,n){let i=(o,l,c,h="bandpass",d=.8,u=n,f=1)=>this.nz(u,o,this.fil(h,l,d,this.env(u,.004,c,o,e)),f),s=(o,l,c,h,d,u=n)=>{let f=this.osc(o,l,u,h+.1,this.env(u,.004,d,h,e));return f.frequency.exponentialRampToValueAtTime(Math.max(20,c),u+h),f},a=(o,l,c,h)=>o.forEach((d,u)=>this.bell(sr(d),n+u*l,c,h,e));switch(t){case"hit":s("triangle",210,70,.1,.5),i(.07,1500,.4);break;case"hitbig":s("triangle",190,42,.2,.8),i(.14,900,.55),s("square",420,90,.07,.14);break;case"swing":i(.16,900+Math.random()*400,.3,"bandpass",1.4);break;case"tune":s("sawtooth",70,38,.9,.45),s("sine",110,36,1.1,.8),i(.5,300,.4,"lowpass"),a([57,60,64],.05,.7,.1);break;case"buff":a([64,67,71],.06,.3,.14);break;case"react":s("sawtooth",300,900,.16,.2),i(.3,2500,.32),s("sine",130,50,.25,.6);break;case"tag":s("square",220,660,.1,.12),i(.2,1800,.35),s("sine",160,60,.2,.5,n+.06);break;case"roll":i(.22,650,.32,"bandpass",1);break;case"slick":a([76,83],.045,.45,.16),i(.25,4200,.14);break;case"heal":a([67,71,74,79],.07,.5,.1);break;case"mellow":a([64,60,57],.13,.9,.13),i(.9,700,.12,"lowpass");break;case"ko":s("triangle",420,60,.5,.35),i(.3,400,.3,"lowpass",.7,n+.35);break;case"jump":s("sine",220,420,.12,.2);break;case"land":i(.08,340,.4,"lowpass"),s("sine",110,55,.08,.35);break;case"lead":a([57,64,69],.05,.3,.14),i(.12,1600,.2);break;case"back":a([69,64,57],.05,.25,.1);break;case"level":a([64,67,71,76,79],.08,.6,.15);break;case"evolve":a([52,59,64,68,71,76,80,83],.13,1.2,.15),s("sine",60,240,1.2,.3);break;case"low":this.drumS(82,n,.85,.26,e);break;case"high":this.drumS(232,n,.5,.12,e),i(.05,2600,.14);break;case"joined":a([60,64,67,72,76,79],.075,.9,.16),this.drumS(82,n+.5,.7,.25,e),this.drumS(232,n+.62,.4,.1,e),this.drumS(82,n+.74,.8,.3,e);break;case"wake":s("sine",46,30,4.5,.9),i(4,160,.5,"lowpass"),a([45,52,57],.5,3.5,.1);break;case"down":a([57,53,50,45],.2,.9,.14);break;case"pick":i(.07,3200,.5),i(.07,2600,.5,"bandpass",.8,n+.09),a([72,76,79],.07,.5,.12);break;case"water":for(let o=0;o<7;o++)s("sine",500+Math.random()*700,260,.07,.09,n+o*.05);i(.5,1800,.1);break;case"plant":i(.14,420,.5,"lowpass"),a([67,72],.09,.3,.08);break;case"hum":{[0,3,5,3].forEach((l,c)=>s("triangle",sr(52+l),sr(52+l),.28,.24,n+c*.24));break}case"shoo":i(.12,2400,.5),s("sawtooth",900,1500,.2,.1,n+.05);break;case"lighter":i(.03,5200,.5),i(.03,5200,.5,"bandpass",.8,n+.11),i(.5,1400,.16,"bandpass",.6,n+.16);break;case"light":i(.5,1400,.2);break;case"exhale":i(1.1,950,.26,"bandpass",.7,n,.7);break;case"horn":for(let o=0;o<3;o++)for(let l of[349,440,523])s("sawtooth",l,l*.97,o===2?.7:.16,.08,n+o*.22);break;case"honk":s("sawtooth",420,330,.16,.3),s("sawtooth",430,300,.2,.3,n+.2);break;case"ui":this.drumS(300,n,.2,.05,e);break;case"move":this.drumS(420,n,.09,.03,e);break;case"open":i(.06,900,.2),this.drumS(190,n+.03,.28,.09,e);break;case"close":this.drumS(150,n,.25,.08,e);break;case"no":s("square",150,120,.12,.1);break;case"coin":a([84,91],.05,.28,.12);break;case"get":a([72,79],.06,.3,.11);break;case"quest":a([57,64,69,72],.09,.7,.13),this.drumS(82,n+.36,.5,.2,e);break;case"done":a([60,64,67,72],.1,1,.15),this.drumS(82,n,.6,.2,e),this.drumS(232,n+.2,.3,.1,e),this.drumS(82,n+.4,.7,.3,e);break;case"msg":a([79],.05,.15,.08);break;case"tick":this.drumS(520,n,.12,.03,e);break;case"miss":s("sine",130,90,.1,.2);break}}voice(t,e,n,i){if(!this.ac)return;let s=this.spot(e,n,.55),a=de[t];if(!s||!a||s.v<.03)return;let o=this.to(s.p,s.v),l=this.ac.currentTime,c=[...t].reduce((f,p)=>f*31+p.charCodeAt(0)>>>0,7),h=190/(a.r+.22)*(.8+c%40/100)*(.93+Math.random()*.14),d=["sawtooth","square","triangle","sawtooth"][c%4],u=i==="wind"?1:i==="alert"?2:1;for(let f=0;f<u;f++){let p=l+f*.13,x=i==="hurt"?.13:.19,g=this.env(p,.012,.34,x,o),m=this.fil("bandpass",620+(c>>4)%900,2.2,g),E=this.fil("bandpass",1500+(c>>7)%1400,3,g),w=this.osc(d,h,p,x+.1,m);w.connect(E);let y=i==="hurt"?.6:i==="alert"?1.5:1.25;w.frequency.setValueAtTime(h*(i==="hurt"?1.5:1),p),w.frequency.exponentialRampToValueAtTime(h*y,p+x),m.frequency.linearRampToValueAtTime(900+(c>>3)%700,p+x),c%3===0&&this.nz(p,x,this.fil("bandpass",2200,1,this.env(p,.01,.08,x,o)))}}babble(t,e,n,i){if(!this.ac)return;let s=this.spot(n,i,.5,26);if(!s||s.v<.03)return;let a=this.to(s.p,s.v,.06),o=70+t*90,l=Math.min(26,Math.ceil(e.length/3.6)),c=this.ac.currentTime;for(let h=0;h<l;h++){let d=e.charCodeAt(Math.floor(h*3.6))||32;if(d<48){c+=.09;continue}let u=.05+d%5*.012,f=h/l,p=o*(1.12-f*.2+Math.sin(h*1.7+t)*.07)*(e.endsWith("?")&&f>.8?1.25:1),x=this.env(c,.012,.3,u+.03,a),g=[[700,1150],[420,1900],[320,2300],[520,920],[360,820]][d%5];this.osc("sawtooth",p,c,u+.1,this.fil("bandpass",g[0],5,x)).connect(this.fil("bandpass",g[1],7,x)),c+=u+.035}}stopBabble(){}};var re={puff:0,star:1,drop:2,ring:3,leaf:4,note:5,spark:6,heart:7,dust:8,flame:9},Ym=700,bh=class{group=new we;ps=[];mesh;A;B;C;D;marks=[];shots=[];geo;now=()=>0;ball=new Ki(1,12,9);constructor(){let t=this.geo=new Xs;t.setAttribute("position",new It([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let e=i=>{let s=new Float32Array(Ym*4),a=new qi(s,4);return a.setUsage(xo),t.setAttribute(i,a),s};this.A=e("aP"),this.B=e("aQ"),this.C=e("aC"),this.D=e("aD");let n=new Ve({transparent:!0,depthWrite:!1,uniforms:{uTime:Tt.time,uNight:Tt.night,uFogC:Tt.fogC,uFogK:Tt.fogK,uEye:Tt.eye,tN:tr},vertexShader:"attribute vec4 aP,aQ,aC,aD;varying vec2 vP;varying vec4 vQ;varying vec4 vC;varying vec4 vD;varying vec3 vW;varying float vS;void main(){vS=aP.w;vP=position.xy*1.12;vQ=aQ;vC=aC;vD=aD;float s=sin(aQ.x),c=cos(aQ.x);vec2 q=mat2(c,s,-s,c)*position.xy*1.12;vW=aP.xyz;vec4 mv=viewMatrix*vec4(aP.xyz,1.);mv.xy+=q*aP.w;gl_Position=projectionMatrix*mv;}",fragmentShader:`varying vec2 vP;varying vec4 vQ;varying vec4 vC;varying vec4 vD;varying vec3 vW;varying float vS;uniform float uTime,uNight,uFogK;uniform vec3 uFogC,uEye;${ji}
float leafd(vec2 p){p.y+=.55;float d=9.;for(int i=-3;i<=3;i++){float a=float(i)*.5;float l=1.45-abs(float(i))*.27;float s=sin(a),c=cos(a);vec2 q=vec2(c*p.x-s*p.y,s*p.x+c*p.y);float t=clamp(q.y/l,0.,1.);float w=.17*sin(3.1416*pow(t,.75))+.012;d=min(d,max(abs(q.x)-w,abs(q.y-l*.5)-l*.5));}d=min(d,max(abs(p.x)-.03,abs(p.y+.22)-.24));return d;}
void main(){float k=vQ.y,t=vQ.z;vec2 p=vP;float d;vec3 c=vC.rgb;float tone=0.;float ink=min(.1,.024/max(vS,.05));if(k<.5||k>7.5&&k<8.5){float a=atan(p.y,p.x);float r=length(p);float n=6.+floor(vQ.w*3.);float b=.86+.09*abs(sin(a*n*.5+vQ.w*9.))+.05*sin(a*3.+vQ.w*20.);float er=smoothstep(.45,1.,t)*1.1;d=r-b;d=max(d,er-length(p-vec2(.25,.3)*(1.-t)*1.4)*1.25-.02);tone=step(.18,dot(p,vec2(-.55,-.75))+.22);if(k>7.)ink=0.;}
else if(k<1.5){float a=atan(p.y,p.x);float r=length(p);float s=abs(fract(a/6.2831*7.+vQ.w)-.5)*2.;d=r-mix(.42,1.,pow(s,1.6));d=max(d,(t*1.1)-r);tone=step(r,.45);}
else if(k<2.5){vec2 q=p*vec2(1.25,.95);q.y+=.1;float w=.62-.36*smoothstep(-.2,.9,q.y);d=length(vec2(q.x,max(0.,q.y)*.55+min(0.,q.y)))-w;tone=step(.12,-q.x-q.y*.4);}
else if(k<3.5){float r=length(p);float w=.13*(1.-t)+.014;d=abs(r-.84)-w;ink=min(.03,w*.45);}
else if(k<4.5){d=leafd(p);ink=.07;tone=step(0.,p.x);}
else if(k<5.5){vec2 q=p-vec2(-.25,-.5);q=vec2(q.x*.94+q.y*.3,q.y*.94-q.x*.3);d=length(q*vec2(.8,1.15))-.3;d=min(d,max(abs(p.x-.06)-.06,abs(p.y-.12)-.62));d=min(d,max(abs(p.x-.3-(.5-p.y)*.1)-.27,abs(p.y-.62+(p.x-.06)*.5)-.12));}
else if(k<6.5){vec2 q=abs(p);d=q.x*.9+q.y*.9+2.2*q.x*q.y-.55*(1.-t*.7);ink=.0;}
else if(k<7.5){vec2 q=vec2(abs(p.x),p.y+.15);d=max(length(q-vec2(.36,.28))-.44,-9.);d=min(d,max((q.x*.8+(-q.y)*.62)-.5,q.y-.35));}
else{vec2 q=p;q.x+=.12*sin(q.y*6.-uTime*14.+vQ.w*9.);float w=.55*(1.-smoothstep(-.3,1.,q.y))*(1.-t*.5);d=max(abs(q.x)-w,abs(q.y+.05)-.85);d=max(d,length(vec2(q.x,min(0.,q.y+.35)))-.56);tone=-step(abs(q.x),w*.5)*step(q.y,.1);}
if(d>0.||length(vW-uEye)<1.4+vS*.5)discard;if(tone>.5)c=vD.rgb;else if(tone<-.5)c=mix(c,vec3(1.,.95,.6),.75);if(d>-ink)c=vec3(.03,.008,.035);float nl=(k>5.5&&k<6.5)||k>8.5||vD.a>.5?0.:uNight;c*=mix(1.,.5,nl);float fa=1.-exp(-pow(length(vW-uEye)*uFogK,1.35));c=mix(c,uFogC,clamp(fa,0.,.9));gl_FragColor=vec4(c,vC.a);
#include <colorspace_fragment>
}`});this.mesh=new te(t,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.group.add(this.mesh)}add(t){this.ps.length>=Ym&&this.ps.shift(),this.ps.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,s:.3,s1:t.s??.3,r:Math.random()*6.3,vr:(Math.random()-.5)*2,t:0,d:.6,g:0,dr:1.5,c:16777215,c2:14208220,a:1,...t})}burst(t,e,n=3,i=2){for(let s=0;s<t;s++){let a=Math.random()*6.283,o=n*(.45+Math.random()*.7);this.add({...e,vx:Math.sin(a)*o+(e.vx??0),vz:Math.cos(a)*o+(e.vz??0),vy:i*(.4+Math.random()*.8),s:(e.s??.3)*(.7+Math.random()*.6),s1:(e.s1??e.s??.3)*(.7+Math.random()*.6),d:(e.d??.6)*(.75+Math.random()*.5)})}}smoke(t,e,n,i=5,s=16052458,a=12169420,o=.22){for(let l=0;l<i;l++)this.add({k:re.puff,x:t+(Math.random()-.5)*.12,y:e,z:n+(Math.random()-.5)*.12,vx:(Math.random()-.5)*.5,vy:.5+Math.random()*.7,vz:(Math.random()-.5)*.5,s:o*.6,s1:o*(2+Math.random()*1.6),d:1.5+Math.random()*1.2,dr:1.1,c:s,c2:a,vr:(Math.random()-.5)*.8})}dust(t,e,n,i=4,s=.22,a=15785144){this.burst(i,{k:re.dust,x:t,y:e+.12,z:n,s,s1:s*1.9,d:.5,c:a,c2:14203024,dr:3},1.6,.8)}ring(t,e,n,i,s=16777215,a=.45){i=Math.min(i,2.8),this.add({k:re.ring,x:t,y:e,z:n,s:i*.2,s1:i,d:a,c:s,r:0,vr:0})}mark(t,e,n,i,s,a,o,l,c,h){let d=[],u=[],f=[],p=(y,b,_,v)=>{d.push(y,An(y,b)+.09,b),u.push(_,v)},x=t!=="dash"&&t!=="shot";if(x){let y=t==="arc"?a/2:t==="cone"?a:Math.PI,b=y>3?32:18,_=5;for(let v=0;v<=_;v++)for(let S=0;S<=b;S++){let T=i+(S/b*2-1)*y,C=s*v/_;p(e+Math.sin(T)*C,n+Math.cos(T)*C,y>3?.5:S/b,v/_)}for(let v=0;v<_;v++)for(let S=0;S<b;S++){let T=v*(b+1)+S;f.push(T,T+1,T+b+1,T+1,T+b+2,T+b+1)}}else{let b=Math.sin(i),_=Math.cos(i);for(let v=0;v<=14;v++)for(let S of[-1,0,1])p(e+b*s*v/14+_*S*a,n+_*s*v/14-b*S*a,S/2+.5,v/14);for(let v=0;v<14;v++)for(let S=0;S<2;S++){let T=v*3+S;f.push(T,T+1,T+3,T+1,T+4,T+3)}}let g=new me;g.setAttribute("position",new It(d,3)),g.setAttribute("uv",new It(u,2)),g.setIndex(f);let m=new Ve({transparent:!0,depthWrite:!1,side:mn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{uK:{value:0},uC:{value:new Vt(h)},uF:{value:c?1:0},uE:{value:0},uPo:{value:x?1:0}},vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU;uniform float uK,uF,uE,uPo;uniform vec3 uC;void main(){float f=step(vU.y,uK);float ed=max(smoothstep(.95,.965,vU.y),step(.94,abs(vU.x*2.-1.)));float ln=step(abs(vU.y-uK),.02);vec3 c=mix(uC,vec3(1.,.96,.84),max(ed,ln));float a=uF*(mix(.2,.5,f))+(1.-uF)*.16*f;a=max(a,ed*.95*mix(.4,1.,uF));a=max(a,ln*.9*uF);if(uE>.5){a=.6;c=mix(uC,vec3(1.),.5);}gl_FragColor=vec4(c,a);
#include <colorspace_fragment>
}`}),E=new te(g,m);E.frustumCulled=!1,E.renderOrder=3,this.group.add(E);let w={m:E,at:o,hit:l,end:l+110};return this.marks.push(w),w}pool(t,e,n,i,s){let a=this.mark("ring",t,e,0,n,0,this.now(),i,!0,s);a.end=i,a.m.material.uniforms.uF.value=.7}unmark(t){t&&(t.end=0)}shot(t,e,n,i,s,a,o,l,c=.3){let h=new te(this.ball,new cs({color:o}));h.scale.setScalar(c);let d=new te(this.ball,new cs({color:2757680,side:Ke}));d.scale.setScalar(1.25),h.add(d);let u=new te(this.ball,new cs({color:16774360}));u.scale.setScalar(.5),u.position.set(-.25,.4,.3),h.add(u),this.group.add(h),this.shots.push({x:t,y:e,z:n,dx:Math.sin(i),dz:Math.cos(i),v:s,left:a,c:o,id:l,k:c,t:0,mesh:h})}pop(t,e,n){let i=-1,s=36;this.shots.forEach((a,o)=>{let l=(a.x-e)**2+(a.z-n)**2;a.id===t&&l<s&&(s=l,i=o)}),i>=0&&this.endShot(i)}endShot(t){let e=this.shots[t];this.burst(6,{k:re.drop,x:e.x,y:e.y,z:e.z,c:e.c,s:.16,d:.35,g:9},3.4,2.5),this.add({k:re.star,x:e.x,y:e.y,z:e.z,s:.3,s1:.9,d:.16,c:16774360,c2:e.c}),e.mesh.removeFromParent(),e.mesh.traverse(n=>n.material?.dispose()),this.shots.splice(t,1)}tick(t){let e=this.now();for(let l=this.marks.length-1;l>=0;l--){let c=this.marks[l],h=c.m.material;h.uniforms.uK.value=Math.min(1,Math.max(0,(e-c.at)/Math.max(1,c.hit-c.at))),h.uniforms.uE.value=e>c.hit&&c.end<c.hit+200?1:0,e>c.end&&(c.m.removeFromParent(),c.m.geometry.dispose(),h.dispose(),this.marks.splice(l,1))}for(let l=this.shots.length-1;l>=0;l--){let c=this.shots[l],h=c.v*t;c.x+=c.dx*h,c.z+=c.dz*h,c.left-=h,c.t+=t,c.y=Math.max(c.y-t*.4,bt(c.x,c.z)+.5),c.mesh.position.set(c.x,c.y,c.z);let d=1+.18*Math.sin(c.t*40);c.mesh.scale.set(c.k/d,c.k*d,c.k/d),Math.random()<.7&&this.add({k:re.dust,x:c.x,y:c.y,z:c.z,s:c.k*.6,s1:c.k*.2,d:.3,c:c.c,c2:c.c,vy:.3}),c.left<=0&&this.endShot(l)}let n=0,i=this.A,s=this.B,a=this.C,o=this.D;for(let l=this.ps.length-1;l>=0;l--){let c=this.ps[l];if(c.t+=t,c.t>=c.d){this.ps.splice(l,1);continue}let h=Math.exp(-c.dr*t);c.vx*=h,c.vz*=h,c.vy=c.vy*h-c.g*t,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t,c.r+=c.vr*t}for(let l of this.ps){let c=l.t/l.d,h=1-(1-c)**3,d=n*4;i[d]=l.x,i[d+1]=l.y,i[d+2]=l.z,i[d+3]=l.s+(l.s1-l.s)*h,s[d]=l.r,s[d+1]=l.k,s[d+2]=c,s[d+3]=l.d*7.31%1;let u=l.c,f=l.c2,p=x=>(x/255)**2.2;a[d]=p(u>>16&255),a[d+1]=p(u>>8&255),a[d+2]=p(u&255),a[d+3]=l.a*(c>.8?(1-c)*5:1),o[d]=p(f>>16&255),o[d+1]=p(f>>8&255),o[d+2]=p(f&255),o[d+3]=0,n++}this.geo.instanceCount=n;for(let l of["aP","aQ","aC","aD"])this.geo.attributes[l].needsUpdate=!0}};var{sin:Rt,cos:bs,abs:rr,max:Ee,min:_s,PI:Pn}=Math,Ld=r=>r*r*(3-2*r),Ms=r=>Ee(0,_s(1,r)),_e=r=>Rt(Ms(r)*Pn),k1=r=>1+2.7*(r-1)**3+1.7*(r-1)**2,ea=class{r;t=Math.random()*9;ph=Math.random()*6;sp=0;air=0;act=null;emote="";pose="";talk=!1;lean=0;beat=0;mellow=!1;down=0;high=0;seat=0;jig=[];ps=0;yaw0=0;q;tails;gait;amt=0;sit=0;hold="";slow=1;constructor(t){this.r=t,this.q=t.bones,this.gait=t.meta.gait??"biped",this.tails=t.list.filter(e=>/^t\d/.test(e.name));for(let e of t.list)if(/^(j(?!aw)|ear)/.test(e.name)){let n=/i|1|2/.test(e.name.slice(1))?1:0;this.jig.push({b:e,x:0,z:0,vx:0,vz:0,k:90-n*35,amp:e.name.startsWith("jcap")?1.4:e.name==="jhat"||e.name==="jch"?.4:.75,d:7})}}play(t,e,n=.5){this.act={k:t,t:0,d:e,hit:n}}rot(t,e=0,n=0,i=0){let s=this.q[t];s&&s.rotation.set(s.rotation.x+e,s.rotation.y+n,s.rotation.z+i)}tick(t,e,n=0){t=_s(t,.05)*this.slow,this.t+=t;let i=this.t,s=this.r,a=s.list[0];this.sp+=(e-this.sp)*(1-Math.exp(-t*12));let o=this.gait==="person",l=o?1.7:s.h,c=this.sp,h=Ms((c-(o?4.5:3.5))/3),d=o?1.5+h*1.1:.55+l*.42;this.ph+=t*c/d*Pn;let u=Ms(c/1.2);this.amt=u;for(let y=0;y<s.list.length;y++)s.list[y].position.copy(s.rest[y]),s.list[y].rotation.set(0,0,0),s.list[y].scale.setScalar(1);let f={px:0,py:0,pz:0,rx:0,ry:0,rz:0,sq:0},p=n-this.yaw0;for(;p>Pn;)p-=2*Pn;for(;p<-Pn;)p+=2*Pn;if(this.yaw0=n,this.lean+=(Ee(-.35,_s(.35,p/Ee(t,.001)*.05))*u-this.lean)*(1-Math.exp(-t*8)),f.rz-=this.lean*.7,o?this.person(t,f,u,h):this.creature(t,f,u,h),this.act&&(this.action(this.act,f,o),this.act.t+=t,this.act.t>this.act.d&&(this.act=null)),this.down>0){let y=Ld(Ms(this.down));f.rz+=y*1.45,f.py+=y*l*.16,f.sq-=y*.1}let x=(c-this.ps)/Ee(t,.001);this.ps=c;let g=Ee(-1.2,_s(1.2,-c*.05-x*.012)),m=this.lean*1.6;for(let y of this.jig){let b=Rt(i*2.1+y.b.position.x*9+y.b.position.y*3)*.05+Rt(this.ph*2+1)*.09*u,_=(g+f.rx*-.5+f.py*1.3)*y.amp+b,v=m*y.amp+b*.7;y.vx+=((_-y.x)*y.k-y.vx*y.d)*t,y.vz+=((v-y.z)*y.k-y.vz*y.d)*t,y.x=Ee(-1.3,_s(1.3,y.x+y.vx*t)),y.z=Ee(-1.3,_s(1.3,y.z+y.vz*t));let S=y.b.name==="jtop"||y.b.name==="jtree"||y.b.name.startsWith("jlid")||y.b.name.startsWith("jcap")&&!o||y.b.name.startsWith("jw")||y.b.name.startsWith("jpile")||y.b.name.startsWith("ear")||y.b.name==="jc"||y.b.name==="jhat";y.b.rotation.x+=(S?.7:1)*(S?y.x:y.x*.8)*(S?.55:1),y.b.rotation.z+=S?-y.z*.5:y.z}let E=1+f.sq,w=1/Math.sqrt(Ee(.3,E));a.scale.set(w,E,w),a.position.set(f.px,f.py,f.pz),a.rotation.set(f.rx,f.ry,f.rz,"YXZ")}creature(t,e,n,i){let s=this.t,a=this.ph,o=this.gait,l=this.q,c=Rt(s*2.2),h=this.mellow,d=this.beat;e.sq+=.018*c,this.rot("head",.03*c-i*.05,Rt(s*.7)*.12*(1-n),Rt(s*.9)*.04),this.tails.forEach((x,g)=>{x.rotation.y+=Rt(s*2.4-g*.7)*(.13+n*.12),x.rotation.x+=Rt(s*1.5-g*.6)*.06});let u=.75*n*(1+i*.25),f=Rt(a),p=bs(a);if(o==="biped"||o==="ape")this.rot("legL",-f*u),this.rot("legR",f*u),this.rot("footL",Ee(0,-p)*.5*n),this.rot("footR",Ee(0,p)*.5*n),this.rot("armL",f*u*.8,0,.05*c),this.rot("armR",-f*u*.8,0,-.05*c),e.py+=rr(p)*.07*n*this.r.h*.7,e.rz+=f*.07*n,e.rx+=.1*n+i*.1,e.ry+=f*.09*n,o==="ape"&&(e.rx+=.1*n,this.rot("handL",-.2*n),this.rot("handR",-.2*n));else if(o==="quad"||o==="croc"){let x=o==="croc"?.6:1;this.rot("armL",-f*u*x),this.rot("legR",-f*u*x),this.rot("armR",f*u*x),this.rot("legL",f*u*x);for(let[g,m]of[["handL",-p],["footR",-p],["handR",p],["footL",p]])this.rot(g,Ee(0,m)*.7*n*x);e.py+=rr(p)*.05*n*this.r.h*x,e.rx+=Rt(a*2)*.05*n*x,o==="croc"?(e.ry+=f*.12*n,this.rot("chest",0,-f*.14*n),this.rot("head",.02,-f*.1*n)):this.rot("neck",Rt(a*2)*.1*n),l.vortex&&(l.vortex.rotation.y=-s*(3+n*9+(this.act?14:0)))}else if(o==="bird"){this.rot("legL",-f*u),this.rot("legR",f*u),this.rot("footL",f*u*.6),this.rot("footR",-f*u*.6),this.rot("neck",Rt(a*2)*.16*n),this.rot("head",-Rt(a*2)*.16*n),e.py+=rr(p)*.05*n,e.rz+=f*.08*n;let x=i*.7;this.rot("armL",0,0,-x-Rt(s*22)*x*.6),this.rot("armR",0,0,x+Rt(s*22)*x*.6);let g=l.throat;if(g){let m=1+.07*Rt(s*2.2)+(h?.2:0)+d*.25;g.scale.set(m,m,m)}this.rot("jaw",.12+.06*c+d*.3)}else if(o==="crab"){for(let x=0;x<3;x++)for(let[g,m]of[["L",-1],["R",1]]){let E=a*1.6+x*2.1+(m>0?Pn:0);this.rot(`leg${x}${g}`,0,Rt(E)*.38*n,Ee(0,bs(E))*.4*n*m),this.rot(`foot${x}${g}`,0,0,-Ee(0,bs(E))*.3*n*m)}e.py+=rr(Rt(a*2))*.03*n,e.rz+=Rt(a*1.6)*.04*n,this.rot("armL",.06*c,.1*c),this.rot("armR",-.06*c,-.1*c),this.rot("pinR",-.12-.1*Ee(0,Rt(s*3))),l.spin&&(l.spin.rotation.z=s*(2+n*26))}else if(o==="blob"){let x=n*Ee(0,Rt(a*1.5));e.py+=x*.28,e.sq+=n*(Rt(a*1.5+.7)*.14),e.rx+=n*bs(a*1.5)*.12,this.rot("armL",-x*.8),this.rot("armR",-x*.8),this.rot("legL",x*.3),this.rot("legR",x*.3)}else o==="glide"?(e.rx+=n*.22,e.py+=.03*c,this.rot("js0",n*.3+.05*Rt(s*2)),this.rot("js1",n*.35+.09*Rt(s*2-1)),this.rot("armL",.1*c,0,-.12-n*.3),this.rot("armR",.1*c,0,.12+n*.3),this.rot("head",-n*.15)):o==="float"?(e.py+=.1*Rt(s*1.9),e.rx+=n*.42,this.rot("earL",Rt(s*15)*.1,0,-.15-Rt(s*15)*.42*(.5+n)),this.rot("earR",Rt(s*15)*.1,0,.15+Rt(s*15)*.42*(.5+n)),this.rot("t0",n*.4),this.rot("t1",n*.4),this.rot("armR",-.15+.1*c,0,.1*c),this.rot("armL",.1*c)):o==="swim"&&(e.py+=.16*Rt(s*.9),e.rx+=Rt(s*.9+1)*.05,this.rot("t0",Rt(s*1.6)*.2),this.rot("t1",Rt(s*1.6-.9)*.32),this.rot("armL",0,.1,-.25-.2*Rt(s*1.6)),this.rot("armR",0,-.1,.25+.2*Rt(s*1.6)));h&&(e.rz+=Rt(s*2.4)*.07,e.sq-=.07+d*.06,this.rot("head",.1+d*.22,0,Rt(s*2.4)*.15)),this.air&&(e.sq+=.07)}person(t,e,n,i){let s=this.t,a=this.ph,o=Rt(s*1.9),l=Rt(a),c=bs(a),h=n>.25?"":this.emote,d=this.high,u=h==="sit"||h==="nap"||this.pose==="sit"||this.pose==="drum";this.sit+=((u?1:0)-this.sit)*(1-Math.exp(-t*10));let f=this.sit;this.rot("chest",.025*o),this.rot("head",-.02*o+d*.08,Rt(s*.5)*.16*(1-n),Rt(s*.8)*.03+d*Rt(s*.9)*.1);let p=(.62+i*.32)*n,x=.42;if(this.rot("armL",.04*o+l*p*.85,0,x),this.rot("armR",.04*o-l*p*.85,0,-x),this.rot("foreL",-.16-n*(.25+i*.9)-Ee(0,-l)*.3*n),this.rot("foreR",-.16-n*(.25+i*.9)-Ee(0,l)*.3*n),this.rot("legL",-l*p-i*.12*n),this.rot("legR",l*p-i*.12*n),this.rot("shinL",n*(.14+Ee(0,bs(a+.5))*(.75+i*.75))),this.rot("shinR",n*(.14+Ee(0,-bs(a+.5))*(.75+i*.75))),this.rot("footL",n*Rt(a+.9)*.32),this.rot("footR",-n*Rt(a+.9)*.32),e.py+=(rr(c)*(.035+i*.04)-.03*(1+i))*n,e.rx+=n*.05+i*.17,e.ry+=l*.06*n,this.rot("hips",0,l*.1*n,c*.05*n),this.rot("spine",0,-l*.14*n,0),this.rot("head",-i*.12,0,0),this.air&&(this.rot("armL",-.3,0,-.7),this.rot("armR",-.3,0,.7),this.rot("legL",-.55),this.rot("shinL",.9),this.rot("legR",.1),this.rot("shinR",.5)),d&&!n&&(e.rz+=Rt(s*.9)*.035*d),f>.01){let w=this.seat?this.seat:.1,y=this.r.rest[1].y+0-w-.09;e.py-=y*f;let b=this.seat?0:1;this.rot("legL",-1.5*f,b*.62*f,0),this.rot("legR",-1.5*f,-b*.62*f,0),this.rot("shinL",(this.seat?1.45:1.95)*f,0,0),this.rot("shinR",(this.seat?1.45:1.95)*f,0,0),b&&this.pose!=="drum"&&(this.rot("armL",-.35*f),this.rot("armR",-.35*f),this.rot("foreL",-.4*f),this.rot("foreR",-.4*f)),e.rx-=.06*f,h==="nap"&&(this.rot("head",.5,0,.2),this.rot("spine",.2))}if(this.pose==="drum"||this.hold==="drum"){let w=y=>Ee(0,Rt(s*7.2+y))**3;this.rot("armL",-.62-w(0)*.3,.3,.12),this.rot("armR",-.62-w(Pn)*.3,-.3,-.12),this.rot("foreL",-.75-w(0)*.35),this.rot("foreR",-.75-w(Pn)*.35),this.rot("head",.12*Rt(s*7.2),0,.1*Rt(s*3.6))}else this.pose==="rake"?(this.rot("armL",-1.05,.5,.1),this.rot("armR",-1,-.1,.1),this.rot("foreL",-.75),this.rot("foreR",-.55),e.rx+=.05):this.pose==="desk"?(this.rot("armL",-.5,.2,.1),this.rot("armR",-.55+.06*Rt(s*6),-.2,-.1),this.rot("foreL",-.9),this.rot("foreR",-1)):this.pose==="lean"&&(e.rx-=.1,this.rot("legR",-.35),this.rot("shinR",.7),this.rot("armL",-.45,.6,.1),this.rot("armR",-.45,-.6,-.1),this.rot("foreL",-1.5),this.rot("foreR",-1.5),this.rot("head",.1));if(this.talk){let w=Rt(s*2.7),y=Rt(s*3.7+1);this.rot("armR",-.45-.25*Ee(0,w),0,.2*w),this.rot("foreR",-.8-.5*Ee(0,y)),this.rot("armL",-.2*Ee(0,y)),this.rot("foreL",-.5*Ee(0,-w)),this.rot("head",.05*y,.1*w)}let g=s*7.3,m=Rt(g),E=rr(Rt(g));switch(h){case"wave":this.rot("armR",0,0,2.5),this.rot("foreR",0,0,.5+Rt(s*11)*.5);break;case"rock":e.px+=Rt(g/2)*.08,e.rz+=Rt(g/2)*.07,e.py-=E*.05,this.rot("legL",-Ee(0,m)*.5),this.rot("shinL",Ee(0,m)*.9),this.rot("legR",-Ee(0,-m)*.5),this.rot("shinR",Ee(0,-m)*.9),this.rot("armL",-.5,0,-.2),this.rot("armR",-.5,0,.2),this.rot("foreL",-1+m*.3),this.rot("foreR",-1-m*.3),this.rot("head",E*.15);break;case"skank":e.py+=E*.1,this.rot("legL",-Ee(0,m)*1.5),this.rot("shinL",Ee(0,m)*1.6),this.rot("legR",-Ee(0,-m)*1.5),this.rot("shinR",Ee(0,-m)*1.6),this.rot("armL",-1.1+m*.9),this.rot("armR",-1.1-m*.9),this.rot("foreL",-1.2),this.rot("foreR",-1.2),this.rot("spine",.15);break;case"butter":{let w=Rt(g*.6);e.px+=w*.12,this.rot("hips",0,0,w*.35),this.rot("spine",.1*m,0,-w*.5),this.rot("chest",0,0,w*.35),this.rot("head",0,0,-w*.3),this.rot("armL",-.3,0,-1.6+w*.4),this.rot("armR",-.3,0,1.6+w*.4),this.rot("foreL",0,0,-.6-w*.5),this.rot("foreR",0,0,.6-w*.5),e.py-=.08,this.rot("legL",-.3),this.rot("legR",-.3),this.rot("shinL",.5),this.rot("shinR",.5);break}case"laugh":this.rot("spine",-.1+.1*Rt(s*18)),this.rot("head",-.35+.07*Rt(s*18)),this.rot("armL",-.5,.6),this.rot("armR",-.5,-.6),this.rot("foreL",-1.3),this.rot("foreR",-1.3),e.py+=.015*Rt(s*18);break;case"shrug":this.rot("armL",-.3,0,-.5),this.rot("armR",-.3,0,.5),this.rot("foreL",-1.1,0,-.9),this.rot("foreR",-1.1,0,.9),this.rot("head",.05,0,.28*Rt(s*1.5));break;case"point":this.rot("armR",-1.55,-.15,.35),this.rot("foreR",.1),this.rot("armL",.1,0,.2),this.rot("chest",0,.2);break;case"faint":e.rx-=1.5,e.py+=.16,this.rot("armL",0,0,-1.1),this.rot("armR",0,0,1.1);break;case"flex":this.rot("armL",0,0,-1.1),this.rot("armR",0,0,1.1),this.rot("foreL",0,0,-1.9-.12*m),this.rot("foreR",0,0,1.9+.12*m),this.rot("spine",-.12),this.rot("head",0,.4*Rt(s*1.4));break;case"bow":this.rot("spine",.6*(1+Rt(s*1.6))*.6),this.rot("hips",.2*(1+Rt(s*1.6))*.5),this.rot("armR",-.5,-.8),this.rot("foreR",-1.1);break}}action(t,e,n){let i=t.t/t.d,s=t.hit,a=Ld(Ms(i/s)),o=i<s?0:Ms((i-s)/(1-s)),l=i<s?0:1-Ld(o),c=this.r.h,h=i<s?0:Ms((i-s)/.09),d=n?.35:1;switch(t.k){case"arc":i<s?(e.ry-=a*.85*d,e.rx-=a*.12,e.sq-=a*.06,this.rot("armR",-.7*a,0,.9*a),this.rot("handR",-.3*a)):(e.ry+=(-.85+h*2.1)*l*d,e.pz+=l*.35*c*.6,e.rx+=l*.28,this.rot("armR",(-.7-h*1.2)*l,0,(.9-h*1.3)*l),this.rot("head",-.2*l),this.rot("jaw",.5*l));break;case"dash":i<s?(e.rx-=a*.24,e.sq-=a*.22,e.pz-=a*.18*c,e.px+=Rt(t.t*60)*.012*a):(e.rx+=l*.45,e.sq+=l*.2*(1-o),this.rot("head",-.25*l));break;case"shot":case"cone":if(i<s){e.rx-=a*.28,e.sq+=a*.1,this.rot("head",-.4*a);let u=this.q.throat;u&&u.scale.multiplyScalar(1+.35*a)}else e.rx+=l*.3,e.sq-=l*.1,e.pz-=l*.1,this.rot("head",.3*l),this.rot("jaw",.7*l),this.rot("armL",-.5*l),this.rot("armR",-.5*l);break;case"ring":if(i<s){let u=_e(i/s);e.py+=u*.55*c,e.sq+=a<.3?-a*.6:.12,this.rot("armL",-1.6*a),this.rot("armR",-1.6*a)}else e.sq-=l*.32,this.rot("armL",.4*l),this.rot("armR",.4*l);break;case"leap":i<s?(e.sq-=_e(_s(1,i/s*2.2))*.25,e.rx+=a*.3,this.rot("armL",-1.9*a),this.rot("armR",-1.9*a)):(e.sq-=l*.34,e.rx+=l*.2);break;case"zone":e.py+=a*(1-o)*.12*c,this.rot("armL",-2*a*(1-o),0,-.3*a),this.rot("armR",-2*a*(1-o),0,.3*a),this.rot("head",-.3*a*(1-o)),e.ry+=i*2*Pn*(this.gait==="quad"?1:0);break;case"self":e.sq+=Rt(i*Pn*3)*.12*(1-i),this.rot("armL",0,0,-.8*_e(i)),this.rot("armR",0,0,.8*_e(i)),this.rot("head",-.25*_e(i));break;case"hit":{let u=(1-i)**2;e.rx-=u*.4,e.sq-=u*.16*bs(i*16),e.pz-=u*.14,this.rot("head",-.4*u,.3*u),this.rot("armL",-.7*u,0,-.5*u),this.rot("armR",-.7*u,0,.5*u);break}case"hop":e.py+=_e(i)*.3*c,e.sq+=Rt(i*Pn*2-.6)*.13;break;case"joy":e.py+=rr(Rt(i*Pn*3))*.3*c,e.ry+=i*Pn*2,this.rot("armL",0,0,-1.8*_e(i)),this.rot("armR",0,0,1.8*_e(i));break;case"alert":e.py+=_e(i*1.6)*.22*c,e.sq+=.14*_e(i*1.6);break;case"roll":e.rx+=k1(Ms(i))*Pn*2,e.py+=(n?.45:.28)*c*_e(i)*.7+(n?-.1:0),e.sq-=_e(i)*.18,this.rot("head",.5*_e(i)),n&&(this.rot("legL",-1.5*_e(i)),this.rot("legR",-1.5*_e(i)),this.rot("shinL",1.9*_e(i)),this.rot("shinR",1.9*_e(i)),this.rot("spine",.6*_e(i)));break;case"puff":{let u=_e(_s(1,i*1.1))**.5;this.rot("armR",-1.02*u,-.35*u,.3*u),this.rot("foreR",-1.75*u,0,-.5*u),this.rot("head",i>.55?-.3*_e((i-.55)/.45):.08*u);break}case"throw":i<s?(this.rot("armR",.8*a,0,1.2*a),e.ry-=.5*a):(this.rot("armR",(.8-2.6*h)*l,0,.6*l),e.ry+=.4*l);break;case"use":this.rot("armL",-.9*_e(i),.3),this.rot("armR",-.9*_e(i),-.3),this.rot("foreL",-.6*_e(i)),this.rot("foreR",-.6*_e(i)),this.rot("spine",.5*_e(i)),this.rot("legL",-.4*_e(i)),this.rot("legR",-.4*_e(i)),this.rot("shinL",.8*_e(i)),this.rot("shinR",.8*_e(i)),e.py-=.1*_e(i);break;case"shout":this.rot("armR",-2.4*_e(i),0,.2),this.rot("armL",-1.1*_e(i),.3),this.rot("foreL",-1.2*_e(i)),this.rot("spine",-.1*_e(i));break;case"low":case"high":{let u=(1-i)**2,f=t.k==="low"?"L":"R";this.rot("arm"+f,.35*u),this.rot("fore"+f,.35*u),this.rot("head",.2*u);break}}}};var Pd=new Map,$m={selector:["woofowl",3.4]},Nd=(r,t)=>{let e=($m[r]?.[0]??r)+(t?".lo":""),n=Pd.get(e);return n||(Pd.set(e,n=xh("c/"+e).then(i=>vs(i)[0])),n.catch(()=>Pd.delete(e))),n},Sh=class{root=new we;body=new we;rig=null;anim=null;x=0;y=0;z=0;yaw=0;vis=0;off=new D;sp=0;scale=1;h=1;mood="calm";flash=0;glow=0;head=1;gone=!1;lift=0;px=0;pz=0;sc;fade=1;hidden=!1;drop=0;lookAt=null;vyaw=0;slow=1;onReady=null;acc=0;constructor(t,e=1){this.sc=e,this.root.add(this.body),t.add(this.root)}set(t){return this.rig?.dispose(),this.rig=t,this.body.add(t.root),this.anim=new ea(t),this.h=(t.meta.h??1.6)*this.sc,this.lift=(t.meta.lift??0)*this.sc,this.onReady?.(),this}get ready(){return!!this.rig}place(t,e,n,i){this.x=this.px=t,this.y=e,this.z=this.pz=n,this.yaw=this.vyaw=i,this.off.set(0,0,0)}glide(t,e,n){this.off.add(new D(this.x-t,this.y-e,this.z-n)),this.off.lengthSq()>900&&this.off.set(0,0,0),this.x=this.px=t,this.y=e,this.z=this.pz=n}tick(t,e,n){this.off.multiplyScalar(Math.exp(-t*9));let i=this.x+this.off.x,s=this.z+this.off.z,a=Math.hypot(i-this.px,s-this.pz)/Math.max(t,.001);this.px=i,this.pz=s,a<40&&(this.sp+=(a-this.sp)*(1-Math.exp(-t*14))),this.vyaw+=ns(this.vyaw,this.yaw)*(1-Math.exp(-t*16)),this.vis+=((this.gone?0:1)-this.vis)*(1-Math.exp(-t*(this.gone?12:8))),this.root.position.set(i,this.y+this.off.y+this.lift,s),this.root.rotation.y=this.vyaw;let o=this.sc*this.scale*Math.max(.001,this.vis);if(this.body.scale.setScalar(o),!this.rig||!this.anim)return;let l=(n.x-i)**2+(n.z-s)**2;if(this.root.visible=l<16900&&!this.hidden,!this.root.visible||(this.acc+=e,l>2025&&this.acc<.05))return;e=Math.min(.1,this.acc),this.acc=0,this.anim.down+=((this.drop?1:0)-this.anim.down)*(1-Math.exp(-e*9)),this.anim.tick(e,this.sp/(this.sc*this.scale||1),this.vyaw),this.head!==1&&this.rig.bones.head?.scale.multiplyScalar(this.head),this.flash=Math.max(0,this.flash-t*7);let c=this.rig.mats.body.userData.u;c.uFlash.value=Math.min(.85,this.flash),c.uGlow.value=this.glow,c.uFade.value=this.fade,this.rig.mats.ink.uniforms.uFade.value=this.fade;let h=this.rig.face;if(h){if(h.mood=this.mood,this.lookAt){let d=ns(this.vyaw,Math.atan2(this.lookAt.x-i,this.lookAt.z-s));h.lookX=Math.max(-1,Math.min(1,d*1.3)),h.lookY=Math.max(-.7,Math.min(.7,(this.lookAt.y-this.y-this.h*.7)*.3));let u=this.rig.bones.head;u&&Math.abs(d)<1.6&&(u.rotation.y+=Math.max(-.7,Math.min(.7,d))*.6)}else h.lookX=h.lookY=0;h.tick(e,this.anim.t)}}bone(t,e){let n=this.rig?.bones[t];return n?(n.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(n.matrixWorld)):e.set(this.x,this.y+this.h*.8,this.z)}play(t,e,n=.5){this.anim?.play(t,e,n)}follow(t,e,n,i,s,a=.4){let o=t-this.x,l=e-this.z,c=Math.hypot(o,l);if(c>22){this.glide(t,n,e);return}if(c>i){let d=Math.min(c-i,Math.min(14,(c-i)*3.6+1)*s),u=zo(this.x,this.z,this.y,o/c*d,l/c*d,a);Math.abs(u[0]-this.x)+Math.abs(u[1]-this.z)<d*.15&&c>i+5?this.glide(t-o/c*i,n,e-l/c*i):(this.x=u[0],this.z=u[1]),this.yaw=Math.atan2(o,l)}let h=An(this.x,this.z,this.y+.4);this.y+=(h-this.y)*(1-Math.exp(-s*16))}dispose(){this.rig?.dispose(),this.rig=null,this.root.removeFromParent()}};function Dd(r,t,e){let n=new Sh(r,$m[t]?.[1]??1);return Nd(t,e).then(i=>{n.root.parent&&(n.set(Zr(i)),t==="selector"&&n.rig.mats.body.userData.u.uTint.value.setRGB(1.25,.8,1.15))}).catch(()=>{}),n}function wh(r,t,e=[],n=!1){let i=new Sh(r);return i.set(Bm(t,e,n)),i}var _h=null,z1=null,Km=()=>z1??=[an({kind:"kit"}),Pi({px:2,kit:!0,far:40})];function Ud(r){if(!_h){let i=new ti;i.beam([0,0,0],[0,.14,.05],.03,{c:16774102},!0).ball(0,.145,.052,.02,{c:16747054,k:8}),_h=i.geo()}let t=new we,[e,n]=Km();return t.add(new te(_h,e),new te(_h,n)),t.position.set(.02,-.1,.05),t.rotation.set(1.3,0,0),t.visible=!1,r.rig?.bones.handR?.add(t),t}var Mh=null;function Jm(){if(!Mh){let i=new ti;i.cyl(0,0,0,.27,.19,.42,{c:13095898,c2:11818810,k:2},16).cyl(0,.42,0,.2,.2,.02,{c:16774102},16).ring(0,.06,0,.27,.02,{c:9215654}).ring(0,.41,0,.2,.018,{c:14168623}),Mh=i.geo()}let r=new we,[t,e]=Km(),n=new te(Mh,t);return n.castShadow=!0,r.add(n,new te(Mh,e)),r}var Le=new D,jm=new D,Qm=new D,H1=new D,{sin:Pe,cos:He,PI:Ss,hypot:na,atan2:Fn,max:ze,min:Xn,abs:Es,exp:Eh,random:Ut}=Math,t0={walk:4.3,run:8},Th=class{me;id=0;people=new Map;wilds=new Map;folk=[];fx=new bh;cam;isle;input;link;audio;ui;x=0;y=0;z=0;yaw=Ss;vy=0;air=!1;camYaw=0;camPitch=.24;camDist=5.6;hype=0;cds={};busy=0;rollAt=0;rollYaw=0;target=0;locked=!1;prompt=null;jam=null;duel=0;party=[];mates=[];talking="";place="";clash=0;aromas=[];photo=!1;time=0;fixT=null;fixRain=null;look=null;shake=0;stop=0;sent=0;sx=0;sz=0;sy=0;sf=0;dash=null;buf=null;camAt=new D;camH=1.5;ready=!1;beds=[];emit=0;bedG=new we;lo;kick=0;shakeOn=!0;morning=0;hour=.4;tipAt=0;fov=50;started=!1;lastHurt=0;swim=0;lastPlace=0;stats={ms:16};constructor(t,e,n,i){this.isle=t,this.input=e,this.audio=n,this.lo=t.q.name!=="high",this.cam=new fn(50,i,.12,2600),this.fx.now=()=>this.link?.now()??Date.now(),t.scene.add(this.fx.group,this.bedG);for(let s of uf)this.folk.push({n:s,a:null,say:"",sayT:0,next:4+Ut()*14,busy:!1});for(let s=0;s<8;s++){let a=new we;a.position.set(Ge[s].x,bt(Ge[s].x,Ge[s].z)+.22,Ge[s].z),this.bedG.add(a),this.beds.push({k:"",g:a})}}send(t){this.link?.send(t)}now(){return this.link?.now()??Date.now()}get my(){return this.people.get(this.id)}get mode(){return this.my?.mode??0}crew(){return this.me?this.me.crew.map(t=>this.me.mons.find(e=>e.uid===t)).filter(Boolean):[]}lead(){if(!this.my?.sid)return null;let e=this.crew();return e.find((n,i)=>i===this.leadI)??e[0]??null}leadI=0;msg(t){switch(t.t){case"hi":{for(let e of this.people.values())this.drop(e);this.people.clear();for(let e of this.wilds.values())e.a.dispose();this.wilds.clear(),this.id=t.id,this.me=t.me,this.x=t.x,this.z=t.z,this.y=An(t.x,t.z),this.yaw=Ss,this.camYaw=Ss,this.ready=!0,this.leadI=0,this.morning=t.me.done.includes("m1")?0:1,this.jam=null,this.duel=0,this.party=[],this.aromas=[];break}case"me":Object.assign(this.me,t.s);break;case"pin":this.pin(t);break;case"out":{let e=this.people.get(t.id);e&&(this.drop(e),this.people.delete(t.id));let n=this.wilds.get(t.id);n&&(n.a.gone=!0,n.out=.5);break}case"win":{this.wilds.get(t.id)?.a.dispose();let n=Dd(this.isle.scene,t.sid,this.lo&&!(t.fl&64));n.place(t.x,An(t.x,t.z),t.z,t.yaw),this.wilds.set(t.id,{id:t.id,sid:t.sid,lv:t.lv,a:n,snaps:[],s:0,hp:1,tmp:1,st:0,carry:!1,rage:!!(t.fl&16),boss:!!(t.fl&64),born:this.time,mark:null,dash:null,out:0,spoke:0});break}case"s":this.snap(t);break;case"pos":this.x=t.x,this.z=t.z,this.y=t.y??An(t.x,t.z),this.dash=null,this.vy=0,na(t.x-this.sx,t.z-this.sz)>20&&this.my?.body.place(t.x,this.y,t.z,this.yaw),this.sx=t.x,this.sz=t.z;break;case"hp":{let e=this.me.mons.find(n=>n.uid===t.uid);e&&(e.hp=t.hp);break}case"hps":for(let[e,n]of t.v){let i=this.me.mons.find(s=>s.uid===e);i&&(i.hp=n)}break;case"cast":this.cast(t);break;case"hit":this.hit(t);break;case"react":{let e=this.wilds.get(t.id)??this.people.get(t.id),n=hf.find(i=>i.id===t.r);if(e&&n){let i="a"in e?e.a:e.mon??e.body;this.ui.word(i.x,i.y+i.h+.5,i.z,n.name,"react"),this.fx.ring(i.x,i.y+i.h*.5,i.z,n.r?n.r*.6:2,oi[n.el].color),this.fx.burst(10,{k:re.star,x:i.x,y:i.y+i.h*.5,z:i.z,s:.24,d:.5,c:oi[n.el].color,c2:16774360},4,3),this.audio.at("react",i.x,i.z),this.jolt(.25,.07)}break}case"zone":this.fx.pool(t.x,t.z,t.r,t.until,oi[bi[t.m].el].color);break;case"pop":this.fx.pop(t.id,t.x,t.z);break;case"fx":this.effect(t);break;case"aroma":this.aromas.push({h:t.h,x:t.x,z:t.z,until:t.until,t:0}),this.audio.at("light",t.x,t.z);break;case"chat":{let e=this.people.get(t.id);e&&(e.say=t.s,e.sayT=5);break}case"party":this.party=t.who;break;case"clash":this.clash=t.on?t.until:0,t.on&&this.audio.sfx("horn");break;case"talk":document.getElementById("place")?.remove(),this.talking=t.npc;{let e=this.folk.find(n=>n.n.id===t.npc);e&&(e.busy=!0,e.say="")}break;case"talkend":this.endTalk();break;case"duel":t.k==="start"?(this.duel=t.id,this.target=0):t.k==="end"&&(this.duel=0);break;case"jam":{let e=this.jam;this.jam={...t,played:0,hits:[],fed:e&&e.round===t.round?e.fed:!1},e||(this.input.held.clear(),this.audio.duck(!0));break}case"jh":this.jam&&(this.jam.hits.push({k:t.k,at:this.now(),me:!1}),this.audio.sfx(t.k==="d"?"low":"high",.6),this.people.get(t.id)?.body.play(t.k==="d"?"low":"high",.25));break;case"jamend":this.jam=null,this.audio.duck(!1),t.ok&&this.audio.sfx(t.stones?"wake":"joined"),t.stones&&t.ok&&(this.shake=1.4);break;case"fed":this.jam&&(this.jam.trust=t.trust,this.jam.fed=!0);break;case"jamscore":this.jam&&(this.jam.trust=t.trust);break;case"caught":this.my?.body.play("shout",.9);break;case"blackout":this.audio.sfx("down");break;case"stolen":this.audio.sfx("honk");break;case"harvest":this.audio.sfx("pick");{let e=Ge[t.i];this.fx.burst(16,{k:re.leaf,x:e.x,y:bt(e.x,e.z)+.8,z:e.z,s:.22,d:1,g:4,c:he[t.h].leaf,c2:he[t.h].bud,dr:1},3,4)}break;case"hummed":{let e=Ge[t.i];this.fx.burst(6,{k:re.note,x:e.x,y:bt(e.x,e.z)+.9,z:e.z,s:.2,d:1.2,g:-.4,c:16756782,c2:16756782},1,1.2),this.audio.sfx("hum")}break;case"shooed":this.audio.sfx("shoo");break}this.ui.msg(t)}endTalk(){for(let t of this.folk)t.busy=!1;this.talking=""}drop(t){t.body.dispose(),t.mon?.dispose(),t.buck?.removeFromParent()}pin(t){let e=this.people.get(t.id),n=JSON.stringify(t.look);if(e){if(e.lk!==n){let s=e.body,a=wh(this.isle.scene,t.look,[],this.lo&&t.id!==this.id);a.place(s.x,s.y,s.z,s.yaw),a.vis=1,s.dispose(),e.body=a,e.cig=Ud(a),e.lk=n,e.look=t.look,this.fx.smoke(s.x,s.y+.5,s.z,4,void 0,void 0,.12)}}else{let s=wh(this.isle.scene,t.look,[],this.lo&&t.id!==this.id),a=t.id===this.id?this.x:0,o=t.id===this.id?this.z:0;s.place(a,An(a,o),o,Ss),e={id:t.id,n:t.n,pid:t.pid,look:t.look,lk:n,body:s,mon:null,sid:"",lv:0,nick:"",eff:null,em:"",mode:0,party:0,made:t.made,snaps:[],hp:1,st:0,fl:0,cig:Ud(s),puffT:0,say:"",sayT:0,buck:null,dash:null,stepT:0},this.people.set(t.id,e)}if(e.sid!==t.sid){let s=e.mon;if(e.mon=null,t.sid){let a=Dd(this.isle.scene,t.sid,this.lo&&t.id!==this.id),o=s??e.body;a.place(o.x-(s?0:Pe(o.yaw)*1.6),o.y,o.z-(s?0:He(o.yaw)*1.6),o.yaw),e.mon=a,this.fx.burst(7,{k:re.puff,x:a.x,y:a.y+.6,z:a.z,s:.3,s1:.7,d:.5},2,1)}s?.dispose(),e.sid=t.sid}if(e.mode!==t.mode&&e.mon){let s=t.mode?e.mon:e.body,a=t.mode?e.body:e.mon,o=a.x,l=a.y,c=a.z,h=a.yaw;s.glide(o,l,c),s.yaw=h,t.mode&&(a.glide(o-Pe(h)*2.2,l,c-He(h)*2.2),e.body.play("shout",.7)),t.id===this.id&&(this.audio.sfx(t.mode?"lead":"back"),this.busy=0,t.mode||(this.locked=!1))}let i=e.eff;if(Object.assign(e,{n:t.n,lv:t.lv,nick:t.nick,eff:t.eff,em:t.em,mode:t.mode,party:t.party,made:t.made,pid:t.pid}),t.id===this.id){let s=this.crew(),a=s.findIndex(o=>o.sid===t.sid&&o.lv===t.lv&&(o.nick??"")===t.nick);a>=0&&!(s[this.leadI]?.sid===t.sid&&s[this.leadI]?.lv===t.lv&&s[this.leadI]?.nick===t.nick)&&(this.leadI=a)}i&&!t.eff&&(e.body.head=e.body.scale=1,e.body.glow=0)}snap(t){this.hype=t.hy,this.mates=t.g??[];for(let e of t.p){let n=this.people.get(e[0]);n&&(n.fl=e[5],n.hp=e[6],n.st=e[7],e[0]!==this.id&&(n.snaps.push({n:t.n,x:e[1],y:e[2],z:e[3],yaw:e[4]}),n.snaps.length>12&&n.snaps.shift(),n.snaps.length===1&&(n.body.place(e[1],e[2],e[3],e[4]),n.mon?.place(e[1]-1.5,e[2],e[3],e[4]))))}for(let e of t.w){let n=this.wilds.get(e[0]);n&&(n.snaps.push({n:t.n,x:e[1],y:e[2],z:e[3],yaw:e[4]}),n.snaps.length>12&&n.snaps.shift(),n.s=e[5],n.hp=e[6],n.tmp=e[7],n.st=e[8],n.carry=!!(e[9]&32))}}at(t,e,n){if(!t.length)return!1;let i=t.length-1;for(;i>0&&t[i].n>e;)i--;let s=t[i],a=t[i+1];if(!a){let l=t[i-1],c=l?ie((e-s.n)/ze(40,s.n-l.n),0,1.5)*.6:0;return n.x=s.x+(l?(s.x-l.x)*c:0),n.z=s.z+(l?(s.z-l.z)*c:0),n.y=s.y,n.yaw=s.yaw,!0}let o=ie((e-s.n)/ze(1,a.n-s.n),0,1);return n.x=hn(s.x,a.x,o),n.y=hn(s.y,a.y,o),n.z=hn(s.z,a.z,o),n.yaw=s.yaw+ns(s.yaw,a.yaw)*o,!0}cast(t){let e=bi[t.m],n=oi[e.el].color,i=this.wilds.get(t.id),s=this.people.get(t.id),a=i?i.a:s?.mode?s.mon:s?.body;if(!a||!e)return;let o=t.k??1,l=ze(.05,(t.hit-this.now())/1e3),c=e.shape==="self"?.7:.42,h=t.id===this.id;h||(a.play(e.shape,l+c,l/(l+c)),a.yaw=t.yaw);let d=!!t.foe||!!this.duel&&t.id===this.duel,u=oe(t.x,t.z,t.tx,t.tz);if(e.shape!=="self"){let p=e.r*o,x=e.shape==="leap"?this.fx.mark("ring",t.tx,t.tz,0,(e.w??2.5)*o,0,t.at,t.hit,d,n):e.shape==="zone"?this.fx.mark("ring",t.tx,t.tz,0,p,0,t.at,t.hit,d,n):e.shape==="ring"?this.fx.mark("ring",t.x,t.z,0,p,0,t.at,t.hit,d,n):e.shape==="dash"?this.fx.mark("dash",t.x,t.z,t.yaw,u,(e.w??1.2)*o,t.at,t.hit,d,n):e.shape==="shot"?d?this.fx.mark("dash",t.x,t.z,t.yaw,p,e.w??.8,t.at,t.hit,!0,n):null:this.fx.mark(e.shape,t.x,t.z,t.yaw,p,e.w??1.6,t.at,t.hit,d,n);i&&(i.mark=x)}i&&(i.a.mood="angry",this.audio.voice(i.sid,i.a.x,i.a.z,"wind")),s&&!h&&s.mode&&s.body.play("shout",.6);let f=ze(0,t.hit-this.now());setTimeout(()=>{if(!(i&&(i.s===Se.ko||i.s===Se.mellow||i.a.gone))){if(e.shape==="shot"?this.fx.shot(a.x+Pe(t.yaw)*.7,a.y+a.lift+a.h*.62,a.z+He(t.yaw)*.7,t.yaw,(e.speed??15)*(d&&i?.72:1),e.r*o,n,t.id,.2+(e.w??.6)*.22):this.swing(e.shape,t,e.r*o,e.w??1.6,n,a),e.shape==="dash"||e.shape==="leap"){let p={x:a.x,z:a.z,tx:t.tx,tz:t.tz,at:this.time,end:this.time+(e.shape==="dash"?.17:.12),up:0};i&&(i.dash=p)}this.audio.at(e.shape==="self"?"buff":t.i===3?"tune":"swing",a.x,a.z),t.i===3&&(this.shake=ze(this.shake,h?.5:.3),this.fx.ring(t.x,a.y+.6,t.z,e.r*1.2,n,.6))}},f),h&&t.i===3&&this.ui.word(a.x,a.y+a.h+.9,a.z,e.name,"tune")}swing(t,e,n,i,s,a){let o=a.y+a.h*.4;if(t==="arc"||t==="cone"){let l=t==="arc"?i/2:i,c=t==="arc"?7:12;for(let h=0;h<c;h++){let d=e.yaw+(h/(c-1)*2-1)*l,u=t==="arc"?n*.8:n*(.3+Ut()*.5),f=t==="arc"?2:7;this.fx.add({k:t==="arc"?re.spark:re.puff,x:a.x+Pe(d)*u,y:o+(Ut()-.3)*.4,z:a.z+He(d)*u,vx:Pe(d)*f,vz:He(d)*f,vy:Ut(),s:.22,s1:t==="arc"?.1:.5,d:t==="arc"?.22:.45,c:s,c2:16774360})}}else if(t==="ring"||t==="leap"){let l=t==="leap"?e.tx:a.x,c=t==="leap"?e.tz:a.z;this.fx.ring(l,a.y+.25,c,n*1.05,s,.4),this.fx.dust(l,a.y,c,9,.32),this.fx.burst(8,{k:re.star,x:l,y:o,z:c,c:s,c2:16774360,s:.2,d:.4,g:7},5,4),this.shake=ze(this.shake,.22*ie(1-oe(l,c,this.x,this.z)/20,0,1))}else t==="dash"?this.fx.dust(a.x,a.y,a.z,7,.3):t==="zone"?this.fx.burst(12,{k:re.puff,x:e.tx,y:a.y+.2,z:e.tz,c:s,c2:16774360,s:.3,s1:.7,d:.7},n,2):t==="self"&&this.fx.burst(8,{k:re.note,x:a.x,y:a.y+.4,z:a.z,c:s,c2:s,s:.2,d:.9,g:-1},1.4,2)}hit(t){let e=this.wilds.get(t.id),n=this.people.get(t.id),i=e?e.a:n?.mode?n.mon:n?.mon??n?.body;if(!i)return;let s=t.by===this.id,a=t.id===this.id,o=oi[t.el]?.color??16777215,l=i.x+(t.x-i.x)*.25,c=i.z+(t.z-i.z)*.25,h=i.y+i.lift+i.h*.55;if(e&&(e.hp=t.hp),a){let u=this.crew()[this.leadI];u&&(u.hp=t.hp)}i.flash=.9,e&&e.s===Se.wind||i.play("hit",.42),i.mood="hurt";let d=t.e>1||t.big;this.fx.add({k:re.star,x:l,y:h,z:c,s:.35,s1:d?1.5:1,d:.15,c:16775392,c2:o,vr:0}),this.fx.burst(d?9:5,{k:re.drop,x:l,y:h,z:c,c:o,c2:16774360,s:.15,d:.4,g:10},3.6,3),t.k>2.4&&this.fx.dust(i.x,i.y,i.z,4),(s||a)&&(this.ui.word(i.x+(Ut()-.5)*.5,i.y+i.lift+i.h+.25,i.z,String(t.d),a?"ow":t.big?"huge":t.e>1?"strong":t.e<1?"weak":"dmg"),this.jolt(a?.32:d?.2:.1,a?.08:d?.085:.05),this.input.buzz(a?130:60,a?.7:.35)),this.audio.at(d?"hitbig":"hit",i.x,i.z),e&&this.audio.voice(e.sid,i.x,i.z,"hurt"),a&&(this.lastHurt=this.time)}jolt(t,e){this.shake=ze(this.shake,t),this.stop=ze(this.stop,e)}effect(t){let e=this.wilds.get(t.id),n=this.people.get(t.id),i=e?e.a:n?n.mode?n.mon??n.body:n.body:null;if(!i)return;let s=i.y+i.lift,a=s+i.h;switch(t.k){case"roll":i.play("roll",.42),this.fx.dust(i.x,i.y,i.z,5);break;case"level":case"evolve":{let o=n?.mon??i;o.play("joy",1.1),this.fx.burst(t.k==="evolve"?30:14,{k:re.star,x:o.x,y:o.y+o.h*.6,z:o.z,c:16756782,c2:16774360,s:.22,d:.9,g:5},4,6),this.fx.ring(o.x,o.y+.5,o.z,3,16766826,.7),t.id===this.id&&this.audio.sfx(t.k==="evolve"?"evolve":"level");break}case"tag":{let o=oi[t.el].color;this.fx.ring(i.x,i.y+.4,i.z,3.6,o,.4),this.fx.burst(12,{k:re.star,x:i.x,y:s+.6,z:i.z,c:o,c2:16774360,s:.22,d:.45},5,3),i.play("leap",.5,.2),this.audio.at("tag",i.x,i.z);break}case"heal":case"rest":{let o=n?.mon??i;this.fx.burst(9,{k:re.heart,x:o.x,y:o.y+.5,z:o.z,c:8118394,c2:8118394,s:.17,d:1,g:-1.6,dr:2},1.1,1.3),this.audio.at("heal",i.x,i.z);break}case"slick":this.ui.word(i.x,a+.4,i.z,"Slick","slick"),this.fx.ring(i.x,s+.5,i.z,2.2,1689537,.35),t.id===this.id&&(this.stop=.12,this.audio.sfx("slick"));break;case"stagger":this.ui.word(i.x,a+.6,i.z,"Knocked silly","react"),i.mood="dizzy",this.jolt(.4,.1),this.audio.at("react",i.x,i.z);break;case"mellow":this.ui.word(i.x,a+.5,i.z,"Mellow","mellow"),this.fx.smoke(i.x,s+i.h*.7,i.z,9,14217408,9418874,.3),this.fx.burst(7,{k:re.leaf,x:i.x,y:s+i.h*.6,z:i.z,c:6142790,c2:10933834,s:.26,d:1.4,g:1,dr:2},2,2.4),this.audio.at("mellow",i.x,i.z),e?.mark&&(this.fx.unmark(e.mark),e.mark=null);break;case"down":case"ko":i.mood="ko",e?(e.a.drop=1,e.mark&&this.fx.unmark(e.mark)):n?.mon?.play("hit",.8),this.fx.burst(10,{k:re.puff,x:i.x,y:s+.4,z:i.z,s:.3,s1:.8,d:.7},2.6,1.4),this.audio.at("ko",i.x,i.z);break;case"alert":i.play("alert",.55),i.mood="angry",this.ui.word(i.x,a+.4,i.z,"!","alert"),e&&this.audio.voice(e.sid,i.x,i.z,"alert");break;case"joined":i.play("joy",1.4),i.mood="happy",this.fx.burst(16,{k:re.heart,x:i.x,y:s+.6,z:i.z,c:15217517,c2:15217517,s:.22,d:1.1,g:-.8,dr:1.8},2,3),this.fx.burst(10,{k:re.leaf,x:i.x,y:s+.6,z:i.z,c:6142790,c2:10933834,s:.24,d:1.2,g:2},3,4);break;case"puff":{let o=n?.body??i,l=he[t.h];n&&(n.puffT=1.15,o.play("puff",1.7),n.cig&&(n.cig.visible=!0)),this.audio.at("lighter",o.x,o.z),setTimeout(()=>{o.bone("head",Le),this.fx.smoke(Le.x+Pe(o.yaw)*.2,Le.y+.05,Le.z+He(o.yaw)*.2,9,ws(l.bud),ws(l.leaf,.35),.16),this.audio.at("exhale",o.x,o.z)},1050);break}case"smoke":{let o=he[t.h];this.fx.smoke(i.x,s+i.h*.8,i.z,14,ws(o.bud),ws(o.leaf,.35),.3),t.fav&&this.fx.burst(9,{k:re.heart,x:i.x,y:s+i.h*.7,z:i.z,c:15217517,c2:15217517,s:.22,d:1,g:-1},1.8,2.5),i.mood="stoned",this.audio.at("mellow",i.x,i.z);break}}}act(t){if(!this.ready||this.photo)return;let e=this.crew();if(this.jam)return t==="low"||t==="high"||t==="hit"||t==="a1"?(this.drum(t==="low"||t==="hit"?"d":"t"),!0):void 0;switch(t){case"use":return this.prompt&&!this.mode||this.prompt&&this.prompt.k==="jam"?(this.prompt.act(),!0):void 0;case"hit":case"a1":case"a2":case"tune":if(this.mode)return this.attack(["hit","a1","a2","tune"].indexOf(t)),!0;t==="hit"&&this.nearWild()&&e.length&&this.hint(`${this.input.label("lead")||"Tap the paw"}: take the lead to fight`);return;case"lead":return e.length?(this.send({t:"lead"}),!0):this.ui.note("You have no creature yet. Mr. Boothe has a box with your name on it.");case"tag0":case"tag1":case"tag2":{let n=+t[3];return e[n]&&n!==this.leadI&&this.send({t:"tag",i:n}),!0}case"roll":return this.mode?this.roll():!this.air&&!this.busyNow()&&(this.vy=this.my?.eff?.id==="float"?7.5:6.4,this.air=!0,this.audio.sfx("jump",.5)),!0;case"lock":{if(this.locked)return this.locked=!1,!0;let n=this.pick();return n&&(this.target=n,this.locked=!0),!0}}}hint(t){this.time-this.tipAt<4||(this.tipAt=this.time,this.ui.note(t))}nearWild(){for(let t of this.wilds.values())if(t.s<Se.ko&&oe(t.a.x,t.a.z,this.x,this.z)<12)return!0;return!1}busyNow(){return this.now()<this.busy}cdOf(t){let e=this.crew()[this.leadI];if(!e)return[0,1];let n=bi[de[e.sid].moves[t]];return[ze(0,(this.cds[e.uid+t]??0)-this.now())/1e3,ze(.1,n.cd)]}aim(t){let e=this.target?this.wilds.get(this.target)?.a??(this.duel===this.target?this.people.get(this.duel)?.mon:null):null;if(e){let i=oe(e.x,e.z,this.x,this.z);if(i<18||this.locked)return{yaw:Fn(e.x-this.x,e.z-this.z),d:i}}let n=this.input;return na(n.x,n.y)>.2?{yaw:this.camYaw+Fn(-n.x,n.y),d:t?.r??4}:{yaw:this.input.device==="keys"?this.camYaw:this.yaw,d:t?.r??4}}attack(t){let e=this.crew()[this.leadI];if(!e||e.hp<=0)return;let n=this.now(),i=de[e.sid],s=bi[i.moves[t]];if(t===2&&e.lv<4)return this.hint(`${s.name} unlocks at level 4`);if(t===3&&this.hype<100)return;if(n<this.busy||(this.cds[e.uid+t]??0)>n){this.buf={i:t,until:n+260};return}let a=this.aim(s),o=ie(a.d,1,s.r);this.yaw=a.yaw,this.cds[e.uid+t]=n+s.cd*1e3;let l=s.wind*1e3;this.busy=n+l+(t===0?70:140),this.send({t:"atk",i:t,yaw:a.yaw,x:this.x,z:this.z,d:s.shape==="zone"||s.shape==="leap"?o:s.r}),this.sx=this.x,this.sz=this.z;let c=this.my?.mon;if(c){c.yaw=a.yaw;let h=s.wind+.38;c.play(s.shape,h,s.wind/h)}if(this.my?.body.play("shout",.55),this.audio.voice(e.sid,this.x,this.z,"wind"),s.shape==="dash"||s.shape==="leap"){let h=s.shape==="leap"?o:s.r,d=this.x+Pe(a.yaw)*h,u=this.z+He(a.yaw)*h;this.dash={x:this.x,z:this.z,tx:d,tz:u,at:this.time+s.wind-(s.shape==="leap"?s.wind*.7:0),end:this.time+s.wind+(s.shape==="leap"?0:.16),up:s.shape==="leap"?1:0}}}roll(){let t=this.now();if(t-this.rollAt<640)return;this.rollAt=t;let e=this.input;this.rollYaw=na(e.x,e.y)>.2?this.camYaw+Fn(-e.x,e.y):this.yaw+Ss,this.dash=null,this.busy=Xn(this.busy,t+80),this.send({t:"roll",yaw:this.rollYaw}),this.my?.mon?.play("roll",.42),this.audio.sfx("roll",.7),this.fx.dust(this.x,this.y,this.z,5)}callOut(t){let e=this.jam,n=3e4/e.bpm;for(this.kick*=.86;e.played<e.pat.length&&t>=e.callAt+e.played*n;){let i=e.pat[e.played++];if(i===".")continue;this.audio.sfx(i==="d"?"low":"high",.9),this.kick=1;let s=this.wilds.get(e.w);s?(s.a.play("hop",.24,.3),this.fx.ring(s.a.x,s.a.y+s.a.h*.5,s.a.z,1.1+s.a.h*.5,i==="d"?15217517:16756782,.3)):this.fx.ring(24,17,-130,8,i==="d"?15217517:16756782,.5)}}drum(t){let e=this.jam,n=this.now();if(!e)return;this.audio.sfx(t==="d"?"low":"high"),this.my?.body.play(t==="d"?"low":"high",.25);let i=this.my?.body;i&&this.fx.ring(i.x+Pe(i.yaw)*.55,i.y+.5,i.z+He(i.yaw)*.55,.6,t==="d"?15217517:16756782,.25),this.input.buzz(30,.4),n>e.respAt-400&&n<e.endAt+400&&(e.hits.push({k:t,at:n,me:!0}),this.send({t:"jh",k:t,at:n}))}pick(){if(this.duel)return this.duel;let t=0,e=1e9;for(let n of this.wilds.values()){if(n.s===Se.ko||n.s===Se.leave||n.s===Se.jam||n.a.gone)continue;let i=oe(n.a.x,n.a.z,this.x,this.z);if(i>17)continue;let s=Es(ns(this.camYaw,Fn(n.a.x-this.x,n.a.z-this.z))),a=i+s*4.5+(n.s===Se.mellow?9:0)-(n.s===Se.wind||n.s===Se.chase?3:0)-(n.id===this.target?2:0);a<e&&(e=a,t=n.id)}return t}tick(t){t=Xn(t,.1),this.time+=t,this.input.tick(t);let e=this.ui.blocked(),n=this.input,i=this.now(),s=this.my;this.stop=ze(0,this.stop-t);let a=this.stop>0?t*.06:t;if(!this.ready||!s){this.fx.tick(t);return}if(this.camYaw-=n.lookX*n.sens,this.camPitch=ie(this.camPitch+n.lookY*n.sens*(n.invert?-1:1),-.35,1.25),n.lookX=n.lookY=0,n.zoom&&(this.camDist=ie(this.camDist+n.zoom*.7,2.6,11),n.zoom=0),this.mode&&(n.held.has("hit")&&!e&&i>this.busy&&this.attack(0),this.buf)){if(i>this.buf.until)this.buf=null;else if(i>=this.busy){let c=this.buf.i;this.buf=null,this.attack(c)}}if(!this.locked)this.target=this.mode?this.pick():0;else{let c=this.wilds.get(this.target);this.duel!==this.target&&(!c||c.a.gone||c.s===Se.ko||oe(c.a.x,c.a.z,this.x,this.z)>26)&&(this.target=this.pick(),this.target||(this.locked=!1))}this.jam?this.callOut(i):this.kick*=Eh(-t*7),this.walk(t,e,s),this.peopleTick(t,a,i),this.wildTick(t,a,i),this.folkTick(t,a),this.bedTick(i),this.ambient(t,i),this.prompt=e||this.jam?null:this.find(),this.camera(t,s);let o=this.fixT??mf(i),l=this.fixRain??gf(i);this.morning>0&&(!this.me.made||!this.me.done.includes("m1")?this.morning=1:this.morning=ze(0,this.morning-t/26),o=(.335+((o<.33?o+1:o)-.335)*(1-this.morning)**2)%1,l*=1-this.morning),this.hour=o,this.isle.inside=Fh(this.x,this.z),this.isle.beat=this.audio.beat,Qm.set(this.x,this.y,this.z),Tt.push.value.set(this.x,this.z,0,this.air?0:1),this.isle.update(this.cam,Qm,t,o,l),this.fx.tick(a),this.audio.scene(this,o,l,t),this.ui.frame(t)}walk(t,e,n){let i=this.input,s=this.now(),a=this.mode?this.crew()[this.leadI]:null,o=n.eff?.id,l=e||this.jam||this.photo?0:i.x,c=e||this.jam||this.photo?0:i.y,h=na(l,c),d=i.run,u=a?de[a.sid].spd*1.42:d?t0.run:t0.walk;n.st&2&&(u*=.78),n.st&4&&(u*=.3),n.st&16&&(u*=1.18),this.y<-.25&&!a&&(u*=.72);let f=a?de[a.sid].r*.7:.36,p=0,x=0;if(this.mode&&s-this.rollAt<340){let T=u*2.05*t;p=Pe(this.rollYaw)*T,x=He(this.rollYaw)*T,this.yaw=this.rollYaw}else if(this.dash){let T=this.dash;if(this.time>=T.at){let C=oe(T.x,T.z,T.tx,T.tz),I=Xn(C,C*t/ze(.02,T.end-T.at)),P=oe(this.x,this.z,T.tx,T.tz);if(P>.15&&this.time<T.end+.12){let N=Fn(T.tx-this.x,T.tz-this.z),F=Xn(I,P);p=Pe(N)*F,x=He(N)*F}else this.dash=null}}else if(h>.12&&!(this.mode&&s<this.busy)){let T=this.camYaw+Fn(-l,c);p=Pe(T)*u*Xn(1,h)*t,x=He(T)*u*Xn(1,h)*t,this.yaw+=ns(this.yaw,T)*(1-Eh(-t*14))}if(p||x){let T=na(p,x),C=ze(1,Math.ceil(T/.35));for(let I=0;I<C;I++){let P=zo(this.x,this.z,this.y,p/C,x/C,f);this.x=P[0],this.z=P[1]}}let m=An(this.x,this.z,this.y+.25),E=Ns(this.x,this.z)==="river"||m<0;if(this.air){let T=o==="float"?this.vy>0?7:2.6:17;this.vy-=T*t,this.y+=this.vy*t,this.y<=m&&this.vy<=0&&(this.y=m,this.air=!1,this.vy<-3&&(this.fx.dust(this.x,this.y,this.z,4,.18),this.audio.sfx("land",Xn(1,-this.vy/10)),n.body.play("use",.18)),this.vy=0)}else m<this.y-.7?(this.air=!0,this.vy=0):this.y+=(m-this.y)*(1-Eh(-t*22));let w=this.mode&&n.mon?n.mon:n.body,y=this.mode?n.body:n.mon;if(w.x=this.x,w.z=this.z,w.y=this.y,w.yaw=o==="moonwalk"&&!this.mode&&h>.1?this.yaw+Ss:this.yaw,w.anim&&(w.anim.air=this.air?1:0),this.dash?.up&&this.time>=this.dash.at){let T=this.dash,C=ie((this.time-T.at)/ze(.05,T.end-T.at),0,1);w.y=this.y+Pe(C*Ss)*1.5}if(y){let T=this.mode?4.2:1.5+(n.sid?de[n.sid].r:.5),C=this.jam?this.wilds.get(this.jam.w)?.a:null;if(C){let I=Fn(C.x-this.x,C.z-this.z);y.follow(this.x-Pe(I-.5)*1.9,this.z-He(I-.5)*1.9,this.y,.3,t,.36)}else{let I=this.camYaw,P=this.mode?2.9:1.15+de[n.sid].r*.9,N=this.mode?-.9:-.15,F=this.x+He(I)*P+Pe(I)*N,z=this.z-Pe(I)*P+He(I)*N;y.follow(F,z,this.y,w.sp>.6?.35:.9,t,this.mode?.36:de[n.sid]?.r*.6)}this.mode&&y.sp<.3&&(y.yaw=Fn(this.x-y.x,this.z-y.z))}let b=(this.air?4:0)|(d&&h>.3&&!this.mode?8:0),_=na(this.x-this.sx,this.z-this.sz)>.03||Es(this.y-this.sy)>.05||b!==this.sf;s-this.sent>(_?80:900)&&(this.sent=s,this.sx=this.x,this.sz=this.z,this.sy=this.y,this.sf=b,this.send({t:"mv",x:+this.x.toFixed(2),y:+this.y.toFixed(2),z:+this.z.toFixed(2),yaw:+this.yaw.toFixed(2),f:b})),n.em&&h>.25&&(n.em="");let v=w.sp;if(n.stepT-=v*t,v>1&&n.stepT<0&&!this.air){n.stepT=this.mode?1.1:d?1.75:1.15;let T=this.y<.06&&bt(this.x,this.z)<.06;this.audio.foot(T?"wet":this.y>bt(this.x,this.z)+.15?"wood":bt(this.x,this.z)<2.3&&this.z>110?"sand":"grass",d||this.mode?1:.6),T?this.fx.burst(4,{k:re.drop,x:this.x,y:.1,z:this.z,c:14678260,c2:16777215,s:.1,d:.4,g:9},1.6,2.6):(d||this.mode)&&this.fx.dust(this.x,this.y,this.z,1,.14),o==="parade"&&(this.audio.sfx(Ut()<.5?"low":"high",.5),this.fx.ring(this.x,this.y+.1,this.z,1,15217517,.3))}let S=Do.find(T=>oe(this.x,this.z,T.x,T.z)<T.r)?.name??"";S!==this.place&&(this.place=S,S&&this.time-this.lastPlace>2&&(this.lastPlace=this.time,this.ui.open("place",S))),this.swim,this.lastHurt}peopleTick(t,e,n){let i={n:0,x:0,y:0,z:0,yaw:0},s=this.cam.position;for(let a of this.people.values()){let o=a.id===this.id;if(!o&&this.at(a.snaps,n-130,i)){let u=a.mode&&a.mon?a.mon:a.body,f=a.mode?a.body:a.mon;u.x=i.x,u.y=i.y,u.z=i.z,u.yaw=a.eff?.id==="moonwalk"&&!a.mode?i.yaw+Ss:i.yaw,u.anim&&(u.anim.air=a.fl&4?1:0),f&&(f.follow(i.x,i.z,i.y,a.mode?4.2:1.5+(de[a.sid]?.r??.5),t),a.mode&&f.sp<.3&&(f.yaw=Fn(i.x-f.x,i.z-f.z)))}let l=a.body,c=l.anim,h=a.eff?.id,d=o&&this.jam;if(c.emote=a.em,c.high+=((a.eff?1:0)-c.high)*Xn(1,t*2),c.pose=d?"drum":"",l.mood=a.eff?"stoned":a.em==="laugh"||o&&this.jam?"happy":"calm",l.head+=((h==="bighead"?2.3:1)-l.head)*Xn(1,t*5),l.scale+=((h==="tiny"?.42:1)-l.scale)*Xn(1,t*5),a.mon&&(a.mon.scale+=((h==="tiny"?.5:1)-a.mon.scale)*Xn(1,t*5)),l.glow=h==="glow"?.28+.08*Pe(this.time*2):0,l.fade=o&&this.cam.position.distanceTo(Le.set(l.x,l.y+1.3,l.z))<1.1?.25:1,l.hidden=o&&!!this.talking,o&&a.mon&&(a.mon.hidden=!!this.talking),a.eff&&(a.puffT-=t,a.puffT<0)){a.puffT=h==="cloud"?.3:.8+Ut(),l.bone("head",Le);let u=he[a.eff.h];h==="cloud"?this.fx.add({k:re.puff,x:Le.x+(Ut()-.5)*.6,y:Le.y+.75,z:Le.z+(Ut()-.5)*.4,s:.2,s1:.36,d:1.3,c:14212336,c2:10133708,vy:.05}):h==="sparkle"?this.fx.burst(3,{k:re.spark,x:Le.x,y:Le.y-.3,z:Le.z,c:16769658,c2:16777215,s:.14,d:.8},.9,1):this.fx.smoke(Le.x+Pe(l.yaw)*.18,Le.y+.02,Le.z+He(l.yaw)*.18,1,ws(u.bud),ws(u.leaf,.35),.09)}if(a.cig&&(a.cig.visible=!!a.eff&&!a.mode&&!d),a.st&1&&Ut()<t*8&&a.mon&&this.fx.add({k:re.flame,x:a.mon.x+(Ut()-.5)*.6,y:a.mon.y+a.mon.h*Ut(),z:a.mon.z+(Ut()-.5)*.6,s:.2,s1:.1,d:.4,vy:1,r:0,vr:0,c:16742958}),a.mon){let u=a.mon,f=a.hp;u.mood=u.mood==="hurt"&&u.flash>0?"hurt":a.eff?"stoned":a.mode?f<.25?"hurt":"angry":f<.3?"sleepy":"calm",u.tick(t,e,s)}if(a.sayT=ze(0,a.sayT-t),c.talk=a.sayT>2.5,l.tick(t,e,s),d){let u=this.wilds.get(this.jam.w);u&&(l.yaw=this.yaw=Fn(u.a.x-l.x,u.a.z-l.z)),a.buck??=Jm(),a.buck.parent||this.isle.scene.add(a.buck),a.buck.position.set(l.x+Pe(l.yaw)*.5,l.y,l.z+He(l.yaw)*.5)}else a.buck&&(a.buck.removeFromParent(),a.buck=null)}}wildTick(t,e,n){let i={n:0,x:0,y:0,z:0,yaw:0},s=this.cam.position;for(let a of this.wilds.values()){let o=a.a;if(a.out>0&&(a.out-=t,a.out<=0)){o.dispose(),this.wilds.delete(a.id);continue}if(a.dash&&this.time<a.dash.end){let d=ie((this.time-a.dash.at)/(a.dash.end-a.dash.at),0,1);o.x=hn(a.dash.x,a.dash.tx,d),o.z=hn(a.dash.z,a.dash.tz,d),o.y=An(o.x,o.z)}else a.dash&&this.time<a.dash.end+.2||(a.dash=null,this.at(a.snaps,n-130,i)&&(o.x=i.x,o.y+=(i.y-o.y)*Xn(1,t*14),o.z=i.z,o.yaw=i.yaw));let l=o.anim,c=a.s===Se.mellow||a.s===Se.jam;l&&(l.mellow=c,l.beat=a.s===Se.jam?this.kick:a.sid==="selector"||a.sid==="woofowl"?this.audio.beat:0),o.drop=a.s===Se.ko?1:0,a.s===Se.leave&&!o.gone&&a.out<=0&&(o.scale=ze(.2,o.scale-t*.5)),o.mood=o.flash>.25?"hurt":a.s===Se.ko?"ko":a.st&8?"dizzy":c?"stoned":a.s===Se.leave?"happy":a.s>=Se.alert&&a.s<=Se.act||a.rage?"angry":de[a.sid]?.mood==="still"?"sleepy":"calm",o.lookAt=oe(o.x,o.z,this.x,this.z)<9&&a.s<Se.ko?jm.set(this.x,this.y+1,this.z).clone():null,a.st&1&&Ut()<t*9&&this.fx.add({k:re.flame,x:o.x+(Ut()-.5)*o.h*.5,y:o.y+o.lift+o.h*Ut(),z:o.z+(Ut()-.5)*o.h*.5,s:.22,s1:.1,d:.4,vy:1.2,r:0,vr:0,c:16742958}),a.st&2&&Ut()<t*7&&this.fx.add({k:re.drop,x:o.x+(Ut()-.5)*o.h*.5,y:o.y+o.h*.8,z:o.z+(Ut()-.5)*o.h*.5,s:.1,d:.5,g:6,c:5230824,r:0,vr:0}),a.st&4&&Ut()<t*5&&this.fx.add({k:re.leaf,x:o.x+(Ut()-.5)*o.h*.7,y:o.y+.2,z:o.z+(Ut()-.5)*o.h*.7,s:.2,d:.7,vy:.5,c:5221951,c2:8832324}),a.rage&&Ut()<t*3&&this.fx.smoke(o.x,o.y+o.h,o.z,1,15331822,12179663,.14),c&&Ut()<t*2.2&&this.fx.smoke(o.x,o.y+o.lift+o.h*.9,o.z,1,14676680,10339466,.14);let h=o.rig?.meta;h?.smoke&&Ut()<t*2.4&&(o.bone("head",Le),this.fx.smoke(Le.x,Le.y+o.h*.3,Le.z,1,15789288,12169420,.1)),h?.steam&&Ut()<t*2&&this.fx.smoke(o.x,o.y+o.h*1.02,o.z,1,16777215,14212336,.12),a.carry&&Ut()<t*6&&this.fx.add({k:re.leaf,x:o.x,y:o.y+o.h,z:o.z,s:.22,d:.6,vy:.6,c:6142790,c2:10933834}),o.tick(t,(a.id===this.target||e===t,e),s)}}folkTick(t,e){let n=this.cam.position,i=!1;for(let s of this.folk){let a=s.n,o=oe(a.x,a.z,this.x,this.z);if(!s.a)if(o<75&&!i){i=!0,s.a=wh(this.isle.scene,{...G1(),...a.look},a.id==="silas"?["drum"]:a.id==="ionie"?["bucket"]:a.id==="neon"?["joint"]:a.pose==="rake"?["rake"]:a.id==="makeda"?["ladle"]:a.id==="boothe"?["clip"]:[],this.lo);let u=An(a.x,a.z);s.a.place(a.x,u,a.z,a.yaw)}else continue;if(o>95){s.a.dispose(),s.a=null;continue}let l=s.a,c=o<6.5,h=l.anim;h.pose=s.busy&&a.pose!=="sit"&&a.pose!=="drum"||a.pose==="stand"?"":a.pose??"",(a.pose==="sit"||a.pose==="drum")&&(h.seat=.45);let d=a.pose==="sit"||a.pose==="drum"||a.pose==="desk";l.yaw=s.busy||c&&!d?Fn(this.x-a.x,this.z-a.z):a.yaw,l.lookAt=c?new D(this.x,this.y+1.45,this.z):null,h.talk=s.busy&&this.talkOpen||s.sayT>1.2,l.mood=h.talk?"talk":a.id==="neon"||a.id==="silas"||a.id==="glenroy"||a.id==="tobias"?"stoned":"calm",s.sayT=ze(0,s.sayT-t),s.next-=t,!this.talking&&o<11&&s.next<0&&(s.next=16+Ut()*22,s.say=a.barks[Ut()*a.barks.length|0],s.sayT=2.5+s.say.length*.045,this.audio.babble(a.voice,s.say,a.x,a.z)),(a.id==="neon"||a.id==="silas"||a.id==="judah")&&!s.busy&&Ut()<t*.5&&(l.bone("head",Le),this.fx.smoke(Le.x+Pe(l.yaw)*.2,Le.y,Le.z+He(l.yaw)*.2,2,16052458,12169420,.09)),l.tick(t,e,n)}}talkOpen=!1;bedTick(t){let e=this.me.plots,n=oe(this.x,this.z,Ge[1].x,Ge[1].z)<90;if(this.bedG.visible=n,!!n)for(let i=0;i<8;i++){let s=this.beds[i],a=e[i],o=a&&he[a.h];if(!a||!o){s.k&&(s.g.clear(),s.k="");continue}let l=ua(a,t,o.mins),c=l>=1?4:1+Math.floor(l*3),h=a.h+c;if(h!==s.k){s.g.clear();let f=this.isle.flora.herb(a.h,c).hi,p=new te(f,this.isle.flora.herbMat),x=new te(f,this.isle.flora.herbInk);p.castShadow=!0,s.g.add(p,x),s.k&&this.fx.burst(5,{k:re.leaf,x:Ge[i].x,y:s.g.position.y+.6,z:Ge[i].z,s:.15,c:o.leaf,c2:o.bud,d:.8},1.2,1.6),s.k=h}let d=c===4?1:l*3%1,u=1.15*(.78+.22*d)*(1+.02*Pe(this.time*2+i));s.g.scale.set(u,u*(ha(a,t)<o.wet[0]-15?.86:1),u),a.pest&&Ut()<.05&&this.fx.add({k:re.spark,x:Ge[i].x+(Ut()-.5),y:s.g.position.y+.4+Ut()*.5,z:Ge[i].z+(Ut()-.5),s:.1,d:.3,c:9383770}),l>=1&&Ut()<.02&&this.fx.add({k:re.spark,x:Ge[i].x+(Ut()-.5)*.8,y:s.g.position.y+.6+Ut()*.7,z:Ge[i].z+(Ut()-.5)*.8,s:.16,d:.7,c:o.bud,vy:.5})}}ambient(t,e){if(this.emit-=t,this.emit>0)return;this.emit=.12;let n=this.isle.sky.night,i=(s,a,o)=>oe(s,a,this.x,this.z)<o;for(let s of gr)if((s.k==="firepit"||s.k==="pot")&&i(s.x,s.z,50)){let a=bt(s.x,s.z);this.fx.add({k:re.flame,x:s.x+(Ut()-.5)*.3,y:a+.5,z:s.z+(Ut()-.5)*.3,s:.26,s1:.12,d:.45,vy:1.4,r:0,vr:0,c:Ut()<.5?16742958:16756782}),Ut()<.2&&this.fx.smoke(s.x,a+1,s.z,1,14209244,10129584,.14)}if(i($n.x,$n.z+6,80))for(let s=0;s<2;s++)this.fx.add({k:re.puff,x:$n.x+(Ut()-.5)*7,y:$n.foot+.3,z:$n.z+6.5+Ut()*2,vx:(Ut()-.5)*1.5,vy:.8,vz:1,s:.4,s1:1.1,d:1.2,c:16777215,c2:13167852,a:.9});if(Ut()<.1&&this.fx.add({k:re.puff,x:-60+(Ut()-.5)*50,y:262,z:-560,vx:2,vy:5,s:14,s1:42,d:9,dr:.1,c:16774378,c2:14203080}),n>.6&&Ut()<.55){let s=Ut()*6.28,a=4+Ut()*16,o=this.x+He(s)*a,l=this.z+Pe(s)*a,c=bt(o,l);c>2&&this.fx.add({k:re.spark,x:o,y:c+.4+Ut()*1.6,z:l,vx:(Ut()-.5)*.5,vz:(Ut()-.5)*.5,vy:.1,s:.03,s1:.09,d:2,dr:.2,c:14221162})}else if(n<.3&&Ut()<.12){let s=Ut()*6.28,a=3+Ut()*14,o=this.x+He(s)*a,l=this.z+Pe(s)*a,c=bt(o,l);c>2&&this.fx.add({k:re.leaf,x:o,y:c+3+Ut()*2,z:l,vx:.8,vz:.3,vy:-.5,s:.09,d:4,dr:.1,g:.15,c:8832324,c2:10933834})}if(this.audio.beat>.7&&i(kn.x,kn.z,40))for(let s of gr)s.k==="speaker"&&Ut()<.5&&this.fx.ring(s.x+Pe(s.yaw)*1,bt(s.x,s.z)+1.2,s.z+He(s.yaw)*1,1.6,16756782,.4);for(let s=this.aromas.length-1;s>=0;s--){let a=this.aromas[s];if(e>a.until){this.aromas.splice(s,1);continue}if(i(a.x,a.z,70)){let o=he[a.h],l=oe(a.x,a.z,24,-130)<15;this.fx.add({k:re.puff,x:a.x+(Ut()-.5)*.2,y:bt(a.x,a.z)+.3,z:a.z+(Ut()-.5)*.2,vx:l?(Ut()-.5)*3:.4,vz:l?(Ut()-.5)*3:.1,vy:l?.05:1.1,s:.14,s1:.8,d:2.6,dr:.5,c:ws(o.bud),c2:ws(o.leaf,.35)})}}}find(){let t=[],e=(l,c,h)=>{l<c&&t.push([l/c,h])};if(this.talking)return null;for(let l of this.wilds.values()){let c=oe(l.a.x,l.a.z,this.x,this.z),h=de[l.sid].name,d={x:l.a.x,y:l.a.y+l.a.h,z:l.a.z};l.s===Se.mellow?e(c*.2,1.1,{k:"jam",text:`Jam with ${h}`,sub:this.me.flags.includes("bucket")?"Before it gets over it":"You need something to play",act:()=>this.send({t:"jam",w:l.id}),...d}):l.s===Se.jam&&!this.mode?e(c*.2,1.1,{k:"jam",text:"Join the jam",act:()=>this.send({t:"jam",w:l.id}),...d}):de[l.sid].mood==="trader"&&l.s<Se.mellow&&!this.mode&&Object.keys(this.me.items).some(u=>u.startsWith("bud:"))&&e(c,4,{k:"offer",text:`Make ${h} an offer`,act:()=>this.ui.open("offer",l.id),...d})}if(this.mode)return t.sort((l,c)=>l[0]-c[0]),t[0]?.[1]??null;for(let l of this.folk){let c=l.n,h=oe(c.x,c.z,this.x,this.z);e(h,c.pose==="desk"?3.9:3,{k:"talk",text:c.name,sub:c.role,id:c.id,act:()=>this.send({t:"talk",n:c.id}),x:c.x,y:An(c.x,c.z)+1.9,z:c.z})}let n=this.me.flags.includes("beds8")?8:this.me.flags.includes("beds")?4:0;for(let l=0;l<n;l++){let c=Ge[l],h=this.me.plots[l],d=oe(c.x,c.z,this.x,this.z);e(d,2.5,{k:"bed",id:l,text:h?he[h.h].name:"Empty bed",sub:h?ua(h,this.now(),he[h.h].mins)>=1?"Ready to cut":h.pest?"Something is eating it":"Look after it":"Plant something",act:()=>this.ui.open("bed",l),x:c.x,y:bt(c.x,c.z)+1.3,z:c.z})}for(let l of this.people.values())l.id!==this.id&&e(oe(l.body.x,l.body.z,this.x,this.z)+.8,3.2,{k:"player",id:l.id,text:l.n,sub:"Say something",act:()=>{this.send({t:"who",id:l.id})},x:l.body.x,y:l.body.y+2,z:l.body.z});let i=gr.find(l=>l.k==="notice");e(oe(i.x,i.z,this.x,this.z),2.6,{k:"board",text:"Notice board",sub:"Who is winning",act:()=>this.ui.open("board"),x:i.x,y:bt(i.x,i.z)+2.4,z:i.z});let s=Kn.find(l=>l.id==="longtable");Object.keys(this.me.best).length&&e(oe(s.x,s.z,this.x,this.z),4.4,{k:"table",text:"The Long Table",sub:"Put your best up",act:()=>this.ui.open("table"),x:s.x,y:bt(s.x,s.z)+1.5,z:s.z});let a=this.me.quests.m6,o=a&&un.m6.steps[a.s]?.kind;oe(this.x,this.z,24,-130)<12&&(o==="stones"?e(0,1,{k:"stones",text:"Answer the stones",act:()=>this.send({t:"stones"}),x:24,y:17.5,z:-130}):o==="burn"&&e(0,1,{k:"burn",text:"Light something for the ground",act:()=>this.ui.open("smoke","burn"),x:24,y:17.5,z:-130}));for(let l of of)this.my?.em||e(oe(l.x,l.z,this.x,this.z)+.9,2,{k:"sit",text:"Sit",act:()=>this.send({t:"emote",id:"sit"}),x:l.x,y:An(l.x,l.z)+1,z:l.z});return t.sort((l,c)=>l[0]-c[0]),t[0]?.[1]??null}camera(t,e){let n=this.mode&&e.mon?e.mon:e.body,i=Fh(this.x,this.z),s=this.cam,a=b=>1-Eh(-t*b),o=this.mode?.7+n.h*.55:1.45,l=this.camDist*(this.mode?1.28:1),c=this.camPitch,h=this.camYaw,d=this.x,u=this.z,f=this.y,p=this.target&&(this.locked||this.mode)?this.wilds.get(this.target)?.a??(this.duel?this.people.get(this.duel)?.mon:null):null;if(p&&this.locked){let b=Fn(p.x-this.x,p.z-this.z);this.camYaw+=ns(this.camYaw,b)*a(5);let _=oe(p.x,p.z,this.x,this.z);d=hn(d,p.x,.32),u=hn(u,p.z,.32),l=ze(l,_*.7+4.5)}if(p&&p.h*p.scale>2.4&&(l=ze(l,7+p.h*1.1),o+=p.h*.32,this.locked||(c=ie(c,.12,.5))),i&&(c=ze(c,.62),l=Xn(l,5.4)),this.mode&&!this.locked?c=ze(c,.3):this.mode&&(c=ze(c,.34)),this.jam){let b=this.wilds.get(this.jam.w);b?(h=Fn(b.a.x-this.x,b.a.z-this.z)+1.05,d=(this.x+b.a.x)/2,u=(this.z+b.a.z)/2,l=4.6+oe(b.a.x,b.a.z,this.x,this.z)*.55+b.a.h*.7,c=.24,o=.2+b.a.h*.15):(h=this.camYaw,l=11,c=.3)}else if(this.talking){let b=Fi[this.talking];h=Fn(b.x-this.x,b.z-this.z)+.55,d=b.x,u=b.z,f=An(b.x,b.z),o=b.pose==="sit"||b.pose==="drum"?.95:1.35,l=3.1,c=i?.22:.1}this.camAt.x+=(d-this.camAt.x)*a(18),this.camAt.z+=(u-this.camAt.z)*a(18),this.camAt.y+=(f-this.camAt.y)*a(9),this.camH+=(o-this.camH)*a(7),this.camAt.distanceToSquared(Le.set(d,f,u))>400&&this.camAt.set(d,f,u);let x=H1.set(-Pe(h)*He(c),Pe(c),-He(h)*He(c)),g=jm.copy(this.camAt);g.y+=this.camH;let m=this.jam?0:this.mode?.95:this.talking?-.55:.32;g.x+=-He(h)*m,g.z+=Pe(h)*m;let E=l;for(let b=.5;b<=l;b+=.3){let _=g.x+x.x*b,v=g.y+x.y*b,S=g.z+x.z*b;if(v<ze(bt(_,S),0)+.28||!i&&V1(_,v,S)){E=ze(.9,b-.35);break}}this.camL+=(E-this.camL)*a(E<this.camL?22:5);let w=Le.copy(g).addScaledVector(x,this.camL);if(this.look?(w.copy(this.look.from),g.copy(this.look.at),s.position.distanceToSquared(w)>300?(s.position.copy(w),this.aimAt.copy(g)):s.position.lerp(w,a(4)),this.wasCut=.6):this.talking||this.jam||this.wasCut>0?(s.position.lerp(w,a(6)),this.wasCut=this.talking||this.jam?.5:this.wasCut-t):s.position.copy(w),this.aimAt.lerp(g,this.wasCut>0||this.look?a(8):1),s.lookAt(this.aimAt),this.shake=ze(0,this.shake-t*2.2),this.shake>.01&&this.shakeOn){let b=this.shake**1.5*.35,_=this.time*47;s.position.x+=Pe(_)*b,s.position.y+=Pe(_*1.3+2)*b,s.rotateZ(Pe(_*1.7)*b*.12)}let y=(this.input.run&&!this.mode&&e.body.sp>6?55:50)+(this.stop>0?-2:0);this.fov+=(y-this.fov)*a(6),Es(s.fov-this.fov)>.02&&(s.fov=this.fov*(s.aspect<1?1.25:1),s.updateProjectionMatrix())}camL=5;wasCut=0;aimAt=new D;goal(t){let e=this.me?.quests[t],n=e?un[t].steps[e.s]:t==="m1"&&!this.me.done.length?un.m1.steps[0]:null;return n?n.who?Fi[n.who]:n.kind==="sell"?Kn.find(i=>i.id==="herbshop"):n.x!==void 0?{x:n.x,z:n.z}:t==="m3"?{x:-40,z:-20}:null:null}toScreen(t,e,n,i){return Le.set(t,e,n).project(this.cam),i.x=(Le.x*.5+.5)*innerWidth,i.y=(-Le.y*.5+.5)*innerHeight,i.on=Le.z<1&&Le.z>-1,i}void=la},ws=(r,t=.6)=>{let e=n=>Math.round((r>>n&255)*(1-t)+255*t);return e(16)<<16|e(8)<<8|e(0)},G1=()=>({body:0,skin:3,eyes:0,hair:"crop",hat:"none",top:"tee",legs:"long",shoes:"slides",face:"none",extra:"none",beard:"none",c:{hair:0,hat:3,top:12,legs:13,shoes:4,extra:3}});function V1(r,t,e){for(let n of Kn){let i=r-n.x,s=e-n.z;if(Es(i)>12||Es(s)>12)continue;let a=Pe(n.yaw),o=He(n.yaw),l=i*o-s*a,c=i*a+s*o;if(Es(l)<n.w/2+.5&&Es(c)<n.d/2+.4&&t<bt(n.x,n.z)+n.lift+n.h+1.6*(1-Es(c)/(n.d/2+.4))+.2)return n.kind!=="longtable"}return!1}var Ah=class{constructor(t){this.r=t;let e=new qs(16773848,2.6);e.position.set(-3,5,5),this.scene.add(new Ws(16777215,12165320,1.7),e),this.c2.width=this.c2.height=220}r;got=new Map;q=[];scene=new Bs;cam=new fn(24,1,.1,60);c2=document.createElement("canvas");busy=!1;flora=null;size(t){this.c2.width=this.c2.height=t,this.got.clear()}img(t,e=""){let n=new Image;n.alt="",n.draggable=!1,e&&(n.className=e);let i=this.got.get(t);if(i)n.src=i;else{let s=this.q.find(a=>a.k===t);s?s.to.push(a=>n.src=a):this.q.push({k:t,to:[a=>n.src=a]})}return n}tick(){if(this.busy||!this.q.length)return;let t=this.q.shift();this.busy=!0,this.take(t.k).then(e=>{this.got.set(t.k,e);for(let n of t.to)n(e)}).catch(()=>{}).finally(()=>this.busy=!1)}async take(t){let[e,n]=t.split("/"),i=new we,s=1,a=1,o=0,l=()=>{};if(e==="m"){let S=await Nd(n,!0),T=Zr(S,1.6);new ea(T).tick(.3,0,0),T.face instanceof _o&&(T.face.mood="calm",T.face.tick(.3,.4)),T.mats.body.userData.u.uFade.value=1,i.add(T.root),i.updateMatrixWorld(!0);let I=new Cn;T.root.traverse(P=>{P.isSkinnedMesh&&P.geometry.boundingBox===null&&P.geometry.computeBoundingBox(),P.isSkinnedMesh&&I.union(P.geometry.boundingBox)}),s=I.max.y-I.min.y,a=Math.max(I.max.x-I.min.x,(I.max.z-I.min.z)*.7),o=I.min.y,l=()=>T.dispose()}else{let S=this.flora.herb(n,4).hi;i.add(new te(S,this.flora.herbMat),new te(S,this.flora.herbInk)),S.computeBoundingBox();let T=S.boundingBox;s=T.max.y-T.min.y,a=T.max.x-T.min.x,o=T.min.y}i.rotation.y=.5,this.scene.add(i);let c=Math.max(s,a*.95)*.58,h=c/Math.tan(12*Math.PI/180)+a*.3,d=o+s/2;this.cam.position.set(0,d+c*.35,h),this.cam.lookAt(0,d,0);let u=this.r,f=new ct,p=Tt.night.value,x=Tt.wet.value,g=Tt.res.value.clone(),m=Tt.fogK.value,E=Tt.eye.value.clone();u.getSize(f);let w=u.getPixelRatio(),y=Math.min(this.c2.width,f.x,f.y),b=u.shadowMap.enabled;Tt.night.value=0,Tt.wet.value=0,Tt.fogK.value=0,Tt.eye.value.copy(this.cam.position),Tt.res.value.set(y*w,y*w),u.shadowMap.enabled=!1,u.setViewport(0,0,y,y),u.setScissor(0,0,y,y),u.setScissorTest(!0),u.setClearColor(0,0),u.clear(),u.render(this.scene,this.cam);let _=u.domElement.height,v=this.c2.getContext("2d");return v.clearRect(0,0,this.c2.width,this.c2.width),v.drawImage(u.domElement,0,_-y*w,y*w,y*w,0,0,this.c2.width,this.c2.width),u.setScissorTest(!1),u.setViewport(0,0,f.x,f.y),u.shadowMap.enabled=b,Tt.night.value=p,Tt.wet.value=x,Tt.res.value.copy(g),Tt.fogK.value=m,Tt.eye.value.copy(E),i.removeFromParent(),l(),this.c2.toDataURL("image/png")}};var Ts=[["journal","Journal"],["crew","Crew"],["bag","Bag"],["jobs","Jobs"],["map","Map"],["people","People"]],Rh=(r,t)=>Object.entries(r).filter(([e,n])=>n>0&&t(e));var ne=(r,t,e="",n=!1)=>M("button.cut.btn"+e,{onclick:t,disabled:n},r),W1=r=>M("span.money",null,"$"+r.g.me.coins.toLocaleString()),To=(r,t,e)=>{let n=M("div"),i=M("div.side2"),s=()=>{n.replaceChildren(...t().flat().filter(Boolean)),i.replaceChildren(...e().flat().filter(Boolean))};return s(),{body:M("div.body.two",null,n,i),draw:s}},si=r=>M("span.ic",{html:fa(r)}),e0=(r,t,e)=>de[t].moves.map((n,i)=>{let s=bi[n];return M("div.mv",{style:i===2&&e<4?{opacity:.5}:{}},M("span",{html:Bo(s.shape,s.el,i===3),style:{display:"contents"}}),M("b",null,s.name,i===2&&e<4?" (level 4)":""),M("small",null,s.blurb))}),q1=(r,t)=>M("span",null,r.el(de[t.sid].el),`, ${de[t.sid].cls}, level ${t.lv}`),s0={menu:r=>{let t=r.g.link.kind==="solo",e=(n,i)=>ne(n,()=>r.open(i));return{title:"RASTAMON",size:"small",color:"var(--pink)",body:M("div.body",null,M("div",{style:{display:"grid","grid-template-columns":"1fr 1fr",gap:".9em"}},M("button.cut.btn.go",{"data-first":1,onclick:()=>r.close(),style:{"grid-column":"1/-1"}},"Back to the island"),r.g.link.kind==="online"?null:M("button.cut.btn",{onclick:()=>r.open("coop"),style:{"grid-column":"1/-1"}},r.g.link.kind==="guest"?`Visiting ${r.g.link.whose}`:"Play with friends"),...Ts.map(([n,i])=>e(i,n)),e("Smoke","smoke"),e("Emotes","emotes"),ne("Take a picture",()=>{r.close(),r.photo(!0)}),e("Settings","settings"),e("Controls","help"),ne("Carry me home",()=>{r.close(),r.g.send({t:"home"})}),ne(t?"Save and leave":"Leave",()=>r.quit())),M("p",{style:{"margin-top":"1em",color:"var(--soft)"}},t?r.g.link.host?.state==="open"?"Your island is open to friends. Saved in this browser.":"Playing on your own. Saved in this browser.":r.g.link.kind==="guest"?`On ${r.g.link.whose}'s island, ${Math.round(r.g.link.ping)} ms away. Saved in this browser.`:`Playing online. ${Math.round(r.g.link.ping)} ms to the island. Saved to your account.`))}},settings:r=>{let t=r.set,e=(s,a)=>{t[s]=a,r.apply()},n=(s,a,o,l,c=.05)=>M("label.field",null,M("span",null,s),M("input",{type:"range",min:o,max:l,step:c,value:t[a],oninput:h=>e(a,+h.target.value)})),i=(s,a)=>M("label.field",null,M("span",null,s),M("input",{type:"checkbox",checked:t[a],onchange:o=>e(a,o.target.checked)}));return{title:"Settings",size:"small",back:()=>(r.open("menu"),!0),body:M("div.body",null,n("Music","music",0,1),n("Sounds","sfx",0,1),n("Island noises","amb",0,1),n("Camera speed","sens",.3,2.2),i("Upside-down camera","invert"),i("Screen shake","shake"),i("Controller rumble","rumble"),M("label.field",null,M("span",null,"Picture quality"),M("div.chips",null,[["auto","Automatic"],["low","Low"],["medium","Medium"],["high","High"]].map(([s,a])=>M("button.cut.btn.sm"+(t.quality===s?".on":""),{onclick:()=>{e("quality",s),r.open("settings")}},a)))),M("label.field",null,M("span",null,"Text size"),M("div.chips",null,[[.88,"Small"],[1,"Normal"],[1.18,"Large"]].map(([s,a])=>M("button.cut.btn.sm"+(t.text===s?".on":""),{onclick:()=>{e("text",s),r.open("settings")}},a)))))}},help:r=>{let t=r.input,e=vf,n=t.device==="pad"?2:t.device==="touch"?3:1;return{title:"Controls",size:"small",back:()=>(r.open("menu"),!0),body:M("div.body",null,e.map(i=>M("div.row",null,M("span.g",null,i[0]),M("span.p",null,i[n]))),M("div.acts",null,ne("Back",()=>r.open("menu"),".go")))}},journal:r=>{let t=r.g.me.journal,e=Object.values(t).filter(s=>s.caught).length,n=xr.find(s=>t[s.id]?.caught)?.id??xr[0].id,i=To(r,()=>[M("div.grid",null,xr.map(s=>{let a=t[s.id];return M("button.cell"+(a?.caught?"":".q")+(s.id===n?".on":""),{onclick:()=>{n=s.id,r.refresh()}},a?r.img("m/"+s.id):M("span.ic",{html:'<svg viewBox="0 0 48 48"><text x="24" y="36" text-anchor="middle" font-family="Shrikhand" font-size="34" fill="#2a143055">?</text></svg>'}),a?s.name:"Nothing yet",M("small",null,"No. "+s.num))}))],()=>{let s=de[n],a=t[n];if(!a)return[M("h3",null,"Not met yet"),M("div.sub",null,"No. "+s.num),M("p.lore",null,s.when?`People say you only see it ${s.when==="rain"?"in the rain":s.when==="night"?"at night":s.when==="dusk"?"at dusk":"by day"}.`:s.lure?`It follows its nose. Burn some ${he[s.lure].name}.`:s.where.length?"Somewhere on this island, and not telling.":"It grows out of something else.")];let o=a.caught>0;return[r.img("m/"+n,"hero"),M("h3",null,s.name),M("div.sub",null,r.el(s.el),`, ${s.cls}, `,r.rar(s.rarity)),M("p.lore",null,o?s.lore:"You have seen one. Jam with it and it will tell you about itself."),o?M("p",null,M("b",null,"Smokes: "),he[s.likes].name):null,M("p.tip",null,s.tip),s.evolve&&o?M("p",null,M("b",null,`Becomes ${t[s.evolve.to]?de[s.evolve.to].name:"something bigger"} at level ${s.evolve.level}`)):null,o?e0(r,n,9):null,o&&a.where?M("p",{style:{color:"var(--soft)","margin-top":".8em"}},`First one: ${a.where}. Joined you ${a.caught===1?"once":a.caught+" times"}.`):null]});return{title:"Journal",tabs:Ts,color:"var(--leaf)",head:M("span.money",null,`${e} of ${xr.length}`),...i}},crew:r=>{let t=r.g.crew()[0]?.uid??"",e=r.g.me,n=To(r,()=>{let i=e.crew,s=e.mons;if(!s.length)return[M("p.none",null,"Nobody has joined you yet. There is a man at the Ferry Office with a box.")];let a=o=>M("button.cell"+(o.uid===t?".on":""),{onclick:()=>{t=o.uid,r.refresh()}},r.img("m/"+o.sid),M("span.n",null,o.lv),o.nick||de[o.sid].name,M("div.bar"+(o.hp<.3?".low":""),{style:{height:".5em","margin-top":".25em"}},M("i",{style:{transform:`scaleX(${ie(o.hp,0,1)})`}})));return[M("div.sec",null,"With you"),M("div.grid",null,i.map(o=>s.find(l=>l.uid===o)).filter(Boolean).map(o=>a(o))),s.length>i.length?M("div.sec",null,"Resting in the yard"):null,M("div.grid",null,s.filter(o=>!i.includes(o.uid)).map(a))]},()=>{let i=e.mons.find(h=>h.uid===t);if(!i)return[];let s=de[i.sid],a=e.crew.includes(i.uid),o=e.crew.indexOf(i.uid),l=h=>r.g.send({t:"crew",crew:h}),c=M("input",{type:"text",maxLength:14,value:i.nick,placeholder:s.name,"aria-label":"Nickname"});return[r.img("m/"+i.sid,"hero"),M("h3",null,i.nick||s.name),M("div.sub",null,q1(r,i)),M("p",null,`${Math.ceil(Oh(s.hp,i.lv)*i.hp)} of ${Oh(s.hp,i.lv)} health`,i.lv<Bh?`, ${zh(i.lv)-i.xp} to next level`:""),M("div.bar",{style:{margin:".3em 0 .8em"}},M("i",{style:{transform:`scaleX(${i.lv<Bh?ie(i.xp/zh(i.lv),0,1):1})`,background:"var(--mango)"}})),M("p",null,M("b",null,"Smokes: "),he[s.likes].name),e0(r,i.sid,i.lv),M("div.field",null,M("span",{style:{"flex-basis":"5em"}},"Call it"),c,ne("Save",()=>r.g.send({t:"nick",uid:i.uid,n:c.value}),".sm")),M("div.acts",null,a&&o>0?ne("Put first",()=>l([i.uid,...e.crew.filter(h=>h!==i.uid)])):null,a?ne("Leave it here",()=>l(e.crew.filter(h=>h!==i.uid)),"",e.crew.length<2):ne(e.crew.length<3?"Bring it along":"Swap with last",()=>l([...e.crew.slice(0,2),i.uid]),".go"),ne("Let it go",()=>r.open("sure",{t:`Let ${i.nick||s.name} go?`,s:"It goes back to the island for good, and leaves you a seed to remember it by.",y:"Let it go",back:"crew",f:()=>r.g.send({t:"free",uid:i.uid})}),".no",e.mons.length<2))]});return{title:"Crew",tabs:Ts,color:"var(--pink)",...n}},bag:r=>{let t=()=>Object.entries(r.g.me.items).filter(([,s])=>s>0),e=t()[0]?.[0]??"",n=(s,a)=>{let o=t().filter(([l])=>l.startsWith(a)).sort();return o.length?[M("div.sec",null,s),M("div.grid",null,o.map(([l,c])=>M("button.cell"+(l===e?".on":""),{onclick:()=>{e=l,r.refresh()}},si(l),M("span.n",null,c),l.startsWith("bud")?[he[l.split(":")[1]].name,M("small",null,Yn[+l.split(":")[2]].name)]:yi(l).replace(" seed",""))))]:[]},i=To(r,()=>t().length?[...n("Ganja","bud:"),...n("Seeds","seed:"),...n("Everything else","i:")]:[M("p.none",null,"Empty. Not even lint.")],()=>{if(r.g.me.items[e]||(e=t()[0]?.[0]??""),!e)return[];let[s,a]=e.split(":"),o=M("span",{html:fa(e),style:{display:"block",width:"9em",margin:"0 auto .4em"}});if(s==="i"){let h=dr[a];return[o,M("h3",null,h.name),M("p.lore",null,h.what),M("div.acts",null,h.kind==="heal"||h.kind==="revive"||h.kind==="hype"?r.g.crew().filter(d=>h.kind==="hype"?d===r.g.crew()[r.g.leadI]:h.kind==="revive"?d.hp<=0:d.hp>0&&d.hp<1).map(d=>ne(`Give it to ${d.nick||de[d.sid].name}`,()=>r.g.send({t:"use",k:e,uid:d.uid}),".go")):null)]}let l=he[a],c=ur[l.effect];return[r.img("h/"+a,"hero"),M("h3",null,l.name),M("div.sub",null,r.rar(l.rarity),s==="bud"?`, ${Yn[+e.split(":")[2]].name}`:", seed"),M("p.lore",null,l.lore),M("p",null,M("i",null,l.note)),s==="bud"?[M("p.tip",null,l.what),M("p",null,M("b",null,"In a fight: "),c.fight),M("div.acts",null,ne("Smoke it",()=>{r.g.send({t:"puff",k:e}),r.close()},".go"),ne("Leave it burning",()=>{r.g.send({t:"aroma",k:e}),r.close()}))]:[M("p.tip",null,`Ready in ${l.mins} minutes. Likes its soil ${l.wet[0]} to ${l.wet[1]} wet.`),M("p",null,"Plant it in one of your beds on the Terraces.")]]});return{title:"Bag",tabs:Ts,color:"#b4602c",head:W1(r),...i}},jobs:r=>{let t=r.g.me,e=()=>Object.keys(t.quests).sort((s,a)=>+!!un[a].main-+!!un[s].main),n=r.tracked()||t.done[0]||"",i=To(r,()=>[e().length?null:M("p.none",null,"Nothing on. Somebody in the village will fix that."),M("div",null,e().map(s=>M("button.row",{onclick:()=>{n=s,r.refresh()}},M("span.ic",{html:li.goal,style:{opacity:r.tracked()===s?1:.15}}),M("span.g",null,M("b",null,un[s].title),M("small",null,Fi[un[s].giver].name+(un[s].main?", the big one":"")))))),t.done.length?M("div.sec",null,"Finished"):null,M("div",null,t.done.map(s=>M("button.row",{onclick:()=>{n=s,r.refresh()}},M("span.g",null,M("b",null,un[s]?.title??s)))))],()=>{let s=un[n],a=t.quests[n];return s?[M("h3",null,s.title),M("div.sub",null,"For "+Fi[s.giver].name),M("p.lore",null,s.blurb),s.steps.map((o,l)=>!a||l<=a.s?M("div.row",null,M("span.g",{style:!a||l<a.s?{"text-decoration":"line-through",color:"var(--soft)"}:{"font-weight":700}},o.text,a&&l===a.s&&(o.n??1)>1?` (${a.c} of ${o.n})`:"")):null),M("p",{style:{"margin-top":".8em"}},M("b",null,"Pays: "),`$${s.coins}`,(s.items??[]).map(([o,l])=>`, ${yi(o)} \xD7${l}`),s.cos?", something to wear":""),a?M("div.acts",null,ne(r.tracked()===n?"Following this":"Follow this",()=>{r.set.track=n,r.apply(),r.refresh()},".go",r.tracked()===n)):null]:[]});return{title:"Jobs",tabs:Ts,color:"#a23a6b",...i}},map:r=>{let t=M("canvas"),e=M("div.mapw",null,t),n=640,i=null,s=0,a=()=>{let l=document.createElement("canvas");l.width=l.height=n;let c=l.getContext("2d"),h=c.createImageData(n,n),d={sea:[63,179,184],beach:[246,220,160],village:[240,205,140],farm:[196,150,92],jungle:[58,138,74],grass:[142,200,82],rock:[190,160,150],river:[110,212,214],lagoon:[110,222,208]};for(let u=0;u<n;u+=2)for(let f=0;f<n;f+=2){let p=f-n/2,x=u-n/2,g=bt(p,x),m=p,E=x,w=m+(Dh(m*.05,E*.05,2)-.5)*46,y=E+(Dh(m*.05+50,E*.05,2)-.5)*46,b=g<0&&Ns(m,E)!=="river"?g>-1.6?"lagoon":"sea":["river","lagoon","beach"].includes(Ns(m,E))?Ns(m,E):bt(w,y)<2.3?"grass":Ns(w,y),_=d[b]??d.grass,v=g>0&&(bt(m+3,E)<0||bt(m-3,E)<0||bt(m,E+3)<0||bt(m,E-3)<0),S=g>6&&Math.floor(g/6)!==Math.floor(bt(m+2,E+2)/6)?.82:1;for(let T=0;T<2;T++)for(let C=0;C<2;C++){let I=((u+T)*n+f+C)*4;h.data[I]=v?42:_[0]*S,h.data[I+1]=v?20:_[1]*S,h.data[I+2]=v?48:_[2]*S,h.data[I+3]=255}}c.putImageData(h,0,0);{let u=(x,g,m)=>{c.beginPath(),c.arc(x,g,m,0,7)},f=Dn(5),p=[];for(let x=0;x<60;x++)p.push([f()*34-6,f()*n,20+f()*18],[f()*n,f()*30-4,20+f()*18]);for(let[x,g]of[[3,"#2a1430"],[0,"#fff3d6"]]){c.fillStyle=g;for(let[m,E,w]of p)u(m,E,w+x),c.fill()}}c.translate(n/2,n/2),c.lineCap=c.lineJoin="round";for(let[u,f]of[[6,"#2a143055"],[3.4,"#f6dca0"]]){c.lineWidth=u,c.strokeStyle=f;for(let p of af)c.beginPath(),p.forEach((x,g)=>g?c.lineTo(x[0],x[1]):c.moveTo(x[0],x[1])),c.stroke()}for(let u of Kn)c.save(),c.translate(u.x,u.z),c.rotate(-u.yaw),c.fillStyle=da(u.roof),c.strokeStyle="#2a1430",c.lineWidth=1.6,c.fillRect(-u.w/2,-u.d/2,u.w,u.d),c.strokeRect(-u.w/2,-u.d/2,u.w,u.d),c.restore();return l},o=()=>{let l=e.getBoundingClientRect(),c=Math.min(2,devicePixelRatio);if(!l.width)return;t.width!==(l.width*c|0)&&(t.width=l.width*c|0,t.height=l.height*c|0),i??=a();let h=t.getContext("2d"),d=r.g,u=Math.min(t.width/560,t.height/430),f=t.width/2,p=t.height/2-0*u,x=(y,b)=>[f+y*u,p+(b-8)*u];h.fillStyle="#3fb3b8",h.fillRect(0,0,t.width,t.height),h.imageSmoothingEnabled=!0,h.drawImage(i,f-320*u,p-328*u,640*u,640*u);let g=(y,b,_,v,S="")=>{let[T,C]=x(y,b);h.beginPath(),h.arc(T,C,v*c,0,7),h.fillStyle=_,h.strokeStyle="#2a1430",h.lineWidth=2.5*c,h.fill(),h.stroke(),S&&m(S,T,C-v*c-5*c,13)},m=(y,b,_,v,S='"Alegreya Sans"',T="#fff3d6")=>{h.font=`${S==="Shrikhand"?400:800} ${v*c}px ${S}`,h.textAlign="center",h.lineWidth=5*c,h.strokeStyle="#2a1430",h.lineJoin="round",h.strokeText(y,b,_),h.fillStyle=T,h.fillText(y,b,_)};for(let y of Do){let[b,_]=x(y.x,y.z-(y.id==="village"?26:y.id==="jetty"?-14:0));m(y.name,b,_,15,"Shrikhand")}for(let y in d.me.quests){let b=d.goal(y);b&&g(b.x,b.z,y===r.tracked()?"#e8336d":"#b98",y===r.tracked()?8:5)}for(let[y,b,_]of d.mates)g(b,_,"#7ff0dd",6,d.party.find(v=>v.id===y)?.n);for(let y of r.online){let b=d.people.get(y.id);b&&!d.party.some(_=>_.id===y.id)&&g(b.body.x,b.body.z,"#a6e06a",6,y.n)}let[E,w]=x(d.x,d.z);h.save(),h.translate(E,w),h.rotate(-d.camYaw+Math.PI),h.beginPath(),h.moveTo(0,-13*c),h.lineTo(9*c,10*c),h.lineTo(0,5*c),h.lineTo(-9*c,10*c),h.closePath(),h.fillStyle="#ffb02e",h.strokeStyle="#2a1430",h.lineWidth=3*c,h.stroke(),h.fill(),h.restore()};return{title:"Map",tabs:Ts,color:"#1d7f8a",head:ne("Carry me home",()=>{r.close(),r.g.send({t:"home"})},".sm"),body:e,tick:l=>{s-=l,s<0&&(s=.12,o())}}},people:r=>{let t=r.g;if(t.link.kind==="solo"&&t.people.size<2)return{title:"People",tabs:Ts,color:"#5a4fa0",body:M("div.body",null,M("p",null,"Nobody here but you. Let a friend in and you can fight, trade, jam and smoke together."),M("div.acts",null,M("button.cut.btn.go",{"data-first":1,onclick:()=>r.open("coop")},"Play with friends")))};let e=M("div.body"),n=()=>{let i=t.me.friends,s=[...t.people.values()].filter(a=>a.id!==t.id);e.replaceChildren(M("div.sec",null,"Your party"),t.party.length?M("div",null,t.party.map(a=>M("div.row",null,M("span.g",null,M("b",null,a.n),a.id===t.id?" (you)":""))),ne("Leave the party",()=>t.send({t:"party",do:"leave"}),".sm")):M("p",null,"Nobody yet. Up to four of you share fights, jams and whatever is being passed round."),M("div.sec",null,"Nearby"),s.length?M("div",null,s.map(a=>M("div.row",null,M("span.g",null,M("b",null,a.n)),ne("Say hello",()=>t.send({t:"who",id:a.id}),".sm.go")))):M("p",null,"Nobody in sight."),M("div.sec",null,"Friends"),i.length?M("div",null,i.map(a=>{let o=r.online.find(l=>l.pid===a.pid);return M("div.row",null,M("span.g",null,M("b",null,a.name),M("small",null,o?"On the island, at "+o.where:"Not here")),o?ne("Go there",()=>{t.send({t:"friend",do:"visit",pid:a.pid}),r.close()},".sm.go"):null,o&&!t.party.some(l=>l.id===o.id)?ne("Invite",()=>t.send({t:"party",do:"invite",id:o.id}),".sm"):null,ne("Remove",()=>r.open("sure",{t:`Remove ${a.name}?`,s:"You can ask them again if you see them.",y:"Remove",back:"people",f:()=>t.send({t:"friend",do:"drop",pid:a.pid})}),".sm.no"))})):M("p",null,"Walk up to somebody and say hello."))};return n(),{title:"People",tabs:Ts,color:"#5a4fa0",body:e,draw:n}},coop:r=>{let t=r.g.link,e=t.host,n={title:"Play with friends",size:"small",color:"#5a4fa0"};if(!e)return{...n,title:t.whose??"A friend",body:M("div.body",null,M("p",null,`This is ${t.whose}'s island, so it lasts as long as they stay on it. Your creatures, money and ganja are yours, and they come home with you.`),M("div.acts",null,M("button.cut.btn.go",{"data-first":1,onclick:()=>r.close()},"Stay"),ne("Go home",()=>r.quit())))};let i=M("div.body"),s=M("input",{type:"text",maxLength:200,placeholder:"Their code","aria-label":"A friend's code",autocomplete:"off",autocapitalize:"none",spellcheck:!1,style:{padding:".4em .6em",border:"3px solid var(--ink)",background:"#fff",width:"9em","font-size":"max(16px,1em)"}}),a=()=>{let l=ma(s.value);if(l.length!==6){s.focus();return}e.changed=()=>{},t.close(),location.href="play.html?join="+l};s.onkeydown=l=>{l.key==="Enter"&&a()};let o=()=>{let l=new URL("play.html?join="+e.code,location.href).href,c=e.guests(),h=[];if(e.state==="open"){let d=ne("Copy invite link",async()=>{try{await navigator.clipboard.writeText(l),d.textContent="Copied"}catch{d.textContent=l}},".go");d.dataset.first="1",h.push(M("p",null,"Send a friend this code or the link. It works while you are on the island."),M("p.code",null,e.code.toUpperCase()),M("div.acts",null,d,ne("Close to visitors",()=>e.shut())),M("div.sec",null,"Here now"),c.length?M("div",null,c.map(u=>M("div.row",null,M("span.g",null,M("b",null,u.n)),ne("Send home",()=>e.remove(u.id),".sm.no")))):M("p",null,"Nobody yet. Room for three."))}else h.push(M("p",null,"Open your island and up to three friends can come over. They bring their own creatures and stash, and you can fight, trade, jam and pass it round."),e.why?M("p",{style:{color:"#a0241f","font-weight":700,"margin-top":".6em"}},e.why):null,M("div.acts",null,M("button.cut.btn.go",{"data-first":1,disabled:e.state==="opening",onclick:()=>{e.open()}},e.state==="opening"?"Opening it":"Open my island")),M("div.sec",null,"Or go to theirs"),M("div.acts",null,s,ne("Join",a)));i.replaceChildren(...h.filter(Boolean))};return e.changed=o,o(),{...n,body:i,draw:o,close:()=>{e.changed=()=>{}}}},sure:(r,t)=>({title:t.t,size:"small",color:"var(--red)",back:()=>{if(t.back)return r.open(t.back),!0},body:M("div.body",null,M("p.lore",null,t.s),M("div.acts",null,ne(t.y,()=>{t.f(),t.back?r.open(t.back):r.close()},".no"),M("button.cut.btn.go",{"data-first":1,onclick:()=>r.back()},"No, keep it")))}),smoke:(r,t)=>{let e=t==="burn",n=()=>Rh(r.g.me.items,o=>o.startsWith("bud:")).sort((o,l)=>he[l[0].split(":")[1]].value-he[o[0].split(":")[1]].value),i=n(),s=n()[0]?.[0]??"";if(!i.length)return r.note("You have nothing to smoke. Grow some, or look harder in your pockets."),null;let a=To(r,()=>[M("div.grid",null,n().map(([o,l])=>{let[,c,h]=o.split(":");return M("button.cell"+(o===s?".on":""),{onclick:()=>{s=o,r.refresh()}},si(o),M("span.n",null,l),he[c].name,M("small",null,Yn[+h].name))}))],()=>{if(r.g.me.items[s]||(s=n()[0]?.[0]??""),!s)return[];let o=he[s.split(":")[1]],l=[...r.g.people.values()].filter(d=>d.id!==r.g.id&&oe(d.body.x,d.body.z,r.g.x,r.g.z)<7).length,c=xr.filter(d=>d.lure===o.id&&r.g.me.journal[d.id]),h=r.g.crew().filter(d=>de[d.sid].likes===o.id);return[r.img("h/"+o.id,"hero"),M("h3",null,o.name),M("p.lore",null,M("i",null,o.note)),M("p.tip",null,o.what),M("p",null,M("b",null,"In a fight: "),ur[o.effect].fight),h.length?M("p",null,`${h.map(d=>d.nick||de[d.sid].name).join(" and ")} loves this one.`):null,l?M("p",null,"People near you get some too. That is the etiquette."):null,c.length?M("p",null,`Brings out ${c.map(d=>d.name).join(" and ")}.`):null,M("div.acts",null,e?ne("Light it for the ground",()=>{r.g.send({t:"aroma",k:s}),r.close(),r.burn()},".go"):[M("button.cut.btn.go",{onclick:()=>{r.g.send({t:"puff",k:s}),r.lastSmoke=s,r.close()}},"Smoke it"),ne("Leave it burning",()=>{r.g.send({t:"aroma",k:s}),r.close()})]),e?null:M("p",{style:{"margin-top":".8em",color:"var(--soft)"}},"Smoke it and your whole crew feels it. Leave it burning and things come to the smell.")]});return{title:e?"For the ground":"Smoke",color:"var(--leaf)",...a}},bed:(r,t)=>{let e=r.g,n=()=>e.me.plots[t],i=Ge[t];if(!n()){let F=()=>Rh(e.me.items,$=>$.startsWith("seed:")),z=F()[0]?.[0]??"",H=M("div.body"),B=()=>{if(n()){r.open("bed",t);return}let $=F();if(!$.length){H.replaceChildren(M("p.none",null,"You have no seeds. High Tide Herb Co. sells them, in the village."));return}let G=he[z.split(":")[1]];H.replaceChildren(M("div.grid",null,$.map(([j,at])=>M("button.cell"+(j===z?".on":""),{onclick:()=>{z=j,B()}},si(j),M("span.n",null,at),he[j.slice(5)].name))),M("p.tip",null,`${G.mins} minutes. Likes its soil ${G.wet[0]} to ${G.wet[1]} wet. ${G.what}`),M("div.acts",null,ne(`Plant ${G.name}`,()=>{e.send({t:"plant",i:t,h:G.id}),r.audio.sfx("plant"),e.my?.body.play("use",.5),e.fx.dust(i.x,bt(i.x,i.z)+.2,i.z,6,.2,10117700)},".go")))};return B(),{title:"Empty bed",size:"side",color:"var(--leaf)",body:H,draw:B}}let s=0,a=!1,o=0,l=[],c=!1,h=M("div.body"),d=M("div.w"),u=M("div.pt"),f=M("div.ok"),p=M("div.soil",null,d,f,u),x=M("p"),g=M("i",{style:{background:"var(--mango)"}}),m=M("div.bugs.hide"),E=M("button.cut.btn.go",{style:{"touch-action":"none",flex:"1 1 100%"}},"Hold to water"),w=ne("Hum to it",()=>e.send({t:"hum",i:t})),y=ne("Cut it",()=>{e.send({t:"pick",i:t}),e.my?.body.play("use",.6)},".go"),b=ne("Dig it up",()=>r.open("sure",{t:"Dig it up?",s:"Whatever is in there goes on the compost.",y:"Dig it up",f:()=>e.send({t:"dig",i:t})}),".no.sm"),_=he[n().h],v=()=>{let F=n();!F||a||(a=!0,s=ha(F,e.now()))},S=()=>{a&&(a=!1,e.send({t:"water",i:t,to:Math.round(s)}))};E.onpointerdown=F=>{F.preventDefault(),v()};let T=()=>S();addEventListener("pointerup",T),addEventListener("pointercancel",T);let C=F=>{(F.code==="Space"||F.code==="Enter"||F.code==="KeyE")&&document.activeElement===E&&v()},I=()=>S();addEventListener("keydown",C),addEventListener("keyup",I),E.onclick=()=>{},f.style.left=_.wet[0]+"%",f.style.width=_.wet[1]-_.wet[0]+"%",h.append(r.img("h/"+_.id,"hero"),M("p",null,M("i",null,_.note)),M("div.sec",null,"Growing"),M("div.bar",null,g),x,M("div.sec",null,"Soil"),p,m,M("div.acts",null,E,w,y,b));let P=()=>{l=[],m.replaceChildren(M("b",{style:{position:"absolute",left:".5em",top:".2em"}},"Get them off"));for(let F=0;F<4;F++){let z={el:M("button",{html:li.bug,"aria-label":"Flick it off",onclick:()=>{l=l.filter(H=>H!==z),z.el.remove(),r.audio.sfx("shoo"),e.fx.burst(3,{k:6,x:i.x,y:bt(i.x,i.z)+.8,z:i.z,s:.14,c:15217517,d:.4},2,2),l.length||e.send({t:"shoo",i:t})}}),x:20+Math.random()*60,y:30+Math.random()*45,vx:(Math.random()-.5)*50,vy:(Math.random()-.5)*46};l.push(z),m.append(z.el)}},N=F=>{let z=n(),H=e.now();if(!z){r.panel?.id==="bed"&&r.close();return}let B=ua(z,H,_.mins),$=a?s:ha(z,H);if(a){if(s=Math.min(100,s+F*42),o-=F,o<0){o=.14,r.audio.sfx("water",.6);for(let Ft=0;Ft<4;Ft++)e.fx.add({k:2,x:i.x+(Math.random()-.5)*.8,y:bt(i.x,i.z)+1.7,z:i.z+(Math.random()-.5)*.8,vy:-1,g:9,s:.1,d:.5,c:5230824,c2:16777215,r:0,vr:0})}let st=navigator.getGamepads?.().find(Ft=>Ft?.connected);r.input.device==="pad"&&st&&!st.buttons[0].pressed&&S(),s>=100&&S()}else{let st=navigator.getGamepads?.().find(Ft=>Ft?.connected);r.input.device==="pad"&&st?.buttons[0].pressed&&document.activeElement===E&&!c&&v(),c=!!st?.buttons[0].pressed}d.style.transform=`scaleX(${$/100})`,u.style.left=$+"%",g.style.transform=`scaleX(${B})`;let G=Math.max(0,_.mins*60*(1-B)),j=Math.round(e?X1(z,_.mins,H,_.wet):0),at=B>=1?`Ready. Looks about ${Yn.find(st=>j>=st.min).name}.`:`${Math.floor(G/60)}:${String(Math.floor(G%60)).padStart(2,"0")} to go. ${$<_.wet[0]?"Too dry.":$>_.wet[1]?"Too wet.":"Happy."}`;x.textContent!==at&&(x.textContent=at),y.disabled=B<1,E.disabled=B>=1,w.disabled=B>=1||z.hum>Math.floor(B*3),!!z.pest!=!m.classList.contains("hide")&&(m.classList.toggle("hide",!z.pest),z.pest&&P());for(let st of l)st.x+=st.vx*F,st.y+=st.vy*F,(st.x<8||st.x>92)&&(st.vx*=-1),(st.y<22||st.y>84)&&(st.vy*=-1),st.x=ie(st.x,8,92),st.y=ie(st.y,22,84),st.el.style.left=st.x+"%",st.el.style.top=st.y+"%"};return{title:_.name,size:"side",color:"var(--leaf)",body:h,tick:N,close:()=>{S(),removeEventListener("pointerup",T),removeEventListener("pointercancel",T),removeEventListener("keydown",C),removeEventListener("keyup",I)}}},harvest:(r,t)=>{let e=he[t.h];return{title:Yn[t.g].name,size:"small",color:"var(--leaf)",body:M("div.body",null,r.img("h/"+e.id,"hero"),M("h3",{style:{"font-size":"1.9em"}},e.name),M("div.sub",null,`Quality ${t.q}${t.rec?". Your best yet":""}. ${t.n} buds`),M("p.lore",null,e.lore),t.mut?M("p.tip",null,`And something new in the soil: a ${he[t.mut].name} seed. Nobody planted that.`):null,M("div.acts",null,M("button.cut.btn.go",{"data-first":1,onclick:()=>r.close()},"Pocket it"),ne("Smoke one now",()=>{r.close(),r.g.send({t:"puff",k:`bud:${t.h}:${t.g}`})})))}},offer:(r,t)=>{let e=r.g.wilds.get(t),n=Rh(r.g.me.items,i=>i.startsWith("bud:"));return!e||!n.length?null:{title:"Make it an offer",size:"small",color:"#b4602c",body:M("div.body",null,M("p.lore",null,"It is looking at your pockets, then at you, then at a small ledger."),M("div.grid",null,n.map(([i,s])=>M("button.cell",{onclick:()=>{r.g.send({t:"offer",w:t,k:i}),r.close()}},si(i),M("span.n",null,s),he[i.split(":")[1]].name,M("small",null,Yn[+i.split(":")[2]].name)))))}},herb:r=>{let t="sell",e=r.g,n=M("div.body"),i=M("span.money"),s=()=>{i.textContent="$"+e.me.coins.toLocaleString();let a=r.rep(),o=d=>r.shop.demand?.[d]??1,l=(d,u)=>Math.max(1,Math.round(he[d].value*Yn[u].mul*o(d))),h=[M("div.chips",null,[["sell","Sell"],["orders","Orders"],["seeds","Seeds"]].map(([d,u])=>M("button.cut.btn"+(t===d?".on":""),{onclick:()=>{t=d,s()}},u)),M("span",{style:{"margin-left":"auto","align-self":"center","font-weight":700}},`Grower level ${a.lv}, ${Math.round(a.need-a.into)} to go`))];if(t==="sell"){let d=Rh(e.me.items,u=>u.startsWith("bud:"));d.length||h.push(M("p.none",null,"Nothing to sell. The beds are up on the Terraces."));for(let[u,f]of d){let[,p,x]=u.split(":"),g=o(p);h.push(M("div.row",null,si(u),M("span.g",null,M("b",null,`${he[p].name} \xD7${f}`),M("small",null,`${Yn[+x].name}. ${g>1.05?"People are asking for it":g<.8?"The island has plenty":"Steady"}`)),M("span.p",null,"$"+l(p,+x)),ne("Sell one",()=>e.send({t:"sell",k:u,n:1}),".sm.go"),f>1?ne("All",()=>e.send({t:"sell",k:u,n:f}),".sm"):null))}}else if(t==="orders")(r.shop.orders??[]).forEach((u,f)=>{let p=r.shop.done?.includes(f),x=Yn.some((g,m)=>m<=u.g&&(e.me.items[`bud:${u.h}:${m}`]??0)>=u.n);h.push(M("div.row",null,si("bud:"+u.h+":0"),M("span.g",null,M("b",null,`${u.n} ${he[u.h].name}`),M("small",null,`${Yn[u.g].name} or better, all the same`)),M("span.p",null,"$"+u.pay),ne(p?"Done":"Hand over",()=>e.send({t:"order",i:f}),".sm.go",p||!x)))}),h.push(M("p",{style:{"margin-top":".8em",color:"var(--soft)"}},`New orders in ${Math.max(1,Math.ceil(((r.shop.next||0)-e.now())/6e4))} minutes. They pay nearly double.`));else for(let d of Is.filter(u=>u.level<99)){let u=d.level>a.lv,f=nf(d.id),p=e.me.items["seed:"+d.id]??0;h.push(M("div.row",{style:u?{opacity:.55}:{}},si("seed:"+d.id),M("span.g",null,M("b",null,d.name)," ",r.rar(d.rarity),M("small",null,u?`Grower level ${d.level}`:`${d.mins} min, sells from $${d.value}. ${ur[d.effect].fight}${p?` You have ${p}.`:""}`)),M("span.p",null,"$"+f),u?null:ne("Buy",()=>e.send({t:"buy",k:"seed:"+d.id,n:1}),".sm.go",e.me.coins<f)))}n.replaceChildren(...h)};return s(),{title:"High Tide Herb Co.",color:"var(--leaf)",head:i,body:n,draw:s}},cafe:r=>n0(r,"Patience Caf\xE9","#d9633f",["tamarind","buncheese","bushtea","coconutwater","gingerbeer"]),lounge:r=>n0(r,"The Low Tide Lounge","#6f5bb5",["gingerbeer","coconutwater","bushtea","tamarind"]),tailor:r=>i0(r,"shop"),look:(r,t)=>i0(r,t==="new"?"new":"own"),caught:(r,t)=>{let e=de[t.sid],n=M("input",{type:"text",maxLength:14,placeholder:e.name,"aria-label":"Nickname"}),i=()=>{n.value.trim()&&r.g.send({t:"nick",uid:t.uid,n:n.value.trim()}),r.close()};return{title:t.fresh?"New friend":"Another one",size:"small",color:"var(--pink)",back:()=>(i(),!0),body:M("div.body",null,r.img("m/"+t.sid,"hero"),M("h3",{style:{"font-size":"2em"}},e.name),M("div.sub",null,r.el(e.el),`, ${e.cls}, level ${t.lv}, `,r.rar(e.rarity)),M("p.lore",null,e.lore),M("div.field",null,M("span",{style:{"flex-basis":"5em"}},"Call it"),n),M("div.acts",null,M("button.cut.btn.go",{"data-first":1,onclick:i},"Welcome aboard")))}},emotes:r=>({title:"Emotes",size:"small",color:"#5a4fa0",body:M("div.body",null,M("div",{style:{display:"grid","grid-template-columns":"repeat(3,1fr)",gap:".9em"}},rf.map(t=>ne(t.name,()=>{r.g.send({t:"emote",id:t.id}),r.g.my&&(r.g.my.em=t.id),r.close()}))))}),who:(r,t)=>{let e=r.g,n=(s,a,o,l="")=>ne(s,()=>{e.send({t:a,do:o,id:t.id}),r.close()},l),i=e.me.friends.some(s=>s.pid===t.pid);return{title:t.n,size:"small",color:"#5a4fa0",body:M("div.body",null,M("p",null,`${t.journal} creatures in the journal. Grower level ${t.rep}. ${t.stats?.duels??0} duels won.`),M("div.grid",{style:{margin:".8em 0"}},t.crew.map(s=>M("div.cell",null,r.img("m/"+s.sid),M("span.n",null,s.lv),s.nick||de[s.sid].name))),t.best.length?M("p",null,M("b",null,"Best grown: "),t.best.map(([s,a])=>`${he[s].name}, ${a}`).join(". ")):null,M("div.acts",null,n("Invite to party","party","invite",".go"),i?null:n("Be friends","friend","add"),n("Trade","trade","ask"),n("Fight","duel","ask")))}},trade:r=>{let t=r.g;if(!r.trade)return null;let e={coins:0,items:{},mons:[]},n=()=>t.send({t:"trade",do:"set",offer:e}),i=(o,l)=>[M("div.row",null,M("b",null,"$"+o.coins)),...Object.entries(o.items).map(([c,h])=>M(l?"button.row":"div.row",{onclick:l?()=>{e.items[c]--,e.items[c]<=0&&delete e.items[c],n()}:null},si(c),M("span.g",null,yi(c)),M("span.p",null,"\xD7"+h))),...o.mons.map(c=>{let h=l?t.me.mons.find(d=>d.uid===c):c;return h?M(l?"button.row":"div.row",{onclick:l?()=>{e.mons=e.mons.filter(d=>d!==c),n()}:null},r.img("m/"+h.sid),M("span.g",null,h.nick||de[h.sid].name),M("span.p",null,"Lv "+h.lv)):null})],s=M("div.body"),a=()=>{let o=r.trade;if(!o)return;e=JSON.parse(JSON.stringify({coins:o.mine.coins,items:o.mine.items,mons:o.mine.mons}));let l=M("input",{type:"number",min:0,max:t.me.coins,value:e.coins,style:{width:"6em"},"aria-label":"Money",onchange:c=>{e.coins=ie(Math.floor(+c.target.value||0),0,t.me.coins),n()}});s.replaceChildren(M("div",{style:{display:"grid","grid-template-columns":"1fr 1fr",gap:"1.4em"}},M("div",null,M("div.sec",null,"You give"),...i(o.mine,!0),M("p",null,o.me?"You said yes.":"")),M("div",null,M("div.sec",null,`${o.n} gives`),...i(o.theirs,!1),M("p",null,o.them?`${o.n} said yes.`:""))),M("div.acts",null,ne("Shake on it",()=>t.send({t:"trade",do:"yes",rev:o.rev}),".go",o.me),ne("Forget it",()=>t.send({t:"trade",do:"cancel"}),".no")),M("div.sec",null,"Put something in"),M("label.field",null,M("span",null,"Money"),l),M("div.grid",null,Object.entries(t.me.items).filter(([c,h])=>h>(e.items[c]??0)&&!(c.startsWith("i:")&&dr[c.slice(2)].kind==="key")).map(([c,h])=>M("button.cell",{onclick:()=>{e.items[c]=(e.items[c]??0)+1,n()}},si(c),M("span.n",null,h-(e.items[c]??0)),yi(c))),t.me.mons.filter(c=>!e.mons.includes(c.uid)).map(c=>M("button.cell",{onclick:()=>{e.mons.push(c.uid),n()}},r.img("m/"+c.sid),M("span.n",null,c.lv),c.nick||de[c.sid].name))))};return a(),{title:`Trade with ${r.trade.n}`,color:"#b4602c",body:s,draw:a,back:()=>(t.send({t:"trade",do:"cancel"}),!1)}},board:r=>{if(!r.board)return r.g.send({t:"board"}),null;let t=M("div.body"),e=()=>{let n=r.board,i=(s,a,o)=>M("div",null,M("div.sec",null,s),n[a].length?n[a].map((l,c)=>M("div.row",{style:l.me?{"font-weight":800}:{}},M("span",{style:{width:"1.5em","font-family":"Shrikhand"}},c+1),M("span.g",null,l.name),M("span.p",null,`${l[a]} ${o}`))):M("p",null,"Nobody yet. It could be you."));t.replaceChildren(M("div",{style:{display:"grid","grid-template-columns":"repeat(auto-fit,minmax(15em,1fr))",gap:"1.6em"}},i("Most creatures","journal",""),i("Sound Clash damage","clash",""),i("Duels won","duels",""),M("div",null,M("div.sec",null,"The Long Table"),Object.entries(n.table).map(([s,a])=>M("div.row",null,si("bud:"+s+":0"),M("span.g",null,M("b",null,he[s].name),M("small",null,a.name)),M("span.p",null,a.q))),Object.keys(n.table).length?null:M("p",null,"No cards up. Verna is insulted."))))};return e(),{title:"Notice board",color:"#b4602c",body:t,draw:e,close:()=>{r.board=null}}},table:r=>{let t=M("div.body"),e=r.g,n=()=>{t.replaceChildren(M("p.lore",null,"One card for each variety. Best one stays up until somebody beats it."),...Object.entries(e.me.best).sort((i,s)=>s[1]-i[1]).map(([i,s])=>M("div.row",null,si("bud:"+i+":0"),M("span.g",null,M("b",null,he[i].name),M("small",null,`Your best: ${s}, ${Yn.find(a=>s>=a.min).name}`)),ne("Put it up",()=>e.send({t:"exhibit",h:i}),".sm.go"))))};return n(),{title:"The Long Table",size:"small",color:"#b4602c",body:t,draw:n}}};function n0(r,t,e,n){let i=r.g,s=M("div.body"),a=M("span.money"),o=()=>{a.textContent="$"+i.me.coins.toLocaleString(),s.replaceChildren(...n.map(l=>{let c=dr[l],h=i.me.items["i:"+l]??0;return M("div.row",null,si("i:"+l),M("span.g",null,M("b",null,c.name),M("small",null,c.what+(h?` You have ${h}.`:""))),M("span.p",null,"$"+c.price),ne("Buy",()=>i.send({t:"buy",k:"i:"+l,n:1}),".sm.go",i.me.coins<c.price))}))};return o(),{title:t,color:e,head:a,body:s,draw:o,size:"small"}}function i0(r,t){let e=r.g,n=e.me,i=JSON.parse(JSON.stringify(n.look)),s=[["hair","Hair","hair"],["beard","Beard",""],["hat","Hat","hat"],["top","Top","top"],["legs","Legs","legs"],["shoes","Shoes","shoes"],["face","Face",""],["extra","Extra","extra"]],a=t==="shop"?"hat":"body",o=0,l=M("div.body"),c=M("span.money"),h=(m,E)=>n.owned.includes(m+":"+E),d=()=>{let m=e.my;m&&e.msg({t:"pin",id:m.id,pid:m.pid,n:m.n,look:i,sid:m.sid,lv:m.lv,nick:m.nick,eff:m.eff,em:m.em,mode:m.mode,party:m.party,made:m.made})},u=(m,E,w)=>M("div.sws",null,m.map((y,b)=>M("button.sw"+(b===E?".on":""),{style:{background:da(y)},"aria-label":"Colour "+(b+1),onclick:()=>{w(b),d(),f()}}))),f=()=>{c.textContent=t==="new"?"":"$"+n.coins.toLocaleString();let m=M("div.chips",null,[["body","You"],...s.map(([y,b])=>[y,b])].map(([y,b])=>M("button.cut.btn.sm"+(a===y?".on":""),{onclick:()=>{a=y,f()}},b))),E=[m];if(a==="body")E.push(M("div.sec",null,"Build"),M("div.chips",null,sf.map((y,b)=>M("button.cut.btn.sm"+(i.body===b?".on":""),{onclick:()=>{i.body=b,d(),f()}},y))),M("div.sec",null,"Skin"),u(Ls,i.skin,y=>i.skin=y),M("div.sec",null,"Eyes"),u(ih.slice(0,4),i.eyes,y=>i.eyes=y));else{let[y,,b]=s.find(S=>S[0]===a),_=Lo.filter(S=>S.slot===y&&(t!=="new"||h(y,S.id)));E.push(M("div.chips",null,_.map(S=>{let T=h(y,S.id);return M("button.cut.btn.sm"+(i[y]===S.id?".on":""),{style:T?{}:{opacity:.8},onclick:()=>{i[y]=S.id,d(),f()}},S.name,T?"":S.how?" (earned)":` $${S.price}`)})));let v=Lo.find(S=>S.slot===y&&S.id===i[y]);v&&!h(y,v.id)&&E.push(v.how?M("p.tip",null,"Not for sale. "+v.how):t==="shop"?M("div.acts",{style:{"margin-bottom":".8em"}},ne(`Buy it, $${v.price}`,()=>e.send({t:"cos",slot:y,id:v.id}),".go",n.coins<v.price)):M("p.tip",null,`Tam sells it at Threadbare for $${v.price}.`)),b&&E.push(M("div.sec",null,"Colour"),u(fr,i.c[b],S=>i.c[b]=S))}let w=s.filter(([y])=>!h(y,i[y]));E.push(M("div.acts",null,ne(t==="new"?"That is me":"Wear it",()=>{if(w.length){r.note("You do not own all of that yet.");return}p=!0,e.send({t:"look",look:i}),r.close(),Fd?.(),Fd=null},".go",!!w.length),t==="new"?ne("Surprise me",()=>{let y=b=>Math.random()*b|0;i.body=y(5),i.skin=y(Ls.length-2),i.eyes=y(4);for(let[b]of s){let _=Lo.filter(v=>v.slot===b&&h(b,v.id));_.length&&(i[b]=_[y(_.length)].id)}for(let b in i.c)i.c[b]=y(fr.length);d(),f()}):null,ne("Turn round",()=>{o+=Math.PI/2,g()}))),l.replaceChildren(...E)},p=!1,x=e.yaw,g=()=>{let m=innerWidth/innerHeight,E=m<1?5.4:3.9,w=x,y=m<1?0:.95;e.yaw=x+o;let b=new D(e.x+Math.cos(w)*y,e.y+(m<1?.35:.92),e.z-Math.sin(w)*y);e.look={from:new D(b.x+Math.sin(w)*E,b.y+.25,b.z+Math.cos(w)*E),at:b}};return g(),f(),{title:t==="shop"?"Threadbare":t==="new"?"Who got off the ferry?":"Wardrobe",color:"var(--pink)",size:"side",head:c,body:l,draw:f,live:!0,tick:g,back:()=>t==="new",close:()=>{e.yaw=x,p||(Object.assign(i,JSON.parse(JSON.stringify(n.look))),d())}}}var Fd=null,r0=r=>{Fd=r};function X1(r,t,e,n){let i=Math.min(e,r.at+t*6e4),s=Math.max(r.seen,r.at),a=r.good;if(i>s){let o=ie(r.wAt+(r.w-n[1])/Hh*1e3,s,i),l=ie(r.wAt+(r.w-n[0])/Hh*1e3,s,i);l>o&&(a+=l-o)}return ie(Math.round(34+52*ie(a/(t*6e4)*1.08,0,1)+Math.min(3,r.hum)*5-r.lost*9),5,100)}var Ne={x:0,y:0,on:!1};var a0="rastamon.settings",Ch=class{root;g;input;audio;shots;panel=null;shade=M("div.shade.hide");shop={t:"shop",demand:{},orders:[],done:[],next:0};online=[];trade=null;board=null;set;onSet=()=>{};lastSmoke="";chatOn=!1;chatTo="near";asks=[];quit=()=>{};job=M("div.cut#job");top=M("div#top");eff=M("div#eff");crew=M("div#crew");abil=M("div#abil");thumb=M("div#thumb");walkk=M("div#walkk");party=M("div#party");chat=M("div#chat");toast=M("div#toast");world=M("div");words=[];tags=new Map;reti=M("div.reti.hide",{html:li.reti});markE=M("div.mark.hide");prompt=M("button.cut.prompt.hide");talk=M("div#talk.hide");jam=M("div#jam.hide");radio=M("div#radio.hide");banner=M("div.cut#banner.hide");memo=new Map;line=null;frameN=0;radioT=12;cards=[];hypB=M("div#hyp",null,M("b"),M("div.bar",null,M("i")));chatT=0;busyOpen="";stickE=M("div#stick.hide",null,M("i"));capT=0;cap=M("div#cap.hide");clock=M("div.cut");money=M("div.cut.b");duelAt=0;constructor(t,e,n,i){this.root=t,this.input=e,this.audio=n,this.shots=new Ah(i);let s={};try{s=JSON.parse(localStorage.getItem(a0)??"{}")}catch{}this.set={music:.7,sfx:.85,amb:.7,sens:1,invert:!1,shake:!0,rumble:!0,quality:"auto",text:1,track:"",...s};let a=M("button.cut",{html:li.menu,title:"Menu","aria-label":"Menu",onclick:()=>this.open("menu")});this.top.append(this.clock,this.money,a),this.world.append(this.reti),t.append(this.world,this.markE,this.job,this.top,this.eff,this.party,this.chat,this.radio,this.banner,this.crew,this.walkk,this.abil,this.thumb,this.prompt,this.stickE,this.cap,this.jam,this.toast,this.shade,this.talk),this.shade.onclick=()=>this.back(),this.prompt.onclick=()=>this.g.prompt?.act(),this.talk.onclick=o=>{o.target.closest(".opt")||this.next()},t.addEventListener("click",o=>{o.target.closest?.("button")&&this.audio.sfx("ui")}),e.menu=()=>!!this.panel||!!this.line||!!document.getElementById("title"),e.on=o=>this.act(o),e.onDevice=()=>{this.memo.clear(),this.buildThumb()},this.buildThumb(),this.touch(),this.apply()}apply(){let t=this.set;this.audio.vol={music:t.music,sfx:t.sfx,amb:t.amb},this.audio.setVol(),this.input.sens=t.sens,this.input.invert=t.invert,this.input.rumble=t.rumble,this.g&&(this.g.shakeOn=t.shake),document.documentElement.style.fontSize="",document.body.style.setProperty("zoom",""),document.documentElement.style.setProperty("--u",t.text===1?"":`calc(clamp(13px,min(1.24vw,2.2vh),21px)*${t.text})`);try{localStorage.setItem(a0,JSON.stringify(t))}catch{}this.onSet(t)}blocked(){return!!this.panel||!!this.line||this.chatOn}act(t){let e=document.getElementById("title");if(e||this.panel){let n=e??this.panel.el;if(t==="up"||t==="down"||t==="left"||t==="right")return Gh(n,t)&&this.audio.sfx("move"),!0;if(t==="ok"){let i=document.activeElement;return i&&n.contains(i)&&i.tagName!=="INPUT"||i&&i.type==="checkbox"?i.click():Gh(n,"down"),!0}return e?void 0:t==="back"||t==="menu"?(this.back(),!0):t==="prev"||t==="next"?(this.turn(t==="next"?1:-1),!0):this.panel&&["bag","map","journal","crew","people","jobs"].includes(t)?(this.panel.id===t?this.back():this.panel.tabs&&this.open(t),!0):void 0}if(this.line){let n=[...this.talk.querySelectorAll(".opt")];if(n.length&&(t==="up"||t==="down")){let i=n.indexOf(document.activeElement);return n[(i+(t==="down"?1:n.length-1)+(i<0&&t==="up"?1:0))%n.length].focus(),this.audio.sfx("move"),!0}if(t==="ok"||t==="use"){let i=document.activeElement;return n.includes(i)?i.click():this.next(),!0}return t==="back"&&(n.length?this.endTalk(!0):this.next()),!0}if(this.g?.photo)return t==="back"||t==="menu"||t==="photo"||t==="a2"?this.photo(!1):(t==="use"||t==="hit"&&this.input.device==="pad")&&this.snap(),!0;if(this.g?.jam)return t==="menu"?(this.g.send({t:"jamquit"}),!0):this.g.act(t);switch(t){case"menu":return this.open("menu"),!0;case"map":case"journal":case"bag":case"crew":case"people":case"jobs":return t==="journal"&&this.g.jam?void 0:(this.open(t),!0);case"smoke":return this.open("smoke"),!0;case"emote":return(!this.g.mode||this.input.device!=="pad")&&this.open("emotes"),!0;case"photo":return this.photo(!0),!0;case"chat":return this.openChat(),!0}return this.g?.act(t)}turn(t){let e=this.panel?.tabs;if(!e)return;let n=e.findIndex(i=>i[0]===this.panel.id);this.open(e[(n+t+e.length)%e.length][0])}back(){let t=this.panel;t&&(t.back?.()||this.close())}close(){let t=this.panel;if(t&&(this.panel=null,t.close?.(),t.el.remove(),this.shade.classList.add("hide"),this.audio.sfx("close"),document.activeElement?.blur?.(),this.g&&(this.g.look=null),this.cards.length&&!this.panel)){let e=this.cards.shift();setTimeout(()=>this.open("caught",e),250)}}open(t,e){if(t==="place"){let o=M("div#place.sh",null,e);document.getElementById("place")?.remove(),this.root.append(o),setTimeout(()=>o.remove(),3500);return}if(!this.g?.me)return;let n=s0[t];if(!n)return;let i=this.panel;i&&(this.panel=null,i.close?.(),i.el.remove()),this.input.release();let s=n(this,e);if(!s){this.shade.classList.add("hide");return}let a=M("div.panel.cut"+(s.size?"."+s.size:""),{style:{"--c":s.color??"var(--teal)"},role:"dialog","aria-label":s.title});s.tabs&&a.append(M("div.tabs",null,s.tabs.map(([o,l])=>M("button.cut.tab"+(o===t?".on":""),{onclick:()=>this.open(o)},l)))),a.append(M("header",null,M("h2",null,s.title),s.head,M("button.cut.x",{"aria-label":"Close",onclick:()=>this.back()},"\u2715")),s.body),this.root.append(a),this.shade.classList.toggle("hide",s.size==="side"),this.panel=Object.assign(s,{el:a,id:t}),i||this.audio.sfx("open"),this.input.device!=="touch"&&(a.querySelector("[data-first]")??a.querySelector(".body button,.body input"))?.focus({preventScroll:!0})}refresh(){let t=this.panel;if(!t?.draw)return;let e=[...t.el.querySelectorAll("button,input")].indexOf(document.activeElement),n=[...t.el.querySelectorAll(".body,.two>*")].map(i=>i.scrollTop);if(t.draw(),[...t.el.querySelectorAll(".body,.two>*")].forEach((i,s)=>i.scrollTop=n[s]??0),e>=0&&this.input.device!=="touch"){let i=t.el.querySelectorAll("button,input");i[Math.min(e,i.length-1)]?.focus({preventScroll:!0})}}note(t,e=""){let n=M("div.cut"+(e?"."+e:""),null,t),i=this.toast;if(!(e!=="q"&&i.lastElementChild?.textContent===t)){for(i.append(n);i.childElementCount>4;)i.firstElementChild.remove();setTimeout(()=>n.remove(),2600+t.length*42)}}gotT=new Map;got(t,e){let n=this.gotT.get(t);if(e<0)return;let i=t.startsWith("c:")?"Something to wear":yi(t);if(n){n.n+=e,n.el.textContent=`${i} \xD7${n.n}`,clearTimeout(n.off),n.off=setTimeout(()=>{n.el.remove(),this.gotT.delete(t)},3e3);return}let s=M("div.cut.got",null,e>1?`${i} \xD7${e}`:i);this.toast.append(s);let a={n:e,el:s,off:setTimeout(()=>{s.remove(),this.gotT.delete(t)},3200)};this.gotT.set(t,a),this.audio.sfx("get")}msg(t){let e=this.g;switch(t.t){case"note":this.note(t.s,t.k),t.k==="bad"&&this.audio.sfx("no");break;case"got":this.got(t.k,t.n),this.panel?.draw&&this.refresh();break;case"coin":t.n>0&&this.audio.sfx("coin");break;case"rep":this.note(t.seeds?.length?`Grower level ${t.lv}. New seeds at High Tide: ${t.seeds.map(n=>he[n]?.name??n).join(", ")}`:`Grower level ${t.lv}`,"q"),this.audio.sfx("level");break;case"quest":{let n=un[t.id];t.k==="new"?(this.set.track=t.id,this.note(n.title,"q"),this.audio.sfx("quest")):t.k==="done"?(this.note(`${n.title}: done`,"q"),this.audio.sfx("done"),this.set.track===t.id&&(this.set.track="")):t.k==="step"&&this.audio.sfx("msg");break}case"level":{let n=e.me.mons.find(i=>i.uid===t.uid);this.note(t.ev?`${de[t.ev]?.name??"It"}! It is something else now.`:`${n?.nick||de[t.sid].name} is level ${t.lv}${t.lv===4?`. Learned ${bi[de[t.sid].moves[2]].name}`:""}`,t.ev?"q":"");break}case"caught":this.panel||this.line?this.cards.push(t):setTimeout(()=>this.panel||this.line?this.cards.push(t):this.open("caught",t),1300);break;case"talk":this.startTalk(t);break;case"talkend":t.open?(this.endTalk(!1),this.open(t.open)):this.endTalk(!1);break;case"shop":this.shop=t,this.refresh();break;case"online":this.online=t.who,this.refresh();break;case"party":this.refresh();break;case"harvest":this.close(),this.open("harvest",t);break;case"pest":this.note("Something is eating your plants.","bad");break;case"board":this.board=t,this.panel?.id!=="board"?this.open("board"):this.refresh();break;case"who":this.open("who",t);break;case"chat":this.say(t);break;case"ask":this.ask(t);break;case"trade":t.on?(this.trade=t,this.panel?.id!=="trade"?this.open("trade"):this.refresh()):(this.trade=null,this.panel?.id==="trade"&&this.close(),t.why&&this.note(t.why));break;case"duel":t.k==="start"?(this.close(),this.duelAt=t.at,this.note(`You against ${t.n}`,"q")):t.k==="go"?this.bang("Go"):this.bang(t.win?"You win":t.left?"Walked off":`${t.n} wins`);break;case"clash":t.on?this.note("Sound Clash. Selector has landed at the Low Tide Lounge.","q"):t.won?this.note(t.who?`Selector is beaten. ${t.who}.`:"Selector is beaten. The island can keep its speakers.","q"):t.won===!1&&this.note("Selector got bored and left. It will be back.");break;case"blackout":this.close(),this.endTalk(!0),this.note("Everybody is flat on their back. Somebody has carried you to the caf\xE9.");break;case"stolen":this.note(`It has your ${yi(t.k)}. After it.`,"bad");break;case"table":this.note(`${t.by} put up ${he[t.h].name}, ${t.q}`),this.board&&(this.board.table=t.table);break;case"seen":break;case"jam":this.panel&&this.close(),this.drawJam(!0);break;case"fed":this.note(t.fav?"Its favourite. It is looking at you differently.":"It likes that."),this.drawJam(!0);break;case"jamscore":this.score(t);break;case"jamend":t.stones?t.ok&&this.captions(ff):t.ok||this.note("It has heard enough of that. It wandered off."),this.jam.classList.add("hide");break;case"me":{let n=t.s;(n.plots||n.items||n.coins!==void 0||n.mons||n.crew||n.owned||n.orders||n.quests||n.best||n.friends)&&this.panel?.draw&&this.panel.live!==!1&&this.refresh();break}case"fx":if(t.k==="joined")break;break}}bang(t){let e=M("div#big",null,M("span",null,t));this.root.append(e),setTimeout(()=>e.remove(),1050),this.audio.sfx("horn",.4)}captions(t){this.cap.classList.remove("hide");let e=0,n=()=>{if(e>=t.length){this.cap.classList.add("hide");return}this.cap.textContent=t[e++],this.capT=window.setTimeout(n,1800+t[e-1].length*42)};clearTimeout(this.capT),n()}burn(){this.captions(df)}ask(t){let e={k:t.k,id:t.id,n:t.n,el:M("div"),until:this.g.now()+25e3},n={party:"wants you in their party",friend:"wants to be friends",trade:"wants to trade",duel:"wants a fight"}[t.k],i=()=>{e.el.remove(),this.asks=this.asks.filter(s=>s!==e)};e.el=M("div.cut",{style:{"pointer-events":"auto"}},`${t.n} ${n}`,M("div.acts",{style:{"margin-top":".5em","justify-content":"center"}},M("button.cut.btn.go.sm",{onclick:()=>{this.g.send({t:t.k,do:"accept",id:t.id}),i()}},"All right"),M("button.cut.btn.sm",{onclick:i},"No"))),this.asks.push(e),this.toast.append(e.el),this.audio.sfx("msg"),setTimeout(i,25e3)}say(t){let e=M("div.ln."+t.c,null,t.n?M("b",null,t.n+" "):null,t.s);for(this.chat.insertBefore(e,this.chat.querySelector("form")),this.chatT=14,t.echo&&setTimeout(()=>this.chat.insertBefore(M("div.ln."+t.c,{style:{opacity:.6}},M("b",null,t.n+" "),t.s.split(" ").slice(-3).join(" ")+"\u2026"),this.chat.querySelector("form")),900);this.chat.querySelectorAll(".ln").length>40;)this.chat.querySelector(".ln").remove();t.id!==this.g.id&&this.audio.sfx("msg",.5)}openChat(){if(this.g.link.kind==="solo")return this.note("Nobody else is here. That is the point of playing on your own.");if(this.chatOn)return;this.chatOn=!0,this.input.release();let t=M("input",{maxLength:160,placeholder:"Say something","aria-label":"Chat"}),e=M("button.cut.btn.sm",{type:"button",onclick:()=>{let a=["near","all","party"];this.chatTo=a[(a.indexOf(this.chatTo)+1)%3],e.textContent=n(),t.focus()}}),n=()=>({near:"Nearby",all:"Island",party:"Party"})[this.chatTo];e.textContent=n();let i=M("form",{onsubmit:a=>{a.preventDefault();let o=t.value.trim();o&&this.g.send({t:"chat",c:this.chatTo,s:o}),s()}},e,t),s=()=>{this.chatOn&&(this.chatOn=!1,i.remove(),this.chatT=8)};t.onblur=()=>setTimeout(()=>{document.activeElement!==t&&s()},180),t.onkeydown=a=>{a.code==="Escape"&&s(),a.stopPropagation()},this.chat.append(i),setTimeout(()=>t.focus(),0)}startTalk(t){let e=Fi[t.npc],n=e?.talk.find(i=>i.id===t.node);!e||!n||(this.close(),this.input.release(),this.line={lines:n.say,i:0,n:0,opts:t.opts,open:t.open},this.talk.replaceChildren(M("div.cut.who",null,M("div.sh",null,e.name),M("small",null,e.role)),M("div.cut.box",null,M("p"),M("div.more")),M("div.opts")),this.talk.classList.remove("hide"),this.speak())}speak(){let t=this.line,e=Fi[this.g.talking];t.n=0,this.audio.babble(e?.voice??1,t.lines[t.i],this.g.x,this.g.z)}next(){let t=this.line;if(!t)return;let e=t.lines[t.i];if(t.n<e.length){t.n=e.length;return}if(t.i<t.lines.length-1)return t.i++,this.speak();if(t.opts.length===1&&t.opts[0].i===-2){this.g.send({t:"opt",i:-2});return}if(!t.opts.length){let n=t.open;this.endTalk(!0),n&&this.open(n)}}endTalk(t){if(this.line){if(this.line=null,this.talk.classList.add("hide"),this.g.endTalk(),t&&this.g.send({t:"hush"}),this.cards.length){let e=this.cards.shift();setTimeout(()=>this.open("caught",e),300)}document.activeElement?.blur?.()}}talkTick(t){let e=this.line;if(this.g.talkOpen=!!e&&e.n<e.lines[e.i].length,!e)return;let n=e.lines[e.i],i=this.talk.querySelector("p"),s=e.n;e.n=Math.min(n.length,e.n+t*62),(Math.floor(s)!==Math.floor(e.n)||i.dataset.s!==n)&&(i.dataset.s=n,i.textContent=n.slice(0,Math.ceil(e.n)));let a=e.i===e.lines.length-1&&e.n>=n.length,o=this.talk.querySelector(".opts"),l=this.talk.querySelector(".more");if(a&&e.opts.length&&e.opts[0].i!==-2&&!o.childElementCount){for(let h of e.opts)o.append(M("button.cut.opt",{onclick:()=>{this.line===e&&(e.opts=[],o.replaceChildren(),this.g.send({t:"opt",i:h.i}),setTimeout(()=>{this.line===e&&this.endTalk(!0)},2500))}},h.t));this.input.device!=="touch"&&o.firstElementChild?.focus()}let c=e.n>=n.length&&!(a&&e.opts.length&&e.opts[0].i!==-2)?this.input.label("ok")||"Tap":"";l.textContent!==c&&(l.textContent=c)}drawJam(t){let e=this.g.jam,n=this.jam;if(!e||(n.classList.remove("hide"),!t))return;let i=e.sid?de[e.sid].name:"The Counting Stones",s=e.sid&&!e.fed?Object.keys(this.g.me.items).filter(d=>d.startsWith("i:")&&dr[d.slice(2)].kind==="treat"):[],a=e.sid?de[e.sid].likes:"",o=e.sid&&!e.fed?Object.keys(this.g.me.items).filter(d=>d.startsWith("bud:")).sort((d,u)=>(u.includes(":"+a+":")?1:0)-(d.includes(":"+a+":")?1:0)).slice(0,2):[],l=M("div.lane"),c=e.pat.length;[...e.pat].forEach((d,u)=>{d!=="."&&l.append(M("div.bt."+d,{style:{left:(u+.5)/(c+.5)*100+"%"},"data-i":u}))}),l.append(M("div.now"));let h=(d,u,f)=>M("button.cut.pad."+d,{onpointerdown:p=>{p.preventDefault(),this.g.drum(d)}},M("span",null,u," ",M("span.key",null,this.input.label(f))));n.replaceChildren(M("div.cut.box",null,M("div.hd",null,M("div.sh",null,i),M("div.turn"),M("div",null,`${e.round} of ${e.rounds}${e.n>1?`, ${e.n} playing`:""}`)),l,M("div.tr",null,M("b",null,"Trust"),M("div.bar",null,M("i"))),M("div.pads",null,h("d","Low","low"),h("t","High","high"),s.length||o.length?M("div.treats",null,[...o,...s].map(d=>M("button.cut.btn.sm",{title:yi(d),"aria-label":(d.startsWith("bud")?"Smoke it up with ":"Feed it ")+yi(d),onclick:()=>{this.g.send({t:"treat",k:d})}},M("span",{html:fa(d),style:{display:"block",width:"2em",height:"2em"}})))):null,M("button.cut.btn.sm",{onclick:()=>this.g.send({t:"jamquit"})},"Leave"))))}jamTick(){let t=this.g.jam,e=this.jam;if(!t){e.classList.contains("hide")||e.classList.add("hide");return}let n=this.g.now(),i=3e4/t.bpm,s=t.pat.length,a=n<t.respAt?(n-t.callAt)/i:(n-t.respAt)/i,o=n>=t.respAt-i,l=x=>(x+.5)/(s+.5)*100,c=e.querySelector(".now");if(!c)return;c.style.left=ie(l(o&&n<t.respAt?a-s:a),0,100)+"%";let h=e.querySelector(".turn"),d=n<t.callAt?"Listen":o?"Your turn":"Listen";h.textContent!==d&&(h.textContent=d,e.querySelectorAll(".bt").forEach(x=>x.classList.remove("hit","near","bad")),e.querySelectorAll(".mine").forEach(x=>x.remove()));let u=t.hits.filter(x=>x.me),f=e.querySelectorAll(".mine").length;for(let x=f;x<u.length;x++){let g=u[x],m=(g.at-t.respAt)/i;e.querySelector(".lane").append(M("div.mine."+g.k,{style:{left:ie(l(m),0,100)+"%"}}));let E=210,w=-1;for(let b=0;b<s;b++)if(t.pat[b]===g.k){let _=Math.abs(g.at-t.respAt-b*i);_<E&&(E=_,w=b)}let y=w>=0?e.querySelector(`.bt[data-i="${w}"]`):null;y?y.classList.add(E<95?"hit":"near"):this.audio.sfx("miss",.5)}let p=e.querySelector(".tr i");p.style.transform=`scaleX(${ie(t.trust/t.need,0,1)})`}score(t){let e=+(t.marks?.[this.g.id]??0),n=this.g.jam,i=n?this.g.wilds.get(n.w)?.a:null;i&&this.word(i.x,i.y+i.h+.6,i.z,e>.92?"Tight":e>.7?"Nice":e>.4?"Nearly":"Shambles",e>.7?"mellow":"react")}photo(t){this.g.photo=t;for(let e of this.root.children)e!==this.shade&&e.id!=="snap"&&(e.style.visibility=t?"hidden":"");if(document.getElementById("snap")?.remove(),t){let e=M("div#snap",{style:{position:"absolute",left:"50%",bottom:"1.4em",translate:"-50% 0",display:"flex",gap:"1em","pointer-events":"auto"}},M("button.cut.btn.go",{onclick:()=>this.snap()},"Take the picture ",M("span.key",null,this.input.label("use"))),M("button.cut.btn",{onclick:()=>this.photo(!1)},"Done ",M("span.key",null,this.input.label("back"))));this.root.append(e)}}snap(){let t=this.g.isle&&document.querySelector("canvas");t&&(this.wantShot=()=>t.toBlob(e=>{if(!e)return;let n=document.createElement("a");n.href=URL.createObjectURL(e),n.download=`rastamon-${Date.now()}.png`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),4e3)}),this.bang(""),this.audio.sfx("tick",2))}wantShot=null;word(t,e,n,i,s){let a=M("div.word."+s,null,i);this.world.append(a),this.words.push({el:a,x:t,y:e,z:n,t:0,d:s==="dmg"||s==="weak"?.75:s==="strong"||s==="ow"?.9:1.25}),this.words.length>26&&this.words.shift().el.remove()}put(t,e,n,i=1){t.style.transform=`translate(${e.toFixed(1)}px,${n.toFixed(1)}px) translate(-50%,-100%)${i!==1?` scale(${i.toFixed(3)})`:""}`}tag(t,e,n,i,s,a){if(this.g.toScreen(n,i,s,Ne),!Ne.on||Ne.x<-80||Ne.y<-40||Ne.x>innerWidth+80||Ne.y>innerHeight+90)return null;let o=this.tags.get(t);return o||(o={el:M("div.tag"),k:"",used:0},this.world.append(o.el),this.tags.set(t,o)),o.k!==e&&(o.k=e,o.el.replaceChildren(a())),o.used=this.frameN,this.put(o.el,Ne.x,Ne.y),o.el}once(t,e){return this.memo.get(t)===e?!1:(this.memo.set(t,e),!0)}frame(t){let e=this.g,n=e.me,i=e.my;if(this.frameN++,this.shots.tick(),this.talkTick(t),this.jamTick(),this.panel?.tick?.(t),!n||!i||e.photo)return;let s=!this.line&&!this.panel&&!e.jam&&!e.look;for(let o of[this.job,this.crew,this.abil,this.walkk,this.thumb,this.party,this.top,this.eff])o.style.visibility=s?"":"hidden";this.world.style.visibility=this.panel&&this.panel.size!=="side"||this.line||e.look?"hidden":"";for(let o=this.words.length-1;o>=0;o--){let l=this.words[o];if(l.t+=t,l.t>l.d){l.el.remove(),this.words.splice(o,1);continue}let c=l.t/l.d;e.toScreen(l.x,l.y+c*.9,l.z,Ne),l.el.style.opacity=Ne.on?String(ie((1-c)*3,0,1)):"0",this.put(l.el,Ne.x,Ne.y,c<.12?.5+c*6:1.22-Math.min(.22,(c-.12)*1.4))}this.signs();let a=e.now();if(this.frameN%6===0&&this.edges(a,n,i),this.fight(),this.promptTick(),(this.chatT-=t)<0&&!this.chatOn?this.chat.style.opacity="0":this.chat.style.opacity="1",this.radioT-=t,this.radioT<0)if((oe(e.x,e.z,15,134)<15||oe(e.x,e.z,kn.x,kn.z)<26)&&s&&!this.asks.length){let l=kh[Math.random()*kh.length|0];this.radio.replaceChildren(M("b",null,"Radio "),l),this.radio.classList.remove("hide"),this.audio.babble(.7,l,15,134),setTimeout(()=>this.radio.classList.add("hide"),2500+l.length*52),this.radioT=55+Math.random()*40}else this.radioT=4}signs(){let t=this.g,e=(o,l)=>oe(o,l,t.x,t.z),n=t.my?.eff?.id==="thoughts";for(let o of t.wilds.values()){let l=o.a;if(l.gone||!l.ready)continue;let c=e(l.x,l.z),h=de[o.sid],d=o.id===t.target,u=d||o.hp<1||o.s===Se.chase||o.s===Se.wind||o.s===Se.act;if(o.boss||o.s===Se.ko||o.s===Se.leave||c>(u?24:11))continue;let f=o.s===Se.mellow?"Mellow":o.s===Se.jam?"Jamming":pf.filter((g,m)=>o.st&1<<m).map(g=>g[0].toUpperCase()+g.slice(1)).join(" "),p=t.me.journal[o.sid]?.caught,x=this.tag("w"+o.id,o.sid+o.lv+u+f+!!p,l.x,l.y+l.lift+l.h+.25,l.z,()=>M("div.foe",null,M("div.st",null,f),M("div.nm",null,M("span.lv",null,o.lv),h.name,p?null:M("span.lv",null,"new")),u?[M("div.bar",null,M("i")),M("div.bar.t",null,M("i"))]:null));if(x&&u){let g=x.querySelectorAll("i");g[0].style.transform=`scaleX(${ie(o.hp,0,1)})`,g[1].style.transform=`scaleX(${ie(o.tmp,0,1)})`}if(n&&c<9){let g=h.thoughts[(o.id*7+Math.floor(t.time/7))%h.thoughts.length];this.tag("t"+o.id,g,l.x,l.y+l.lift+l.h+(u?1.1:.75),l.z,()=>M("div.cut.say.thought",null,M("i",null,g)))}}for(let o of t.people.values()){let l=o.body,c=o.id===t.id,h=e(l.x,l.z);if(!c&&h<32){let d=o.mode&&o.mon?o.mon:l;this.tag("p"+o.id,o.n+o.say+(o.sayT>0),d.x,d.y+d.h*d.scale+.25,d.z,()=>M("div",null,o.sayT>0?M("div",null,M("div.cut.say",null,o.say)):null,M("div.nm",null,o.n)))}else c&&o.sayT>0&&this.tag("p0",o.say,l.x,l.y+l.h+.2,l.z,()=>M("div.cut.say",null,o.say))}for(let o of t.folk)o.a&&o.sayT>0&&!o.busy&&this.tag("f"+o.n.id,o.say,o.n.x,o.a.y+(o.n.pose==="sit"||o.n.pose==="drum"?1.5:1.95),o.n.z,()=>M("div.cut.say",null,o.say));for(let[o,l]of this.tags)l.used!==this.frameN&&(l.el.remove(),this.tags.delete(o));let i=t.mode&&t.target?t.wilds.get(t.target)?.a??t.people.get(t.target)?.mon:null;if(i){t.toScreen(i.x,i.y+i.lift+i.h*.5,i.z,Ne);let o=t.toScreen(i.x,i.y+i.lift+i.h*1.05,i.z,{x:0,y:0,on:!1}),l=ie(Math.abs(o.y-Ne.y)/18,.9,5);this.reti.classList.toggle("hide",!Ne.on),this.reti.style.fontSize=`${l*(t.locked?1:.9)*.9}em`,this.reti.style.transform=`translate(${Ne.x}px,${Ne.y}px)`,this.reti.style.opacity=t.locked?"1":".55"}else this.reti.classList.add("hide");let s=this.tracked(),a=s?t.goal(s):null;if(a&&!t.mode&&!t.jam){let o=e(a.x,a.z);if(o<5)this.markE.classList.add("hide");else{t.toScreen(a.x,bt(a.x,a.z)+2.9,a.z,Ne);let l=46,c=90,h=!Ne.on||Ne.x<l||Ne.x>innerWidth-l||Ne.y<c||Ne.y>innerHeight-120,d=Ne.x,u=Ne.y;Ne.on||(d=innerWidth-d,u=innerHeight),d=ie(d,l,innerWidth-l),u=ie(u,c,innerHeight-150),this.once("mk",String(Math.round(o))+h)&&(this.markE.innerHTML=li.goal+`<small>${Math.round(o)} m</small>`),this.markE.classList.remove("hide"),this.markE.style.transform=`translate(${d.toFixed(1)}px,${u.toFixed(1)}px) scale(${h?.9:1})`}}else this.markE.classList.add("hide")}tracked(){let t=this.g.me.quests,e=Object.keys(t);return e.length?t[this.set.track]?this.set.track:e.find(n=>un[n].main)??e[0]:this.g.me.done.length?"":"m1"}promptTick(){let t=this.g.prompt,e=this.prompt;if(!t||this.line||this.panel){e.classList.contains("hide")||(e.classList.add("hide"),this.memo.delete("pr"));return}this.once("pr",t.k+t.text+t.sub+this.input.device)&&(e.replaceChildren(M("span.key",null,this.input.label("use")||"Tap"),M("span",null,M("b",null,t.text),t.sub?M("small",null,t.sub):null)),e.classList.remove("hide"),this.audio.sfx("tick",.5)),this.g.toScreen(t.x,t.y+.2,t.z,Ne);let n=e.offsetWidth/2+12;e.style.cssText=`position:absolute;left:0;top:0;transform:translate(${ie(Ne.x,n,innerWidth-n).toFixed(1)}px,${ie(Ne.y,110,innerHeight-90).toFixed(1)}px) translate(-50%,-50%)`}edges(t,e,n){let i=this.g,s=this.tracked(),a=s?e.quests[s]??{s:0,c:0}:null,o=a&&un[s].steps[a.s],l=s?`${s}${a.s}.${a.c}`:"";this.once("job",l)&&(this.job.classList.toggle("hide",!o),o&&this.job.replaceChildren(M("div.sh",null,un[s].title),M("p",null,o.text+(o.n>1?` (${a.c} of ${o.n})`:"")))),this.once("mn",String(e.coins))&&(this.money.textContent="$"+e.coins.toLocaleString());let c=i.hour*24,h=Math.floor(c),d=Math.floor(c%1*6)*10;this.once("ck",`${h}:${d}`)&&(this.clock.textContent=`${h%12||12}:${String(d).padStart(2,"0")} ${h<12?"am":"pm"}`);let u=n.eff,f=u?Math.max(0,Math.ceil((u.until-t)/1e3)):0;this.once("ef",u?u.h+f+u.n:"")&&this.eff.replaceChildren(u?M("div.cut",null,M("b",null,`${he[u.h].name}${u.n>1?` \xD7${u.n}`:""}`),` ${Math.floor(f/60)}:${String(f%60).padStart(2,"0")}`,M("small",null,ur[he[u.h].effect].fight)):"");let p=i.crew();this.once("cr",p.map(b=>b.uid+b.sid+b.lv+b.nick+(b.hp<=0)).join()+i.leadI+this.input.device)&&(this.crew.replaceChildren(...p.map((b,_)=>M("button.cut.cr"+(_===i.leadI?".on":"")+(b.hp<=0?".down":""),{tabIndex:-1,"aria-label":`${b.nick||de[b.sid].name}`,onclick:v=>{v.currentTarget.blur(),_===i.leadI?i.act("lead"):i.act("tag"+_)}},this.shots.img("m/"+b.sid),M("span",null,M("span.n",null,M("span",null,b.nick||de[b.sid].name),M("span",null,b.lv)),M("div.bar",null,M("i"))),M("span.key.k",null,_===i.leadI?this.input.label("lead"):this.input.label("tag"+_))))),this.crew.append(this.hypB)),[...this.crew.querySelectorAll(".cr")].forEach((b,_)=>{let v=b.querySelector(".bar"),S=ie(p[_]?.hp??0,0,1);v.firstElementChild.style.transform=`scaleX(${S})`,v.classList.toggle("low",S<.3)}),this.hypB.classList.toggle("hide",!i.mode),this.hypB.classList.toggle("full",i.hype>=100),this.hypB.firstElementChild.textContent=i.hype>=100?"Big Tune":"Hype",this.hypB.querySelector("i").style.transform=`scaleX(${ie(i.hype/100,0,1)})`;let x=i.party.filter(b=>b.id!==i.id);this.once("pt",x.map(b=>b.id+b.n).join())&&this.party.replaceChildren(...x.map(b=>M("div",null,b.n,M("div.bar",null,M("i"))))),[...this.party.querySelectorAll("i")].forEach((b,_)=>{let v=i.mates.find(S=>S[0]===x[_]?.id);b.style.transform=`scaleX(${ie(v?.[3]??0,0,1)})`});let g=i.mode?"":[p.length?["lead","Take the lead"]:null,Object.keys(e.items).some(b=>b.startsWith("bud:"))?["smoke","Smoke"]:null,["bag","Bag"]].filter(Boolean).map(b=>b.join()).join("|");this.once("wk",g+this.input.device)&&this.walkk.replaceChildren(...g.split("|").filter(Boolean).map(b=>{let[_,v]=b.split(","),S=this.input.label(_);return S?M("span",null,M("span.key",null,S)," ",v):M("span")}));let m=null;for(let b of i.wilds.values())b.boss&&(m=b);let E=m&&oe(m.a.x,m.a.z,i.x,i.z)<60?m:null,w=i.duel?i.people.get(i.duel):null,y=E?"Selector":w?w.n:i.clash>t?`Sound Clash at the Low Tide Lounge, ${Math.ceil((i.clash-t)/6e4)} min left`:"";if(this.once("bn",y+!!E+!!w)&&(this.banner.classList.toggle("hide",!y),this.banner.replaceChildren(y,E||w?M("div.bar",null,M("i")):"",E?M("div.bar.t",null,M("i")):"")),E||w){let b=this.banner.querySelectorAll("i");b[0]&&(b[0].style.transform=`scaleX(${ie(E?E.hp:w.hp,0,1)})`),b[1]&&E&&(b[1].style.transform=`scaleX(${ie(E.tmp,0,1)})`)}if(this.duelAt>t){let b=Math.ceil((this.duelAt-t)/1e3);b<=3&&this.once("du",String(b)+this.duelAt)&&this.bang(String(b))}}ability(t,e){let n=this.g,i=n.crew()[n.leadI];if(!i)return M("div");let s=bi[de[i.sid].moves[t]];return M("button.cut.ab.b"+(t===0||t===3?".big":""),{tabIndex:-1,"aria-label":s.name,"data-i":t,onpointerdown:a=>{a.preventDefault(),this.input.held.add(e),n.act(e)},onpointerup:()=>this.input.held.delete(e),onpointercancel:()=>this.input.held.delete(e),onpointerleave:()=>this.input.held.delete(e)},M("span",{html:Bo(s.shape,s.el,t===3),style:{display:"grid"}}),M("span.cd"),M("span.key.k",null,this.input.label(e)),M("span.nm2",null,s.name))}fight(){let t=this.g,e=t.mode?t.crew()[t.leadI]:null,n=this.input.device==="touch",i=e?e.uid+e.sid+(e.lv<4)+this.input.device:"x"+this.input.device+!!t.crew().length,s=["hit","a1","a2","tune"];if(this.once("ab",i)&&(n?this.buildThumb():this.abil.replaceChildren(...e?s.map((o,l)=>this.ability(l,o)):[])),!e)return;let a=n?this.thumb:this.abil;for(let o of a.querySelectorAll(".ab[data-i]")){let l=+o.dataset.i,[c,h]=t.cdOf(l),d=o.querySelector(".cd"),u=c>.05&&l?c/h:0;d.style.transform=`scaleY(${u.toFixed(3)})`,o.classList.toggle("off",l===2&&e.lv<4||l===3&&t.hype<100||e.hp<=0),o.classList.toggle("rdy",l===3&&t.hype>=100)}}buildThumb(){let t=this.thumb,e=this.g;if(!t||this.input.device!=="touch"||!e?.me)return;let n=(s,a,o)=>(s.style.right=a+"em",s.style.bottom=o+"em",s),i=(s,a,o,l,c,h=!1)=>n(M("button.cut.ab"+(h?".big":""),{tabIndex:-1,"aria-label":a,onpointerdown:d=>{d.preventDefault(),this.audio.start(),o()}},M("span",{html:s,style:{display:"grid"}}),M("span.nm2",null,a)),l,c);e.mode&&e.crew()[e.leadI]?t.replaceChildren(n(this.ability(0,"hit"),0,1.3),n(this.ability(1,"a1"),6.3,.9),n(this.ability(2,"a2"),5.6,6.6),n(this.ability(3,"tune"),0,8),i(li.roll,"Dodge",()=>e.act("roll"),11.6,.9)):t.replaceChildren(i(li.jump,"Jump",()=>e.act("roll"),0,1.3,!0),...e.crew().length?[i(li.paw,"Lead",()=>e.act("lead"),6.3,.9)]:[],i(li.leaf,"Smoke",()=>this.open("smoke"),0,8))}touch(){let t=this.input.canvas(),e=this.input,n=-1,i=-1,s=0,a=0,o=0,l=0;t.addEventListener("touchstart",h=>{e.dev("touch"),this.audio.start(),this.chatOn&&document.activeElement?.blur();for(let d of[...h.changedTouches])d.clientX<innerWidth*.45&&n<0&&d.clientY>innerHeight*.25?(n=d.identifier,s=d.clientX,a=d.clientY,this.stickE.classList.remove("hide"),this.stickE.style.transform=`translate(${s}px,${a}px)`):i<0&&(i=d.identifier,o=d.clientX,l=d.clientY);h.preventDefault()},{passive:!1}),addEventListener("touchmove",h=>{for(let d of h.changedTouches)if(d.identifier===n){let u=parseFloat(getComputedStyle(this.stickE).width)/2||60,f=(d.clientX-s)/u,p=(d.clientY-a)/u,x=Math.hypot(f,p);x>1&&(f/=x,p/=x),e.stick={x:f,y:-p,on:!0},this.stickE.firstElementChild.style.transform=`translate(${f*u*.62}px,${p*u*.62}px)`}else d.identifier===i&&(e.lookX+=(d.clientX-o)*.0062,e.lookY+=(d.clientY-l)*.005,o=d.clientX,l=d.clientY)},{passive:!0});let c=h=>{for(let d of h.changedTouches)d.identifier===n&&(n=-1,e.stick={x:0,y:0,on:!1},this.stickE.classList.add("hide"),this.stickE.firstElementChild.style.transform=""),d.identifier===i&&(i=-1)};addEventListener("touchend",c),addEventListener("touchcancel",c),addEventListener("pointerdown",h=>{h.pointerType==="touch"&&e.dev("touch")},!0)}img(t,e=""){return this.shots.img(t,e)}rar(t){return M("span",{style:{color:Oo[t].color,"font-weight":800}},Oo[t].name)}el(t){return M("span",{style:{color:da(oi[t].color),"font-weight":800,filter:"brightness(.8)"}},oi[t].name)}rep(){return xf(this.g.me.rep)}};var Nn=new URLSearchParams(location.search),Vd=document.getElementById("c"),Hd=document.getElementById("ui"),xi=new Kc({canvas:Vd,antialias:!0,alpha:!0,powerPreference:"high-performance",stencil:!1}),hr=new vh(Vd),Lh=new yh,Je=new Ch(Hd,hr,Lh,xi);hr.first();document.documentElement.dataset.device=hr.device;xi.shadowMap.type=Ys;xi.info.autoReset=!0;var l0=()=>{let r=xi.getContext(),t=r.getExtension("WEBGL_debug_renderer_info"),e=t?String(r.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return matchMedia("(pointer:coarse)").matches?"low":/RTX|RX \d{4}|GTX 1[06]|Apple M|Arc/i.test(e)?"high":/Intel|UHD|Iris|Vega|SwiftShader/i.test(e)?"low":"medium"},Gd=Nn.get("q")??(Je.set.quality==="auto"?l0():Je.set.quality),Di=null,Fe=null,ia=null,ar=1,lr=document.getElementById("title"),c0=lr.querySelector(".box"),cr=(...r)=>c0.replaceChildren(...r.flat()),Ih=()=>{let r=innerWidth,t=innerHeight;if(!Di)return;xi.setPixelRatio(Math.min(devicePixelRatio,Di.q.dpr)*ar),xi.setSize(r,t,!1);let e=xi.getPixelRatio();Tt.res.value.set(r*e,t*e),Fe&&(Fe.cam.aspect=r/t,Fe.cam.updateProjectionMatrix())};addEventListener("resize",Ih);var sa=[];async function Y1(){let r=M("i"),t=M("div.cut.pad",null,M("p",{style:{"font-weight":700,"margin-bottom":".5em"}},"Waking the island up"),M("div.bar.ld",null,r));cr(t);let e=["land","plants","plants.lo","people","people.lo"],n=0,i=()=>{r.style.transform=`scaleX(${(n+=1)/(e.length+2)})`};r.style.transform="scaleX(0)";let s=Promise.all(["60px Shrikhand",'500 20px "Alegreya Sans"','700 20px "Alegreya Sans"','800 20px "Alegreya Sans"'].map(a=>document.fonts.load(a)));sa=await Promise.all(e.map(a=>xh(a).then(o=>(i(),o)))),await s,Sd(vs(sa[3])),Sd(vs(sa[4]),!0),i(),await new Promise(a=>setTimeout(a,30)),$1(),i()}function $1(){let r=Ad[Gd]??Ad.medium;xi.shadowMap.enabled=r.shadow>0,Di=new gh({land:sa[0].slice(0),plants:sa[1].slice(0),plantsLo:sa[2].slice(0)},r),Fe=new Th(Di,hr,Lh,innerWidth/innerHeight),Fe.ui=Je,Je.g=Fe,Je.shots.flora=Di.flora,Je.apply(),Ih(),Nn.get("t")&&(Fe.fixT=+Nn.get("t")),Nn.get("rain")&&(Fe.fixRain=+Nn.get("rain"))}var K1=matchMedia("(prefers-reduced-motion:reduce)").matches;K1&&(Je.set.shake=!1);Je.onSet=r=>{let t=r.quality==="auto"?l0():r.quality;Di&&Fe?.started&&t!==Gd&&(Gd=t,Je.note("Picture quality changes next time you open the game."))};var J1=()=>{let r="";try{r=localStorage.getItem("rastamon.age")??""}catch{}return r!=="1"};function Z1(){return new Promise(r=>{if(!J1())return r();cr(M("div.cut.pad",null,M("h2",{style:{"font-size":"1.7em","margin-bottom":".3em"}},"Grown-ups only"),M("p",null,"This game is made of ganja, swearing and very poor decisions. You need to be 18 or over."),M("div.row2",null,M("button.cut.btn.go",{"data-first":1,onclick:()=>{try{localStorage.setItem("rastamon.age","1")}catch{}Lh.start(),r()}},"I am 18 or over"),M("button.cut.btn",{onclick:()=>{location.href="../"}},"I am not")))),lr.querySelector(".btn")?.focus()})}function ra(r=""){lr.classList.remove("hide");let t=Vh(),e=pa(),n=M("input",{type:"text",maxLength:16,value:"",placeholder:"Your name","aria-label":"Your name",style:{padding:".45em .7em",border:"3px solid var(--ink)","font-size":"max(16px,1.1em)",width:"12em",background:"#fff"}});cr(M("div.cut.pad",null,r?M("p",{style:{"font-weight":700,"margin-bottom":".6em",color:"#a0241f"}},r):null,M("p",null,Ho?t?`Signed in as ${t.user}.`:"Online play uses your Wesscoastt account.":"Play on your own, or open your island to friends once you are in. It saves in this browser."),M("div.row2",null,Ho?t?M("button.cut.btn.go",{onclick:()=>or("online")},"Play online"):M("a.cut.btn.go",{href:"../#account",style:{"text-decoration":"none",color:"inherit"}},"Sign in to play online"):null,M("button.cut.btn",{onclick:()=>{if(!pa()&&!n.value.trim()){n.focus(),n.placeholder="Name first";return}or("solo",n.value.trim())}},e?`Carry on as ${e.name}`:"Play on your own"),M("button.cut.btn",{onclick:()=>Wd("",n.value.trim())},"Join a friend")),e?M("p",{style:{"margin-top":".8em"}},M("button",{style:{"text-decoration":"underline"},onclick:()=>cr(M("div.cut.pad",null,M("p",null,`Start again? ${e.name} and everything they grew will be gone from this browser.`),M("div.row2",null,M("button.cut.btn.no",{onclick:()=>{yf(),ra()}},"Start again"),M("button.cut.btn.go",{onclick:()=>ra()},"Keep it"))))},"Start the solo game again")):M("div",{style:{"margin-top":".9em"}},n))),hr.device!=="touch"&&lr.querySelector(".btn")?.focus()}function Wd(r,t="",e=""){let n=pa(),i=(l,c,h)=>M("input",{type:"text",maxLength:h,value:c,placeholder:l,"aria-label":l,autocomplete:"off",autocapitalize:"none",spellcheck:!1,style:{padding:".45em .7em",border:"3px solid var(--ink)","font-size":"max(16px,1.1em)",width:"12em",background:"#fff"}}),s=i("Their code",r,200),a=i("Your name",t,16),o=()=>{let l=ma(s.value);if(l.length!==6){s.focus();return}if(!n&&!a.value.trim()){a.focus(),a.placeholder="Name first";return}or("guest",a.value.trim(),l)};for(let l of[s,a])l.onkeydown=c=>{c.key==="Enter"&&o()};cr(M("div.cut.pad",null,e?M("p",{style:{"font-weight":700,"margin-bottom":".6em",color:"#a0241f"}},e):null,M("p",null,n?`You bring ${n.name}, your creatures and your stash, and you take home whatever you get.`:"Your friend finds the code in their menu, under Play with friends."),M("div",{style:{display:"flex","flex-wrap":"wrap",gap:".8em",margin:".9em 0"}},s,n?null:a),M("div.row2",null,M("button.cut.btn.go",{onclick:o},"Join them"),M("button.cut.btn",{onclick:()=>ra()},"Back")))),hr.device!=="touch"&&(r&&!n?a:r?lr.querySelector(".btn"):s)?.focus()}var kd=0;function or(r,t="Traveller",e=""){Lh.start(),clearTimeout(kd),cr(M("div.cut.pad",null,M("p",{style:{"font-weight":700}},r==="solo"?"Getting off the ferry":r==="guest"?"Rowing over to your friend":"Waiting for the island"),M("p.w"),r!=="solo"?M("div.row2",null,M("button.cut.btn",{onclick:()=>{ia?.close(),ra()}},"Never mind")):null)),r==="online"&&(kd=window.setTimeout(()=>{let a=c0.querySelector(".w");a&&(a.textContent="It goes to sleep when nobody is on it. The first person in waits about a minute.")},5e3));let n=!0,i={msg:a=>{if(a.t==="hi"){clearTimeout(kd),Fe.msg(a),lr.remove(),Fe.started=!0,n&&(n=!1,j1(!a.me.made));return}a.t!=="bye"&&Fe.msg(a)},down:(a,o)=>{o?(ia=null,Je.close(),document.body.append(Hd),Hd.append(lr),Fe.started=!1,r==="guest"?Wd(e,t,a):ra(a)):Fe.started&&Je.note(a,"bad")}},s=Nn.get("dev");ia?.close(),ia=r==="solo"?bf(t,i):r==="guest"?_f(e,t,i):Mf(Ho,s?async()=>({dev:s}):Sf,i),Fe.link=ia}Je.quit=()=>{ia?.close(),Je.close(),location.href="./"};function j1(r){if(Je.apply(),!r){Je.open("place","Tambrin");return}if(Nn.get("skip")){Fe.send({t:"look",look:Fe.me.look});return}r0(()=>{Je.captions(["The ferry did not wait. It was already leaving when you got off it.","It has not run since 1987, so that is fair enough.","You have half a joint, somebody else's bag, and no idea.","There is an office at the top of the jetty. The light is on."])}),Je.open("look","new")}var o0=performance.now(),Ao=0,Ro=0,zd=0,Od=!1,Bd=12;function h0(r){requestAnimationFrame(h0);let t=Math.min(.25,(r-o0)/1e3);if(o0=r,!Fe||!Di)return;if(!Fe.started){hr.tick(t);return}if(Fe.tick(t),xi.render(Di.scene,Fe.cam),Je.wantShot){let n=Je.wantShot;Je.wantShot=null,n()}let e=t*1e3;Fe.stats.ms+=(e-Fe.stats.ms)*.05,zd+=t,zd>1&&!document.hidden&&(zd=0,Fe.stats.ms>24?(Ao++,Ro=0):Fe.stats.ms<17.6?(Ro++,Ao=0):Ao=Ro=0,Ao>=2&&ar>.6?(ar=Math.max(.6,ar-.12),Ao=0,Od&&(Od=!1,Bd=Math.min(600,Bd*3)),Ih(),xi.render(Di.scene,Fe.cam)):Ro>=Bd&&ar<1&&(ar=Math.min(1,ar+.1),Od=!0,Ro=0,Ih(),xi.render(Di.scene,Fe.cam)))}Vd.addEventListener("webglcontextlost",r=>{r.preventDefault(),Je.note("The picture went away for a second. Hold on.")});requestAnimationFrame(h0);try{await Y1()}catch(r){throw cr(M("div.cut.pad",null,M("p",null,"The island did not load. "+(r?.message??"")),M("div.row2",null,M("button.cut.btn.go",{onclick:()=>location.reload()},"Try again")))),r}Nn.get("skip")||await Z1();Nn.get("solo")?or("solo",Nn.get("solo")):Nn.get("dev")?or("online"):Nn.has("join")?Wd(ma(Nn.get("join"))):Nn.get("play")==="online"&&Vh()?or("online"):Nn.get("play")==="solo"&&pa()?or("solo"):ra();window.ready=!0;
