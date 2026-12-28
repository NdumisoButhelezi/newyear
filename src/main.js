import './style.css'
var Df=0,Ah=1,Nf=2;var ya=1,Uf=2,rr=3,Ni=0,Wt=1,Ft=2,xi=0,ar=1,Mn=2,Rh=3,Ch=4,Ff=5;var rs=100,Of=101,Bf=102,zf=103,Gf=104,kf=200,Hf=201,Vf=202,Wf=203,Ih=204,Ph=205,Xf=206,qf=207,Yf=208,Zf=209,$f=210,Jf=211,Kf=212,Qf=213,jf=214,Ho=0,Vo=1,Wo=2,Bs=3,Xo=4,qo=5,Yo=6,Zo=7,Lh=0,ed=1,td=2,ei=0,Ma=1,Sa=2,ba=3,Ta=4,Ea=5,wa=6,as=7;var Dh=300,vi=301,Ui=302,Aa=303,Ra=304,zs=1e3,Yn=1001,$o=1002,wt=1003,El=1004;var Nh=1005;var an=1006,nd=1007;var os=1008;var un=1009,Uh=1010,Fh=1011,or=1012,wl=1013,zn=1014,on=1015,It=1016,Al=1017,Rl=1018,ls=1020,Oh=35902,Bh=35899,zh=1021,Gh=1022,Gn=1023,$n=1026,ti=1027,Cl=1028,Il=1029,Fi=1030,Pl=1031;var Ll=1033,Ca=33776,Ia=33777,Pa=33778,La=33779,Dl=35840,Nl=35841,Ul=35842,Fl=35843,Ol=36196,Bl=37492,zl=37496,Gl=37488,kl=37489,Da=37490,Hl=37491,Vl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,Zl=37813,$l=37814,Jl=37815,Kl=37816,Ql=37817,jl=37818,ec=37819,tc=37820,nc=37821,ic=36492,sc=36494,rc=36495,ac=36283,oc=36284,Na=36285,lc=36286;var Or=2300,Jo=2301,zo=2302,mh=2303,gh=2400,_h=2401,xh=2402;var id=3200;var cc=0,sd=1,yi="",rn="srgb",Br="srgb-linear",zr="linear",ut="srgb";var Go=7680;var rd=519,ad=512,od=513,ld=514,kh=515,cd=516,hd=517,Hh=518,Vh=519,Wh=35044;var Xh="300 es",En=2e3,Gs=2001;function Kp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Qp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qp.Float16Array=Float16Array);function jp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){let i=ks("canvas");return i.style.display="block",i}var Hu={},Hs=null;function Gr(...i){let e="THREE."+i.shift();Hs?Hs("log",e,...i):console.log(e,...i)}function fd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function He(...i){i=fd(i);let e="THREE."+i.shift();if(Hs)Hs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){i=fd(i);let e="THREE."+i.shift();if(Hs)Hs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zn(...i){let e=i.join(" ");e in Hu||(Hu[e]=!0,He(...i))}function dd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pd={[Ho]:Ho,[Wo]:Yo,[Xo]:Xo,[Bs]:qo,[Vo]:Vo,[Yo]:Wo,[Zo]:Zo,[qo]:Bs},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gc=Math.PI/180,Ko=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function em(i,e){return(i%e+e)%e}function kc(i,e,t){return(1-t)*i+t*e}function hc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function md(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==p||h!==f){let m=l*u+c*p+h*f+d*x;m<0&&(u=-u,p=-p,f=-f,x=-x,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),w=Math.sin(M);g=Math.sin(g*M)/w,o=Math.sin(o*M)/w,l=l*g+u*o,c=c*g+p*o,h=h*g+f*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+p*o,h=h*g+f*o,d=d*g+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],f=r[a+3];return e[t]=o*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-o*p,e[t+2]=c*f+h*p+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new P,Vu=new wn,Ye=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],f=n[8],x=s[0],m=s[3],g=s[6],M=s[1],w=s[4],S=s[7],R=s[2],E=s[5],_=s[8];return r[0]=a*x+o*M+l*R,r[3]=a*m+o*w+l*E,r[6]=a*g+o*S+l*_,r[1]=c*x+h*M+d*R,r[4]=c*m+h*w+d*E,r[7]=c*g+h*S+d*_,r[2]=u*x+p*M+f*R,r[5]=u*m+p*w+f*E,r[8]=u*g+p*S+f*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,f=t*d+n*u+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(e,t)),this}rotate(e){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-e)),this}translate(e,t){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vc=new Ye,Wu=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let i={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Br]:{primaries:e,whitePoint:n,transfer:zr,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var st=tm();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,Qo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xs===void 0&&(xs=ks("canvas")),xs.width=e.width,xs.height=e.height;let s=xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nm=0,Vs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var im=0,Xc=new P,jt=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=an,a=os,o=Gn,l=un,c=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Oi(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zs:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case $o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zs:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case $o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Dh;jt.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,S=(p+1)/2,R=(g+1)/2,E=(h+u)/4,_=(d+x)/4,T=(f+m)/4;return w>S&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=_/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=T/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=T/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-f)*(m-f)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-f)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},At=class extends jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kr=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,p,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,p,f,x,m)}set(e,t,n,s,r,a,o,l,c,h,d,u,p,f,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),a=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,f=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,x=c*d;t[0]=u+x*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,f=o*h,x=o*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,f=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,p=a*c,f=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sm,e,rm)}lookAt(e,t,n){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ei.crossVectors(n,pn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ei.crossVectors(n,pn)),Ei.normalize(),io.crossVectors(pn,Ei),s[0]=Ei.x,s[4]=io.x,s[8]=pn.x,s[1]=Ei.y,s[5]=io.y,s[9]=pn.y,s[2]=Ei.z,s[6]=io.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],f=n[2],x=n[6],m=n[10],g=n[14],M=n[3],w=n[7],S=n[11],R=n[15],E=s[0],_=s[4],T=s[8],N=s[12],b=s[1],C=s[5],L=s[9],I=s[13],U=s[2],B=s[6],V=s[10],z=s[14],$=s[3],X=s[7],K=s[11],oe=s[15];return r[0]=a*E+o*b+l*U+c*$,r[4]=a*_+o*C+l*B+c*X,r[8]=a*T+o*L+l*V+c*K,r[12]=a*N+o*I+l*z+c*oe,r[1]=h*E+d*b+u*U+p*$,r[5]=h*_+d*C+u*B+p*X,r[9]=h*T+d*L+u*V+p*K,r[13]=h*N+d*I+u*z+p*oe,r[2]=f*E+x*b+m*U+g*$,r[6]=f*_+x*C+m*B+g*X,r[10]=f*T+x*L+m*V+g*K,r[14]=f*N+x*I+m*z+g*oe,r[3]=M*E+w*b+S*U+R*$,r[7]=M*_+w*C+S*B+R*X,r[11]=M*T+w*L+S*V+R*K,r[15]=M*N+w*I+S*z+R*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],f=e[3],x=e[7],m=e[11],g=e[15],M=l*p-c*u,w=o*p-c*d,S=o*u-l*d,R=a*p-c*h,E=a*u-l*h,_=a*d-o*h;return t*(x*M-m*w+g*S)-n*(f*M-m*R+g*E)+s*(f*w-x*R+g*_)-r*(f*S-x*E+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],x=e[13],m=e[14],g=e[15],M=t*o-n*a,w=t*l-s*a,S=t*c-r*a,R=n*l-s*o,E=n*c-r*o,_=s*c-r*l,T=h*x-d*f,N=h*m-u*f,b=h*g-p*f,C=d*m-u*x,L=d*g-p*x,I=u*g-p*m,U=M*I-w*L+S*C+R*b-E*N+_*T;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return e[0]=(o*I-l*L+c*C)*B,e[1]=(s*L-n*I-r*C)*B,e[2]=(x*_-m*E+g*R)*B,e[3]=(u*E-d*_-p*R)*B,e[4]=(l*b-a*I-c*N)*B,e[5]=(t*I-s*b+r*N)*B,e[6]=(m*S-f*_-g*w)*B,e[7]=(h*_-u*S+p*w)*B,e[8]=(a*L-o*b+c*T)*B,e[9]=(n*b-t*L-r*T)*B,e[10]=(f*E-x*S+g*M)*B,e[11]=(d*S-h*E-p*M)*B,e[12]=(o*N-a*C-l*T)*B,e[13]=(t*C-n*N+s*T)*B,e[14]=(x*w-f*R-m*M)*B,e[15]=(h*R-d*w+u*M)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,f=r*d,x=a*h,m=a*d,g=o*d,M=l*c,w=l*h,S=l*d,R=n.x,E=n.y,_=n.z;return s[0]=(1-(x+g))*R,s[1]=(p+S)*R,s[2]=(f-w)*R,s[3]=0,s[4]=(p-S)*E,s[5]=(1-(u+g))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(f+w)*_,s[9]=(m-M)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),l=vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Dn.copy(this);let c=1/a,h=1/o,d=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,t.setFromRotationMatrix(Dn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=En,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),f,x;if(l)f=r/(a-r),x=a*r/(a-r);else if(o===En)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Gs)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=En,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),f,x;if(l)f=1/(a-r),x=a/(a-r);else if(o===En)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===Gs)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vs=new P,Dn=new lt,sm=new P(0,0,0),rm=new P(1,1,1),Ei=new P,io=new P,pn=new P,qu=new lt,Yu=new wn,_n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},am=0,Zu=new P,ys=new wn,ci=new lt,so=new P,Tr=new P,om=new P,lm=new wn,$u=new P(1,0,0),Ju=new P(0,1,0),Ku=new P(0,0,1),Qu={type:"added"},cm={type:"removed"},Ms={type:"childadded",child:null},qc={type:"childremoved",child:null},Yc=!0,Zc=!0,Vt=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new _n,n=new wn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ye}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Yc,this.matrixWorldAutoUpdate=Zc,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(Ju,e)}rotateZ(e){return this.rotateOnAxis(Ku,e)}translateOnAxis(e,t){return Zu.copy(e).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(Ju,e)}translateZ(e){return this.translateOnAxis(Ku,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Tr,so,this.up):ci.lookAt(so,Tr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ci),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cm),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc=e}};Vt.DEFAULT_UP=new P(0,1,0);var On=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},$i={h:0,s:0,l:0};function $c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=em(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=$c(a,r,e+1/3),this.g=$c(a,r,e),this.b=$c(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=_d[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return st.workingToColorSpace(Kt.copy(this),e),Math.round(rt(Kt.r*255,0,255))*65536+Math.round(rt(Kt.g*255,0,255))*256+Math.round(rt(Kt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Kt.copy(this),t);let n=Kt.r,s=Kt.g,r=Kt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=rn){st.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,s=Kt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL($i),Nn.s===0&&(Nn.h=$i.h),$i.s===0&&($i.h=Nn.h);let n=kc(Nn.h,$i.h,t),s=kc(Nn.s,$i.s,t),r=kc(Nn.l,$i.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Le;Le.NAMES=_d;var Vr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wr=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new P,hi=new P,Jc=new P,ui=new P,Ss=new P,bs=new P,ju=new P,Kc=new P,Qc=new P,jc=new P,eh=new pt,th=new pt,nh=new pt,Xs=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Un.subVectors(s,t),hi.subVectors(n,t),Jc.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(hi),l=Un.dot(Jc),c=hi.dot(hi),h=hi.dot(Jc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return r.set(1-p-f,f,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return eh.setScalar(0),th.setScalar(0),nh.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,n),nh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(eh,r.x),a.addScaledVector(th,r.y),a.addScaledVector(nh,r.z),a}static isFrontFacing(e,t,n,s){return Un.subVectors(n,t),hi.subVectors(e,t),Un.cross(hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Un.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,n),bs.subVectors(r,n),Kc.subVectors(e,n);let l=Ss.dot(Kc),c=bs.dot(Kc);if(l<=0&&c<=0)return t.copy(n);Qc.subVectors(e,s);let h=Ss.dot(Qc),d=bs.dot(Qc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ss,a);jc.subVectors(e,r);let p=Ss.dot(jc),f=bs.dot(jc);if(f>=0&&p<=f)return t.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(bs,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return ju.subVectors(r,s),o=(d-h)/(d-h+(p-f)),t.copy(s).addScaledVector(ju,o);let g=1/(m+x+u);return a=x*g,o=u*g,t.copy(n).addScaledVector(Ss,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ro.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(e.matrixWorld),this.union(ro)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Er),ao.subVectors(this.max,Er),Ts.subVectors(e.a,Er),Es.subVectors(e.b,Er),ws.subVectors(e.c,Er),!ih(um,Ts,Es,ws,ao)))return!1;wi.subVectors(Es,Ts),Ai.subVectors(ws,Es),Ji.subVectors(Ts,ws);let t=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-Ji.z,Ji.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,Ji.z,0,-Ji.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-Ji.y,Ji.x,0];return ih(t,Ts,Es,ws,ao)?(oo.crossVectors(wi,Ai),t=[oo.x,oo.y,oo.z],ih(t,Ts,Es,ws,ao)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new P,new P,new P,new P,new P,new P,new P,new P],Fn=new P,ro=new Kn,Ts=new P,Es=new P,ws=new P,wi=new P,Ai=new P,Ji=new P,Er=new P,ao=new P,oo=new P,Ki=new P,um=[1,0,0,0,1,0,0,0,1];function ih(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ki.fromArray(i,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=e.dot(Ki),c=t.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dt=new P,lo=new ie,fm=0,bt=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wh,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):md(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gd(e,this.array)}};var qs=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ys=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},dm=new Kn,wr=new P,sh=new P,Qn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(sh)),this.expandByPoint(wr.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pm=0,Tn=new lt,rh=new Vt,As=new P,mn=new Kn,Ar=new Kn,Xn=new P,co=new P,ho=new P,ft=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kp(e)?Ys:qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(co.addVectors(this.boundingBox.min,mn.min),ho.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(co),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(co.addVectors(mn.min,Ar.min),ho.addVectors(mn.max,Ar.max),mn.expandByPoint(co),mn.expandByPoint(ho)):(mn.expandByPoint(Ar.min),mn.expandByPoint(Ar.max))}mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xn.fromBufferAttribute(o,c),l&&(As.fromBufferAttribute(e,c),Xn.add(As)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new P,l[N]=new P;let h=new P,d=new P,u=new P,p=new ie,f=new ie,x=new ie,m=new P,g=new P;function M(N,b,C){c[N]=c[b]=c[C]=1,h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,b),u.fromBufferAttribute(n,C),p.fromBufferAttribute(r,N),f.fromBufferAttribute(r,b),x.fromBufferAttribute(r,C),d.sub(h),u.sub(h),f.sub(p),x.sub(p);let L=1/(f.x*x.y-x.x*f.y);isFinite(L)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(L),o[N].add(m),o[b].add(m),o[C].add(m),l[N].add(g),l[b].add(g),l[C].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let N=0,b=w.length;N<b;++N){let C=w[N],L=C.start,I=C.count;for(let U=L,B=Math.min(e.count,L+I);U<B;U+=3)M(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new P,R=new P,E=new P,_=new P;function T(N){E.fromBufferAttribute(s,N),_.copy(E);let b=o[N];S.copy(b),S.sub(E.multiplyScalar(E.dot(b))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),R.crossVectors(_,b);let L=R.dot(l[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,L)}for(let N=0,b=n.count;N<b;++N)c[N]&&T(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xn.fromBufferAttribute(e,t),Xn.normalize(),e.setXYZ(t,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let g=0;g<h;g++)u[f++]=c[p++]}return new bt(u,h,d)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wh,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ef(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ef(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ef(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var sn=new P,Zs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?uc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):md(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gd(e,this.data.array)}},ah=new P,mm=new P,gm=new Ye,gn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ah.subVectors(n,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gm.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_m=0,Bn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=ar,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ih,this.blendDst=Ph,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$s=class extends Bn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rs,Rr=new P,Cs=new P,Is=new P,Ps=new ie,Cr=new ie,xd=new lt,uo=new P,Ir=new P,fo=new P,tf=new ie,oh=new ie,nf=new ie,qr=class extends Vt{constructor(e=new $s){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xr(t,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new Zs(n,3,0,!1)),Rs.setAttribute("uv",new Zs(n,2,3,!1))}this.geometry=Rs,this.material=e,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),xd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Is.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Is.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;po(uo.set(-.5,-.5,0),Is,a,Cs,s,r),po(Ir.set(.5,-.5,0),Is,a,Cs,s,r),po(fo.set(.5,.5,0),Is,a,Cs,s,r),tf.set(0,0),oh.set(1,0),nf.set(1,1);let o=e.ray.intersectTriangle(uo,Ir,fo,!1,Rr);if(o===null&&(po(Ir.set(-.5,.5,0),Is,a,Cs,s,r),oh.set(0,1),o=e.ray.intersectTriangle(uo,fo,Ir,!1,Rr),o===null))return;let l=e.ray.origin.distanceTo(Rr);l<e.near||l>e.far||t.push({distance:l,point:Rr.clone(),uv:Xs.getInterpolation(Rr,uo,Ir,fo,tf,oh,nf,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function po(i,e,t,n,s,r){Ps.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Cr.x=r*Ps.x-s*Ps.y,Cr.y=s*Ps.x+r*Ps.y):Cr.copy(Ps),i.copy(e),i.x+=Cr.x,i.y+=Cr.y,i.applyMatrix4(xd)}var di=new P,lh=new P,mo=new P,go=new P,Js=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lh.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),go.copy(this.origin).sub(lh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(mo),o=go.dot(this.direction),l=-go.dot(mo),c=go.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=r*h,d>=0)if(u>=-f)if(u<=f){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(lh).addScaledVector(mo,u),p}intersectSphere(e,t){if(e.radius<0)return null;di.subVectors(e.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,f=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,M=n.y-a.y,w=n.z-a.z,S=Math.abs(l),R=Math.abs(c),E=Math.abs(h),_,T,N,b,C,L,I,U,B,V,z,$;if(S>=R&&S>=E?(N=l,L=d,B=f,$=g,l>=0?(_=c,T=h,b=u,C=p,I=x,U=m,V=M,z=w):(_=h,T=c,b=p,C=u,I=m,U=x,V=w,z=M)):R>=E?(N=c,L=u,B=x,$=M,c>=0?(_=h,T=l,b=p,C=d,I=m,U=f,V=w,z=g):(_=l,T=h,b=d,C=p,I=f,U=m,V=g,z=w)):(N=h,L=p,B=m,$=w,h>=0?(_=l,T=c,b=d,C=u,I=f,U=x,V=g,z=M):(_=c,T=l,b=u,C=d,I=x,U=f,V=M,z=g)),N===0)return null;let X=_/N,K=T/N,oe=1/N,fe=b-X*L,Oe=C-K*L,W=I-X*B,Z=U-K*B,ce=V-X*$,Re=z-K*$,he=ce*Z-Re*W,we=fe*Re-Oe*ce,ze=W*Oe-Z*fe;if(s){if(he<0||we<0||ze<0)return null}else if((he<0||we<0||ze<0)&&(he>0||we>0||ze>0))return null;let De=he+we+ze;if(De===0)return null;let Ve=oe*(he*L+we*B+ze*$);return(De>0?Ve<0:Ve>0)?null:this.at(Ve/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sf=new lt,Qi=new Js,_o=new Qn,rf=new P,xo=new P,vo=new P,yo=new P,af=new P,of=new P,lf=new P,Mo=new ie,So=new ie,bo=new ie,ch=new pt,To=new pt,cf=new P,Eo=new P,ct=class extends Vt{constructor(e=new ft,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){To.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(ch.fromBufferAttribute(a[c],t),o?To.addScaledVector(ch,d):To.addScaledVector(ch.sub(n),d))}n.add(To)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(_o.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(_o,rf)===null||Qi.origin.distanceToSquared(rf)>(e.far-e.near)**2))&&(sf.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(sf),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let m=u[f],g=a[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=M,R=w;S<R;S+=3){let E=o.getX(S),_=o.getX(S+1),T=o.getX(S+2);s=wo(this,g,e,n,c,h,d,E,_,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let M=o.getX(m),w=o.getX(m+1),S=o.getX(m+2);s=wo(this,a,e,n,c,h,d,M,w,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let m=u[f],g=a[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=M,R=w;S<R;S+=3){let E=S,_=S+1,T=S+2;s=wo(this,g,e,n,c,h,d,E,_,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let M=m,w=m+1,S=m+2;s=wo(this,a,e,n,c,h,d,M,w,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function xm(i,e,t,n,s,r,a,o){let l;if(e.side===Wt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ni,o),l===null)return null;Eo.copy(o),Eo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Eo);return c<t.near||c>t.far?null:{distance:c,point:Eo.clone(),object:i}}function wo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,xo),i.getVertexAttribute("position",l,vo),i.getVertexAttribute("position",c,yo);let h=xm(i,e,t,n,xo,vo,yo,cf);if(h){let d=new P;Xs.getBarycoord(cf,xo,vo,yo,d),s&&(i.getVertexAttribute("uv",o,Mo),i.getVertexAttribute("uv",l,So),i.getVertexAttribute("uv",c,bo),h.uv=new ie().addScaledVector(Mo,d.x).addScaledVector(So,d.y).addScaledVector(bo,d.z)),r&&(i.getVertexAttribute("uv1",o,Mo),i.getVertexAttribute("uv1",l,So),i.getVertexAttribute("uv1",c,bo),h.uv1=new ie().addScaledVector(Mo,d.x).addScaledVector(So,d.y).addScaledVector(bo,d.z)),a&&(i.getVertexAttribute("normal",o,af),i.getVertexAttribute("normal",l,of),i.getVertexAttribute("normal",c,lf),h.normal=new P().addScaledVector(af,d.x).addScaledVector(of,d.y).addScaledVector(lf,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};Xs.getNormal(xo,vo,yo,u.normal),h.face=u,h.barycoord=d}return h}var Yr=class extends jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=wt,h=wt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class extends bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new lt,hf=new lt,Ao=[],uf=new Kn,vm=new lt,Pr=new ct,Lr=new Qn,Zr=class extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),uf.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),Lr.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),e.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),hf.multiplyMatrices(n,Ls),Pr.matrixWorld=hf,Pr.raycast(e,Ao);for(let a=0,o=Ao.length;a<o;a++){let l=Ao[a];l.instanceId=r,l.object=this,t.push(l)}Ao.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yr(new Float32Array(s*this.count),s,this.count,Cl,on));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ji=new Qn,ym=new ie(.5,.5),Ro=new P,Ci=class{constructor(e=new gn,t=new gn,n=new gn,s=new gn,r=new gn,a=new gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],f=r[8],x=r[9],m=r[10],g=r[11],M=r[12],w=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,p-h,g-f,R-M).normalize(),s[1].setComponents(c+a,p+h,g+f,R+M).normalize(),s[2].setComponents(c+o,p+d,g+x,R+w).normalize(),s[3].setComponents(c-o,p-d,g-x,R-w).normalize(),n)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,p-u,g-m,R-S).normalize();else if(s[4].setComponents(c-l,p-u,g-m,R-S).normalize(),t===En)s[5].setComponents(c+l,p+u,g+m,R+S).normalize();else if(t===Gs)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let t=ym.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ro.x=s.normal.x>0?e.max.x:e.min.x,Ro.y=s.normal.y>0?e.max.y:e.min.y,Ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ff=new lt,tl=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ff.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(ff,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ci),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ks=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nl=new P,il=new P,df=new lt,Dr=new Js,Co=new Qn,hh=new P,pf=new P,sl=class extends Vt{constructor(e=new ft,t=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)nl.fromBufferAttribute(t,s-1),il.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=nl.distanceTo(il);e.setAttribute("lineDistance",new Ke(n,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,e.ray.intersectsSphere(Co)===!1)return;df.copy(s).invert(),Dr.copy(e.ray).applyMatrix4(df);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=p,m=f-1;x<m;x+=c){let g=h.getX(x),M=h.getX(x+1),w=Io(this,e,Dr,l,g,M,x);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(f-1),m=h.getX(p),g=Io(this,e,Dr,l,x,m,f-1);g&&t.push(g)}}else{let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=p,m=f-1;x<m;x+=c){let g=Io(this,e,Dr,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Io(this,e,Dr,l,f-1,p,f-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Io(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(nl.fromBufferAttribute(o,s),il.fromBufferAttribute(o,r),t.distanceSqToSegment(nl,il,hh,pf)>n)return;hh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(hh);if(!(c<e.near||c>e.far))return{distance:c,point:pf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var mf=new P,gf=new P,$r=class extends sl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)mf.fromBufferAttribute(t,s),gf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mf.distanceTo(gf);e.setAttribute("lineDistance",new Ke(n,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rl=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_f=new lt,vh=new Js,Po=new Qn,Lo=new P,jn=class extends Vt{constructor(e=new ft,t=new rl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;_f.copy(s).invert(),vh.copy(e.ray).applyMatrix4(_f);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=u,x=p;f<x;f++){let m=c.getX(f);Lo.fromBufferAttribute(d,m),xf(Lo,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let f=u,x=p;f<x;f++)Lo.fromBufferAttribute(d,f),xf(Lo,f,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xf(i,e,t,n,s,r,a){let o=vh.distanceSqToPoint(i);if(o<t){let l=new P;vh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Jr=class extends jt{constructor(e=[],t=vi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gi=class extends jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends jt{constructor(e,t,n=zn,s,r,a,o=wt,l=wt,c,h=$n,d=1){if(h!==$n&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Kr=class extends _i{constructor(e,t=zn,n=vi,s,r,a=wt,o=wt,l,c=$n){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qr=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},en=class i extends ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,s,a,2),f("x","z","y",1,-1,e,n,-t,s,a,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2));function f(x,m,g,M,w,S,R,E,_,T,N){let b=S/_,C=R/T,L=S/2,I=R/2,U=E/2,B=_+1,V=T+1,z=0,$=0,X=new P;for(let K=0;K<V;K++){let oe=K*C-I;for(let fe=0;fe<B;fe++){let Oe=fe*b-L;X[x]=Oe*M,X[m]=oe*w,X[g]=U,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=E>0?1:-1,h.push(X.x,X.y,X.z),d.push(fe/_),d.push(1-K/T),z+=1}}for(let K=0;K<T;K++)for(let oe=0;oe<_;oe++){let fe=u+oe+B*K,Oe=u+oe+B*(K+1),W=u+(oe+1)+B*(K+1),Z=u+(oe+1)+B*K;l.push(fe,Oe,Z),l.push(Oe,W,Z),$+=6}o.addGroup(p,$,N),p+=$,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var xn=class i extends ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],f=0,x=[],m=n/2,g=0;M(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2));function M(){let S=new P,R=new P,E=0,_=(t-e)/n;for(let T=0;T<=r;T++){let N=[],b=T/r,C=b*(t-e)+e;for(let L=0;L<=s;L++){let I=L/s,U=I*l+o,B=Math.sin(U),V=Math.cos(U);R.x=C*B,R.y=-b*n+m,R.z=C*V,d.push(R.x,R.y,R.z),S.set(B,_,V).normalize(),u.push(S.x,S.y,S.z),p.push(I,1-b),N.push(f++)}x.push(N)}for(let T=0;T<s;T++)for(let N=0;N<r;N++){let b=x[N][T],C=x[N+1][T],L=x[N+1][T+1],I=x[N][T+1];(e>0||N!==0)&&(h.push(b,C,I),E+=3),(t>0||N!==r-1)&&(h.push(C,L,I),E+=3)}c.addGroup(g,E,0),g+=E}function w(S){let R=f,E=new ie,_=new P,T=0,N=S===!0?e:t,b=S===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*b,0),u.push(0,b,0),p.push(.5,.5),f++;let C=f;for(let L=0;L<=s;L++){let U=L/s*l+o,B=Math.cos(U),V=Math.sin(U);_.x=N*V,_.y=m*b,_.z=N*B,d.push(_.x,_.y,_.z),u.push(0,b,0),E.x=B*.5+.5,E.y=V*.5*b+.5,p.push(E.x,E.y),f++}for(let L=0;L<s;L++){let I=R+L,U=C+L;S===!0?h.push(U,U+1,I):h.push(U+1,U,I),T+=3}c.addGroup(g,T,S===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var al=class i extends ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let w=new P,S=new P,R=new P;for(let E=0;E<t.length;E+=3)p(t[E+0],w),p(t[E+1],S),p(t[E+2],R),l(w,S,R,M)}function l(M,w,S,R){let E=R+1,_=[];for(let T=0;T<=E;T++){_[T]=[];let N=M.clone().lerp(S,T/E),b=w.clone().lerp(S,T/E),C=E-T;for(let L=0;L<=C;L++)L===0&&T===E?_[T][L]=N:_[T][L]=N.clone().lerp(b,L/C)}for(let T=0;T<E;T++)for(let N=0;N<2*(E-T)-1;N++){let b=Math.floor(N/2);N%2===0?(u(_[T][b+1]),u(_[T+1][b]),u(_[T][b])):(u(_[T][b+1]),u(_[T+1][b+1]),u(_[T+1][b]))}}function c(M){let w=new P;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(M),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function h(){let M=new P;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];let S=m(M)/2/Math.PI+.5,R=g(M)/Math.PI+.5;a.push(S,1-R)}f(),d()}function d(){for(let M=0;M<a.length;M+=6){let w=a[M+0],S=a[M+2],R=a[M+4],E=Math.max(w,S,R),_=Math.min(w,S,R);E>.9&&_<.1&&(w<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,w){let S=M*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function f(){let M=new P,w=new P,S=new P,R=new P,E=new ie,_=new ie,T=new ie;for(let N=0,b=0;N<r.length;N+=9,b+=6){M.set(r[N+0],r[N+1],r[N+2]),w.set(r[N+3],r[N+4],r[N+5]),S.set(r[N+6],r[N+7],r[N+8]),E.set(a[b+0],a[b+1]),_.set(a[b+2],a[b+3]),T.set(a[b+4],a[b+5]),R.copy(M).add(w).add(S).divideScalar(3);let C=m(R);x(E,b+0,M,C),x(_,b+2,w,C),x(T,b+4,S,C)}}function x(M,w,S,R){R<0&&M.x===1&&(a[w]=M.x-1),S.x===0&&S.z===0&&(a[w]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ie:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new lt;for(let p=0;p<=e;p++){let f=p/e;s[p]=this.getTangentAt(f,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(rt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(rt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qs=class extends vn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ol=class extends Qs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var vf=new P,yf=new P,uh=new qh,fh=new qh,dh=new qh,Ii=class extends vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(yf.subVectors(s[0],s[1]).add(s[0]),c=yf);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),uh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,f,x,m),fh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,f,x,m),dh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,f,x,m)}else this.curveType==="catmullrom"&&(uh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),fh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),dh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(uh.calc(l),fh.calc(l),dh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Mm(i,e){let t=1-i;return t*t*e}function Sm(i,e){return 2*(1-i)*i*e}function bm(i,e){return i*i*e}function Ur(i,e,t,n){return Mm(i,e)+Sm(i,t)+bm(i,n)}function Tm(i,e){let t=1-i;return t*t*t*e}function Em(i,e){let t=1-i;return 3*t*t*i*e}function wm(i,e){return 3*(1-i)*i*i*e}function Am(i,e){return i*i*i*e}function Fr(i,e,t,n,s){return Tm(i,e)+Em(i,t)+wm(i,n)+Am(i,s)}var jr=class extends vn{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(e,s.x,r.x,a.x,o.x),Fr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends vn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(e,s.x,r.x,a.x,o.x),Fr(e,s.y,r.y,a.y,o.y),Fr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends vn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends vn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends vn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends vn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y),Ur(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Mf(o,l.x,c.x,h.x,d.x),Mf(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},hl=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:Ii,CubicBezierCurve:jr,CubicBezierCurve3:ll,EllipseCurve:Qs,LineCurve:ea,LineCurve3:cl,QuadraticBezierCurve:ta,QuadraticBezierCurve3:na,SplineCurve:ia}),ul=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new hl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},sa=class extends ul{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ea(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ta(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new jr(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ia(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Qs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},js=class extends sa{constructor(e){super(e),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new sa().fromJSON(s))}return this}};function Rm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=vd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Dm(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let p=i[u],f=i[u+1];p<o&&(o=p),f<l&&(l=f),p>h&&(h=p),f>d&&(d=f)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ra(r,a,t,o,l,c,0),a}function vd(i,e,t,n,s){let r;if(s===Wm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Sf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Sf(a/n|0,i[a],i[a+1],r);return r&&er(r,r.next)&&(oa(r),r=r.next),r}function ts(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(er(t,t.next)||Et(t.prev,t,t.next)===0)){if(oa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ra(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Bm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Im(i,n,s,r):Cm(i)){e.push(l.i,i.i,c.i),oa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Pm(ts(i),e),ra(i,e,t,n,s,r,2)):a===2&&Lm(i,e,t,n,s,r):ra(ts(i),e,t,n,s,r,1);break}}}function Cm(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&Nr(s,o,r,l,a,c,f.x,f.y)&&Et(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Im(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Et(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),f=Math.min(h,d,u),x=Math.max(o,l,c),m=Math.max(h,d,u),g=yh(p,f,e,t,n),M=yh(x,m,e,t,n),w=i.prevZ,S=i.nextZ;for(;w&&w.z>=g&&S&&S.z<=M;){if(w.x>=p&&w.x<=x&&w.y>=f&&w.y<=m&&w!==s&&w!==a&&Nr(o,h,l,d,c,u,w.x,w.y)&&Et(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=p&&S.x<=x&&S.y>=f&&S.y<=m&&S!==s&&S!==a&&Nr(o,h,l,d,c,u,S.x,S.y)&&Et(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=g;){if(w.x>=p&&w.x<=x&&w.y>=f&&w.y<=m&&w!==s&&w!==a&&Nr(o,h,l,d,c,u,w.x,w.y)&&Et(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=M;){if(S.x>=p&&S.x<=x&&S.y>=f&&S.y<=m&&S!==s&&S!==a&&Nr(o,h,l,d,c,u,S.x,S.y)&&Et(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Pm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!er(n,s)&&Md(n,t,t.next,s)&&aa(n,s)&&aa(s,n)&&(e.push(n.i,t.i,s.i),oa(t),oa(t.next),t=i=s),t=t.next}while(t!==i);return ts(t)}function Lm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&km(a,o)){let l=Sd(a,o);a=ts(a,a.next),l=ts(l,l.next),ra(a,e,t,n,s,r,0),ra(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Dm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=vd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Gm(c))}s.sort(Nm);for(let r=0;r<s.length;r++)t=Um(s[r],t);return t}function Nm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Um(i,e){let t=Fm(i,e);if(!t)return e;let n=Sd(t,i);return ts(n,n.next),ts(t,t.next)}function Fm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(er(i,t))return t;do{if(er(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&yd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);aa(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Om(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Om(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function Bm(i,e,t,n){let s=i;do s.z===0&&(s.z=yh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zm(s)}function zm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function yh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Gm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function yd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Nr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&yd(i,e,t,n,s,r,a,o)}function km(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hm(i,e)&&(aa(i,e)&&aa(e,i)&&Vm(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||er(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function er(i,e){return i.x===e.x&&i.y===e.y}function Md(i,e,t,n){let s=No(Et(i,e,t)),r=No(Et(i,e,n)),a=No(Et(t,n,i)),o=No(Et(t,n,e));return!!(s!==r&&a!==o||s===0&&Do(i,t,e)||r===0&&Do(i,n,e)||a===0&&Do(t,i,n)||o===0&&Do(t,e,n))}function Do(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function No(i){return i>0?1:i<0?-1:0}function Hm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Md(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function aa(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function Vm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Sd(i,e){let t=Mh(i.i,i.x,i.y),n=Mh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Sf(i,e,t,n){let s=Mh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Sh=class{static triangulate(e,t,n=2){return Rm(e,t,n)}},es=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];bf(e),Tf(n,e);let a=e.length;t.forEach(bf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Tf(n,t[l]);let o=Sh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function bf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Tf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var la=class i extends ft{constructor(e=new js([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Xm,w,S=!1,R,E,_,T;if(g){w=g.getSpacedPoints(h),S=!0,u=!1;let te=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,te),E=new P,_=new P,T=new P}u||(m=0,p=0,f=0,x=0);let N=o.extractPoints(c),b=N.shape,C=N.holes;!es.isClockWise(b)&&(b=b.reverse());for(let te=0,de=C.length;te<de;te++){let le=C[te];es.isClockWise(le)&&(C[te]=le.reverse())}function I(te){let le=10000000000000001e-36,j=te[0];for(let Y=1;Y<=te.length;Y++){let _e=Y%te.length,ue=te[_e],Ne=ue.x-j.x,Je=ue.y-j.y,nt=Ne*Ne+Je*Je,F=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(j.x),Math.abs(j.y)),_t=le*F*F;if(nt<=_t){te.splice(_e,1),Y--;continue}j=ue}}I(b),C.forEach(I);let U=C.length,B=b;for(let te=0;te<U;te++){let de=C[te];b=b.concat(de)}function V(te,de,le){return de||ke("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(de,le)}let z=b.length;function $(te,de,le){let j,Y,_e,ue=te.x-de.x,Ne=te.y-de.y,Je=le.x-te.x,nt=le.y-te.y,F=ue*ue+Ne*Ne,_t=ue*nt-Ne*Je;if(Math.abs(_t)>Number.EPSILON){let Ze=Math.sqrt(F),xt=Math.sqrt(Je*Je+nt*nt),me=de.x-Ne/Ze,Rt=de.y+ue/Ze,Ge=le.x-nt/xt,qe=le.y+Je/xt,A=((Ge-me)*nt-(qe-Rt)*Je)/(ue*nt-Ne*Je);j=me+ue*A-te.x,Y=Rt+Ne*A-te.y;let v=j*j+Y*Y;if(v<=2)return new ie(j,Y);_e=Math.sqrt(v/2)}else{let Ze=!1;ue>Number.EPSILON?Je>Number.EPSILON&&(Ze=!0):ue<-Number.EPSILON?Je<-Number.EPSILON&&(Ze=!0):Math.sign(Ne)===Math.sign(nt)&&(Ze=!0),Ze?(j=-Ne,Y=ue,_e=Math.sqrt(F)):(j=ue,Y=Ne,_e=Math.sqrt(F/2))}return new ie(j/_e,Y/_e)}let X=[];for(let te=0,de=B.length,le=de-1,j=te+1;te<de;te++,le++,j++)le===de&&(le=0),j===de&&(j=0),X[te]=$(B[te],B[le],B[j]);let K=[],oe,fe=X.concat();for(let te=0,de=U;te<de;te++){let le=C[te];oe=[];for(let j=0,Y=le.length,_e=Y-1,ue=j+1;j<Y;j++,_e++,ue++)_e===Y&&(_e=0),ue===Y&&(ue=0),oe[j]=$(le[j],le[_e],le[ue]);K.push(oe),fe=fe.concat(oe)}let Oe;if(m===0)Oe=es.triangulateShape(B,C);else{let te=[],de=[];for(let le=0;le<m;le++){let j=le/m,Y=p*Math.cos(j*Math.PI/2),_e=f*Math.sin(j*Math.PI/2)+x;for(let ue=0,Ne=B.length;ue<Ne;ue++){let Je=V(B[ue],X[ue],_e);we(Je.x,Je.y,-Y),j===0&&te.push(Je)}for(let ue=0,Ne=U;ue<Ne;ue++){let Je=C[ue];oe=K[ue];let nt=[];for(let F=0,_t=Je.length;F<_t;F++){let Ze=V(Je[F],oe[F],_e);we(Ze.x,Ze.y,-Y),j===0&&nt.push(Ze)}j===0&&de.push(nt)}}Oe=es.triangulateShape(te,de)}let W=Oe.length,Z=f+x;for(let te=0;te<z;te++){let de=u?V(b[te],fe[te],Z):b[te];S?(_.copy(R.normals[0]).multiplyScalar(de.x),E.copy(R.binormals[0]).multiplyScalar(de.y),T.copy(w[0]).add(_).add(E),we(T.x,T.y,T.z)):we(de.x,de.y,0)}for(let te=1;te<=h;te++)for(let de=0;de<z;de++){let le=u?V(b[de],fe[de],Z):b[de];S?(_.copy(R.normals[te]).multiplyScalar(le.x),E.copy(R.binormals[te]).multiplyScalar(le.y),T.copy(w[te]).add(_).add(E),we(T.x,T.y,T.z)):we(le.x,le.y,d/h*te)}for(let te=m-1;te>=0;te--){let de=te/m,le=p*Math.cos(de*Math.PI/2),j=f*Math.sin(de*Math.PI/2)+x;for(let Y=0,_e=B.length;Y<_e;Y++){let ue=V(B[Y],X[Y],j);we(ue.x,ue.y,d+le)}for(let Y=0,_e=C.length;Y<_e;Y++){let ue=C[Y];oe=K[Y];for(let Ne=0,Je=ue.length;Ne<Je;Ne++){let nt=V(ue[Ne],oe[Ne],j);S?we(nt.x,nt.y+w[h-1].y,w[h-1].x+le):we(nt.x,nt.y,d+le)}}}ce(),Re();function ce(){let te=s.length/3;if(u){let de=0,le=z*de;for(let j=0;j<W;j++){let Y=Oe[j];ze(Y[2]+le,Y[1]+le,Y[0]+le)}de=h+m*2,le=z*de;for(let j=0;j<W;j++){let Y=Oe[j];ze(Y[0]+le,Y[1]+le,Y[2]+le)}}else{for(let de=0;de<W;de++){let le=Oe[de];ze(le[2],le[1],le[0])}for(let de=0;de<W;de++){let le=Oe[de];ze(le[0]+z*h,le[1]+z*h,le[2]+z*h)}}n.addGroup(te,s.length/3-te,0)}function Re(){let te=s.length/3,de=0;he(B,de),de+=B.length;for(let le=0,j=C.length;le<j;le++){let Y=C[le];he(Y,de),de+=Y.length}n.addGroup(te,s.length/3-te,1)}function he(te,de){let le=te.length;for(;--le>=0;){let j=le,Y=le-1;Y<0&&(Y=te.length-1);for(let _e=0,ue=h+m*2;_e<ue;_e++){let Ne=z*_e,Je=z*(_e+1),nt=de+j+Ne,F=de+Y+Ne,_t=de+Y+Je,Ze=de+j+Je;De(nt,F,_t,Ze)}}}function we(te,de,le){l.push(te),l.push(de),l.push(le)}function ze(te,de,le){Ve(te),Ve(de),Ve(le);let j=s.length/3,Y=M.generateTopUV(n,s,j-3,j-2,j-1);$e(Y[0]),$e(Y[1]),$e(Y[2])}function De(te,de,le,j){Ve(te),Ve(de),Ve(j),Ve(de),Ve(le),Ve(j);let Y=s.length/3,_e=M.generateSideWallUV(n,s,Y-6,Y-3,Y-2,Y-1);$e(_e[0]),$e(_e[1]),$e(_e[3]),$e(_e[1]),$e(_e[2]),$e(_e[3])}function Ve(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function $e(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return qm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new hl[s.type]().fromJSON(s)),new i(n,e.options)}},Xm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ie(r,a),new ie(o,l),new ie(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],p=e[s*3+1],f=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ie(a,1-l),new ie(c,1-d),new ie(u,1-f),new ie(x,1-g)]:[new ie(o,1-l),new ie(h,1-d),new ie(p,1-f),new ie(m,1-g)]}};function qm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ca=class i extends al{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var An=class i extends ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,p=[],f=[],x=[],m=[];for(let g=0;g<h;g++){let M=g*u-a;for(let w=0;w<c;w++){let S=w*d-r;f.push(S,-M,0),x.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let w=M+c*g,S=M+c*(g+1),R=M+1+c*(g+1),E=M+1+c*g;p.push(w,S,E),p.push(S,R,E)}this.setIndex(p),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ns=class i extends ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new P,u=new P,p=[],f=[],x=[],m=[];for(let g=0;g<=n;g++){let M=[],w=g/n,S=a+w*o,R=e*Math.cos(S),E=Math.sqrt(e*e-R*R),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let N=T/t,b=s+N*r;d.x=-E*Math.cos(b),d.y=R,d.z=E*Math.sin(b),f.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(N+_,1-w),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let w=h[g][M+1],S=h[g][M],R=h[g+1][M],E=h[g+1][M+1];(g!==0||a>0)&&p.push(w,S,E),(g!==n-1||l<Math.PI)&&p.push(S,R,E)}this.setIndex(p),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var is=class i extends ft{constructor(e=new na(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ie,h=new P,d=[],u=[],p=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2));function x(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),M(),g()}function m(w){h=e.getPointAt(w/t,h);let S=a.normals[w],R=a.binormals[w];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,T=Math.sin(_),N=-Math.cos(_);l.x=N*S.x+T*R.x,l.y=N*S.y+T*R.y,l.z=N*S.z+T*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let w=1;w<=t;w++)for(let S=1;S<=s;S++){let R=(s+1)*(w-1)+(S-1),E=(s+1)*w+(S-1),_=(s+1)*w+S,T=(s+1)*(w-1)+S;f.push(R,E,T),f.push(E,_,T)}}function M(){for(let w=0;w<=t;w++)for(let S=0;S<=s;S++)c.x=w/t,c.y=S/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new hl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ef(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ef(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=cs(i[t]);for(let s in n)e[s]=n[s]}return e}function Ef(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ym(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var kn={clone:cs,merge:tn},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mt=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=$m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=Ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tr=class extends mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ha=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var fl=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends Pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _h:r=e,o=2*t-n;break;case xh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _h:a=e,l=2*n-t;break;case xh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-t)/(s-t),x=f*f,m=x*f,g=-u*m+2*u*x-u*f,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*f+1,w=(-1-p)*m+(1.5+p)*x+.5*f,S=p*m-p*x;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+M*a[c+R]+w*a[l+R]+S*a[d+R];return r}},ml=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},gl=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_l=class extends Pi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let f=(n-t)/(s-t),x=1-f;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*f;return r}let u=o*2,p=e-1;for(let f=0;f!==o;++f){let x=a[c+f],m=a[l+f],g=p*u+f*2,M=d[g],w=d[g+1],S=e*u+f*2,R=h[S],E=h[S+1],_=Km(n,t,M,R,s);r[f]=bd(_,x,w,E,m)}return r}};function bd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Jm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Km(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=bd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Jm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ds(t,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ds(e.times,Array),values:Ds(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Uo(e.settings)&&(n.settings={inTangents:Ds(e.settings.inTangents,Array),outTangents:Ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case Jo:t=this.InterpolantFactoryMethodLinear;break;case zo:t=this.InterpolantFactoryMethodSmooth;break;case mh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Uo(this.settings)&&(wf(this.settings.inTangents,e),wf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Uo(this.settings)&&(Af(this.settings.inTangents,e),Af(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&jp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let f=0;f!==n;++f){let x=t[d+f];if(x!==t[u+f]||x!==t[p+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Af(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Jo;var Li=class extends yn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Or;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};xl.prototype.ValueTypeName="color";var vl=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};vl.prototype.ValueTypeName="number";var yl=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ua=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends yn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Or;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Ml.prototype.ValueTypeName="vector";var ko={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Rf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Rf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Rf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Sl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Td=new Sl,nr=class{constructor(e){this.manager=e!==void 0?e:Td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=new WeakMap,bl=class extends nr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ko.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Ns.get(a);d===void 0&&(d=[],Ns.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=ks("img");function l(){h(),t&&t(this);let d=Ns.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onLoad&&p.onLoad(this)}Ns.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),ko.remove(`image:${e}`);let u=Ns.get(this)||[];for(let p=0;p<u.length;p++){let f=u[p];f.onError&&f.onError(d)}Ns.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ko.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var fa=class extends nr{constructor(e){super(e)}load(e,t,n,s){let r=new jt,a=new bl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ir=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},da=class extends ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ph=new lt,Cf=new P,If=new P,pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cf),If.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(If),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ph,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Gs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fo=new P,Oo=new wn,qn=new P,ma=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fo,Oo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Fo,Oo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ri=new P,Pf=new ie,Lf=new ie,Qt=class extends ma{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ko*2*Math.atan(Math.tan(Gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,Pf,Lf),t.subVectors(Lf,Pf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var bh=class extends pa{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},ga=class extends ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ss=class extends ma{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Th=class extends pa{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_a=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Th}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xa=class extends ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Us=-90,Fs=1,sr=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Us,Fs,e,t);s.layers=this.layers,this.add(s);let r=new Qt(Us,Fs,e,t);r.layers=this.layers,this.add(r);let a=new Qt(Us,Fs,e,t);a.layers=this.layers,this.add(a);let o=new Qt(Us,Fs,e,t);o.layers=this.layers,this.add(o);let l=new Qt(Us,Fs,e,t);l.layers=this.layers,this.add(l);let c=new Qt(Us,Fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Tl=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},va=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Qm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Qm(){this._document.hidden===!1&&this.reset()}var Zh="\\[\\]\\.:\\/",jm=new RegExp("["+Zh+"]","g"),$h="[^"+Zh+"]",eg="[^"+Zh.replace("\\.","")+"]",tg=/((?:WC+[\/:])*)/.source.replace("WC",$h),ng=/(WCOD+)?/.source.replace("WCOD",eg),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),rg=new RegExp("^"+tg+ng+ig+sg+"$"),ag=["material","materials","bones","map"],Bo=["__proto__","constructor","prototype"],Eh=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(e){let t=rg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ag.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bo.includes(n)||Bo.includes(t.objectIndex)||Bo.includes(s)||Bo.includes(r)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Eh;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vy=new Float32Array(1);var wh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Jh(i,e,t,n){let s=og(n);switch(t){case zh:return i*e;case Cl:return i*e/s.components*s.byteLength;case Il:return i*e/s.components*s.byteLength;case Fi:return i*e*2/s.components*s.byteLength;case Pl:return i*e*2/s.components*s.byteLength;case Gh:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case Ll:return i*e*4/s.components*s.byteLength;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nl:case Fl:return Math.max(i,16)*Math.max(e,8)/4;case Dl:case Ul:return Math.max(i,8)*Math.max(e,8)/2;case Ol:case Bl:case Gl:case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zl:case Da:case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ic:case sc:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ac:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Na:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function og(i){switch(i){case un:case Uh:return{byteLength:1,components:1};case or:case Fh:case It:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case zn:case wl:case on:return{byteLength:4,components:1};case Oh:case Bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dg(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let f=1;f<u.length;f++){let x=u[p],m=u[f];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,u[p]=m)}u.length=p+1;for(let f=0,x=u.length;f<x;f++){let m=u[f];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mg=`#ifdef USE_ALPHAHASH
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
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yg=`#ifdef USE_AOMAP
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
#endif`,Mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sg=`#ifdef USE_BATCHING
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
#endif`,bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ag=`#ifdef USE_IRIDESCENCE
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
#endif`,Rg=`#ifdef USE_BUMPMAP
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,Bg=`vec3 transformedNormal = objectNormal;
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
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r0=`#ifdef USE_ANISOTROPY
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h0=`PhysicalMaterial material;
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
#endif`,u0=`uniform sampler2D dfgLUT;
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
}`,f0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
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
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,t_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n_=`#ifdef USE_SKINNING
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
#endif`,i_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#ifdef USE_TRANSMISSION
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p_=`uniform sampler2D t2D;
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`uniform float backgroundBlurriness;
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`#include <common>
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
}`,y_=`#if DEPTH_PACKING == 3200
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
}`,M_=`#define DISTANCE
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
}`,S_=`#define DISTANCE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`uniform float scale;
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
}`,w_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#define LAMBERT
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
}`,I_=`#define LAMBERT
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
}`,P_=`#define MATCAP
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
}`,L_=`#define MATCAP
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
}`,D_=`#define NORMAL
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
}`,N_=`#define NORMAL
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
}`,U_=`#define PHONG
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
}`,F_=`#define PHONG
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
}`,O_=`#define STANDARD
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
}`,B_=`#define STANDARD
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
}`,z_=`#define TOON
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
}`,G_=`#define TOON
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
}`,k_=`uniform float size;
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
}`,H_=`uniform vec3 diffuse;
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
}`,V_=`#include <common>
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
}`,W_=`uniform vec3 color;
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
}`,X_=`uniform float rotation;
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
}`,q_=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:pg,alphahash_pars_fragment:mg,alphamap_fragment:gg,alphamap_pars_fragment:_g,alphatest_fragment:xg,alphatest_pars_fragment:vg,aomap_fragment:yg,aomap_pars_fragment:Mg,batching_pars_vertex:Sg,batching_vertex:bg,begin_vertex:Tg,beginnormal_vertex:Eg,bsdfs:wg,iridescence_fragment:Ag,bumpmap_pars_fragment:Rg,clipping_planes_fragment:Cg,clipping_planes_pars_fragment:Ig,clipping_planes_pars_vertex:Pg,clipping_planes_vertex:Lg,color_fragment:Dg,color_pars_fragment:Ng,color_pars_vertex:Ug,color_vertex:Fg,common:Og,defaultnormal_vertex:Bg,displacementmap_pars_vertex:zg,displacementmap_vertex:Gg,emissivemap_fragment:kg,emissivemap_pars_fragment:Hg,colorspace_fragment:Vg,colorspace_pars_fragment:Wg,envmap_fragment:Xg,envmap_common_pars_fragment:qg,envmap_pars_fragment:Yg,envmap_pars_vertex:Zg,envmap_physical_pars_fragment:r0,envmap_vertex:$g,fog_vertex:Jg,fog_pars_vertex:Kg,fog_fragment:Qg,fog_pars_fragment:jg,gradientmap_pars_fragment:e0,lightmap_pars_fragment:t0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:s0,lights_toon_fragment:a0,lights_toon_pars_fragment:o0,lights_phong_fragment:l0,lights_phong_pars_fragment:c0,lights_physical_fragment:h0,lights_physical_pars_fragment:u0,lights_fragment_begin:f0,lights_fragment_maps:d0,lights_fragment_end:p0,lightprobes_pars_fragment:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:v0,map_fragment:y0,map_pars_fragment:M0,map_particle_fragment:S0,map_particle_pars_fragment:b0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:E0,morphinstance_vertex:w0,morphcolor_vertex:A0,morphnormal_vertex:R0,morphtarget_pars_vertex:C0,morphtarget_vertex:I0,normal_fragment_begin:P0,normal_fragment_maps:L0,normal_pars_fragment:D0,normal_pars_vertex:N0,normal_vertex:U0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:G0,opaque_fragment:k0,packing:H0,premultiplied_alpha_fragment:V0,project_vertex:W0,dithering_fragment:X0,dithering_pars_fragment:q0,roughnessmap_fragment:Y0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:J0,shadowmap_vertex:K0,shadowmask_pars_fragment:Q0,skinbase_vertex:j0,skinning_pars_vertex:e_,skinning_vertex:t_,skinnormal_vertex:n_,specularmap_fragment:i_,specularmap_pars_fragment:s_,tonemapping_fragment:r_,tonemapping_pars_fragment:a_,transmission_fragment:o_,transmission_pars_fragment:l_,uv_pars_fragment:c_,uv_pars_vertex:h_,uv_vertex:u_,worldpos_vertex:f_,background_vert:d_,background_frag:p_,backgroundCube_vert:m_,backgroundCube_frag:g_,cube_vert:__,cube_frag:x_,depth_vert:v_,depth_frag:y_,distance_vert:M_,distance_frag:S_,equirect_vert:b_,equirect_frag:T_,linedashed_vert:E_,linedashed_frag:w_,meshbasic_vert:A_,meshbasic_frag:R_,meshlambert_vert:C_,meshlambert_frag:I_,meshmatcap_vert:P_,meshmatcap_frag:L_,meshnormal_vert:D_,meshnormal_frag:N_,meshphong_vert:U_,meshphong_frag:F_,meshphysical_vert:O_,meshphysical_frag:B_,meshtoon_vert:z_,meshtoon_frag:G_,points_vert:k_,points_frag:H_,shadow_vert:V_,shadow_frag:W_,sprite_vert:X_,sprite_frag:q_},Oa=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new mt({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:xi});r.uniforms.tEquirect.value=t;let a=new ct(s,r),o=t.minFilter;return t.minFilter===os&&(t.minFilter=an),new sr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},pc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sr(1,10,null),this._boxMesh=new ct(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===vi||e.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ed(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mc(i,e,t){return new Oa(i,{minFilter:os,generateMipmaps:e,type:It,colorSpace:Br,depthBuffer:t})}function cr(i,e,t){return new mt({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Wt,blending:xi,depthTest:!1,depthWrite:!1})}function Ed(i){return cr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wd(i){return cr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Y_=256,Ad=256,Z_=512,jh=class{constructor(e){this._cubeMapGenerator=new pc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(hc(6/r),16),Y_),o=Math.min(2*a,Ad),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mc(a,!1,!1),n.texture.minFilter=an);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=$_());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===vi||e.mapping===Ui?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hc(s),Ad),Z_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function $_(){return cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ii={basic:{uniforms:tn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:tn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:tn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:tn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:tn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:tn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:tn([Ee.points,Ee.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:tn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:tn([Ee.common,Ee.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:tn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:tn([Ee.sprite,Ee.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:tn([Ee.common,Ee.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:tn([Ee.lights,Ee.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ii.physical={uniforms:tn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var fc={r:0,b:0,g:0},J_=new lt,Yd=new Ye;Yd.set(-1,0,0,0,1,0,0,0,1);function K_(i,e,t,n,s,r){let a=new Le(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,f=null;function x(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture){let _=E.mapping;(_===vi||_===Ui||_===Aa||_===Ra)&&R.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(R):E=e.get(E)}return E}function m(R){let E=R.background,_=p.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(R,_));let T=R.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==T){let N=E.image;if(!(N&&(E.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;f===null&&(f=new jh(i)),_.renderTarget=f.fromTexture(E,T,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function g(R){let E=!1,_=x(R);_===null?w(a,o):_&&_.isColor&&(w(_,1),E=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(R,E){let _=x(E);_&&_.isCubeTexture?(c===void 0&&(c=new ct(new en(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:cs(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,N,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yd),c.material.toneMapped=st.getTransfer(_.colorSpace)!==ut,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ct(new An(2,2),new mt({name:"BackgroundMaterial",uniforms:cs(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==ut,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function w(R,E){R.getRGB(fc,Yh(i)),t.buffers.color.setClear(fc.r,fc.g,fc.b,E,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(R,E=1){a.set(R),o=E,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,w(a,o)},render:g,addToRenderList:M,dispose:S}}function Q_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,L,I,U,B){let V=!1,z=d(C,U,I,L);r!==z&&(r=z,c(r.object)),V=p(C,U,I,B),V&&f(C,U,I,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(C,L,I,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,L,I,U){let B=U.wireframe===!0,V=n[L.id];V===void 0&&(V={},n[L.id]=V);let z=C.isInstancedMesh===!0?C.id:0,$=V[z];$===void 0&&($={},V[z]=$);let X=$[I.id];X===void 0&&(X={},$[I.id]=X);let K=X[B];return K===void 0&&(K=u(l()),X[B]=K),K}function u(C){let L=[],I=[],U=[];for(let B=0;B<t;B++)L[B]=0,I[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:U,object:C,attributes:{},index:null}}function p(C,L,I,U){let B=r.attributes,V=L.attributes,z=0,$=I.getAttributes();for(let X in $)if($[X].location>=0){let oe=B[X],fe=V[X];if(fe===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(fe=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(fe=C.instanceColor)),oe===void 0||oe.attribute!==fe||fe&&oe.data!==fe.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function f(C,L,I,U){let B={},V=L.attributes,z=0,$=I.getAttributes();for(let X in $)if($[X].location>=0){let oe=V[X];oe===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(oe=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(oe=C.instanceColor));let fe={};fe.attribute=oe,oe&&oe.data&&(fe.data=oe.data),B[X]=fe,z++}r.attributes=B,r.attributesNum=z,r.index=U}function x(){let C=r.newAttributes;for(let L=0,I=C.length;L<I;L++)C[L]=0}function m(C){g(C,0)}function g(C,L){let I=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;I[C]=1,U[C]===0&&(i.enableVertexAttribArray(C),U[C]=1),B[C]!==L&&(i.vertexAttribDivisor(C,L),B[C]=L)}function M(){let C=r.newAttributes,L=r.enabledAttributes;for(let I=0,U=L.length;I<U;I++)L[I]!==C[I]&&(i.disableVertexAttribArray(I),L[I]=0)}function w(C,L,I,U,B,V,z){z===!0?i.vertexAttribIPointer(C,L,I,B,V):i.vertexAttribPointer(C,L,I,U,B,V)}function S(C,L,I,U){x();let B=U.attributes,V=I.getAttributes(),z=L.defaultAttributeValues;for(let $ in V){let X=V[$];if(X.location>=0){let K=B[$];if(K===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),K!==void 0){let oe=K.normalized,fe=K.itemSize,Oe=e.get(K);if(Oe===void 0)continue;let W=Oe.buffer,Z=Oe.type,ce=Oe.bytesPerElement,Re=Z===i.INT||Z===i.UNSIGNED_INT||K.gpuType===wl;if(K.isInterleavedBufferAttribute){let he=K.data,we=he.isInterleavedBuffer===!0?he.stride:he.itemSize,ze=K.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let De=0;De<X.locationSize;De++)g(X.location+De,he.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let De=0;De<X.locationSize;De++)m(X.location+De);i.bindBuffer(i.ARRAY_BUFFER,W);for(let De=0;De<X.locationSize;De++)w(X.location+De,fe/X.locationSize,Z,oe,we*ce,(ze+fe/X.locationSize*De)*ce,Re)}else{if(K.isInstancedBufferAttribute){for(let he=0;he<X.locationSize;he++)g(X.location+he,K.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let he=0;he<X.locationSize;he++)m(X.location+he);i.bindBuffer(i.ARRAY_BUFFER,W);for(let he=0;he<X.locationSize;he++)w(X.location+he,fe/X.locationSize,Z,oe,fe*ce,fe/X.locationSize*he*ce,Re)}}else if(z!==void 0){let oe=z[$];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(X.location,oe);break;case 3:i.vertexAttrib3fv(X.location,oe);break;case 4:i.vertexAttrib4fv(X.location,oe);break;default:i.vertexAttrib1fv(X.location,oe)}}}}M()}function R(){N();for(let C in n){let L=n[C];for(let I in L){let U=L[I];for(let B in U){let V=U[B];for(let z in V)h(V[z].object),delete V[z];delete U[B]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let I in L){let U=L[I];for(let B in U){let V=U[B];for(let z in V)h(V[z].object),delete V[z];delete U[B]}}delete n[C.id]}function _(C){for(let L in n){let I=n[L];for(let U in I){let B=I[U];if(B[C.id]===void 0)continue;let V=B[C.id];for(let z in V)h(V[z].object),delete V[z];delete B[C.id]}}}function T(C){for(let L in n){let I=n[L],U=C.isInstancedMesh===!0?C.id:0,B=I[U];if(B!==void 0){for(let V in B){let z=B[V];for(let $ in z)h(z[$].object),delete z[$];delete B[V]}delete I[U],Object.keys(I).length===0&&delete n[L]}}}function N(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function j_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ex(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Gn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===It&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==un&&_!==on&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(He("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:S,maxSamples:R,samples:E}}function tx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new gn,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let f=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||f===null||f.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,w=M*4,S=g.clippingState||null;l.value=S,S=h(f,u,w,p);for(let R=0;R!==w;++R)S[R]=t[R];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,f){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let g=p+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,S=p;w!==x;++w,S+=4)a.copy(d[w]).applyMatrix4(M,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Rd=256,nx=3,ix=20,Zd=256,$d=16,sx=3,rx=new P,ax=new Le,gc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=rx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(ax));let m=new sr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=f,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Rd,hc(e))}_fromTexture(e,t){e.mapping===vi||e.mapping===Ui?this._setSize(e.image.length===0?Rd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mc(e,!1,!1),n=Math.log2(e)-nx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ox(),this._integrationMaterial=lx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$d);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-sx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Zd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ox(){return cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zd}u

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
	`)}function lx(){return cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$d}},`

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
	`)}function cx(){return cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ix}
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
	`)}function hx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Aa||p===Ra)if(e.has(u)){let f=e.get(u).texture;return o(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let x=new Oa(f.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,f=p===Aa||p===Ra,x=p===vi||p===Ui;if(f||x){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new gc(i)),m=f?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return f&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new gc(i)),m=f?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===Aa?u.mapping=vi:p===Ra&&(u.mapping=Ui),u}function l(u){let p=0,f=6;for(let x=0;x<f;x++)u[x]!==void 0&&p++;return p===f}function c(u){let p=u.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function ux(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zn("WebGLRenderer: "+n+" extension not supported."),s}}}function fx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let x=r.get(f);x&&(e.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(f){let x=f.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function d(f){let x=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,w=m.count>=65535?Ys:qs,S=new w(Math.ceil(M/3)*6,1),R=S.array;if(x!==null){let _=x.array;g=x.version;for(let T=0,N=0;T<M;T+=3){let b=_[T+0],C=_[T+1],L=_[T+2];R[N++]=b,R[N++]=C,R[N++]=C,R[N++]=L,R[N++]=L,R[N++]=b}}else{g=m.version;for(let _=0,T=0;_<M;_+=3){let N=_+0,b=_+1,C=_+2;R[T++]=N,R[T++]=b,R[T++]=b,R[T++]=C,R[T++]=C,R[T++]=N}}S.version=g;let E=r.get(f);E&&e.remove(E),r.set(f,S)}function u(f){let x=r.get(f);if(x){let m=f.index;m!==null&&x.version<m.version&&d(f)}else d(f);return r.get(f)}function p(){for(let f in s){let x=s[f].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function dx(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=u[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function px(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function mx(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let N=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;p===!0&&(w=1),f===!0&&(w=2),x===!0&&(w=3);let S=o.attributes.position.count*w,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*R*4*d),_=new kr(E,S,R,d);_.type=on,_.needsUpdate=!0;let T=w*4;for(let b=0;b<d;b++){let C=m[b],L=g[b],I=M[b],U=S*R*4*b;for(let B=0;B<C.count;B++){let V=B*T;p===!0&&(s.fromBufferAttribute(C,B),E[U+V+0]=s.x,E[U+V+1]=s.y,E[U+V+2]=s.z,E[U+V+3]=0),f===!0&&(s.fromBufferAttribute(L,B),E[U+V+4]=s.x,E[U+V+5]=s.y,E[U+V+6]=s.z,E[U+V+7]=0),x===!0&&(s.fromBufferAttribute(I,B),E[U+V+8]=s.x,E[U+V+9]=s.y,E[U+V+10]=s.z,E[U+V+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new ie(S,R)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function gx(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var _x={[Ma]:"LINEAR_TONE_MAPPING",[Sa]:"REINHARD_TONE_MAPPING",[ba]:"CINEON_TONE_MAPPING",[Ta]:"ACES_FILMIC_TONE_MAPPING",[wa]:"AGX_TONE_MAPPING",[as]:"NEUTRAL_TONE_MAPPING",[Ea]:"CUSTOM_TONE_MAPPING"};function xx(i,e,t,n,s,r){let a=new At(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ft;h.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let d=new tr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ct(h,d),p=new ss(-1,1,1,-1,0,1),f=null,x=null,m=!1,g,M=null,w=[],S=!1,R=performance.now();this.setSize=function(E,_){a.setSize(E,_),o!==null&&o.setSize(E,_),l!==null&&l.setSize(E,_);for(let T=0;T<w.length;T++){let N=w[T];N.setSize&&N.setSize(E,_)}},this.setEffects=function(E){w=E,S=w.length>0&&w[0].isRenderPass===!0;let _=a.width,T=a.height;w.length>0&&o===null&&(o=new At(_,T,{type:It,depthBuffer:!1,stencilBuffer:!1}),l=new At(_,T,{type:It,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&w.some(b=>b.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new _i(_,T),r===!0&&(c.format=ti,c.type=ls)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let b=0;b<w.length;b++){let C=w[b];C.setSize&&C.setSize(_,T),N&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,_){if(m||E.toneMapping===ei&&w.length===0)return!1;if(M=_,_!==null){let T=_.width,N=_.height;(a.width!==T||a.height!==N)&&this.setSize(T,N)}return S===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=ei,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=g,m=!0;let _=performance.now(),T=(_-R)/1e3;R=_;let N=a,b=o;for(let C=0;C<w.length;C++){let L=w[C];L.enabled!==!1&&(L.render(E,b,N,T),L.needsSwap!==!1&&(N=b,b=b===o?l:o))}if(f!==E.outputColorSpace||x!==E.toneMapping){f=E.outputColorSpace,x=E.toneMapping,d.defines={},st.getTransfer(f)===ut&&(d.defines.SRGB_TRANSFER="");let C=_x[x];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,E.setRenderTarget(M),E.render(u,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Jd=new jt,Kd=new _i(1,1),Qd=new Kr(1),jd=new kr,ep=new el,tp=new Jr,Cd=[],Id=[],Pd=new Float32Array(16),Ld=new Float32Array(9),Dd=new Float32Array(4);function hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Cd[s];if(r===void 0&&(r=new Float32Array(s),Cd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xc(i,e){let t=Id[e];t===void 0&&(t=new Int32Array(e),Id[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Dd.set(n),i.uniformMatrix2fv(this.addr,!1,Dd),Bt(t,n)}}function Tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Ld.set(n),i.uniformMatrix3fv(this.addr,!1,Ld),Bt(t,n)}}function Ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Pd.set(n),i.uniformMatrix4fv(this.addr,!1,Pd),Bt(t,n)}}function wx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function Ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function vc(i){return i.version===0&&(i.compareFunction=Vh,i.needsUpdate=!0),i}function Nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vc(Kd):r=Jd,t.setTexture2D(e||r,s)}function Ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ep,s)}function Fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vc(Qd):r=tp,t.setTextureCube(e||r,s)}function Ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jd,s)}function Bx(i){switch(i){case 5126:return vx;case 35664:return yx;case 35665:return Mx;case 35666:return Sx;case 35674:return bx;case 35675:return Tx;case 35676:return Ex;case 5124:case 35670:return wx;case 35667:case 35671:return Ax;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Ix;case 36294:return Px;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}function zx(i,e){i.uniform1fv(this.addr,e)}function Gx(i,e){let t=hr(e,this.size,2);i.uniform2fv(this.addr,t)}function kx(i,e){let t=hr(e,this.size,3);i.uniform3fv(this.addr,t)}function Hx(i,e){let t=hr(e,this.size,4);i.uniform4fv(this.addr,t)}function Vx(i,e){let t=hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wx(i,e){let t=hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xx(i,e){let t=hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qx(i,e){i.uniform1iv(this.addr,e)}function Yx(i,e){i.uniform2iv(this.addr,e)}function Zx(i,e){i.uniform3iv(this.addr,e)}function $x(i,e){i.uniform4iv(this.addr,e)}function Jx(i,e){i.uniform1uiv(this.addr,e)}function Kx(i,e){i.uniform2uiv(this.addr,e)}function Qx(i,e){i.uniform3uiv(this.addr,e)}function jx(i,e){i.uniform4uiv(this.addr,e)}function ev(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vc(Kd):a=Jd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function tv(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ep,r[a])}function nv(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vc(Qd):a=tp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function iv(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jd,r[a])}function sv(i){switch(i){case 5126:return zx;case 35664:return Gx;case 35665:return kx;case 35666:return Hx;case 35674:return Vx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return Zx;case 35669:case 35673:return $x;case 5125:return Jx;case 36294:return Kx;case 36295:return Qx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bx(t.type)}},tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sv(t.type)}},nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function Nd(i,e){i.seq.push(e),i.map[e.id]=e}function rv(i,e,t){let n=i.name,s=n.length;for(Kh.lastIndex=0;;){let r=Kh.exec(n),a=Kh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nd(t,c===void 0?new eu(o,i,e):new tu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new nu(o),Nd(t,d)),t=d}}}var lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);rv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ud(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var av=37297,ov=0;function lv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Fd=new Ye;function cv(i){st._getMatrix(Fd,st.workingColorSpace,i);let e=`mat3( ${Fd.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case zr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Od(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+lv(i.getShaderSource(e),o)}else return r}function hv(i,e){let t=cv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uv={[Ma]:"Linear",[Sa]:"Reinhard",[ba]:"Cineon",[Ta]:"ACESFilmic",[wa]:"AgX",[as]:"Neutral",[Ea]:"Custom"};function fv(i,e){let t=uv[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dc=new P;function dv(){st.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),e=dc.y.toFixed(4),t=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function mv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fa(i){return i!==""}function Bd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _v=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(i){return i.replace(_v,xv)}function xv(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return iu(t)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(i){return i.replace(vv,yv)}function yv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Mv={[ya]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function Sv(i){return Mv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bv={[Ui]:"ENVMAP_MODE_REFRACTION"};function Tv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ev={[Lh]:"ENVMAP_BLENDING_MULTIPLY",[ed]:"ENVMAP_BLENDING_MIX",[td]:"ENVMAP_BLENDING_ADD"};function wv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ev[i.combine]||"ENVMAP_BLENDING_NONE"}function Av(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Sv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Tv(t),d=wv(t),u=pv(t),p=mv(r),f=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fa).join(`
`),m.length>0&&(m+=`
`)):(x=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),m=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?et.tonemapping_pars_fragment:"",t.toneMapping!==ei?fv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,hv("linearToOutputTexel",t.outputColorSpace),dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),a=iu(a),a=Bd(a,t),a=zd(a,t),o=iu(o),o=Bd(o,t),o=zd(o,t),a=Gd(a),o=Gd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+a,w=g+m+o,S=Ud(s,s.VERTEX_SHADER,M),R=Ud(s,s.FRAGMENT_SHADER,w);s.attachShader(f,S),s.attachShader(f,R),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function E(b){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(f)||"",L=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(R)||"",U=C.trim(),B=L.trim(),V=I.trim(),z=!0,$=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,S,R);else{let X=Od(s,S,"vertex"),K=Od(s,R,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+X+`
`+K)}else U!==""?He("WebGLProgram: Program Info Log:",U):(B===""||V==="")&&($=!1);$&&(b.diagnostics={runnable:z,programLog:U,vertexShader:{log:B,prefix:x},fragmentShader:{log:V,prefix:m}})}s.deleteShader(S),s.deleteShader(R),_=new lr(s,f),T=gv(s,f)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(f,av)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ov++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=S,this.fragmentShader=R,this}var Rv=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ru(e),t.set(e,n)),n}},ru=class{constructor(e){this.id=Rv++,this.code=e,this.usedTimes=0}};function Cv(i){return i===Fi||i===Da||i===Na}function Iv(i,e,t,n,s,r){let a=new Hr,o=new su,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,T,N,b,C,L){let I=b.fog,U=C.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||B,V),$=u[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&He("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let K=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,oe=K!==void 0?K.length:0,fe=0;U.morphAttributes.position!==void 0&&(fe=1),U.morphAttributes.normal!==void 0&&(fe=2),U.morphAttributes.color!==void 0&&(fe=3);let Oe,W,Z,ce;if($){let Te=ii[$];Oe=Te.vertexShader,W=Te.fragmentShader}else{Oe=_.vertexShader,W=_.fragmentShader;let Te=o.getVertexShaderStage(_),je=o.getFragmentShaderStage(_);o.update(_,Te,je),Z=Te.id,ce=je.id}let Re=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),we=C.isInstancedMesh===!0,ze=C.isBatchedMesh===!0,De=!!_.map,Ve=!!_.matcap,$e=!!z,te=$e&&z.isPMREMTexture===!0,de=!!_.aoMap,le=!!_.lightMap,j=!!_.bumpMap&&_.wireframe===!1,Y=!!_.normalMap,_e=!!_.displacementMap,ue=!!_.emissiveMap,Ne=!!_.metalnessMap,Je=!!_.roughnessMap,nt=_.anisotropy>0,F=_.clearcoat>0,_t=_.diffuseRoughness>0,Ze=_.dispersion>0,xt=_.retroreflectivity>0,me=_.iridescence>0,Rt=_.sheen>0,Ge=_.transmission>0,qe=nt&&!!_.anisotropyMap,A=F&&!!_.clearcoatMap,v=F&&!!_.clearcoatNormalMap,G=F&&!!_.clearcoatRoughnessMap,se=_t&&!!_.diffuseRoughnessMap,ne=me&&!!_.iridescenceMap,ge=me&&!!_.iridescenceThicknessMap,ve=Rt&&!!_.sheenColorMap,Q=Rt&&!!_.sheenRoughnessMap,ee=!!_.specularMap,xe=!!_.specularColorMap,Ce=!!_.specularIntensityMap,D=Ge&&!!_.transmissionMap,J=Ge&&!!_.thicknessMap,re=!!_.gradientMap,pe=!!_.alphaMap,Se=_.alphaTest>0,be=!!_.alphaHash,We=!!_.extensions,ae=ei;_.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Qe=te?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Fe={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Oe,fragmentShader:W,defines:_.defines,customVertexShaderID:Z,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:ze,batchingColor:ze&&C._colorsTexture!==null,instancing:we,instancingColor:we&&C.instanceColor!==null,instancingMorph:we&&C.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:De,matcap:Ve,envMap:$e,envMapMode:$e&&z.mapping,envMapPMREM:te,envMapMaxLod:te?Qe.length-1:null,envMapSize:te?Qe[0].width:null,aoMap:de,lightMap:le,bumpMap:j,normalMap:Y,displacementMap:_e,emissiveMap:ue,normalMapObjectSpace:Y&&_.normalMapType===sd,normalMapTangentSpace:Y&&_.normalMapType===cc,packedNormalMap:Y&&_.normalMapType===cc&&Cv(_.normalMap.format),metalnessMap:Ne,roughnessMap:Je,anisotropy:nt,anisotropyMap:qe,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:_t,diffuseRoughnessMap:se,dispersion:Ze,retroreflection:xt,iridescence:me,iridescenceMap:ne,iridescenceThicknessMap:ge,sheen:Rt,sheenColorMap:ve,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:xe,specularIntensityMap:Ce,transmission:Ge,transmissionMap:D,thicknessMap:J,gradientMap:re,opaque:_.transparent===!1&&_.blending===ar&&_.alphaToCoverage===!1,alphaMap:pe,alphaTest:Se,alphaHash:be,combine:_.combine,mapUv:De&&p(_.map.channel),aoMapUv:de&&p(_.aoMap.channel),lightMapUv:le&&p(_.lightMap.channel),bumpMapUv:j&&p(_.bumpMap.channel),normalMapUv:Y&&p(_.normalMap.channel),displacementMapUv:_e&&p(_.displacementMap.channel),emissiveMapUv:ue&&p(_.emissiveMap.channel),metalnessMapUv:Ne&&p(_.metalnessMap.channel),roughnessMapUv:Je&&p(_.roughnessMap.channel),anisotropyMapUv:qe&&p(_.anisotropyMap.channel),clearcoatMapUv:A&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(_.sheenRoughnessMap.channel),specularMapUv:ee&&p(_.specularMap.channel),specularColorMapUv:xe&&p(_.specularColorMap.channel),specularIntensityMapUv:Ce&&p(_.specularIntensityMap.channel),transmissionMapUv:D&&p(_.transmissionMap.channel),thicknessMapUv:J&&p(_.thicknessMap.channel),alphaMapUv:pe&&p(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Y||nt),vertexNormals:!!U.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(De||pe),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&Y===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:fe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:De&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===ut,decodeVideoTextureEmissive:ue&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ft,flipSided:_.side===Wt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:We&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&_.extensions.multiDraw===!0||ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)T.push(N),T.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(m(T,_),g(T,_)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let T=u[_.type],N;if(T){let b=ii[T];N=kn.clone(b.uniforms)}else N=_.uniforms;return N}function w(_,T){let N=h.get(T);return N!==void 0?++N.usedTimes:(N=new Av(i,T,_,s),c.push(N),h.set(T,N)),N}function S(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function E(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:M,acquireProgram:w,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:E}}function Pv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Lv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,f,x,m,g){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:f,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=f,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=m,M.group=g),e++,M}function l(u,p,f,x,m,g,M){M.reversedDepth===!0&&(m=-m);let w=o(u,p,f,x,m,g);f.transmission>0?n.push(w):f.transparent===!0?s.push(w):t.push(w)}function c(u,p,f,x,m,g){let M=o(u,p,f,x,m,g);f.transmission>0?n.unshift(M):f.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,p){t.length>1&&t.sort(u||Lv),n.length>1&&n.sort(p||Hd),s.length>1&&s.sort(p||Hd)}function d(){for(let u=e,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Dv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Vd,i.set(n,[a])):s>=r.length?(a=new Vd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Le};break;case"SpotLight":t={position:new P,direction:new P,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Uv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Fv=0;function Ov(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bv(i){let e=new Nv,t=Uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new lt,a=new lt;function o(c){let h=0,d=0,u=0,p=0,f=0,x=0,m=0,g=0,M=0,w=0,S=0,R=0,E=0,_=0,T=0,N=0;c.sort(Ov);for(let C=0,L=c.length;C<L;C++){let I=c[C],U=I.color,B=I.intensity,V=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Fi?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*B,d+=U.g*B,u+=U.b*B;else if(I.isSunLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,K=t.get(I);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[f]=K,n.sunShadowMap[f]=z;let oe=X.getViewportCount();for(let fe=0;fe<oe;fe++)n.sunShadowMatrix[x+fe]=X.getMatrix(fe),n.sunShadowCascade[x+fe]=X._cascadeData[fe];x+=oe,f++}n.sun[p]=$,p++}else if(I.isDirectionalLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,K=t.get(I);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=I.shadow.matrix,R++}n.directional[m]=$,m++}else if(I.isSpotLight){let $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(U).multiplyScalar(B),$.distance=V,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[M]=$;let X=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,X.updateMatrices(I),I.castShadow&&N++),n.spotLightMatrix[M]=X.matrix,I.castShadow){let K=t.get(I);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=z,_++}M++}else if(I.isRectAreaLight){let $=e.get(I);$.color.copy(U).multiplyScalar(B),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=$,w++}else if(I.isPointLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let X=I.shadow,K=t.get(I);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=I.shadow.matrix,E++}n.point[g]=$,g++}else if(I.isHemisphereLight){let $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(B),$.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[S]=$,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let b=n.hash;(b.sunLength!==p||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==M||b.rectAreaLength!==w||b.hemiLength!==S||b.numSunShadows!==f||b.numDirectionalShadows!==R||b.numPointShadows!==E||b.numSpotShadows!==_||b.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=w,n.point.length=g,n.hemi.length=S,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-N,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=N,b.sunLength=p,b.directionalLength=m,b.pointLength=g,b.spotLength=M,b.rectAreaLength=w,b.hemiLength=S,b.numSunShadows=f,b.numDirectionalShadows=R,b.numPointShadows=E,b.numSpotShadows=_,b.numSpotMaps=T,n.version=Fv++)}function l(c,h){let d=0,u=0,p=0,f=0,x=0,m=0,g=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let S=c[M];if(S.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(g),d++}else if(S.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),u++}else if(S.isSpotLight){let R=n.spot[f];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(S.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Wd(i){let e=new Bv(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Wd(i),e.set(s,[o])):r>=a.length?(o=new Wd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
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
}`,Hv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Vv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Xd=new lt,Ua=new P,Qh=new P;function Wv(i,e,t){let n=new Ci,s=new ie,r=new ie,a=new pt,o=new fl,l=new dl,c={},h=t.maxTextureSize,d={[Ni]:Wt,[Wt]:Ni,[Ft]:Ft},u=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Gv,fragmentShader:kv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new ft;f.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ct(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let g=this.type;this.render=function(E,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Uf&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ya);let N=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(xi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=g!==this.type;I&&_.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=E.length;U<B;U++){let V=E[U],z=V.shadow;if(z===void 0){He("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let $=z.getFrameExtents();s.multiply($),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===rr){if(V.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new At(s.x,s.y,{format:Fi,type:It,minFilter:an,magFilter:an,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new _i(s.x,s.y,on),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=$n,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=wt,z.map.depthTexture.magFilter=wt}else V.isPointLight?(z.map=new Oa(s.x),z.map.depthTexture=new Kr(s.x,zn)):(z.map=new At(s.x,s.y),z.map.depthTexture=new _i(s.x,s.y,zn)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=$n,this.type===ya?(z.map.depthTexture.compareFunction=X?Hh:kh,z.map.depthTexture.minFilter=an,z.map.depthTexture.magFilter=an):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=wt,z.map.depthTexture.magFilter=wt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,T);let oe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:T.layers;for(let fe=0;fe<K;fe++){let Oe=z.getCamera(fe);if(V.isPointLight){let W=z.camera,Z=z.matrix,ce=V.distance||W.far;ce!==W.far&&(W.far=ce,W.updateProjectionMatrix()),Ua.setFromMatrixPosition(V.matrixWorld),W.position.copy(Ua),Qh.copy(W.position),Qh.add(Hv[fe]),W.up.copy(Vv[fe]),W.lookAt(Qh),W.updateMatrixWorld(),Z.makeTranslation(-Ua.x,-Ua.y,-Ua.z),Xd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Xd,W.coordinateSystem,W.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(z.map),i.clear());let W=z.getViewport(fe);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),L.viewport(a)}n=z.getFrustum(fe),S(_,T,Oe,V,oe,this.type)}z.isPointLightShadow!==!0&&this.type===rr&&M(z,T),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,b,C)};function M(E,_){let T=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new At(s.x,s.y,{format:Fi,type:It}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,T,u,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,T,p,x,null)}function w(E,_,T,N){let b=null,C=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)b=C;else if(b=T.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=b.uuid,I=_.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let B=U[I];B===void 0&&(B=b.clone(),U[I]=B,_.addEventListener("dispose",R)),b=B}if(b.visible=_.visible,b.wireframe=_.wireframe,N===rr?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:d[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=i.properties.get(b);L.light=T}return b}function S(E,_,T,N,b,C){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===rr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let U=e.update(E),B=E.material;if(Array.isArray(B)){let V=U.groups;for(let z=0,$=V.length;z<$;z++){let X=V[z],K=B[X.materialIndex];if(K&&K.visible){let oe=w(E,K,N,C);E.onBeforeShadow(i,E,_,T,U,oe,X),i.renderBufferDirect(T,null,U,oe,E,X),E.onAfterShadow(i,E,_,T,U,oe,X)}}}else if(B.visible){let V=w(E,B,N,C);E.onBeforeShadow(i,E,_,T,U,V,null),i.renderBufferDirect(T,null,U,V,E,null),E.onAfterShadow(i,E,_,T,U,V,null)}}let I=E.children;for(let U=0,B=I.length;U<B;U++)S(I[U],_,T,N,b,C)}function R(E){E.target.removeEventListener("dispose",R);for(let T in c){let N=c[T],b=E.target.uuid;b in N&&(N[b].dispose(),delete N[b])}}}function Xv(i,e){function t(){let D=!1,J=new pt,re=null,pe=new pt(0,0,0,0);return{setMask:function(Se){re!==Se&&!D&&(i.colorMask(Se,Se,Se,Se),re=Se)},setLocked:function(Se){D=Se},setClear:function(Se,be,We,ae,Qe){Qe===!0&&(Se*=ae,be*=ae,We*=ae),J.set(Se,be,We,ae),pe.equals(J)===!1&&(i.clearColor(Se,be,We,ae),pe.copy(J))},reset:function(){D=!1,re=null,pe.set(-1,0,0,0)}}}function n(){let D=!1,J=!1,re=null,pe=null,Se=null;return{setReversed:function(be){if(J!==be){let We=e.get("EXT_clip_control");be?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),J=be;let ae=Se;Se=null,this.setClear(ae)}},getReversed:function(){return J},setTest:function(be){be?he(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(be){re!==be&&!D&&(i.depthMask(be),re=be)},setFunc:function(be){if(J&&(be=pd[be]),pe!==be){switch(be){case Ho:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case qo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=be}},setLocked:function(be){D=be},setClear:function(be){Se!==be&&(Se=be,J&&(be=1-be),i.clearDepth(be))},reset:function(){D=!1,re=null,pe=null,Se=null,J=!1}}}function s(){let D=!1,J=null,re=null,pe=null,Se=null,be=null,We=null,ae=null,Qe=null;return{setTest:function(Fe){D||(Fe?he(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Fe){J!==Fe&&!D&&(i.stencilMask(Fe),J=Fe)},setFunc:function(Fe,Te,je){(re!==Fe||pe!==Te||Se!==je)&&(i.stencilFunc(Fe,Te,je),re=Fe,pe=Te,Se=je)},setOp:function(Fe,Te,je){(be!==Fe||We!==Te||ae!==je)&&(i.stencilOp(Fe,Te,je),be=Fe,We=Te,ae=je)},setLocked:function(Fe){D=Fe},setClear:function(Fe){Qe!==Fe&&(i.clearStencil(Fe),Qe=Fe)},reset:function(){D=!1,J=null,re=null,pe=null,Se=null,be=null,We=null,ae=null,Qe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,f=[],x=null,m=!1,g=null,M=null,w=null,S=null,R=null,E=null,_=null,T=new Le(0,0,0),N=0,b=!1,C=null,L=null,I=null,U=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=$>=2);let K=null,oe={},fe=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),W=new pt().fromArray(fe),Z=new pt().fromArray(Oe);function ce(D,J,re,pe){let Se=new Uint8Array(4),be=i.createTexture();i.bindTexture(D,be),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<re;We++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(J+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return be}let Re={};Re[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(Bs),Y(!1),_e(Ah),he(i.CULL_FACE),le(xi);function he(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function we(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ze(D,J){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===J&&u[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),u[i.DRAW_FRAMEBUFFER]=J,u[i.READ_FRAMEBUFFER]=J,!0):u[D]===J?!1:(i.bindFramebuffer(D,J),u[D]=J,!0)}function De(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function Ve(D,J){let re=f,pe=!1;if(D){re=p.get(J),re===void 0&&(re=[],p.set(J,re));let Se=D.textures;if(re.length!==Se.length||re[0]!==i.COLOR_ATTACHMENT0){for(let be=0,We=Se.length;be<We;be++)re[be]=i.COLOR_ATTACHMENT0+be;re.length=Se.length,pe=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,pe=!0);pe&&i.drawBuffers(re)}function $e(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let te={[rs]:i.FUNC_ADD,[Of]:i.FUNC_SUBTRACT,[Bf]:i.FUNC_REVERSE_SUBTRACT};te[zf]=i.MIN,te[Gf]=i.MAX;let de={[kf]:i.ZERO,[Hf]:i.ONE,[Vf]:i.SRC_COLOR,[Ih]:i.SRC_ALPHA,[$f]:i.SRC_ALPHA_SATURATE,[Yf]:i.DST_COLOR,[Xf]:i.DST_ALPHA,[Wf]:i.ONE_MINUS_SRC_COLOR,[Ph]:i.ONE_MINUS_SRC_ALPHA,[Zf]:i.ONE_MINUS_DST_COLOR,[qf]:i.ONE_MINUS_DST_ALPHA,[Jf]:i.CONSTANT_COLOR,[Kf]:i.ONE_MINUS_CONSTANT_COLOR,[Qf]:i.CONSTANT_ALPHA,[jf]:i.ONE_MINUS_CONSTANT_ALPHA};function le(D,J,re,pe,Se,be,We,ae,Qe,Fe){if(D===xi){m===!0&&(we(i.BLEND),m=!1);return}if(m===!1&&(he(i.BLEND),m=!0),D!==Ff){if(D!==g||Fe!==b){if((M!==rs||R!==rs)&&(i.blendEquation(i.FUNC_ADD),M=rs,R=rs),Fe)switch(D){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",D);break}else switch(D){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rh:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",D);break}w=null,S=null,E=null,_=null,T.set(0,0,0),N=0,g=D,b=Fe}return}Se=Se||J,be=be||re,We=We||pe,(J!==M||Se!==R)&&(i.blendEquationSeparate(te[J],te[Se]),M=J,R=Se),(re!==w||pe!==S||be!==E||We!==_)&&(i.blendFuncSeparate(de[re],de[pe],de[be],de[We]),w=re,S=pe,E=be,_=We),(ae.equals(T)===!1||Qe!==N)&&(i.blendColor(ae.r,ae.g,ae.b,Qe),T.copy(ae),N=Qe),g=D,b=!1}function j(D,J){D.side===Ft?we(i.CULL_FACE):he(i.CULL_FACE);let re=D.side===Wt;J&&(re=!re),Y(re),D.blending===ar&&D.transparent===!1?le(xi):le(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let pe=D.stencilWrite;o.setTest(pe),pe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ne(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(D){C!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),C=D)}function _e(D){D!==Df?(he(i.CULL_FACE),D!==L&&(D===Ah?i.cullFace(i.BACK):D===Nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),L=D}function ue(D){D!==I&&(z&&i.lineWidth(D),I=D)}function Ne(D,J,re){D?(he(i.POLYGON_OFFSET_FILL),(U!==J||B!==re)&&(U=J,B=re,a.getReversed()&&(J=-J,re=-re),i.polygonOffset(J,re))):we(i.POLYGON_OFFSET_FILL)}function Je(D){D?he(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function nt(D){D===void 0&&(D=i.TEXTURE0+V-1),K!==D&&(i.activeTexture(D),K=D)}function F(D,J,re){re===void 0&&(K===null?re=i.TEXTURE0+V-1:re=K);let pe=oe[re];pe===void 0&&(pe={type:void 0,texture:void 0},oe[re]=pe),(pe.type!==D||pe.texture!==J)&&(K!==re&&(i.activeTexture(re),K=re),i.bindTexture(D,J||Re[D]),pe.type=D,pe.texture=J)}function _t(){let D=oe[K];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ze(){try{i.compressedTexImage2D(...arguments)}catch(D){ke("WebGLState:",D)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(D){ke("WebGLState:",D)}}function me(){try{i.texSubImage2D(...arguments)}catch(D){ke("WebGLState:",D)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(D){ke("WebGLState:",D)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ke("WebGLState:",D)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ke("WebGLState:",D)}}function A(){try{i.texStorage2D(...arguments)}catch(D){ke("WebGLState:",D)}}function v(){try{i.texStorage3D(...arguments)}catch(D){ke("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){ke("WebGLState:",D)}}function se(){try{i.texImage3D(...arguments)}catch(D){ke("WebGLState:",D)}}function ne(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function ge(D,J){d[D]!==J&&(i.pixelStorei(D,J),d[D]=J)}function ve(D){W.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),W.copy(D))}function Q(D){Z.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function ee(D,J){let re=c.get(J);re===void 0&&(re=new WeakMap,c.set(J,re));let pe=re.get(D);pe===void 0&&(pe=i.getUniformBlockIndex(J,D.name),i.uniformBlockBinding(J,pe,pe),re.set(D,pe))}function xe(D,J,re){let Se=c.get(J).get(D);l[Se]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,re),l[Se]=re)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,oe={},u={},l={},p=new WeakMap,f=[],x=null,m=!1,g=null,M=null,w=null,S=null,R=null,E=null,_=null,T=new Le(0,0,0),N=0,b=!1,C=null,L=null,I=null,U=null,B=null,W.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:we,bindFramebuffer:ze,getBoundFramebuffer:De,drawBuffers:Ve,useProgram:$e,setBlending:le,setMaterial:j,setFlipSided:Y,setCullFace:_e,setLineWidth:ue,setPolygonOffset:Ne,setScissorTest:Je,activeTexture:nt,bindTexture:F,unbindTexture:_t,compressedTexImage2D:Ze,compressedTexImage3D:xt,texImage2D:G,texImage3D:se,pixelStorei:ge,getParameter:ne,updateUBOMapping:ee,uniformBlockBinding:xe,texStorage2D:A,texStorage3D:v,texSubImage2D:me,texSubImage3D:Rt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:qe,scissor:ve,viewport:Q,reset:Ce}}function qv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,d=new Set,u,p=new WeakMap,f=new Set,x=new FinalizationRegistry(A=>f.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return m?new OffscreenCanvas(A,v):ks("canvas")}function M(A,v,G){let se=1,ne=qe(A);if((ne.width>G||ne.height>G)&&(se=G/Math.max(ne.width,ne.height)),se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ge=Math.floor(se*ne.width),ve=Math.floor(se*ne.height);u===void 0&&(u=g(ge,ve));let Q=v?g(ge,ve):u;return Q.width=ge,Q.height=ve,Q.getContext("2d").drawImage(A,0,0,ge,ve),He("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ge+"x"+ve+")."),Q}else return"data"in A&&He("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function w(A){return A.type===on&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function S(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,v,G,se,ne,ge=!1){if(A!==null){if(i[A]!==void 0)return i[A];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ve;se&&(ve=e.get("EXT_texture_norm16"),ve||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8),G===i.UNSIGNED_SHORT&&ve&&(Q=ve.R16_EXT),G===i.SHORT&&ve&&(Q=ve.R16_SNORM_EXT)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),v===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8),G===i.UNSIGNED_SHORT&&ve&&(Q=ve.RG16_EXT),G===i.SHORT&&ve&&(Q=ve.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),v===i.RGB&&(G===i.UNSIGNED_SHORT&&ve&&(Q=ve.RGB16_EXT),G===i.SHORT&&ve&&(Q=ve.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),v===i.RGBA){let ee=ge?zr:st.getTransfer(ne);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=ee===ut?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ve&&(Q=ve.RGBA16_EXT),G===i.SHORT&&ve&&(Q=ve.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(A,v){let G;return A?v===null||v===zn||v===ls?G=i.DEPTH24_STENCIL8:v===on?G=i.DEPTH32F_STENCIL8:v===or&&(G=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===zn||v===ls?G=i.DEPTH_COMPONENT24:v===on?G=i.DEPTH_COMPONENT32F:v===or&&(G=i.DEPTH_COMPONENT16),G}function T(A,v){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==wt&&A.minFilter!==an?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function N(A){let v=new WeakRef(A);n.get(A).__ref=v,f.add(v),x.register(A,v,v)}function b(A){let v=n.get(A).__ref;v!==void 0&&(f.delete(v),x.unregister(v))}function C(A){I(A.target)}function L(A){U(A.target)}function I(A){A.removeEventListener("dispose",C),b(A),V(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function U(A){A.removeEventListener("dispose",L),b(A),$(A)}function B(){for(let A of f){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?U(v):I(v))}f.clear(),d.clear()}function V(A){let v=n.get(A);if(v.__webglInit===void 0)return;let G=A.source,se=p.get(G);if(se){let ne=se[v.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&z(A),Object.keys(se).length===0&&p.delete(G)}n.remove(A)}function z(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let G=A.source,se=p.get(G);delete se[v.__cacheKey],a.memory.textures--}function $(A){let v=n.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&I(G),A.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(v.__webglFramebuffer[ne]))for(let ge=0;ge<v.__webglFramebuffer[ne].length;ge++)i.deleteFramebuffer(v.__webglFramebuffer[ne][ge]);else i.deleteFramebuffer(v.__webglFramebuffer[ne]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ne])}else{if(Array.isArray(v.__webglFramebuffer))for(let ne=0;ne<v.__webglFramebuffer.length;ne++)i.deleteFramebuffer(v.__webglFramebuffer[ne]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ne=0;ne<v.__webglColorRenderbuffer.length;ne++)v.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ne]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let se=A.textures;for(let ne=0,ge=se.length;ne<ge;ne++){let ve=n.get(se[ne]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(se[ne])}n.remove(A)}let X=0;function K(){X=0}function oe(){return X}function fe(A){X=A}function Oe(){let A=X;return A>=s.maxTextures&&He("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function W(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function Z(A,v){let G=n.get(A);if(A.isVideoTexture&&Rt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let se=A.image;if(se===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{le(G,A,v);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function ce(A,v){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){le(G,A,v);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function Re(A,v){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){le(G,A,v);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function he(A,v){let G=n.get(A);if(A.version>0&&G.__version!==A.version){j(G,A,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let we={[zs]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[$o]:i.MIRRORED_REPEAT},ze={[wt]:i.NEAREST,[El]:i.NEAREST_MIPMAP_NEAREST,[Nh]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[nd]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},De={[ad]:i.NEVER,[Vh]:i.ALWAYS,[od]:i.LESS,[kh]:i.LEQUAL,[ld]:i.EQUAL,[Hh]:i.GEQUAL,[cd]:i.GREATER,[hd]:i.NOTEQUAL};function Ve(A,v){let G=v.magFilter,se=v.minFilter;if(v.type===on&&v.format!==$n&&v.format!==ti&&e.has("OES_texture_float_linear")===!1&&((G!==wt||se!==wt&&se!==El)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=wt,se=se!==wt&&se!==an&&v.mipmaps.length>0?El:wt),i.texParameteri(A,i.TEXTURE_WRAP_S,we[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,we[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,we[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ze[G]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ze[se]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,De[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===wt||v.minFilter!==Nh&&v.minFilter!==os||v.type===on&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function $e(A,v){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",C),N(v));let se=v.source,ne=p.get(se);ne===void 0&&(ne={},p.set(se,ne));let ge=W(v);if(ge!==A.__cacheKey){ne[ge]===void 0&&(ne[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ne[ge].usedTimes++;let ve=ne[A.__cacheKey];ve!==void 0&&(ne[A.__cacheKey].usedTimes--,ve.usedTimes===0&&z(v)),A.__cacheKey=ge,A.__webglTexture=ne[ge].texture}return G}function te(A,v,G){return Math.floor(Math.floor(A/G)/v)}function de(A,v,G,se){let ge=A.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,G,se,v.data);else{ge.sort((Ce,D)=>Ce.start-D.start);let ve=0;for(let Ce=1;Ce<ge.length;Ce++){let D=ge[ve],J=ge[Ce],re=D.start+D.count,pe=te(J.start,v.width,4),Se=te(D.start,v.width,4);J.start<=re+1&&pe===Se&&te(J.start+J.count-1,v.width,4)===pe?D.count=Math.max(D.count,J.start+J.count-D.start):(++ve,ge[ve]=J)}ge.length=ve+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ce=0,D=ge.length;Ce<D;Ce++){let J=ge[Ce],re=Math.floor(J.start/4),pe=Math.ceil(J.count/4),Se=re%v.width,be=Math.floor(re/v.width),We=pe,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,Se,be,We,ae,G,se,v.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function le(A,v,G){let se=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(se=i.TEXTURE_3D);let ne=$e(A,v),ge=v.source;t.bindTexture(se,A.__webglTexture,i.TEXTURE0+G);let ve=n.get(ge);if(ge.version!==ve.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ae=st.getPrimaries(st.workingColorSpace),Qe=v.colorSpace===yi?null:st.getPrimaries(v.colorSpace),Fe=v.colorSpace===yi||ae===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ee=M(v.image,!1,s.maxTextureSize);ee=Ge(v,ee);let xe=r.convert(v.format,v.colorSpace),Ce=r.convert(v.type),D=E(v.internalFormat,xe,Ce,v.normalized,v.colorSpace,v.isVideoTexture);Ve(se,v);let J,re=v.mipmaps,pe=v.isVideoTexture!==!0,Se=ve.__version===void 0||ne===!0,be=ge.dataReady,We=T(v,ee);if(v.isDepthTexture)D=_(v.format===ti,v.type),Se&&(pe?t.texStorage2D(i.TEXTURE_2D,1,D,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,D,ee.width,ee.height,0,xe,Ce,null));else if(v.isDataTexture)if(re.length>0){pe&&Se&&t.texStorage2D(i.TEXTURE_2D,We,D,re[0].width,re[0].height);for(let ae=0,Qe=re.length;ae<Qe;ae++)J=re[ae],pe?be&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,J.width,J.height,xe,Ce,J.data):t.texImage2D(i.TEXTURE_2D,ae,D,J.width,J.height,0,xe,Ce,J.data);v.generateMipmaps=!1}else pe?(Se&&t.texStorage2D(i.TEXTURE_2D,We,D,ee.width,ee.height),be&&de(v,ee,xe,Ce)):t.texImage2D(i.TEXTURE_2D,0,D,ee.width,ee.height,0,xe,Ce,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){pe&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,D,re[0].width,re[0].height,ee.depth);for(let ae=0,Qe=re.length;ae<Qe;ae++)if(J=re[ae],v.format!==Gn)if(xe!==null)if(pe){if(be)if(v.layerUpdates.size>0){let Fe=Jh(J.width,J.height,v.format,v.type);for(let Te of v.layerUpdates){let je=J.data.subarray(Te*Fe/J.data.BYTES_PER_ELEMENT,(Te+1)*Fe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Te,J.width,J.height,1,xe,je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,ee.depth,xe,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,D,J.width,J.height,ee.depth,0,J.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,ee.depth,xe,Ce,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,D,J.width,J.height,ee.depth,0,xe,Ce,J.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{pe&&Se&&t.texStorage2D(i.TEXTURE_2D,We,D,re[0].width,re[0].height);for(let ae=0,Qe=re.length;ae<Qe;ae++)J=re[ae],v.format!==Gn?xe!==null?pe?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,J.width,J.height,xe,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,D,J.width,J.height,0,J.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?be&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,J.width,J.height,xe,Ce,J.data):t.texImage2D(i.TEXTURE_2D,ae,D,J.width,J.height,0,xe,Ce,J.data)}else if(v.isDataArrayTexture)if(pe){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,D,ee.width,ee.height,ee.depth),be)if(v.layerUpdates.size>0){let ae=Jh(ee.width,ee.height,v.format,v.type);for(let Qe of v.layerUpdates){let Fe=ee.data.subarray(Qe*ae/ee.data.BYTES_PER_ELEMENT,(Qe+1)*ae/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,ee.width,ee.height,1,xe,Ce,Fe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,xe,Ce,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,ee.width,ee.height,ee.depth,0,xe,Ce,ee.data);else if(v.isData3DTexture)pe?(Se&&t.texStorage3D(i.TEXTURE_3D,We,D,ee.width,ee.height,ee.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,xe,Ce,ee.data)):t.texImage3D(i.TEXTURE_3D,0,D,ee.width,ee.height,ee.depth,0,xe,Ce,ee.data);else if(v.isFramebufferTexture){if(Se)if(pe)t.texStorage2D(i.TEXTURE_2D,We,D,ee.width,ee.height);else{let ae=ee.width,Qe=ee.height;for(let Fe=0;Fe<We;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,D,ae,Qe,0,xe,Ce,null),ae>>=1,Qe>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==ae){ae.appendChild(ee),d.add(v),ae.onpaint=je=>{let Lt=je.changedElements;for(let Pn of d)Lt.includes(Pn.image)&&(Pn.needsUpdate=!0)},ae.requestPaint();return}let Qe;try{Qe=ae.getElementImageDefaultSize(ee)}catch(je){if(je.name!=="InvalidStateError")throw je;ae.requestPaint();return}let Fe=Math.ceil(Qe.width),Te=Math.ceil(Qe.height);if(Fe===0||Te===0)return;(Se||A.__width!==Fe||A.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Fe,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Fe,A.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:Fe,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(pe&&Se){let ae=qe(re[0]);t.texStorage2D(i.TEXTURE_2D,We,D,ae.width,ae.height)}for(let ae=0,Qe=re.length;ae<Qe;ae++)J=re[ae],pe?be&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,xe,Ce,J):t.texImage2D(i.TEXTURE_2D,ae,D,xe,Ce,J);v.generateMipmaps=!1}else if(pe){if(Se){let ae=qe(ee);t.texStorage2D(i.TEXTURE_2D,We,D,ae.width,ae.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Ce,ee)}else t.texImage2D(i.TEXTURE_2D,0,D,xe,Ce,ee);w(v)&&v.mipmapsAutoUpdate===!0&&S(se),ve.__version=ge.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function j(A,v,G){if(v.image.length!==6)return;let se=$e(A,v),ne=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);let ge=n.get(ne);if(ne.version!==ge.__version||se===!0){t.activeTexture(i.TEXTURE0+G);let ve=st.getPrimaries(st.workingColorSpace),Q=v.colorSpace===yi?null:st.getPrimaries(v.colorSpace),ee=v.colorSpace===yi||ve===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let xe=v.isCompressedTexture||v.image[0].isCompressedTexture,Ce=v.image[0]&&v.image[0].isDataTexture,D=[];for(let Te=0;Te<6;Te++)!xe&&!Ce?D[Te]=M(v.image[Te],!0,s.maxCubemapSize):D[Te]=Ce?v.image[Te].image:v.image[Te],D[Te]=Ge(v,D[Te]);let J=D[0],re=r.convert(v.format,v.colorSpace),pe=r.convert(v.type),Se=E(v.internalFormat,re,pe,v.normalized,v.colorSpace),be=v.isVideoTexture!==!0,We=ge.__version===void 0||se===!0,ae=ne.dataReady,Qe=T(v,J);Ve(i.TEXTURE_CUBE_MAP,v);let Fe;if(v.isDepthTexture){if(Se=_(v.format===ti,v.type),We)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,J.width,J.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,J.width,J.height,0,re,pe,null)}else if(xe){be&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Se,J.width,J.height);for(let Te=0;Te<6;Te++){Fe=D[Te].mipmaps;for(let je=0;je<Fe.length;je++){let Lt=Fe[je];v.format!==Gn?re!==null?be?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,0,0,Lt.width,Lt.height,re,Lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,Se,Lt.width,Lt.height,0,Lt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,0,0,Lt.width,Lt.height,re,pe,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,Se,Lt.width,Lt.height,0,re,pe,Lt.data)}}}else{if(Fe=v.mipmaps,be&&We){Fe.length>0&&Qe++;let Te=qe(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Se,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ce){be?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,D[Te].width,D[Te].height,re,pe,D[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,D[Te].width,D[Te].height,0,re,pe,D[Te].data);for(let je=0;je<Fe.length;je++){let Pn=Fe[je].image[Te].image;be?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,0,0,Pn.width,Pn.height,re,pe,Pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,Se,Pn.width,Pn.height,0,re,pe,Pn.data)}}else{be?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,re,pe,D[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,re,pe,D[Te]);for(let je=0;je<Fe.length;je++){let Lt=Fe[je];be?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,0,0,re,pe,Lt.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,Se,re,pe,Lt.image[Te])}}}w(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ge.__version=ne.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Y(A,v,G,se,ne,ge){let ve=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),ee=E(G.internalFormat,ve,Q,G.normalized,G.colorSpace),xe=n.get(v),Ce=n.get(G);if(Ce.__renderTarget=v,!xe.__hasExternalTextures){let D=Math.max(1,v.width>>ge),J=Math.max(1,v.height>>ge);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ge,ee,D,J,v.depth,0,ve,Q,null):t.texImage2D(ne,ge,ee,D,J,0,ve,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),me(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ne,Ce.__webglTexture,0,xt(v)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ne,Ce.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(A,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let se=v.depthTexture,ne=se&&se.isDepthTexture?se.type:null,ge=_(v.stencilBuffer,ne),ve=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(v),ge,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(v),ge,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ge,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,A)}else{let se=v.textures;for(let ne=0;ne<se.length;ne++){let ge=se[ne],ve=r.convert(ge.format,ge.colorSpace),Q=r.convert(ge.type),ee=E(ge.internalFormat,ve,Q,ge.normalized,ge.colorSpace);me(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(v),ee,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(v),ee,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ee,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(A,v,G){let se=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(v.depthTexture);ne.__renderTarget=v;let ge=se?v.depthTexture.image[0]:v.depthTexture.image;(!ne.__webglTexture||ge.width!==v.width||ge.height!==v.height)&&(ge.width=v.width,ge.height=v.height,v.depthTexture.needsUpdate=!0),se?he(v.depthTexture,0):Z(v.depthTexture,0);let ve=ne.__webglTexture,Q=xt(v),ee=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,xe=v.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===$n)me(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ee,ve,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ee,ve,0);else if(v.depthTexture.format===ti)me(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ee,ve,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ee,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(A){let v=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),se){let ne=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,se.removeEventListener("dispose",ne)};se.addEventListener("dispose",ne),v.__depthDisposeCallback=ne}v.__boundDepthTexture=se}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let se=0;se<6;se++)ue(v.__webglFramebuffer[se],A,se);else A.texture.mipmaps.length>0?ue(v.__webglFramebuffer[0],A,0):ue(v.__webglFramebuffer,A,0);else if(G){v.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[se]),v.__webglDepthbuffer[se]===void 0)v.__webglDepthbuffer[se]=i.createRenderbuffer(),_e(v.__webglDepthbuffer[se],A,!1);else{let ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=v.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ge)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),_e(v.__webglDepthbuffer,A,!1);else{let ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(A,v,G){let se=n.get(A);v!==void 0&&Y(se.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ne(A)}function nt(A){let v=A.texture,G=n.get(A),se=n.get(v);A.addEventListener("dispose",L),N(A);let ne=A.textures,ge=A.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(ve||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=v.version,a.memory.textures++),ge){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let ee=0;ee<v.mipmaps.length;ee++)G.__webglFramebuffer[Q][ee]=i.createFramebuffer()}else G.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)G.__webglFramebuffer[Q]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ve)for(let Q=0,ee=ne.length;Q<ee;Q++){let xe=n.get(ne[Q]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&me(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){let ee=ne[Q];G.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let xe=r.convert(ee.format,ee.colorSpace),Ce=r.convert(ee.type),D=E(ee.internalFormat,xe,Ce,ee.normalized,ee.colorSpace,A.isXRRenderTarget===!0),J=xt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,D,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)Y(G.__webglFramebuffer[Q][ee],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else Y(G.__webglFramebuffer[Q],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let Q=0,ee=ne.length;Q<ee;Q++){let xe=ne[Q],Ce=n.get(xe),D=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(D=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Ce.__webglTexture),Ve(D,xe),Y(G.__webglFramebuffer,A,xe,i.COLOR_ATTACHMENT0+Q,D,0),w(xe)&&S(D)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,se.__webglTexture),Ve(Q,v),v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)Y(G.__webglFramebuffer[ee],A,v,i.COLOR_ATTACHMENT0,Q,ee);else Y(G.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,Q,0);w(v)?S(Q):v.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Ne(A)}function F(A){let v=A.textures;for(let G=0,se=v.length;G<se;G++){let ne=v[G];if(w(ne)&&ne.mipmapsAutoUpdate===!0){let ge=R(A),ve=n.get(ne).__webglTexture;t.bindTexture(ge,ve),S(ge),t.unbindTexture()}}}let _t=[];function Ze(A){if(A.samples>0){if(me(A)===!1){let v=A.textures,G=A.width,se=A.height,ne=i.COLOR_BUFFER_BIT,ge=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(A),Q=v.length>1;if(Q)for(let xe=0;xe<v.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let xe=0;xe<v.length;xe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let Ce=n.get(v[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,G,se,0,0,G,se,ne,i.NEAREST),l===!0&&(_t.length=0,_t.push(i.COLOR_ATTACHMENT0+xe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&_t.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let xe=0;xe<v.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let Ce=n.get(v[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function xt(A){return Math.min(s.maxSamples,A.samples)}function me(A){let v=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Rt(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Ge(A,v){let G=A.colorSpace,se=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Br&&G!==yi&&(st.getTransfer(G)===ut?(se!==Gn||ne!==un)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",G)),v}function qe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=K,this.getTextureUnits=oe,this.setTextureUnits=fe,this.setTexture2D=Z,this.setTexture2DArray=ce,this.setTexture3D=Re,this.setTextureCube=he,this.rebindTextures=Je,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=me,this.dispose=B}function Yv(i,e){function t(n,s=yi){let r,a=st.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===Al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uh)return i.BYTE;if(n===Fh)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===wl)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===It)return i.HALF_FLOAT;if(n===zh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===Gn)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Ll)return i.RGBA_INTEGER;if(n===Ca||n===Ia||n===Pa||n===La)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===zl||n===Gl||n===kl||n===Da||n===Hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Bl)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gl)return r.COMPRESSED_R11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===Ql||n===jl||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===sc||n===rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ac||n===oc||n===Na||n===lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$v=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mt({vertexShader:Zv,fragmentShader:$v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ou=class extends Jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,x=typeof XRWebGLBinding<"u",m=new au,g={},M=t.getContextAttributes(),w=null,S=null,R=[],E=[],_=new ie,T=null,N=null,b=new Qt;b.viewport=new pt;let C=new Qt;C.viewport=new pt;let L=[b,C],I=new Tl,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=R[W];return Z===void 0&&(Z=new Ws,R[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=R[W];return Z===void 0&&(Z=new Ws,R[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=R[W];return Z===void 0&&(Z=new Ws,R[W]=Z),Z.getHandSpace()};function V(W){let Z=E.indexOf(W.inputSource);if(Z===-1)return;let ce=R[Z];ce!==void 0&&(ce.update(W.inputSource,W.frame,c||a),ce.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",$);for(let W=0;W<R.length;W++){let Z=E[W];Z!==null&&(E[W]=null,R[W].disconnect(Z))}U=null,B=null,m.reset();for(let W in g)delete g[W];if(e.setRenderTarget(w),p=null,u=null,d=null,s=null,S=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),N!==null){let W=N.camera;W.fov=N.fov,W.zoom=N.zoom,W.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",z),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Re=null,he=null;M.depth&&(he=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=M.stencil?ti:$n,Re=M.stencil?ls:zn);let we={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(we),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new At(u.textureWidth,u.textureHeight,{format:Gn,type:un,depthTexture:new _i(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ce={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new At(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(W){for(let Z=0;Z<W.removed.length;Z++){let ce=W.removed[Z],Re=E.indexOf(ce);Re>=0&&(E[Re]=null,R[Re].disconnect(ce))}for(let Z=0;Z<W.added.length;Z++){let ce=W.added[Z],Re=E.indexOf(ce);if(Re===-1){for(let we=0;we<R.length;we++)if(we>=E.length){E.push(ce),Re=we;break}else if(E[we]===null){E[we]=ce,Re=we;break}if(Re===-1)break}let he=R[Re];he&&he.connect(ce)}}function X(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Z=W.near,ce=W.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ce=m.depthFar)),I.near=C.near=b.near=Z,I.far=C.far=b.far=ce,(U!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,B=I.far),I.layers.mask=W.layers.mask|6,b.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;let Re=W.parent,he=I.cameras;X(I,Re);for(let we=0;we<he.length;we++)X(he[we],Re);I.projectionMatrix.copy(b.projectionMatrix),I.projectionMatrixInverse.copy(b.projectionMatrixInverse),N===null&&W.isPerspectiveCamera&&(N={camera:W,fov:W.fov,zoom:W.zoom}),K(W,I,Re)};function K(W,Z,ce){ce===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(ce.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ko*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(W){return g[W]};let oe=null;function fe(W,Z){if(h=Z.getViewerPose(c||a),f=Z,h!==null){let ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Re=!1;ce.length!==I.cameras.length&&(I.cameras.length=0,Re=!0);for(let De=0;De<ce.length;De++){let Ve=ce[De],$e=null;if(p!==null)$e=p.getViewport(Ve);else{let de=d.getViewSubImage(u,Ve);$e=de.viewport,De===0&&(e.setRenderTargetTextures(S,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(S))}let te=L[De];te===void 0&&(te=new Qt,te.layers.enable(De),te.viewport=new pt,L[De]=te),te.matrix.fromArray(Ve.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Ve.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set($e.x,$e.y,$e.width,$e.height),De===0&&(I.matrix.copy(te.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Re===!0&&I.cameras.push(te)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let De=d.getDepthInformation(ce[0]);De&&De.isValid&&De.texture&&m.init(De,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let De=0;De<ce.length;De++){let Ve=ce[De].camera;if(Ve){let $e=g[Ve];$e||($e=new Qr,g[Ve]=$e);let te=d.getCameraImage(Ve);$e.sourceTexture=te}}}}for(let ce=0;ce<R.length;ce++){let Re=E[ce],he=R[ce];Re!==null&&he!==void 0&&he.update(Re,Z,c||a)}oe&&oe(W,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),f=null}let Oe=new qd;Oe.setAnimationLoop(fe),this.setAnimationLoop=function(W){oe=W},this.dispose=function(){}}},Jv=new lt,np=new Ye;np.set(-1,0,0,0,1,0,0,0,1);function Kv(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Yh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,w,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Wt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Wt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),w=M.envMap,S=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(np),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Wt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qv(i,e,t,n){let s={},r={};function a(M,w){let S=w.program;n.uniformBlockBinding(M,S,s[M.id])}function o(M,w){let S=s[M.id];S===void 0&&(f(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",m));let R=w.program;n.updateUBOMapping(M,R);let E=e.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let w=i.createBuffer(),S=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],S=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,_=S.length;E<_;E++){let T=S[E];if(Array.isArray(T))for(let N=0,b=T.length;N<b;N++)h(T[N],E,N,R);else h(T,E,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,S,R){if(u(M,w,S,R)===!0){let E=M.__offset,_=M.value;if(Array.isArray(_)){let T=0;for(let N=0;N<_.length;N++){let b=_[N],C=x(b,!0);d(b,M.__data,T),T+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function d(M,w,S){typeof M=="number"||typeof M=="boolean"?w[S]=M:M.isMatrix3?(w[S]=M.elements[0],w[S+1]=M.elements[1],w[S+2]=M.elements[2],w[S+3]=0,w[S+4]=M.elements[3],w[S+5]=M.elements[4],w[S+6]=M.elements[5],w[S+7]=0,w[S+8]=M.elements[6],w[S+9]=M.elements[7],w[S+10]=M.elements[8],w[S+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-S),S):M.toArray(w,S)}function u(M,w,S,R){let E=M.value,_=w+"_"+S;if(Array.isArray(E)){R[_]===void 0&&(R[_]=[]);let T=R[_],N=!1;for(let b=0;b<E.length;b++)p(E[b],T,b)===!0&&(N=!0);return N}return p(E,R,_)}function p(M,w,S){if(w[S]===void 0)return typeof M=="number"||typeof M=="boolean"?w[S]=M:ArrayBuffer.isView(M)?w[S]=M.slice():w[S]=M.clone(),!0;{let R=w[S];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return w[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function f(M){let w=M.uniforms,S=0,R=16;for(let _=0,T=w.length;_<T;_++){let N=Array.isArray(w[_])?w[_]:[w[_]];for(let b=0,C=N.length;b<C;b++){let L=N[b],I=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(w[_])||Array.isArray(L.value),B=S;for(let z=0,$=I.length;z<$;z++){let X=I[z],K=x(X,U),oe=S%R,fe=oe%K.boundary,Oe=oe+fe;S+=fe,Oe!==0&&R-Oe<K.storage&&(S+=R-Oe),z===0&&(B=S),S+=K.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((S-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let E=S%R;return E>0&&(S+=R-E),M.__size=S,M.__cache={},this}function x(M,w){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):He("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let w=M.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function ey(){return ni===null&&(ni=new Yr(jv,16,16,Fi,It),ni.name="DFG_LUT",ni.minFilter=an,ni.magFilter=an,ni.wrapS=Yn,ni.wrapT=Yn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var _c=class{constructor(e={}){let{canvas:t=ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=un}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let x=p,m=new Set([Ll,Pl,Il]),g=new Set([un,zn,or,ls,Al,Rl]),M=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,E=null,_=[],T=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,C=!1,L=null,I=null,U=null,B=null;this._outputColorSpace=rn;let V=0,z=0,$=null,X=-1,K=null,oe=new pt,fe=new pt,Oe=null,W=new Le(0),Z=0,ce=t.width,Re=t.height,he=1,we=null,ze=null,De=new pt(0,0,ce,Re),Ve=new pt(0,0,ce,Re),$e=!1,te=new Ci,de=new tl,le=!1,j=!1,Y=new lt,_e=new P,ue=new pt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function nt(){return $===null?he:1}let F=n;function _t(y,O){return t.getContext(y,O)}let Ze,xt,me,Rt,Ge,qe,A,v,G,se,ne,ge,ve,Q,ee,xe,Ce,D,J,re,pe,Se,be;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),F===null){let O="webgl2";if(F=_t(O,y),F===null)throw _t(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(y){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ke("WebGLRenderer: "+y.message),y}function We(){Ze=new ux(F),Ze.init(),pe=new Yv(F,Ze),xt=new ex(F,Ze,e,pe),me=new Xv(F,Ze),xt.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),I=F.createFramebuffer(),U=F.createFramebuffer(),B=F.createFramebuffer(),Rt=new px(F),Ge=new Pv,qe=new qv(F,Ze,me,Ge,xt,pe,Rt),A=new hx(b),v=new dg(F),Se=new Q_(F,v),G=new fx(F,v,Rt,Se),se=new gx(F,G,v,Se,Rt),D=new mx(F,xt,qe),ee=new tx(Ge),ne=new Iv(b,A,Ze,xt,Se,ee),ge=new Kv(b,Ge),ve=new Dv,Q=new zv(Ze),Ce=new K_(b,A,me,se,f,l),xe=new Wv(b,se,xt),be=new Qv(F,Rt,xt,me),J=new j_(F,Ze,Rt),re=new dx(F,Ze,Rt),Rt.programs=ne.programs,b.capabilities=xt,b.extensions=Ze,b.properties=Ge,b.renderLists=ve,b.shadowMap=xe,b.state=me,b.info=Rt}x!==un&&(N=new xx(x,t.width,t.height,o,s,r));let ae=new ou(b,F);this.xr=ae,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=Ze.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ze.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(y){y===void 0||y===he||(he=y,this.setSize(ce,Re,!1))},this.getSize=function(y){return y.set(ce,Re)},this.setSize=function(y,O,q=!0){if(ae.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=y,Re=O,t.width=Math.floor(y*he),t.height=Math.floor(O*he),q===!0&&(t.style.width=y+"px",t.style.height=O+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,y,O)},this.getDrawingBufferSize=function(y){return y.set(ce*he,Re*he).floor()},this.setDrawingBufferSize=function(y,O,q){ce=y,Re=O,he=q,t.width=Math.floor(y*q),t.height=Math.floor(O*q),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,y,O)},this.setEffects=function(y){if(x===un){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let O=0;O<y.length;O++)if(y[O].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(oe)},this.getViewport=function(y){return y.copy(De)},this.setViewport=function(y,O,q,k){y.isVector4?De.set(y.x,y.y,y.z,y.w):De.set(y,O,q,k),me.viewport(oe.copy(De).multiplyScalar(nt()).round())},this.getScissor=function(y){return y.copy(Ve)},this.setScissor=function(y,O,q,k){y.isVector4?Ve.set(y.x,y.y,y.z,y.w):Ve.set(y,O,q,k),me.scissor(fe.copy(Ve).multiplyScalar(nt()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(y){me.setScissorTest($e=y)},this.setOpaqueSort=function(y){we=y},this.setTransparentSort=function(y){ze=y},this.getClearColor=function(y){return y.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(y=!0,O=!0,q=!0){let k=0;if(y){let H=!1;if($!==null){let ye=$.texture.format;H=m.has(ye)}if(H){let ye=$.texture.type,Ie=g.has(ye),Me=Ce.getClearColor(),Ae=Ce.getClearAlpha(),Be=Me.r,Xe=Me.g,ot=Me.b;Ie?(M[0]=Be,M[1]=Xe,M[2]=ot,M[3]=Ae,F.clearBufferuiv(F.COLOR,0,M)):(w[0]=Be,w[1]=Xe,w[2]=ot,w[3]=Ae,F.clearBufferiv(F.COLOR,0,w))}else k|=F.COLOR_BUFFER_BIT}O&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),L=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),N!==null&&N.dispose(),Ce.dispose(),ve.dispose(),Q.dispose(),qe.dispose(),Ge.dispose(),A.dispose(),se.dispose(),G.dispose(),Se.dispose(),be.dispose(),ne.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Lu),ae.removeEventListener("sessionend",Du),qi.stop()};function Qe(y){y.preventDefault(),Gr("WebGLRenderer: Context Lost."),C=!0}function Fe(){Gr("WebGLRenderer: Context Restored."),C=!1;let y=Rt.autoReset,O=xe.enabled,q=xe.autoUpdate,k=xe.needsUpdate,H=xe.type;We(),Rt.autoReset=y,xe.enabled=O,xe.autoUpdate=q,xe.needsUpdate=k,xe.type=H}function Te(y){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function je(y){let O=y.target;O.removeEventListener("dispose",je),Lt(O)}function Lt(y){Pn(y),Ge.remove(y)}function Pn(y){let O=Ge.get(y).programs;O!==void 0&&(O.forEach(function(q){ne.releaseProgram(q)}),(y.isShaderMaterial||y.isNodeMaterial)&&ne.releaseShaderCache(y))}this.renderBufferDirect=function(y,O,q,k,H,ye){O===null&&(O=Ne);let Ie=H.isMesh&&H.matrixWorld.determinantAffine()<0,Me=Zp(y,O,q,k,H);me.setMaterial(k,Ie);let Ae=q.index,Be=1;if(k.wireframe===!0){if(Ae=G.getWireframeAttribute(q),Ae===void 0)return;Be=2}let Xe=q.drawRange,ot=q.attributes.position,Ue=Xe.start*Be,it=(Xe.start+Xe.count)*Be;ye!==null&&(Ue=Math.max(Ue,ye.start*Be),it=Math.min(it,(ye.start+ye.count)*Be)),Ae!==null?(Ue=Math.max(Ue,0),it=Math.min(it,Ae.count)):ot!=null&&(Ue=Math.max(Ue,0),it=Math.min(it,ot.count));let Ct=it-Ue;if(Ct<0||Ct===1/0)return;Se.setup(H,k,Me,q,Ae);let yt,vt=J;if(Ae!==null&&(yt=v.get(Ae),vt=re,vt.setIndex(yt)),H.isMesh)k.wireframe===!0?(me.setLineWidth(k.wireframeLinewidth*nt()),vt.setMode(F.LINES)):vt.setMode(F.TRIANGLES);else if(H.isLine){let Zt=k.linewidth;Zt===void 0&&(Zt=1),me.setLineWidth(Zt*nt()),H.isLineSegments?vt.setMode(F.LINES):H.isLineLoop?vt.setMode(F.LINE_LOOP):vt.setMode(F.LINE_STRIP)}else H.isPoints?vt.setMode(F.POINTS):H.isSprite&&vt.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))vt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Zt=H._multiDrawStarts,Pe=H._multiDrawCounts,nn=H._multiDrawCount,dt=Ae?v.get(Ae).bytesPerElement:1,Yi=Ge.get(k).currentProgram.getUniforms();for(let $t=0;$t<nn;$t++)Yi.setValue(F,"_gl_DrawID",$t),vt.render(Zt[$t]/dt,Pe[$t])}else if(H.isInstancedMesh)vt.renderInstances(Ue,Ct,H.count);else if(q.isInstancedBufferGeometry){let Zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pe=Math.min(q.instanceCount,Zt);vt.renderInstances(Ue,Ct,Pe)}else vt.render(Ue,Ct)};function Pu(y,O,q,k){L!==null&&y.isNodeMaterial&&L.setObject(k,y),le===!0&&ee.setState(y,q,!1),y.transparent===!0&&y.side===Ft&&y.forceSinglePass===!1?(y.side=Wt,y.needsUpdate=!0,br(y,O,k),y.side=Ni,y.needsUpdate=!0,br(y,O,k),y.side=Ft):br(y,O,k)}this.compile=function(y,O,q=null){q===null&&(q=y),L!==null&&L.renderStart(y,O,q),E=Q.get(q),E.init(O),T.push(E),q.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),y!==q&&y.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),j=this.localClippingEnabled,le=ee.init(this.clippingPlanes,j),le===!0&&ee.setGlobalState(this.clippingPlanes,O),L!==null&&xe.render(E.state.shadowsArray,q,O);let k=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ye=H.material;if(ye)if(Array.isArray(ye))for(let Ie=0;Ie<ye.length;Ie++){let Me=ye[Ie];Pu(Me,q,O,H),k.add(Me)}else Pu(ye,q,O,H),k.add(ye)}),E=T.pop(),L!==null&&L.renderEnd(),k},this.compileAsync=function(y,O,q=null){let k=this.compile(y,O,q);return new Promise(H=>{function ye(){if(k.forEach(function(Ie){let Ae=Ge.get(Ie).currentProgram;(Ae===void 0||Ae.isReady())&&k.delete(Ie)}),k.size===0){H(y);return}setTimeout(ye,10)}Ze.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Bc=null;function qp(y){Bc&&Bc(y)}function Lu(){qi.stop()}function Du(){qi.start()}let qi=new qd;qi.setAnimationLoop(qp),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(y){Bc=y,ae.setAnimationLoop(y),y===null?qi.stop():qi.start()},ae.addEventListener("sessionstart",Lu),ae.addEventListener("sessionend",Du),this.render=function(y,O){if(O!==void 0&&O.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(y,O);let q=ae.enabled===!0&&ae.isPresenting===!0,k=N!==null&&($===null||q)&&N.begin(b,$);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),y.isScene===!0&&y.onBeforeRender(b,y,O,$),E=Q.get(y,T.length),E.init(O),E.state.textureUnits=qe.getTextureUnits(),T.push(E),Y.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?de.setFromArrayCamera(O):te.setFromProjectionMatrix(Y,En,O.reversedDepth),j=this.localClippingEnabled,le=ee.init(this.clippingPlanes,j),R=ve.get(y,_.length),R.init(),_.push(R),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ie=b.xr.getDepthSensingMesh();Ie!==null&&zc(Ie,O,-1/0,b.sortObjects)}zc(y,O,0,b.sortObjects),R.finish(),L!==null&&L.updateLights(E.state.lightsArray),b.sortObjects===!0&&R.sort(we,ze),Je=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Je&&Ce.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),le===!0&&ee.beginShadows();let H=E.state.shadowsArray;if(xe.render(H,y,O),le===!0&&ee.endShadows(),(k&&N.hasRenderPass())===!1){let Ie=R.opaque,Me=R.transmissive;if(E.setupLights(),O.isArrayCamera){let Ae=O.cameras;if(Me.length>0)for(let Be=0,Xe=Ae.length;Be<Xe;Be++){let ot=Ae[Be];Uu(Ie,Me,y,ot)}Je&&Ce.render(y);for(let Be=0,Xe=Ae.length;Be<Xe;Be++){let ot=Ae[Be];Nu(R,y,ot,ot.viewport)}}else Me.length>0&&Uu(Ie,Me,y,O),Je&&Ce.render(y),Nu(R,y,O)}$!==null&&z===0&&(qe.updateMultisampleRenderTarget($),qe.updateRenderTargetMipmap($)),k&&N.end(b),y.isScene===!0&&y.onAfterRender(b,y,O),Se.resetDefaultState(),X=-1,K=null,T.pop(),T.length>0?(E=T[T.length-1],qe.setTextureUnits(E.state.textureUnits),le===!0&&ee.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,L!==null&&L.renderEnd()};function zc(y,O,q,k){if(y.visible===!1)return;if(y.layers.test(O.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(O);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let Ie=O.isArrayCamera?de:te;if(!y.frustumCulled||y.intersectsFrustum(Ie)){k&&ue.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Y);let Me=se.update(y),Ae=y.material;Ae.visible&&R.push(y,Me,Ae,q,ue.z,null,O)}}else if(y.isMesh||y.isLine||y.isPoints){let Ie=O.isArrayCamera?de:te;if(!y.frustumCulled||y.intersectsFrustum(Ie)){let Me=se.update(y),Ae=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ue.copy(y.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ue.copy(Me.boundingSphere.center)),ue.applyMatrix4(y.matrixWorld).applyMatrix4(Y)),Array.isArray(Ae)){let Be=Me.groups;for(let Xe=0,ot=Be.length;Xe<ot;Xe++){let Ue=Be[Xe],it=Ae[Ue.materialIndex];it&&it.visible&&R.push(y,Me,it,q,ue.z,Ue,O)}}else Ae.visible&&R.push(y,Me,Ae,q,ue.z,null,O)}}}let ye=y.children;for(let Ie=0,Me=ye.length;Ie<Me;Ie++)zc(ye[Ie],O,q,k)}function Nu(y,O,q,k){let{opaque:H,transmissive:ye,transparent:Ie}=y;E.setupLightsView(q),le===!0&&ee.setGlobalState(b.clippingPlanes,q),k&&me.viewport(oe.copy(k)),H.length>0&&to(H,O,q),ye.length>0&&to(ye,O,q),Ie.length>0&&to(Ie,O,q),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Uu(y,O,q,k){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[k.id]===void 0){let Ue=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[k.id]=new At(1,1,{generateMipmaps:!0,type:Ue?It:un,minFilter:os,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ye=E.state.transmissionRenderTarget[k.id],Ie=k.viewport||oe;ye.setSize(Ie.z*b.transmissionResolutionScale,Ie.w*b.transmissionResolutionScale);let Me=b.getRenderTarget(),Ae=b.getActiveCubeFace(),Be=b.getActiveMipmapLevel();b.setRenderTarget(ye),b.getClearColor(W),Z=b.getClearAlpha(),Z<1&&b.setClearColor(16777215,.5),b.clear(),Je&&Ce.render(q);let Xe=b.toneMapping;b.toneMapping=ei;let ot=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),E.setupLightsView(k),le===!0&&ee.setGlobalState(b.clippingPlanes,k),to(y,q,k),qe.updateMultisampleRenderTarget(ye),qe.updateRenderTargetMipmap(ye),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let it=0,Ct=O.length;it<Ct;it++){let yt=O[it],{object:vt,geometry:Zt,material:Pe,group:nn}=yt;if(Pe.side===Ft&&vt.layers.test(k.layers)){let dt=Pe.side;Pe.side=Wt,Pe.needsUpdate=!0,Fu(vt,q,k,Zt,Pe,nn),Pe.side=dt,Pe.needsUpdate=!0,Ue=!0}}Ue===!0&&(qe.updateMultisampleRenderTarget(ye),qe.updateRenderTargetMipmap(ye))}b.setRenderTarget(Me,Ae,Be),b.setClearColor(W,Z),ot!==void 0&&(k.viewport=ot),b.toneMapping=Xe}function to(y,O,q){let k=O.isScene===!0?O.overrideMaterial:null;for(let H=0,ye=y.length;H<ye;H++){let Ie=y[H],{object:Me,geometry:Ae,group:Be}=Ie,Xe=Ie.material;Xe.allowOverride===!0&&k!==null&&(Xe=k),Me.layers.test(q.layers)&&Fu(Me,O,q,Ae,Xe,Be)}}function Fu(y,O,q,k,H,ye){L!==null&&H.isNodeMaterial&&L.setObject(y,H),y.onBeforeRender(b,O,q,k,H,ye),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(b,O,q,k,y,ye),H.transparent===!0&&H.side===Ft&&H.forceSinglePass===!1?(H.side=Wt,H.needsUpdate=!0,b.renderBufferDirect(q,O,k,H,y,ye),H.side=Ni,H.needsUpdate=!0,b.renderBufferDirect(q,O,k,H,y,ye),H.side=Ft):b.renderBufferDirect(q,O,k,H,y,ye),y.onAfterRender(b,O,q,k,H,ye)}function Ou(y){let O=0;for(let q of y)q.texture!==null&&O++;return O}function br(y,O,q){O.isScene!==!0&&(O=Ne);let k=Ge.get(y),H=E.state.lights,ye=E.state.shadowsArray,Ie=H.state.version,Me=ne.getParameters(y,H.state,ye,O,q,E.state.lightProbeGridArray),Ae=ne.getProgramCacheKey(Me),Be=k.programs;k.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?O.environment:null,k.fog=O.fog;let Xe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;k.envMap=A.get(y.envMap||k.environment,Xe),k.envMapRotation=k.environment!==null&&y.envMap===null?O.environmentRotation:y.envMapRotation,Be===void 0&&(y.addEventListener("dispose",je),Be=new Map,k.programs=Be,k.programVariants=new Map);let ot=Be.get(Ae);if(ot!==void 0){if(k.currentProgram===ot&&k.lightsStateVersion===Ie)return zu(y,Me),ot}else Me.uniforms=ne.getUniforms(y),L!==null&&y.isNodeMaterial&&L.build(y,q,Me),y.onBeforeCompile(Me,b),ot=ne.acquireProgram(Me,Ae),Be.set(Ae,ot),k.uniforms=Me.uniforms;let Ue=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ue.clippingPlanes=ee.uniform),zu(y,Me),k.needsLights=Jp(y),k.lightsStateVersion=Ie,k.needsLights&&(Ue.ambientLightColor.value=H.state.ambient,Ue.sunLights.value=H.state.sun,Ue.sunLightShadows.value=H.state.sunShadow,Ue.directionalLights.value=H.state.directional,Ue.directionalLightShadows.value=H.state.directionalShadow,Ue.spotLights.value=H.state.spot,Ue.spotLightShadows.value=H.state.spotShadow,Ue.rectAreaLights.value=H.state.rectArea,Ue.ltc_1.value=H.state.rectAreaLTC1,Ue.ltc_2.value=H.state.rectAreaLTC2,Ue.pointLights.value=H.state.point,Ue.pointLightShadows.value=H.state.pointShadow,Ue.hemisphereLights.value=H.state.hemi,Ue.sunShadowMatrix.value=H.state.sunShadowMatrix,Ue.sunShadowCascade.value=H.state.sunShadowCascade,Ue.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ue.spotLightMatrix.value=H.state.spotLightMatrix,Ue.spotLightMap.value=H.state.spotLightMap,Ue.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=Ou(E.state.lightProbeGridArray),k.currentProgram=ot,k.uniformsList=null,ot}function Yp(y,O,q,k,H){let ye=Ge.get(y),Ie=ye.currentProgram.id+","+k+","+H,Me=ye.programVariants.get(Ie);return Me===void 0?(Me=br(y,O,q),ye.programVariants.set(Ie,Me)):(ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=k,ye.toneMapping=H),Me}function Bu(y){if(y.uniformsList===null){let O=y.currentProgram.getUniforms();y.uniformsList=lr.seqWithValue(O.seq,y.uniforms)}return y.uniformsList}function zu(y,O){let q=Ge.get(y);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Zp(y,O,q,k,H){O.isScene!==!0&&(O=Ne),qe.resetTextureUnits();let ye=O.fog,Ie=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?O.environment:null,Me=$===null?b.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:st.workingColorSpace,Ae=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Be=A.get(k.envMap||Ie,Ae),Xe=k.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ot=!!q.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ue=!!q.morphAttributes.position,it=!!q.morphAttributes.normal,Ct=!!q.morphAttributes.color,yt=ei;k.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(yt=b.toneMapping);let vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Zt=vt!==void 0?vt.length:0,Pe=Ge.get(k),nn=E.state.lights;if(le===!0&&(j===!0||y!==K)){let Mt=y===K&&k.id===X;ee.setState(k,y,Mt)}let dt=!1,Yi=!1;k.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==nn.state.version||H.isBatchedMesh&&Pe.batching===!1||!H.isBatchedMesh&&Pe.batching===!0||H.isBatchedMesh&&Pe.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Pe.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Pe.instancing===!1||!H.isInstancedMesh&&Pe.instancing===!0||H.isSkinnedMesh&&Pe.skinning===!1||!H.isSkinnedMesh&&Pe.skinning===!0||H.isInstancedMesh&&Pe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Pe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Pe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Pe.instancingMorph===!1&&H.morphTexture!==null||Pe.envMap!==Be||k.fog===!0&&Pe.fog!==ye||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ee.numPlanes||Pe.numIntersection!==ee.numIntersection)||Pe.vertexAlphas!==Xe||Pe.vertexTangents!==ot||Pe.morphTargets!==Ue||Pe.morphNormals!==it||Pe.morphColors!==Ct||Pe.morphTargetsCount!==Zt||Pe.numLightProbeGrids!==Ou(E.state.lightProbeGridArray)?dt=!0:(Pe.outputColorSpace!==Me||Pe.toneMapping!==yt)&&(Yi=!0):(dt=!0,Pe.__version=k.version);let $t=Pe.currentProgram;(dt===!0||Yi===!0)&&($t=Yi===!0?Yp(k,O,H,Me,yt):br(k,O,H),L&&k.isNodeMaterial&&L.onUpdateProgram(k,$t,Pe));let no=!1,Ti=!1,Zi=!1,ht=$t.getUniforms(),kt=Pe.uniforms;if(me.useProgram($t.program)&&(no=!0,Ti=!0,Zi=!0),k.id!==X&&(X=k.id,Ti=!0),no||K!==y){me.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ht.setValue(F,"projectionMatrix",y.projectionMatrix),ht.setValue(F,"viewMatrix",y.matrixWorldInverse);let Ut=ht.map.cameraPosition;Ut!==void 0&&Ut.setValue(F,_e.setFromMatrixPosition(y.matrixWorld)),xt.logarithmicDepthBuffer&&ht.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ht.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),K!==y&&(K=y,Ti=!0,Zi=!0)}if(Pe.needsLights&&(nn.state.sunShadowMap.length>0&&ht.setValue(F,"sunShadowMap",nn.state.sunShadowMap,qe),nn.state.directionalShadowMap.length>0&&ht.setValue(F,"directionalShadowMap",nn.state.directionalShadowMap,qe),nn.state.spotShadowMap.length>0&&ht.setValue(F,"spotShadowMap",nn.state.spotShadowMap,qe),nn.state.pointShadowMap.length>0&&ht.setValue(F,"pointShadowMap",nn.state.pointShadowMap,qe)),H.isSkinnedMesh){ht.setOptional(F,H,"bindMatrix"),ht.setOptional(F,H,"bindMatrixInverse");let Mt=H.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),ht.setValue(F,"boneTexture",Mt.boneTexture,qe))}H.isBatchedMesh&&(ht.setOptional(F,H,"batchingTexture"),ht.setValue(F,"batchingTexture",H._matricesTexture,qe),ht.setOptional(F,H,"batchingIdTexture"),ht.setValue(F,"batchingIdTexture",H._indirectTexture,qe),ht.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&ht.setValue(F,"batchingColorTexture",H._colorsTexture,qe));let Ln=q.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&D.update(H,q,$t),(Ti||Pe.receiveShadow!==H.receiveShadow)&&(Pe.receiveShadow=H.receiveShadow,ht.setValue(F,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&O.environment!==null&&(kt.envMapIntensity.value=O.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=ey()),Ti){if(ht.setValue(F,"toneMappingExposure",b.toneMappingExposure),Pe.needsLights&&$p(kt,Zi),ye&&k.fog===!0&&ge.refreshFogUniforms(kt,ye),ge.refreshMaterialUniforms(kt,k,he,Re,E.state.transmissionRenderTarget[y.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Mt=S,Ut=0;for(let Wn of E.state.lightProbeGridArray)Wn.texture!==null&&(Mt.textures[Ut]=Wn.texture,Mt.min[Ut]=Wn.boundingBox.min,Mt.max[Ut]=Wn.boundingBox.max,Mt.resolution[Ut]=Wn.resolution,Mt.intensity[Ut]=Wn.intensity,Ut++);for(let Wn in Mt)Mt[Wn].length=Ut;kt.probesSH.value=Mt.textures,kt.probesMin.value=Mt.min,kt.probesMax.value=Mt.max,kt.probesResolution.value=Mt.resolution,kt.probesIntensity.value=Mt.intensity}lr.upload(F,Bu(Pe),kt,qe)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(lr.upload(F,Bu(Pe),kt,qe),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ht.setValue(F,"center",H.center),ht.setValue(F,"modelViewMatrix",H.modelViewMatrix),ht.setValue(F,"normalMatrix",H.normalMatrix),ht.setValue(F,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){let Mt=k.uniformsGroups;for(let Ut=0,Wn=Mt.length;Ut<Wn;Ut++){let ku=Mt[Ut];be.update(ku,$t),be.bind(ku,$t)}}return $t}function $p(y,O){y.ambientLightColor.needsUpdate=O,y.sunLights.needsUpdate=O,y.sunLightShadows.needsUpdate=O,y.directionalLights.needsUpdate=O,y.directionalLightShadows.needsUpdate=O,y.pointLights.needsUpdate=O,y.pointLightShadows.needsUpdate=O,y.spotLights.needsUpdate=O,y.spotLightShadows.needsUpdate=O,y.rectAreaLights.needsUpdate=O,y.hemisphereLights.needsUpdate=O}function Jp(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(y,O,q){let k=Ge.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ge.get(y.texture).__webglTexture=O,Ge.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:q,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,O){let q=Ge.get(y);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(y,O=0,q=0){$=y,V=O,z=q;let k=null,H=!1,ye=!1;if(y){let Me=Ge.get(y);if(Me.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(F.FRAMEBUFFER,Me.__webglFramebuffer),oe.copy(y.viewport),fe.copy(y.scissor),Oe=y.scissorTest,me.viewport(oe),me.scissor(fe),me.setScissorTest(Oe),X=-1;return}else if(Me.__webglFramebuffer===void 0)qe.setupRenderTarget(y);else if(Me.__hasExternalTextures)qe.rebindTextures(y,Ge.get(y.texture).__webglTexture,Ge.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Xe=y.depthTexture;if(Me.__boundDepthTexture!==Xe){if(Xe!==null&&Ge.has(Xe)&&(y.width!==Xe.image.width||y.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(y)}}let Ae=y.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ye=!0);let Be=Ge.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Be[O])?k=Be[O][q]:k=Be[O],H=!0):y.samples>0&&qe.useMultisampledRTT(y)===!1?k=Ge.get(y).__webglMultisampledFramebuffer:Array.isArray(Be)?k=Be[q]:k=Be,oe.copy(y.viewport),fe.copy(y.scissor),Oe=y.scissorTest}else oe.copy(De).multiplyScalar(he).round(),fe.copy(Ve).multiplyScalar(he).round(),Oe=$e;if(q!==0&&(k=I),me.bindFramebuffer(F.FRAMEBUFFER,k)&&me.drawBuffers(y,k),me.viewport(oe),me.scissor(fe),me.setScissorTest(Oe),H){let Me=Ge.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Me.__webglTexture,q)}else if(ye){let Me=O;for(let Ae=0;Ae<y.textures.length;Ae++){let Be=Ge.get(y.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,Be.__webglTexture,q,Me)}}else if(y!==null&&q!==0){let Me=Ge.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,q)}X=-1};function Gu(y){let O=Ge.get(y);return(O.__readFormat!==y.format||O.__readType!==y.type)&&(O.__readFormat=y.format,O.__readType=y.type,O.__formatReadable=xt.textureFormatReadable(y.format),O.__typeReadable=xt.textureTypeReadable(y.type)),O}this.readRenderTargetPixels=function(y,O,q,k,H,ye,Ie,Me=0){if(!(y&&y.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ge.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ae=Ae[Ie]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Be=me.getBoundFramebuffer(F.READ_FRAMEBUFFER);me.bindFramebuffer(F.READ_FRAMEBUFFER,Ae);try{let Xe=y.textures[Me],ot=Xe.format,Ue=Xe.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Me);let it=Gu(Xe);if(it.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=y.width-k&&q>=0&&q<=y.height-H&&F.readPixels(O,q,k,H,pe.convert(ot),pe.convert(Ue),ye)}finally{me.bindFramebuffer(F.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(y,O,q,k,H,ye,Ie,Me=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ge.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ae=Ae[Ie]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(O>=0&&O<=y.width-k&&q>=0&&q<=y.height-H){let Be=me.getBoundFramebuffer(F.READ_FRAMEBUFFER);me.bindFramebuffer(F.READ_FRAMEBUFFER,Ae);let Xe=y.textures[Me],ot=Xe.format,Ue=Xe.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Me);let it=Gu(Xe);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ct),F.bufferData(F.PIXEL_PACK_BUFFER,ye.byteLength,F.STREAM_READ),F.readPixels(O,q,k,H,pe.convert(ot),pe.convert(Ue),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(F.READ_FRAMEBUFFER,Be);let yt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await dd(F,yt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ct),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ye),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ct),F.deleteSync(yt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,O=null,q=0){let k=Math.pow(2,-q),H=Math.floor(y.image.width*k),ye=Math.floor(y.image.height*k),Ie=O!==null?O.x:0,Me=O!==null?O.y:0;qe.setTexture2D(y,0),me.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Ie,Me,H,ye),me.unbindTexture()},this.copyTextureToTexture=function(y,O,q=null,k=null,H=0,ye=0){let Ie,Me,Ae,Be,Xe,ot,Ue,it,Ct,yt=y.isCompressedTexture?y.mipmaps[ye]:y.image;if(q!==null)Ie=q.max.x-q.min.x,Me=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,Be=q.min.x,Xe=q.min.y,ot=q.isBox3?q.min.z:0;else{let ht=Math.pow(2,-H);Ie=Math.floor(y.width*ht),Me=Math.floor(y.height*ht),y.isDataArrayTexture?Ae=yt.depth:y.isData3DTexture?Ae=Math.floor(yt.depth*ht):Ae=1,Be=0,Xe=0,ot=0}k!==null?(Ue=k.x,it=k.y,Ct=k.z):(Ue=0,it=0,Ct=0);let vt=pe.convert(O.format),Zt=pe.convert(O.type),Pe;O.isData3DTexture?(qe.setTexture3D(O,0),Pe=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(qe.setTexture2DArray(O,0),Pe=F.TEXTURE_2D_ARRAY):(qe.setTexture2D(O,0),Pe=F.TEXTURE_2D),me.activeTexture(F.TEXTURE0),me.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),me.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),me.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let nn=me.getParameter(F.UNPACK_ROW_LENGTH),dt=me.getParameter(F.UNPACK_IMAGE_HEIGHT),Yi=me.getParameter(F.UNPACK_SKIP_PIXELS),$t=me.getParameter(F.UNPACK_SKIP_ROWS),no=me.getParameter(F.UNPACK_SKIP_IMAGES);me.pixelStorei(F.UNPACK_ROW_LENGTH,yt.width),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yt.height),me.pixelStorei(F.UNPACK_SKIP_PIXELS,Be),me.pixelStorei(F.UNPACK_SKIP_ROWS,Xe),me.pixelStorei(F.UNPACK_SKIP_IMAGES,ot);let Ti=y.isDataArrayTexture||y.isData3DTexture,Zi=O.isDataArrayTexture||O.isData3DTexture;if(y.isDepthTexture){let ht=Ge.get(y),kt=Ge.get(O),Ln=Ge.get(ht.__renderTarget),Mt=Ge.get(kt.__renderTarget);me.bindFramebuffer(F.READ_FRAMEBUFFER,Ln.__webglFramebuffer),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Ut=0;Ut<Ae;Ut++)Ti&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.get(y).__webglTexture,H,ot+Ut),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.get(O).__webglTexture,ye,Ct+Ut)),F.blitFramebuffer(Be,Xe,Be+Ie,Xe+Me,Ue,it,Ue+Ie,it+Me,F.DEPTH_BUFFER_BIT,F.NEAREST);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||Ge.has(y)){let ht=Ge.get(y),kt=Ge.get(O);me.bindFramebuffer(F.READ_FRAMEBUFFER,U),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Ln=0;Ln<Ae;Ln++)Ti?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ht.__webglTexture,H,ot+Ln):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ht.__webglTexture,H),Zi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.__webglTexture,ye,Ct+Ln):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,kt.__webglTexture,ye),H!==0?F.blitFramebuffer(Be,Xe,Be+Ie,Xe+Me,Ue,it,Ue+Ie,it+Me,F.COLOR_BUFFER_BIT,F.NEAREST):Zi?F.copyTexSubImage3D(Pe,ye,Ue,it,Ct+Ln,Be,Xe,Ie,Me):F.copyTexSubImage2D(Pe,ye,Ue,it,Be,Xe,Ie,Me);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Zi?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(Pe,ye,Ue,it,Ct,Ie,Me,Ae,vt,Zt,yt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Pe,ye,Ue,it,Ct,yt.width,yt.height,Ae,vt,yt.data):F.texSubImage3D(Pe,ye,Ue,it,Ct,Ie,Me,Ae,vt,Zt,yt):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ye,Ue,it,Ie,Me,vt,Zt,yt.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ye,Ue,it,yt.width,yt.height,vt,yt.data):F.texSubImage2D(F.TEXTURE_2D,ye,Ue,it,Ie,Me,vt,Zt,yt);me.pixelStorei(F.UNPACK_ROW_LENGTH,nn),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,dt),me.pixelStorei(F.UNPACK_SKIP_PIXELS,Yi),me.pixelStorei(F.UNPACK_SKIP_ROWS,$t),me.pixelStorei(F.UNPACK_SKIP_IMAGES,no),ye===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Pe),me.unbindTexture()},this.initRenderTarget=function(y){Ge.get(y).__webglFramebuffer===void 0&&qe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?qe.setTextureCube(y,0):y.isData3DTexture?qe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?qe.setTexture2DArray(y,0):qe.setTexture2D(y,0),me.unbindTexture()},this.resetState=function(){V=0,z=0,$=null,me.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var ur={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Sn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ty=new ss(-1,1,1,-1,0,1),cu=class extends ft{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}},ny=new cu,Bi=class{constructor(e){this._mesh=new ct(ny,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ty)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var yc=class extends Sn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof mt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=kn.clone(e.uniforms),this.material=new mt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Bi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ba=class extends Sn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Mc=class extends Sn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Sc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ie);this._width=n.width,this._height=n.height,t=new At(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:It}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yc(ur),this.copyPass.material.blending=xi,this.timer=new va}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ba!==void 0&&(a instanceof Ba?n=!0:a instanceof Mc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var bc=class extends Sn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Le}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var ip={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var fr=class i extends Sn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new Le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new At(r,a,{type:It,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new At(r,a,{type:It,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new At(r,a,{type:It,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=ip;this.highPassUniforms=kn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ie(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=kn.clone(ur.uniforms),this.blendMaterial=new mt({uniforms:this.copyUniforms,vertexShader:ur.vertexShader,fragmentShader:ur.fragmentShader,premultipliedAlpha:!0,blending:Mn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Le,this._oldClearAlpha=1,this._basic=new hn,this._fsQuad=new Bi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ie(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new mt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};fr.BlurDirectionX=new ie(1,0);fr.BlurDirectionY=new ie(0,1);var za={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Tc=class extends Sn{constructor(){super(),this.isOutputPass=!0,this.uniforms=kn.clone(za.uniforms),this.material=new tr({name:za.name,uniforms:this.uniforms,vertexShader:za.vertexShader,fragmentShader:za.fragmentShader}),this._fsQuad=new Bi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ma?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Sa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ba?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ta?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===as?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ea&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ga=Math.PI,Tt=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),sp=`uniform vec3 o; uniform float R,K,G;
  vec3 P(vec3 v,float a){ float e=1.-exp(-K*a); return o+v*R*e-vec3(0.,G*(a-e/K)/K,0.); }`,rp=(()=>{let e=[],t=[];for(let n=0;n<=7;n++)e.push(-1,n/7,0,1,n/7,0);for(let n=0;n<7;n++){let s=n*2;t.push(s,s+1,s+2,s+1,s+3,s+2)}return{p:new Ke(e,3),ix:t}})(),hs=(i,e)=>{let t=1-2*(e+.5)/i,n=Math.sqrt(1-t*t),s=e*2.39996;return[Math.cos(s)*n,t,Math.sin(s)*n]},ap={peony:()=>Array.from({length:230},(i,e)=>hs(230,e).map(t=>t*Tt(.93,1))),double:()=>[...Array.from({length:180},(i,e)=>hs(180,e).map(t=>t*Tt(.95,1))),...Array.from({length:80},(i,e)=>[...hs(80,e).map(t=>t*.48),1])],willow:()=>Array.from({length:170},(i,e)=>hs(170,e).map(t=>t*Tt(.72,1))),palm:()=>Array.from({length:13},(i,e)=>{let t=e/13*Ga*2+Tt(.2),n=Tt(.15,.75);return Array.from({length:8},()=>[Math.cos(t)*Math.cos(n)+Tt(-.05,.05),Math.sin(n)+Tt(-.05,.05),Math.sin(t)*Math.cos(n)+Tt(-.05,.05)].map(s=>s*Tt(.86,1)))}).flat(),ring:()=>{let i=new _n(Tt(.9,1.35),0,Tt(-.5,.5)),e=new P;return[...Array.from({length:84},(t,n)=>{let s=n/84*Ga*2;return e.set(Math.cos(s),0,Math.sin(s)).applyEuler(i).toArray()}),...Array.from({length:90},(t,n)=>[...hs(90,n).map(s=>s*.52),1])]},heart:()=>Array.from({length:130},(i,e)=>{let t=e/130*Ga*2;return[16*Math.sin(t)**3/17,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)+2)/17,Tt(-.04,.04)]}),star:()=>Array.from({length:150},(i,e)=>{let t=e/150*10,n=Math.floor(t),s=t-n,r=l=>{let c=Ga/2+l*Ga/5,h=l%2?.42:1;return[Math.cos(c)*h,Math.sin(c)*h]},[a,o]=[r(n),r(n+1)];return[a[0]+(o[0]-a[0])*s,a[1]+(o[1]-a[1])*s,Tt(-.03,.03)]}),puff:()=>Array.from({length:34},(i,e)=>hs(34,e).map(t=>t*Tt(.4,1)))},hu={};for(let i in ap)hu[i]=[0,1].map(()=>{let e=ap[i](),t=new xa,n=[],s=[];return e.forEach(r=>{n.push(r[0],r[1],r[2]),s.push(Math.random(),r[3]||0)}),t.setAttribute("position",rp.p),t.setIndex(rp.ix),t.setAttribute("iv",new mi(new Float32Array(n),3)),t.setAttribute("is",new mi(new Float32Array(s),2)),t.instanceCount=e.length,t});var iy=(()=>{let e=new ft,t=[],n=[];for(let s=0;s<420;s++)t.push(...hs(420,s).map(r=>r*Tt(.55,1))),n.push(Math.random(),Math.random(),Math.random());return e.setAttribute("position",new Ke(t,3)),e.setAttribute("s",new Ke(n,3)),e})();function op(i,e){let t={asp:{value:1},px:{value:.002},uP:{value:1e3}},n=[],s=[],r=[],a=()=>({...t,o:{value:new P},t:{value:0},R:{value:10},K:{value:1.5},G:{value:3},L:{value:.4},W:{value:.1},life:{value:2},tw:{value:0},B:{value:1},c1:{value:new Le},c2:{value:new Le}});for(let p=0;p<(e?13:18);p++){let f=a(),x=new ct(hu.peony[0],new mt({uniforms:f,transparent:!0,depthWrite:!1,blending:Mn,side:Ft,vertexShader:`attribute vec3 iv; attribute vec2 is; uniform float t,L,W,life,tw,asp,px,B; uniform vec3 c1,c2; varying vec3 vc; varying float vs; ${sp}
        void main(){ float u=position.y, lf=life*(.78+.34*is.x), len=L*(1.-.35*is.y), a=max(0.,t-u*min(len,t));
          vec4 A=projectionMatrix*modelViewMatrix*vec4(P(iv,a),1.), Q=projectionMatrix*modelViewMatrix*vec4(P(iv,a+.03),1.);
          vec2 d=(Q.xy/Q.w-A.xy/A.w)*vec2(asp,1.); d=length(d)>1e-6?normalize(d):vec2(0.,1.);
          float w=max(W*projectionMatrix[1][1]/A.w*(1.-.75*u),px); A.xy+=vec2(-d.y,d.x)/vec2(asp,1.)*w*position.x*A.w; gl_Position=A; vs=position.x;
          float q=t/lf, f=pow(1.-u,1.7)*(1.-smoothstep(.45,1.,q))*smoothstep(0.,.03,t);
          f*=mix(1.,.25+1.5*step(.45,fract(sin(floor(t*22.)+is.x*917.)*437.5)),tw*smoothstep(.35,.7,q));
          vec3 c=mix(c1,c2,max(is.y,smoothstep(.35,.7,q))); c=mix(vec3(1.,.93,.82)*1.3,c*1.25,smoothstep(.0,.16,t));
          vc=c*f*B*(1.+.9*(1.-smoothstep(0.,.3,t)))*(u<.1?1.5:1.); }`,fragmentShader:"varying vec3 vc; varying float vs; void main(){ float a=1.-vs*vs; gl_FragColor=vec4(vc*a*a,1.); }"})),m=new jn(iy,new mt({uniforms:f,transparent:!0,depthWrite:!1,blending:Mn,vertexShader:`attribute vec3 s; uniform float t,tw,uP,life,B; uniform vec3 c2; varying vec3 vc; ${sp}
        void main(){ float b=.25+s.y*life*.72, e=t-b; vec3 p=P(position,b)-vec3(0.,1.1*max(e,0.),0.); vec4 v=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v;
          float f=step(0.,e)*(1.-smoothstep(.2,.95,e))*(.15+1.7*step(.6,fract(sin(floor(t*26.)+s.x*771.)*937.3))); gl_PointSize=clamp(uP*(.16+.16*s.z)/-v.z,1.5,9.); vc=mix(c2,vec3(1.,.93,.8),.6)*f*tw*B*1.5; }`,fragmentShader:"varying vec3 vc; void main(){ float r=length(gl_PointCoord-.5); if(r>.5) discard; gl_FragColor=vec4(vc*pow(1.-2.*r,1.4),1.); }"}));for(let g of[x,m])g.frustumCulled=!1,g.visible=!1,g.renderOrder=6,i.add(g);n.push({m:x,g:m,u:f,age:99,end:0,delay:0})}{let p=document.createElement("canvas");p.width=p.height=128;let f=p.getContext("2d");for(let m=0;m<26;m++){let g=Tt(6.3),M=Tt(30),w=f.createRadialGradient(64+Math.cos(g)*M,64+Math.sin(g)*M,0,64+Math.cos(g)*M,64+Math.sin(g)*M,Tt(14,32));w.addColorStop(0,"rgba(255,255,255,.12)"),w.addColorStop(1,"rgba(255,255,255,0)"),f.fillStyle=w,f.fillRect(0,0,128,128)}let x=new gi(p);for(let m=0;m<16;m++){let g=new qr(new $s({map:x,transparent:!0,depthWrite:!1,opacity:0,rotation:Tt(6)}));g.visible=!1,g.renderOrder=5,i.add(g),s.push({s:g,age:99,life:5,k:1})}}for(let p=0;p<3;p++){let f=new ga(16777215,0,0,1.35);i.add(f),r.push({l:f,e:0})}let o={value:new Le(0,0,0)},l={value:new P},c=new Le,h={peony:[1.9,2.2,.5,.1,2.3,.5],double:[1.9,2.2,.45,.1,2.4,.4],willow:[1.35,3,1.5,.075,3.9,.9],palm:[1.45,3.6,.95,.17,2.9,.55],ring:[2,1.8,.38,.12,2.2,.35],heart:[2.2,.9,.34,.14,2.4,.3],star:[2.2,.9,.3,.13,2.3,.3],puff:[2.6,5,.3,.07,.9,.1]};function d(p,f,x,m,g,M=0,w=1){let S=n.reduce((_,T)=>T.age-T.end>_.age-_.end?T:_),R=h[p],E=S.u;S.age=-M,S.end=R[4]*1.15,S.lit=!1,S.m.geometry=hu[p][Math.random()*2|0],S.power=x/11*w*(p==="puff"?.15:1),E.o.value.copy(f),E.R.value=x,E.K.value=R[0],E.G.value=R[1],E.L.value=R[2],E.W.value=R[3],E.life.value=R[4],E.tw.value=R[5],E.B.value=w,E.c1.value.set(m),E.c2.value.set(g),S.m.visible=S.g.visible=!1}function u(p){let f=r.reduce((x,m)=>m.e<x.e?m:x);f.l.position.copy(p.u.o.value),f.l.position.z+=6,f.l.color.copy(p.u.c1.value).lerp(c.set(16777215),.25),f.e=p.power,l.value.copy(p.u.o.value);for(let x=0;x<2;x++){let m=s.reduce((g,M)=>M.age/M.life>g.age/g.life?M:g);m.age=0,m.life=Tt(4,6),m.k=p.u.R.value,m.s.position.copy(p.u.o.value).add(new P(Tt(-3,3),Tt(-3,2),Tt(-6,-2))),m.vx=Tt(.5,1.3)}}return{burst:d,flash:o,fp:l,shared:t,clear(){n.forEach(p=>{p.age=99,p.m.visible=p.g.visible=!1})},step(p){o.value.setRGB(0,0,0);for(let f of n){f.age+=p,f.age>=0&&!f.lit&&f.age<f.end&&(f.lit=!0,u(f),f.onlit?.());let x=f.age>=0&&f.age<f.end;f.m.visible=x,f.g.visible=x&&f.u.tw.value>.2,f.u.t.value=f.age}for(let f of r)f.e*=Math.exp(-p*2.3),f.e<.002&&(f.e=0),f.l.intensity=f.e*620,o.value.add(c.copy(f.l.color).multiplyScalar(f.e));for(let f of s){f.age+=p;let x=f.age/f.life;f.s.visible=x<1,x<1&&(f.s.position.x+=f.vx*p,f.s.scale.setScalar(f.k*(.9+x*1.4)),f.s.material.opacity=.2*(1-x)*Math.min(1,f.age*3),f.s.material.color.setRGB(.03,.035,.06).add(c.copy(o.value).multiplyScalar(.28)))}}}}var zi=[[16753434,16727327],[1235338,16769146],[16723837,16755548],[3116031,12574975],[16760650,16747028],[10110463,3135743],[16720944,16762941]];function ka(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ft;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let f=0;f<p.count;++f)d.push(p.getX(f)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=lp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][u]);let f=lp(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function lp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?on:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new bt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,p=h.count;u<p;u++)for(let f=0;f<t;f++){let x=h.getComponent(u,f);o.setComponent(u+d,f,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var sy=new Float64Array(1),Wb=new Int32Array(sy.buffer);var Ha=new P;function Rn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ha.copy(e),Ha[n]=0,Ha.normalize();let c=.5*a/(a+o),h=1-Ha.angleTo(i)/l;return Math.sign(Ha[t])===1?h*c:o/(a+o)+c+c*(1-h)}var dr=class i extends en{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new P,c=new P,h=new P(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,f=d.length/6,x=new P,m=.5/a;for(let g=0,M=0;g<d.length;g+=3,M+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/f)){case 0:x.set(1,0,0),p[M+0]=Rn(x,c,"z","y",r,n),p[M+1]=1-Rn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),p[M+0]=1-Rn(x,c,"z","y",r,n),p[M+1]=1-Rn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),p[M+0]=1-Rn(x,c,"x","z",r,e),p[M+1]=Rn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[M+0]=1-Rn(x,c,"x","z",r,e),p[M+1]=1-Rn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[M+0]=1-Rn(x,c,"x","y",r,e),p[M+1]=1-Rn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),p[M+0]=Rn(x,c,"x","y",r,e),p[M+1]=1-Rn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Va=class i extends ct{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Le(t.color):new Le(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new gn,d=new P,u=new P,p=new P,f=new lt,x=new P(0,0,-1),m=new pt,g=new P,M=new P,w=new pt,S=new lt,R=new At(r,a,{samples:c,type:It}),E=new mt({name:l.name!==void 0?l.name:"unspecified",uniforms:kn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=R.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=S,this.material=E,this.onBeforeRender=function(_,T,N){let b=this.getReflectionCamera(N);if(u.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(N.matrixWorld),f.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(f),g.subVectors(u,p),g.dot(d)>0===!0&&this.forceUpdate===!1)return;g.reflect(d).negate(),g.add(u),f.extractRotation(N.matrixWorld),x.set(0,0,-1),x.applyMatrix4(f),x.add(p),M.subVectors(u,x),M.reflect(d).negate(),M.add(u),b.position.copy(g),b.up.set(0,1,0),b.up.applyMatrix4(f),b.up.reflect(d),b.lookAt(M),b.far=N.far,b.updateMatrixWorld(),b.projectionMatrix.copy(N.projectionMatrix),b.projectionMatrix.elements[8]*=-1,b.projectionMatrix.elements[12]*=-1,S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(b.projectionMatrix),S.multiply(b.matrixWorldInverse),S.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(d,u),h.applyMatrix4(b.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let L=b.projectionMatrix;b.isOrthographicCamera?(w.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],w.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],w.z=-N.far,w.w=1):(w.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],w.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],w.z=-1,w.w=(1+L.elements[10])/L.elements[14]),m.multiplyScalar(2/m.dot(w)),L.elements[2]=m.x,L.elements[6]=m.y,b.isOrthographicCamera?(L.elements[10]=m.z-o,L.elements[14]=m.w-1):(L.elements[10]=m.z+1-o,L.elements[14]=m.w),n.visible=!1;let I=_.getRenderTarget(),U=_.xr.enabled,B=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(R),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(T,b),_.xr.enabled=U,_.shadowMap.autoUpdate=B,_.setRenderTarget(I);let V=N.viewport;V!==void 0&&_.state.viewport(V),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return R},this.dispose=()=>{super.dispose(),R.dispose(),n.material.dispose()},this.getReflectionCamera=function(_){let T=this._reflectionCameras.get(_);return T===void 0&&(T=_.clone(),this._reflectionCameras.set(_,T)),T}}};Va.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var cp="data:image/webp;base64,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";var Xt=Math.PI,si=P;function ay(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var oy=new _n,Pt=(i,e,t,n=0,s=0,r=0,a=1)=>new lt().compose(new si(i,e,t),new wn().setFromEuler(oy.set(n,s,r)),Array.isArray(a)?new si(...a):new si(a,a,a));function Nt(i,e,t=16777215){i=i.index?i.toNonIndexed():i,e&&i.applyMatrix4(e);let n=i.attributes.position.count,s=new Le(t),r=new Float32Array(n*3);for(let a=0;a<n;a++)s.toArray(r,a*3);i.setAttribute("color",new bt(r,3));for(let a of Object.keys(i.attributes))["position","normal","color"].includes(a)||i.deleteAttribute(a);return i}async function hp(i,e,t){let n=b=>new ha(b),s={value:0},r=ay(2027),a=new ct(new ns(900,32,24),new mt({side:Wt,depthWrite:!1,fog:!1,uniforms:{T:s,F:e.flash,D:{value:new si},fp:e.fp},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform float T; uniform vec3 F,fp; float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float h3(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5453);}
      float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
      void main(){ vec3 v=normalize(d); float y=max(v.y,0.);
        vec3 c=mix(vec3(.075,.030,.085),vec3(.012,.015,.058),smoothstep(0.,.2,y)); c=mix(c,vec3(.0025,.004,.018),smoothstep(.14,.6,y)); c+=vec3(.16,.055,.03)*exp(-y*16.);
        vec3 q=v*170., g=floor(q); float s=h3(g); c+=step(.9945,s)*smoothstep(.34,0.,length(fract(q)-.5))*(.6+.4*sin(T*1.7+s*900.))*smoothstep(.06,.34,y)*vec3(1.,1.02,1.2)*.9;
        vec2 p=v.xz/(y+.18)*1.1+vec2(T*.008,0.); float k=n2(p)*.5+n2(p*2.1+7.)*.27+n2(p*4.3+3.)*.15+n2(p*8.9)*.08; k=smoothstep(.46,.85,k)*smoothstep(0.,.1,y)*smoothstep(.9,.35,y);
        float near=pow(max(dot(v,normalize(fp-vec3(0.,7.,64.))),0.),9.); c=mix(c,vec3(.03,.022,.05),k*.6); c+=F*(near*.03+.0015)*(1.+k*3.); gl_FragColor=vec4(c,1.); }`}));a.renderOrder=-10,i.add(a),i.fog=new Vr(1314084,110,330),i.add(new da(5925560,3810352,.6));let o=new _a(10335487,.6);o.position.set(-40,60,60),i.add(o);let l=[];function c(b,C,L,I,U,B,V,z,$,X,K=0,oe={}){let fe=new en(I,B,U,oe.bend?14:1,1,1).toNonIndexed(),Oe=fe.attributes.normal,W=fe.attributes.position,Z=W.count,ce=new Float32Array(Z*4),Re=new Float32Array(Z*4),he=new Float32Array(Z*3),we=new Le(X);for(let ze=0;ze<Z;ze++){let De=Math.abs(Oe.getX(ze))>.5,Ve=Math.abs(Oe.getY(ze))>.5;if(ce.set([Ve?0:De?W.getZ(ze)+U/2:W.getX(ze)+I/2,Ve?0:W.getY(ze)+B/2,De?U:I,B],ze*4),Re.set([z+(De?31:0),Ve?-1:V,$,oe.flood??.35],ze*4),we.toArray(he,ze*3),oe.bend){let $e=W.getX(ze)/I;W.setZ(ze,W.getZ(ze)+oe.bend*(.25-$e*$e)*4),W.getY(ze)>0&&W.setY(ze,W.getY(ze)+($e+.5)*(oe.slant||0))}}oe.bend&&fe.computeVertexNormals(),fe.setAttribute("f4",new bt(ce,4)),fe.setAttribute("b4",new bt(Re,4)),fe.setAttribute("c3",new bt(he,3)),fe.deleteAttribute("uv"),fe.applyMatrix4(Pt(b,C+B/2,L,0,K)),l.push(fe)}let h=[],d=(b,C,L,I,U=.16)=>{c(b,C,L,U*2.4,U*2.4,I*.45,4,0,0,15264754,0,{flood:.9}),c(b,C+I*.45,L,U,U,I*.55,4,0,0,15264754,0,{flood:.9}),h.push([b,C+I+.2,L])},u=()=>r()*90,p=[15325622,15854297,14268812,13212525,16118506,12159587,14472130],f=[13223616,10132902,15131352,11045488,7764872,14206882,11556671];{c(-29,0,-110,11,8,43,5,u(),.3,16053230,.1,{flood:1.25}),c(-29,43,-110,9.5,6.5,1.8,4,0,0,14276818,.1);for(let[C,L,I]of[[12,0,33],[9.8,33,6],[7,39,5],[4.2,44,3.2]])c(-14.5,L,-115,C,C*.75,I,0,u(),.34,12756876,.08,{flood:.7});c(-20.5,0,-104,10.5,7,35,5,u(),.26,12172744,.1,{flood:.4}),c(1,0,-110,8.6,6,38,2,u(),.42,4165584,-.05,{bend:1.7,slant:5.5,flood:.9}),d(-2.6,38,-108,19,.24),c(9.6,0,-108,9,7,31,6,u(),.3,9278108,0,{flood:.35}),c(8.4,31,-108,4.5,4,2,4,0,0,8422543),c(23.5,0,-112,9.6,8.5,44,0,u(),.3,5065296,-.08,{flood:.45}),c(23.5,44,-112,8.4,7.4,1.5,4,0,0,3947072),d(25,45.5,-112,5,.12);for(let[C,L,I]of[[21,0,19],[16.5,19,3],[11.5,22,2.8],[6,24.8,2.2]])c(-3.5,L,-97,C,6,I,0,u(),.42,15781763,0,{flood:.85});c(14.8,0,-98,9,6.5,25,6,u(),.36,11818047,0,{flood:.7}),c(36,0,-110,8,7,34,0,u(),.32,14209994,0,{flood:.5}),c(-41.5,0,-108,9,7,31,1,u(),.34,14999766,0,{flood:.55}),c(-52,0,-110,8,7,37,0,u(),.3,10129288,.1),c(46,0,-114,7.5,7,29,5,u(),.3,14211286);for(let[C,L,I]of[[-101,9,19],[-124,16,29]])for(let U=-170;U<170;){let B=5+r()*7,V=Math.exp(-((U/62)**2));r()<.93&&c(U+B/2,0,C-r()*5,B,6,L+(I-L)*r()*(.35+.65*V),[0,0,6,1,5][r()*5|0],u(),.18+r()*.22,f[r()*7|0],(r()-.5)*.2),U+=B+.4+r()*2.5}}let x=(b,C,L,I,U,B,V)=>{let z=(r()-.5)*.3,$=u();c(b,0,C,L*1.25,I*1.15,3,3,$+4,.75,14207924,z),c(b,3,C,L,I,U-3,B,$,.3+r()*.2,V,z,{flood:.6}),c(b+L*.1,U,C,L*.42,I*.5,1.7,4,0,0,V,z,{flood:.4}),U>33&&h.push([b+L*.1,U+2.2,C])};for(let[b,C,L,I,U,B]of[[-41,-66,6.5,24,1,2],[-49.5,-68,7.5,37,1,4],[-58,-66,6,31,5,1],[-65.5,-69,8,43,1,0],[-75,-66,7,29,0,3],[-84,-68,8,35,1,1],[-94,-66,7,25,5,5],[-104,-67,9,33,1,4],[-117,-66,8,27,0,2],[25.5,-65,7,29,1,4],[34,-67,6.5,23,0,3],[42.5,-65,8,26,1,0],[52,-67,6,19,5,1],[60,-65,8,21,1,5],[70,-67,7,16,0,4],[79.5,-65,8,18,1,2],[90,-66,7,13,0,1],[101,-66,9,15,1,0],[114,-66,8,11,0,3]])x(b,C,L,7,I,U,p[B]);for(let b=-130;b<130;){let C=5+r()*5;(b+C<-38||b>22)&&c(b+C/2,0,-79-r()*4,C,6,8+r()*(b<0?15:9),[0,1,6][r()*3|0],u(),.28,p[r()*7|0],(r()-.5)*.2),b+=C+.6+r()*2}let m=n({color:16777215,roughness:.6,metalness:.05});m.onBeforeCompile=b=>{b.uniforms.T=s,b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 f4,b4; attribute vec3 c3; varying vec3 vK; varying vec4 vF; varying vec4 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vF=f4; vB=b4; vK=c3;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
      varying vec4 vF,vB; varying vec3 vK; uniform float T; vec3 glow; float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float bx(vec2 f,vec2 lo,vec2 hi,vec2 a){ vec2 q=smoothstep(lo-a,lo+a,f)*(1.-smoothstep(hi-a,hi+a,f)); return q.x*q.y; }`).replace("#include <color_fragment>",`glow=vec3(0.); float st=floor(vB.y+.5); vec3 wall=vK*.62; if(st==2.) wall=vK*.75;
        if(st>=0.&&st!=4.){ vec2 cs=st==0.?vec2(1.05,1.3):st==1.?vec2(1.75,1.25):st==2.?vec2(.78,1.15):vec2(1.6,2.7); if(st==5.) cs=vec2(1.05,1.3); if(st==6.) cs=vec2(1.5,1.35); cs.x=vF.z/max(1.,floor(vF.z/cs.x+.5)); cs.y=vF.w/max(1.,floor(vF.w/cs.y+.5));
          vec2 q=vF.xy/cs, id=floor(q), f=fract(q), a=fwidth(q)*.7; vec2 lo=st==0.?vec2(.2,.26):st==1.?vec2(.07,.3):st==2.?vec2(.06,.08):vec2(.08,.1), hi=st==0.?vec2(.8,.82):st==1.?vec2(.93,.86):st==2.?vec2(.94,.93):vec2(.92,.84);
          if(st==5.){ lo=vec2(.5,.2); hi=vec2(.98,.88); } if(st==6.){ lo=vec2(.03,.42); hi=vec2(.97,.9); } float m=bx(f,lo,hi,a), h=hh(id+vB.x), h1=hh(id*1.7+vB.x+3.), on=step(h,vB.z); on*=1.-step(.965,hh(id+floor(T*.12+h1*9.)));
          float mull=1.-(st==1.||st==3.?bx(vec2(abs(f.x-.5),f.y),vec2(0.),vec2(.014,1.),a):0.);
          vec3 lc=mix(vec3(1.,.5,.16),vec3(1.,.74,.42),h1); lc=mix(lc,vec3(.62,.8,1.),step(.86,h1)); if(st==3.) lc=vec3(1.,.72,.42);
          float inner=.55+.6*(1.-f.y)+.25*hh(id+9.); vec3 dark=vec3(.018,.024,.045); if(st==2.) dark=vK*.3; if(st==5.) wall=mix(wall,vec3(.05,.055,.075),smoothstep(.46,.46+a.x*1.5,f.x)); if(st==6.) wall=mix(vK*.62,vec3(.6,.58,.55),smoothstep(.28,.28+a.y,f.y)); wall=mix(wall,dark,m); glow+=lc*m*on*mull*inner*(st==3.?.62:.6)*(.3+.8*h1);
          if(st==1.){ float bal=1.-smoothstep(.17,.17+a.y*1.5,f.y); wall=mix(wall,vK*.8,bal*.85); glow+=lc*on*bal*.1; }
          float e=1.-smoothstep(.16,.22,abs(vF.w-.28-vF.y)); if(hh(vec2(vB.x,2.))>.8&&st!=3.) glow+=mix(vec3(.2,.75,1.),vec3(1.,.35,.55),step(.5,hh(vec2(vB.x,5.))))*e*.75; }
        if(vB.y>-.5&&st!=3.) if(st==2.) glow+=vK*vec3(.10,.13,.17); glow+=wall*mix(vec3(1.,.86,.7),vec3(.8,.95,1.2),step(1.5,st)*step(st,2.5))*vB.w*(.13+.5*exp(-vF.y/7.)+.2*exp(-(vF.w-vF.y)/3.)); diffuseColor.rgb=wall;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=glow;")};let g=[],M=new ct(ka(l),m);M.frustumCulled=!1,i.add(M);{let b=new An(760,70,150,12);b.rotateX(-Xt/2);let C=b.attributes.position,L=(U,B)=>(17+7*Math.sin(U*.011+1.2)+3*Math.sin(U*.037)+1.3*Math.sin(U*.11+2))*1.6*Math.sin(Xt/2*B),I=[];for(let U=0;U<C.count;U++){let B=(35-C.getZ(U))/70;C.setY(U,L(C.getX(U),B)+Math.sin(C.getX(U)*.7+B*40)*.35),C.setZ(U,C.getZ(U)-172)}b.computeVertexNormals(),i.add(new ct(b,n({color:2377775,roughness:1,emissive:529935,emissiveIntensity:1,fog:!1})));for(let U=0;U<430;U++){let B=(r()-.5)*420,V=.25+r()*.72;I.push([B,L(B,V)+.7,-137-V*70+1,.95+r()*.8,.8,.5+r()*.14,.2+r()*.2])}g=I}let w=(()=>{let b=document.createElement("canvas");b.width=b.height=64;let C=b.getContext("2d"),L=C.createRadialGradient(32,32,0,32,32,32);return L.addColorStop(0,"#fff"),L.addColorStop(.18,"rgba(255,255,255,.75)"),L.addColorStop(.45,"rgba(255,255,255,.16)"),L.addColorStop(1,"rgba(255,255,255,0)"),C.fillStyle=L,C.fillRect(0,0,64,64),new gi(b)})(),S=e.shared.uP;function R(b){let C=new ft,L=Ke;C.setAttribute("position",new L(b.flatMap(U=>U.slice(0,3)),3)),C.setAttribute("c",new L(b.flatMap(U=>U.slice(4,7)),3)),C.setAttribute("s",new L(b.flatMap(U=>[U[3],U[7]||0]),2));let I=new jn(C,new mt({transparent:!0,depthWrite:!1,blending:Mn,uniforms:{uP:S,T:s,map:{value:w}},vertexShader:"attribute vec3 c; attribute vec2 s; uniform float uP,T; varying vec3 k; void main(){ vec4 v=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; gl_PointSize=max(2.,uP*s.x/-v.z); k=c*(s.y>0.?.25+.75*step(.5,fract(T*s.y+position.x*.37)):1.); }",fragmentShader:"uniform sampler2D map; varying vec3 k; void main(){ gl_FragColor=vec4(k*texture2D(map,gl_PointCoord).a,1.); }"}));return I.frustumCulled=!1,I.renderOrder=4,i.add(I),I}let E=[...g,...h.map(([b,C,L])=>[b,C,L,2.2,1.7,.2,.15,.6])];{let b=Pt(-8,1.2,-78,0,.3),C=20.5,L=17.5,I=56,U=[],B=Ke,V=j=>8.3-.8*Math.cos(2*j),z=(j,Y,_e)=>new si(Math.cos(j)*C*Y,_e,Math.sin(j)*L*Y),$=j=>{let Y=Math.sin(j);return new si(Math.cos(j)*14.2,12.4-1.3*Math.cos(j)**2,Math.sign(Y)*Math.abs(Y)**1.25*6.4)},X=(j,Y,_e)=>{let ue=new ft;ue.setAttribute("position",new B(j,3)),_e&&ue.setAttribute("color",new B(_e,3)),ue.computeVertexNormals(),ue.applyMatrix4(b);let Ne=new ct(ue,Y);return i.add(Ne),Ne},K=(j,Y,_e,ue,Ne)=>j.push(...Y.toArray(),...ue.toArray(),..._e.toArray(),..._e.toArray(),...ue.toArray(),...Ne.toArray()),oe=9,fe=[],Oe=[],W=(j,Y)=>{let _e=j/(I*2)*Xt*2,ue=Y/oe,Ne=z(_e,1.015,V(_e)).lerp($(_e),ue);return Ne.y+=Math.sin(Xt*ue)*1.25+(j%2?.34:-.34)*Math.min(1,Math.sin(Xt*(.1+ue*.8))*1.25),Ne};for(let j=0;j<I*2;j++)for(let Y=0;Y<oe;Y++){K(fe,W(j,Y),W(j+1,Y),W(j,Y+1),W(j+1,Y+1));let _e=.8+.2*(Y/oe),ue=.8+.2*((Y+1)/oe);for(let Ne of[_e,ue,_e,_e,ue,ue])Oe.push(Ne,Ne,Ne)}X(fe,n({color:16777215,vertexColors:!0,roughness:.55,side:Ft,emissive:14542075,emissiveIntensity:.3,flatShading:!0}),Oe);let Z=[],ce=[],Re=6;for(let j=0;j<I*2;j++){let Y=j/(I*2)*Xt*2,_e=(j+1)/(I*2)*Xt*2;for(let ue=0;ue<Re;ue++){let Ne=(_t,Ze)=>z(_t,.88+.1*Ze,.2+(V(_t)-.35)*Ze),Je=ue/Re,nt=(ue+1)/Re;K(Z,Ne(Y,Je),Ne(_e,Je),Ne(Y,nt),Ne(_e,nt));let F=_t=>{let Ze=(1-_t)**1.4;return[.05+Ze*.75,.07+Ze*.43,.17+Ze*.1]};for(let _t of[Je,nt,Je,Je,nt,nt])ce.push(...F(_t))}}X(Z,new hn({vertexColors:!0,side:Ft}),ce);let he=[];for(let j=0;j<I*2;j++){let Y=j/(I*2)*Xt*2,_e=.0085,ue=[z(Y-_e,.9,0),z(Y+_e,.9,0),z(Y-_e,1.01,V(Y)+.05),z(Y+_e,1.01,V(Y)+.05)],Ne=[z(Y-_e,.875,0),z(Y+_e,.875,0),z(Y-_e,.98,V(Y)),z(Y+_e,.98,V(Y))];K(he,ue[0],ue[1],ue[2],ue[3]),K(he,Ne[0],ue[0],Ne[2],ue[2]),K(he,ue[1],Ne[1],ue[3],Ne[3])}X(he,n({color:16777215,roughness:.5,side:Ft,emissive:14673400,emissiveIntensity:.3}));let we=(j,Y,_e)=>{let ue=new is(new Ii(Array.from({length:96},(Ne,Je)=>j(Je/96*Xt*2)),!0),192,Y,6,!0);ue.applyMatrix4(b),i.add(new ct(ue,_e))},ze=n({color:15922687,roughness:.4,emissive:11451888,emissiveIntensity:.32});we(j=>z(j,1.02,V(j)-.02),.16,ze),we(j=>$(j),.17,ze),we(j=>z(j,.93,.15),.3,n({color:9278120,roughness:.8}));let De=26,Ve=19.5,$e=(j,Y)=>new si(j*De,Ve*(1-Math.abs(j)**2.15)-.6,Y*6.2*Math.max(0,(j-.42)/.58)**1.35),te=n({color:16777215,roughness:.4,emissive:16773852,emissiveIntensity:.62});for(let j of[-1,1]){let Y=new is(new Ii(Array.from({length:81},(_e,ue)=>$e(ue/40-1,j))),160,.56,12);Y.applyMatrix4(b),i.add(new ct(Y,te))}let de=[];for(let j=0;j<52;j++){let Y=j/52*Xt*2,_e=$(Y);Math.abs(_e.x)>13.6||de.push(..._e.toArray(),...$e(_e.x*.97/De,Math.sign(_e.z)).toArray())}let le=new ft;le.setAttribute("position",new B(de,3)),le.applyMatrix4(b),i.add(new $r(le,new Ks({color:12833013,transparent:!0,opacity:.4})));for(let j=0;j<40;j++){let Y=z(j/40*Xt*2,1.03,V(j/40*Xt*2)-.1).applyMatrix4(b);Y.z>-80&&E.push([Y.x,Y.y,Y.z,.9,.75,.85,1.1])}}{let b=[],C=new An(420,14,160,8);C.rotateX(-Xt/2);let L=C.attributes.position;for(let Z=0;Z<L.count;Z++){let ce=L.getX(Z),Re=L.getZ(Z);L.setY(Z,1.05-(Re+7)/14*1.35+Math.sin(ce*.4)*.05),L.setZ(Z,Re-45+Math.sin(ce*.06)*1.6*((Re+7)/14))}C.computeVertexNormals(),i.add(new ct(C,n({color:13082484,roughness:.95,emissive:3810323,emissiveIntensity:.4}))),b.push(Nt(new en(420,1.5,9),Pt(0,.7,-56),9209744)),b.push(Nt(new en(420,.2,.4),Pt(0,2,-51.6),12170428)),b.push(Nt(new en(420,.6,90),Pt(0,.6,-104),2894387));for(let Z=-120;Z<=120;Z+=5)b.push(Nt(new xn(.06,.09,4.2,6),Pt(Z,3.4,-52),3881540)),E.push([Z,5.6,-51.8,2.4,1,.56,.2]);for(let Z=0;Z<170;Z++)E.push([(r()-.5)*170,1.3+r()*1.2,-41-r()*10,.42,.75,.78,.9,.12+r()*.5]);let I=[],U=new Ii([new si(0,0,0),new si(.25,2.6,0),new si(.9,5.4,0)]);I.push(Nt(new is(U,10,.15,7),null,7033152));let B=[],V=[];for(let Z=0;Z<15;Z++){let ce=Z/15*Xt*2+r()*.3,Re=.25+r()*.75,he=2.3+r()*.5,we=.9,ze=5.4,De=0;for(let Ve=0;Ve<11;Ve++){let $e=Ve/10,te=Re-$e*2,de=we+Math.cos(ce)*Math.cos(te)*he/11,le=ze+Math.sin(te)*he/11,j=De+Math.sin(ce)*Math.cos(te)*he/11,Y=.62*Math.sin(Xt*(.12+$e*.85));for(let _e of[-1,1])B.push(we,ze,De,de,le,j,de-Math.sin(ce)*Y*_e+Math.cos(ce)*.22,le-Y*.42,j+Math.cos(ce)*Y*_e+Math.sin(ce)*.22);we=de,ze=le,De=j}}let z=new ft;z.setAttribute("position",new Ke(B,3)),z.computeVertexNormals(),I.push(Nt(z,null,4164174));let $=ka(I),X=46,K=new Zr($,n({vertexColors:!0,roughness:.8,side:Ft,emissive:2892816,emissiveIntensity:.8}),X);for(let Z=0;Z<X;Z++){let ce=(.95+r()*.5)*(Z>=18&&Z<=23&&Z%2?0:1);K.setMatrixAt(Z,Pt(-114+Z*5+(r()-.5)*2.4,1.3,-50.4-r()*1.5,0,r()*6.3,0,ce))}K.frustumCulled=!1,i.add(K);let oe=63,fe=-38;for(let Z=0;Z<16;Z++)b.push(Nt(new ca(1+r()*.9,1),Pt(oe+(r()-.5)*7,-.1,fe+(r()-.5)*4,r()*3,r()*3,0,[1.3,.75,1]),4012610));for(let[Z,ce,Re,he,we]of[[1.15,1.4,3.4,2.4,15986662],[.95,1.15,3.2,5.7,13116463],[.8,.95,2.6,8.6,15986662],[1.15,1.15,.22,10,2828851],[.1,.85,.9,12,13116463]])b.push(Nt(new xn(Z,ce,Re,28),Pt(oe,he,fe),we));let Oe=new ct(new xn(.55,.55,1.35,18),new hn({color:new Le(1.8,1.45,.85)}));Oe.position.set(oe,10.8,fe),i.add(Oe),E.push([oe,10.8,fe+1,4,.9,.65,.35]);for(let[Z,ce]of[[-17,25],[18.5,21],[-46,28],[50,24],[-80,30],[84,26]]){let he=-42+ce/2;b.push(Nt(new en(2.3,.35,ce),Pt(Z,1.45,he),6117472));for(let we of[-1,1])b.push(Nt(new en(.08,.1,ce),Pt(Z+we*1.08,2.25,he),10131362));b.push(Nt(new xn(2.1,2.1,.35,22),Pt(Z,1.45,-42+ce),6117472));for(let we=0;we<=ce;we+=3){for(let ze of[-.9,.9])b.push(Nt(new xn(.17,.2,2.2,7),Pt(Z+ze,.4,-42+we),3815232));we%6===0&&(b.push(Nt(new xn(.04,.05,2.2,5),Pt(Z+1.05,2.7,-42+we),3881540)),E.push([Z+1.05,3.9,-42+we,1.5,1,.58,.22]))}}b.push(Nt(new dr(9.5,1.1,5,3,.25),Pt(0,.45,0),3883609)),b.push(Nt(new dr(9.1,.16,4.6,2,.05),Pt(0,1.05,0),7107472));for(let Z=0;Z<21;Z++){let ce=Z%7*1.05-3.15,Re=Math.floor(Z/7)*1.1-1.1;b.push(Nt(new xn(.2,.22,1.05,14),Pt(ce,1.6,Re,0,0,-ce*.035),Z%3?10101812:13998645))}for(let Z=0;Z<12;Z++)E.push([-4.4+Z*.8,.95,2.55,.8,1.6,1,.35]);let W=new ct(ka(b),n({vertexColors:!0,roughness:.7}));W.frustumCulled=!1,i.add(W)}let _=[];{let b=new js;b.moveTo(-2.2,.75),b.lineTo(-1.9,-.25),b.lineTo(1.6,-.25),b.quadraticCurveTo(2.4,.2,2.9,.85),b.closePath();let C=new la(b,{depth:.8,bevelSize:.16,bevelThickness:.35,bevelSegments:3}),L=ka([Nt(C,Pt(0,0,-.4),12172488),Nt(new dr(1.9,.6,.95,3,.18),Pt(-.2,1.15,0),14672878),Nt(new xn(.035,.055,6.4,8),Pt(.35,4,0),13225174),Nt(new xn(.03,.03,2.5,6),Pt(-.9,1.75,0,0,0,Xt/2),13225174)]),I=n({vertexColors:!0,roughness:.35,emissive:2106414});for(let[U,B,V,z]of[[-9,-20,1,.3],[9.5,-24,.95,2.8],[-19,-8,1.2,.2],[21,-12,1.2,3],[36,-24,1.1,.4],[-38,-20,1.1,2.9],[50,-6,1.3,2.7],[-54,-4,1.3,.3]]){let $=new On,X=new ct(L,I);$.add(X);let K=new ct(new en(1.5,.2,.98),new hn({color:new Le(1.9,1.25,.6)}));K.position.set(-.2,1.18,0),$.add(K);let oe=[];for(let Oe=0;Oe<=9;Oe++){let W=Oe/9;oe.push([.35+(2.5-.35)*(1-W),.95+6.1*W,0,.42,1,.6,.25],[.35-2.4*(1-W),.95+6.1*W,0,.42,1,.6,.25])}let fe=R(oe);i.remove(fe),$.add(fe),$.position.set(U,0,B),$.rotation.y=z,$.scale.setScalar(V),i.add($),_.push($)}}R(E);let T=await new fa().loadAsync(cp);T.wrapS=T.wrapT=zs,T.anisotropy=4;let N=new Va(new An(900,260),{textureWidth:512,textureHeight:512,multisample:0,shader:{name:"Sea",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},T:{value:0},n:{value:null}},vertexShader:"uniform mat4 textureMatrix; varying vec4 u; varying vec3 w; void main(){ u=textureMatrix*vec4(position,1.); w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse,n; uniform float T; varying vec4 u; varying vec3 w;
      void main(){ vec2 p=w.xz; vec3 a=texture2D(n,p*.021+vec2(T*.011,T*.017)).xyz+texture2D(n,p*.057-vec2(T*.021,-T*.013)).xyz+texture2D(n,p*.15+vec2(-T*.03,T*.045)).xyz*.8; vec2 d=(a.xy/2.8-.5)*2.;
        vec3 V=cameraPosition-w; float D=length(V); V/=D; float at=smoothstep(170.,18.,D); vec2 uv=u.xy/u.w, k=d*vec2(.022,.075)*(.35+.65*at);
        vec3 c=vec3(0.); for(int i=0;i<7;i++){ float j=(float(i)-3.)/3.; c+=min(texture2D(tDiffuse,uv+k*(1.+j*.55)+vec2(d.y*.004*j,j*(.012+.02*at))).rgb,vec3(3.)); } c/=7.;
        vec3 N=normalize(vec3(d.x*.32,1.,d.y*.32)); float fr=.16+.84*pow(1.-max(dot(N,V),0.),3.2); vec3 deep=vec3(.006,.016,.045)+vec3(.0,.012,.02)*d.x;
        c=deep+c*fr*1.05; c+=smoothstep(.62,.95,d.y+d.x*.5)*vec3(.03,.045,.085)*at; gl_FragColor=vec4(c,1.); }`}});return N.material.uniforms.n.value=T,N.rotation.x=-Xt/2,N.position.set(0,0,30),N.frustumCulled=!1,i.add(N),{water:N,step(b){s.value=b,N.material.uniforms.T.value=b,_.forEach((C,L)=>{C.position.y=Math.sin(b*.9+L*2)*.09,C.rotation.z=Math.sin(b*.7+L)*.022})},size(b,C,L){N.getRenderTarget().setSize(Math.max(64,b*L|0),Math.max(64,C*L|0))}}}var at,ds,mr,Xa=!1,uu=[],dp=i=>440*2**((i-69)/12),up=.27,fu=67,wc=69,Ht=72,ri=74,ln=76,Gi=79,gr=81,ly=84,fp=[[[[fu,.5],[Ht,1.5],[Ht,.5],[Ht,1],[ln,1]],48],[[[ri,1.5],[Ht,.5],[ri,1],[ln,1]],43],[[[Ht,1.5],[Ht,.5],[ln,1],[Gi,1]],48],[[[gr,3]],53],[[[gr,.5],[Gi,1.5],[ln,.5],[ln,1],[Ht,1]],48],[[[ri,1.5],[Ht,.5],[ri,1],[ln,1]],43],[[[Ht,1.5],[wc,.5],[wc,1],[fu,1]],53],[[[Ht,3]],48],[[[gr,.5],[Gi,1.5],[ln,.5],[ln,1],[Ht,1]],48],[[[ri,1.5],[Ht,.5],[ri,1],[Gi,1]],55]],cy=[[gr,1],[Gi,1.5,48],[ln,.5],[ln,1],[Ht,1],[ri,1.5,43],[Ht,.5],[ri,1],[gr,1],[Gi,1.5,48],[ln,.5],[ln,1],[Gi,1],[gr,3,53],[ly,1],[Gi,1.5,48],[ln,.5],[ln,1],[Ht,1],[ri,1.5,43],[Ht,.5],[ri,1],[ln,1],[Ht,1.5,53],[wc,.5],[wc,1,55],[fu,1],[Ht,4,48]];function Wa(i,e,t=.2,n=1.7){for(let[s,r,a]of[[1,1,1],[2,.35,.6],[3.01,.16,.35],[5.4,.07,.12]]){let o=at.createOscillator(),l=at.createGain();o.frequency.value=dp(i)*s,l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(t*r,e+.004),l.gain.exponentialRampToValueAtTime(1e-4,e+n*a),o.connect(l),l.connect(ds),l.connect(mr),o.start(e),o.stop(e+n*a+.05)}}function us(i,e,t=.16,n=1.2){let s=at.createOscillator(),r=at.createGain();s.type="triangle",s.frequency.value=dp(i),r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(t,e+.02),r.gain.exponentialRampToValueAtTime(1e-4,e+n),s.connect(r),r.connect(ds),s.start(e),s.stop(e+n+.05)}var Ec;function fs(i,e,t,n,s,r,a=.7,o=.003){if(!Ec){Ec=at.createBuffer(1,at.sampleRate*2,at.sampleRate);let d=Ec.getChannelData(0);for(let u=0;u<d.length;u++)d[u]=Math.random()*2-1}let l=at.createBufferSource(),c=at.createBiquadFilter(),h=at.createGain();l.buffer=Ec,l.loop=!0,c.type=e,c.Q.value=a,c.frequency.setValueAtTime(t,i),c.frequency.exponentialRampToValueAtTime(n,i+r),h.gain.setValueAtTime(1e-4,i),h.gain.linearRampToValueAtTime(s,i+o),h.gain.exponentialRampToValueAtTime(1e-4,i+r),l.connect(c),c.connect(h),h.connect(ds),h.connect(mr),l.start(i,Math.random()),l.stop(i+r+.05)}var pr=()=>at&&!Xa,cn={unlock(){try{if(!at){at=new(window.AudioContext||window.webkitAudioContext);let i=at.createDynamicsCompressor();i.connect(at.destination),ds=at.createGain(),ds.gain.value=.9,ds.connect(i);let e=at.sampleRate*2.2,t=at.createBuffer(2,e,at.sampleRate);for(let s=0;s<2;s++){let r=t.getChannelData(s);for(let a=0;a<e;a++)r[a]=(Math.random()*2-1)*(1-a/e)**3}let n=at.createConvolver();n.buffer=t,mr=at.createGain(),mr.gain.value=.3,mr.connect(n),n.connect(i)}at.state!=="running"&&at.resume()}catch{at=null}},wake(){at&&at.state!=="running"&&!document.hidden&&at.resume().catch(()=>{})},pause(i){at&&(i?at.suspend().catch(()=>{}):this.wake())},launch(i){if(!pr())return;let e=at.currentTime;fs(e,"lowpass",500,160,.22,.25),fs(e,"bandpass",900,3200,.05,i+.2,3,.15);let t=at.createOscillator(),n=at.createGain();t.frequency.setValueAtTime(620,e),t.frequency.exponentialRampToValueAtTime(1900,e+i),n.gain.setValueAtTime(1e-4,e),n.gain.linearRampToValueAtTime(.018,e+.2),n.gain.linearRampToValueAtTime(1e-4,e+i+.1),t.connect(n),n.connect(ds),n.connect(mr),t.start(e),t.stop(e+i+.15)},boom(i=1){if(!pr())return;let e=at.currentTime;if(fs(e,"lowpass",1100,45,.42*i,1.1),us(31,e,.28*i,.6),i>.5)for(let t=0;t<12;t++)fs(e+.5+Math.random()*.9,"highpass",3500,5e3,.02+Math.random()*.025,.04)},bar(i,e){if(!pr())return;let[t,n]=fp[i%fp.length],s=at.currentTime+.02;us(n,s,.2),us(n+7,s,.1);for(let[r,a]of t)Wa(r,s,e?.2:.14),e&&Wa(r+12,s,.05,1),s+=a*up*.62},fizz(){if(pr()){let i=at.currentTime;fs(i,"highpass",2600,900,.07,.5),us(38,i,.14,.35)}},finale(){if(this.stop(),!pr())return;let i=at.currentTime;for(let t of[48,60,72])Wa(t,i,.16,4);fs(i+.2,"bandpass",1100,1400,.085,4.5,.8,1.1),fs(i+.5,"bandpass",2100,1800,.04,4,1.4,1.2);let e=.9;for(let[t,n,s]of cy)uu.push(setTimeout(()=>{if(pr()){let r=at.currentTime;Wa(t,r,.2),Wa(t-12,r,.07),s&&(us(s,r,.2,1.8),us(s+7,r,.09,1.5),us(s+16,r,.05,1.4))}},e*1e3)),e+=n*up*1.35},stop(){uu.forEach(clearTimeout),uu=[]},toggle(){return Xa=!Xa,Xa&&this.stop(),Xa}};var tt=i=>document.getElementById(i),gs=(i,e,t)=>Math.min(t,Math.max(e,i)),Gt=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),gu=i=>i[Math.random()*i.length|0],Wi=matchMedia("(prefers-reduced-motion: reduce)").matches,Su=matchMedia("(pointer: coarse)").matches,Uc=10,Pc=2027,Sp=50,Lc=Math.tan(Sp*Math.PI/360),bp=64,Tp=7,Ac=9,hy=i=>12+i*1.3,Ep=i=>3.4-i*.14,pp=new URLSearchParams(location.search),zt={name:(pp.get("from")||"").replace(/\s+/g," ").trim().slice(0,18),score:gs(parseInt(pp.get("s"),10)||0,0,1450)},Za={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},yr=parseInt(Za.get("midnight-best"),10)||0,ai=i=>String(i).replace(/\B(?=(\d{3})+$)/g," "),Vn;try{Vn=new _c({canvas:tt("c"),antialias:!1,powerPreference:"high-performance"})}catch(i){throw document.body.classList.add("nogl"),i}var bu=Math.min(devicePixelRatio||1,2),wp=.5,_u=0;Vn.toneMapping=as;Vn.toneMappingExposure=1.1;var Si=new Wr,bn=new Qt(Sp,1,.5,1500);bn.position.set(0,Tp,bp);bn.layers.enable(1);Si.add(bn);var li=new Sc(Vn,new At(2,2,{type:It,samples:4}));li.addPass(new bc(Si,bn));var Tu=new fr(new ie(256,256),.42,.6,.8);li.addPass(Tu);li.addPass(new Tc);var oi=op(Si,Su),Eu,fn={r:{value:.36},a:{value:0},hot:{value:0},T:{value:0}},bi=new ct(new An(2.3,2.3),new mt({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:fn,vertexShader:"varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 p; uniform float r,a,hot,T; float L(float d,float w){ float f=fwidth(d); return 1.-smoothstep(w-f*.6,w+f*.9,abs(d)); }
    void main(){ float d=length(p), o=L(d-1.,.026), i=L(d-r,.026), fill=(1.-smoothstep(r-.02,r,d)); vec3 gold=vec3(1.25,.92,.36), c=mix(vec3(.95,.97,1.05),gold,step(d,r+.12)); c=mix(c,vec3(.5,1.35,.85),hot*step(d,r+.12));
      float dash=.55+.45*smoothstep(.45,.55,fract(atan(p.y,p.x)*3.8197+T*.6)); float al=max(max(o*dash*.95,i),fill*(.2+.28*hot)); gl_FragColor=vec4(c,al*a); }`}));bi.layers.set(1);bi.renderOrder=15;bi.visible=!1;Si.add(bi);var $a=26,Mr=new ft,Ap=new Float32Array($a*6),Rp=new Float32Array($a*6),Cp=[];for(let i=0;i<$a-1;i++){let e=i*2;Cp.push(e,e+1,e+2,e+1,e+3,e+2)}Mr.setAttribute("position",new bt(Ap,3));Mr.setAttribute("color",new bt(Rp,3));Mr.setIndex(Cp);var Qa=new ct(Mr,new hn({vertexColors:!0,transparent:!0,blending:Mn,depthWrite:!1,side:Ft,fog:!1}));Qa.frustumCulled=!1;Qa.renderOrder=7;Si.add(Qa);var Fc=150,ja=new ft,Ip=new Float32Array(Fc*3),Pp=new Float32Array(Fc*3),Lp=new Float32Array(Fc).fill(-99),qa=0,du=0;ja.setAttribute("position",new bt(Ip,3));ja.setAttribute("v",new bt(Pp,3));ja.setAttribute("b",new bt(Lp,1));var Dp={T:{value:0},uP:oi.shared.uP},wu=new jn(ja,new mt({transparent:!0,depthWrite:!1,blending:Mn,uniforms:Dp,vertexShader:"attribute vec3 v; attribute float b; uniform float T,uP; varying float f; void main(){ float t=T-b; vec3 p=position+v*t-vec3(0.,3.5*t*t,0.); f=(1.-smoothstep(.1,.8,t))*step(0.,t); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=max(1.5,uP*.2*f/-q.z); }",fragmentShader:"varying float f; void main(){ float r=length(gl_PointCoord-.5); if(r>.5) discard; gl_FragColor=vec4(vec3(2.2,1.3,.5)*f*(1.-2.*r),1.); }"}));wu.frustumCulled=!1;wu.renderOrder=7;Si.add(wu);var Ja=new ct(new ns(.24,14,10),new hn({color:new Le(5,4.2,2.8),fog:!1}));Ja.visible=!1;Si.add(Ja);var gt=null,eo=new P;function vr(i,e,t=eo){return t.set(i.x0+(i.x-i.x0)*(e/i.ta),1.9+i.V*e-.5*Ac*e*e,0)}function uy(i){let e=hy(i),t=Math.min(1,bn.aspect/1.2),n=i===0?23:Gt(20,29),s=n-1.9,r=(-e+Math.sqrt(e*e+2*Ac*s))/Ac;gt={i,a:0,ta:r,V:e+Ac*r,x0:Gt(-2.6,2.6),x:i===0?0:Gt(-1,1)*(3+10*t),y:n,v:e,R:Ep(i),move:i>=6?1.1+(i-6)*.45:0,ph:Gt(6)},bi.visible=!0,bi.scale.setScalar(gt.R),fn.hot.value=0,tt("num").textContent=Uc-i,tt("num").classList.remove("tick"),tt("num").offsetWidth,tt("num").classList.add("tick"),cn.launch(r)}var Np=(i,e,t)=>t.set(i.x,i.y+Math.sin((e-i.ta)*2.6+i.ph)*i.move,0),dn=new On;dn.position.z=-10;dn.visible=!1;bn.add(dn);var Up=!1,Cn,ki,mp=null,xu=1,Mi={t:{value:0},T:{value:0},Z:{value:3}};function Fp(i){if(!Up||mp===i)return;mp=i;let e=i?[["Happy New Year",100],[String(Pc),250]]:[["Happy",150],["New Year",150],[String(Pc),214]],t=document.createElement("canvas"),n=t.getContext("2d",{willReadFrequently:!0}),s=f=>`800 ${f}px Unbounded`,r=0,a=0;for(let[f,x]of e)n.font=s(x),r=Math.max(r,n.measureText(f).width),a+=x*1.04;r=Math.ceil(r)+20,a=Math.ceil(a)+14,t.width=r,t.height=a,n.textAlign="center",n.fillStyle="#fff";let o=0,l=a-e.at(-1)[1]*1.04-8;for(let[f,x]of e)n.font=s(x),n.fillText(f,r/2,o+x*.86),o+=x*1.04;{let x=document.createElement("canvas"),m=x.getContext("2d");x.width=r*2.4,x.height=a*2.4,m.scale(2.4,2.4),m.textAlign="center";let g=0;e.forEach(([w,S],R)=>{if(m.font=s(S),R===e.length-1){let E=m.createLinearGradient(0,g,0,g+S);E.addColorStop(.1,"#ffe08a"),E.addColorStop(.95,"#ff9d2e"),m.fillStyle=E}else m.fillStyle="#f4f4fa";m.fillText(w,r/2,g+S*.86),g+=S*1.04});let M=new gi(x);M.colorSpace=rn,M.anisotropy=4,Cn||(Cn=new ct(new An(1,1),new hn({transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,opacity:0})),Cn.layers.set(1),Cn.renderOrder=19,Cn.frustumCulled=!1,dn.add(Cn)),Cn.material.map?.dispose(),Cn.material.map=M,Cn.material.needsUpdate=!0,Cn.scale.set(1,a/r,1)}let c=n.getImageData(0,0,r,a).data,h=[],d=[],u=i?3.3:3.1;for(let f=0;f<a;f+=u)for(let x=0;x<r;x+=u){let m=x+Gt(-.6,.6),g=f+Gt(-.6,.6);c[(gs(g|0,0,a-1)*r+gs(m|0,0,r-1))*4+3]>128&&(h.push(m/r-.5,(a/2-g)/r,0),d.push(Math.random(),g>l?1:0))}xu=r/a;let p=new ft;if(p.setAttribute("position",new Ke(h,3)),p.setAttribute("s",new Ke(d,2)),ki){ki.geometry.dispose(),ki.geometry=p;return}ki=new jn(p,new mt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:Mi,vertexShader:`attribute vec2 s; uniform float t,T,Z; varying float f; varying vec3 c; void main(){ float a=s.x*43.98,b=fract(s.x*91.7)*6.283; vec3 ex=vec3(cos(a)*cos(b)*.62,sin(b)*.5,0.)*(.25+.75*fract(s.x*37.3)); float e1=1.-pow(1.-clamp(t/.8,0.,1.),3.), d=.65+s.y*.35+(position.x+.5)*.55+fract(s.x*13.)*.3, e2=smoothstep(0.,1.,clamp((t-d)/.85,0.,1.));
      vec3 p=mix(ex*e1-vec3(0.,.05*t*(1.-e2),0.),position,e2); float k=.82+.2*sin(T*3.+s.x*200.); c=mix(vec3(.86,.86,.9),mix(vec3(1.,.42,.07),vec3(1.,.74,.26),smoothstep(-.32,.05,position.y)),s.y)*k; f=min(1.,t*4.); gl_PointSize=Z*(.8+.4*fract(s.x*7.)); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:"varying float f; varying vec3 c; void main(){ float r=length(gl_PointCoord-.5); if(r>.5) discard; gl_FragColor=vec4(c,smoothstep(.5,.3,r)*f); }"})),ki.layers.set(1),ki.frustumCulled=!1,ki.renderOrder=20,dn.add(ki)}var Yt="intro",qt=0,Vi=0,Sr=0,Ka=0,vu=0,ps=1,Ya=0,fy=0,Hi=0;function Au(){cn.unlock(),oi.clear(),Yt="play",qt=Vi=Sr=0,fy=0,Ka=.7,gt=null,dn.visible=!1,document.body.dataset.state="play",tt("num").textContent=Uc,Op()}function Op(){tt("score").textContent=ai(qt),tt("goal").textContent=zt.name&&zt.score?qt>zt.score?`You passed ${zt.name}!`:`Beat ${zt.name}: ${ai(zt.score)}`:yr?`Your best: ${ai(yr)}`:"",tt("hint").classList.toggle("off",Sr>1)}var gp;function pu(i,e,t){let n=tt("pop");n.className=t,tt("popa").textContent=i,tt("popb").textContent=e,n.offsetWidth,n.classList.add("go"),clearTimeout(gp),gp=setTimeout(()=>n.classList.remove("go"),1e3)}var Xi=(i,e,t,n,s,r)=>oi.burst(i,e,t,n[0],n[1],s,r),ms=new P,Hn=new P;function Bp(i=0){if(Yt!=="play"||!gt)return;let e=Math.max(0,gt.a+i);vr(gt,e,Hn),Np(gt,e,ms);let t=Hn.distanceTo(ms),n=gt.R*fn.r.value,s=gt.i,r=zi[s%zi.length],a=0,o=Math.min(1,.62+bn.aspect*.4);if(t<=n){Vi++,a=100+(Vi-1)*10,Ya=Wi?0:1;let l=["double","heart","palm","star","willow","ring","double","palm","heart","willow"][s];if(Xi(l,Hn,(l==="willow"?15:13)*o,r,0,1.15),Xi("peony",Hn,7.5*o,zi[(s+3)%7],.22,.8),Vi>2)for(let c of[-1,1])Xi("peony",eo.copy(Hn).add(new P(c*8*o,Gt(-5,-2),-6)),6*o,gu(zi),.45,.8);pu(Vi>1?`Perfect \xD7${Vi}`:"Perfect",`+${a}`,"gold"),cn.boom(1),cn.bar(s,!0)}else t<=gt.R?(Vi=0,a=Math.round(40+40*(1-(t-n)/(gt.R-n))),Xi("peony",Hn,9*o,r,0,.95),pu("Good",`+${a}`,"white"),cn.boom(.8),cn.bar(s,!1)):(Vi=0,Xi("puff",Hn,3.2,[16752736,9065792]),pu(Hn.y<ms.y?"Too early":"Too late","+0","dim"),cn.fizz());if(navigator.vibrate)try{navigator.vibrate(t<=n?30:10)}catch{}qt+=a,gt=null,Sr++,Ka=t<=dy(s)?1.05:.75,Op(),Sr===Uc&&(Ka=1.5)}var dy=Ep;function py(){Yt="end",vu=0,ps=.1,document.body.dataset.state="end";let i=qt>yr;i&&(yr=qt,Za.set("midnight-best",yr)),tt("final").textContent=ai(qt),tt("verdict").textContent=my(i),Mi.t.value=0,Fp(innerWidth/innerHeight>1.05),_s(),dn.visible=!0,Ya=Wi?0:1.6,cn.boom(1),cn.finale(),setTimeout(()=>{Yt==="end"&&(document.body.dataset.card="1")},4200)}function my(i){return zt.name&&zt.score?qt>zt.score?`You beat ${zt.name} by ${ai(qt-zt.score)}. Send it back.`:qt===zt.score?`Dead level with ${zt.name}. Settle it.`:`${zt.name} is still ahead with ${ai(zt.score)}.`:qt>=1450?"Flawless. That is the highest score there is.":qt>=1e3?"A proper midnight show. Who can top it?":i&&qt?"Your best show yet.":`Your best is ${ai(yr)}.`}function _p(i){let e=bn.aspect,t=Math.min(34,60*Lc*e*.95),n=Yt==="end"?38:30,s=gu(["peony","double","willow","palm","ring","peony","willow"]);Xi(s,eo.set(Gt(-1,1)*t,Gt(n-16,n),Gt(-26,-8)),Gt(7,11)*(i?1.15:.9),gu(zi),0,Yt==="end"?.8:.9),Yt==="end"&&cn.boom(.45)}var yu=innerWidth,Rc=innerHeight,zp=.27,Ru=.5,In={h:.27,off:0};function _s(i=innerWidth,e=innerHeight,t=bu,n=!1){yu=i,Rc=e;let s=i/e>1.05,r=tt("card");_u=s&&!n?r.offsetWidth:0,zp=s?.25:.27,Ru=n?.36:s?.27:gs((r.offsetHeight-40)/e+.045,.3,.66),bn.aspect=i/e,Vn.setPixelRatio(t),Vn.setSize(i,e,!1),li.setPixelRatio(t),li.setSize(i,e),Tu.setSize(i*t*.5,e*t*.5),Eu?.size(i*t,e*t,wp),oi.shared.asp.value=i/e,oi.shared.px.value=1.25/(e*t)*1.3,oi.shared.uP.value=e*t/(2*Lc),Fp(s);let a=2*Lc*10,o=a*bn.aspect,l=!s&&!n&&e<680,c=n?.44:s?.5:l?.27:.36,h=s?.07:l?.09:.085,d=Math.min(o*(s?.8*(1-_u/i):.86),a*c*xu),u=d/xu;dn.scale.setScalar(d),dn.position.set(0,a*(.5-h)-u/2,-10),Mi.Z.value=Math.max(1.7,d/o*i*t*(s?.0047:.0052)),Gp=dn.position.y,Cu()}var Gp=0;function Cu(){Cn&&(Cn.material.opacity=gs((Mi.t.value-1.7)/.7,0,1)*.94);let i=-(.5-In.h)*Rc-0;bn.setViewOffset(yu,Rc,In.off,i,yu,Rc),dn.position.x=0,dn.position.y=Gp-(.5-In.h)*2*Lc*10*-1}var xp,kp=()=>{cancelAnimationFrame(xp),xp=requestAnimationFrame(()=>_s())};addEventListener("resize",kp);addEventListener("orientationchange",()=>setTimeout(kp,250));visualViewport?.addEventListener("resize",()=>{let i=innerHeight-visualViewport.height-visualViewport.offsetTop;document.documentElement.style.setProperty("--kb",`${i>90&&document.activeElement===Oc?i:0}px`)});var Mu=performance.now(),mu=0,vp=0,Hp=0,Cc=0,_r=0,gy=bu,Ic=[[1,.5,1],[.8,.4,1],[.66,.33,1],[.6,.25,0],[.5,.2,0]];function yp(i){Cc=i,bu=Math.max(1,gy*Ic[i][0]),wp=Ic[i][1],Tu.enabled=!!Ic[i][2],Hp=0,_s()}function _y(i){if(_r!==1/0){if(_r&&i>_r*.93){yp(Cc-1),_r=1/0;return}_r=0,i>.0225&&Cc<Ic.length-1&&(_r=i,yp(Cc+1))}}function xy(i){let e=(i-Mu)/1e3;Mu=i,Dc(gs(e,0,.05)),li.render(),e<.2&&++Hp>40&&(mu+=e,++vp===45&&(_y(mu/45),mu=vp=0))}function Dc(i){if(Hi+=i,oi.step(i),Eu.step(Wi?Hi*.3:Hi),Dp.T.value=Hi,fn.T.value=Wi?0:Hi,Mi.T.value=Wi?.1:Hi,Yt==="intro"&&(ps-=i,ps<0&&(_p(!1),ps=Gt(1.1,2.1)*(Wi?2:1))),Yt==="play")if(gt){gt.a+=i,vr(gt,gt.a,Hn),Np(gt,gt.a,ms),bi.position.copy(ms),fn.a.value=Math.min(1,fn.a.value+i*7);let n=Hn.distanceTo(ms);fn.hot.value+=((n<gt.R*fn.r.value?1:0)-fn.hot.value)*Math.min(1,i*30),Hn.y>ms.y+gt.R+1.2&&Bp(0)}else Ka-=i,fn.a.value=Math.max(0,fn.a.value-i*5),Ka<=0&&(Sr<Uc?uy(Sr):py());else fn.a.value=Math.max(0,fn.a.value-i*6);if(bi.visible=fn.a.value>.01,Qa.visible=Ja.visible=!!gt,gt){Ja.position.copy(vr(gt,gt.a));let n=new P,s=new P;for(let r=0;r<$a;r++){let a=r/($a-1),o=Math.max(0,gt.a-a*.42);vr(gt,o,n),vr(gt,o+.02,s).sub(n).normalize();let l=.17*(1-a)+.015,c=(1-a)**1.8*2.6;Ap.set([n.x-s.y*l,n.y+s.x*l,0,n.x+s.y*l,n.y-s.x*l,0],r*6),Rp.set([c,c*.62,c*.22,c,c*.62,c*.22],r*6)}for(Mr.attributes.position.needsUpdate=Mr.attributes.color.needsUpdate=!0,du+=i*110;du>1;)du--,vr(gt,Math.max(0,gt.a-Gt(0,i)),n),Ip.set([n.x,n.y,n.z],qa*3),Pp.set([Gt(-1.3,1.3),Gt(-4,1),Gt(-1,1)],qa*3),Lp[qa]=Hi,qa=(qa+1)%Fc;for(let r of["position","v","b"])ja.attributes[r].needsUpdate=!0}if(Yt==="end"&&(vu+=i,Mi.t.value+=i,ps-=i,ps<0)){_p(!0);let n=.35+Math.min(1,qt/1300)*.65;ps=Gt(.2,.46)/n*(vu>9?1.8:1)*(Wi?2.5:1)}let e=1-Math.exp(-i*2.2),t=Yt==="end";In.h+=((t?Ru:zp)-In.h)*e,In.off+=((t?_u/2:0)-In.off)*e,Ya*=Math.exp(-i*6),bn.position.set((Wi?0:Math.sin(Hi*.11)*1.6)+Gt(-1,1)*Ya*.16,Tp+Gt(-1,1)*Ya*.12,bp),Cu()}var Oc=tt("name");function Vp(i){Yt==="intro"?Au():Yt==="play"&&Bp(i?gs((i.timeStamp-Mu)/1e3,-.05,.05):0)}for(let i of["touchend","click","keydown"])addEventListener(i,()=>cn.wake(),{passive:!0});document.addEventListener("visibilitychange",()=>cn.pause(document.hidden));document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());tt("c").addEventListener("webglcontextlost",i=>i.preventDefault());tt("c").addEventListener("webglcontextrestored",()=>location.reload());tt("play").onclick=()=>{Yt==="intro"&&(Au(),tt("play").blur())};tt("c").addEventListener("pointerdown",i=>{i.button===0&&i.isPrimary&&(i.preventDefault(),Vp(i))});addEventListener("keydown",i=>{i.code!=="Space"&&i.code!=="Enter"||i.repeat||/INPUT|BUTTON|^A$/.test(i.target.tagName)||(i.preventDefault(),Vp(i))});tt("again").onclick=()=>{delete document.body.dataset.card,tt("note").textContent="",Xp(!1),cn.stop(),Au(),document.activeElement?.blur()};tt("mute").onclick=()=>{let i=cn.toggle();tt("mute").setAttribute("aria-pressed",i),tt("mute").textContent=i?"Sound off":"Sound on",tt("mute").blur()};function Wp(){let i=new Date(Pc,0,1)-Date.now(),e=Math.floor(i/1e3),t=Math.floor(e/86400),n=s=>String(s).padStart(2,"0");tt("clock").textContent=i>0?`${t?`${t} day${t===1?"":"s"} `:""}${n(Math.floor(e/3600)%24)}:${n(Math.floor(e/60)%60)}:${n(e%60)} to midnight`:`It's ${Pc}!`}Wp();setInterval(Wp,1e3);Oc.value=Za.get("midnight-name")||Za.get("stacktree-name")||"";var Nc=()=>Oc.value.replace(/\s+/g," ").trim().slice(0,18);Oc.oninput=()=>Za.set("midnight-name",Nc());function Iu(){let i=Nc(),e=`Happy New Year! ${i?`${i} just`:"I just"} scored ${ai(qt)} launching the midnight fireworks. Beat that \u{1F386}`,t="";if(/^https?:$/.test(location.protocol)){let n=new URL(location.origin+location.pathname);n.searchParams.set("from",i||"A friend"),n.searchParams.set("s",qt),t=n.href}return{text:e,url:t,both:t?`${e}
${t}`:e}}var xr=encodeURIComponent,Mp={wa:i=>`https://wa.me/?text=${xr(i.both)}`,fb:i=>`https://www.facebook.com/sharer/sharer.php?u=${xr(i.url)}`,tg:i=>`https://t.me/share/url?url=${xr(i.url)}&text=${xr(i.text)}`,tw:i=>`https://twitter.com/intent/tweet?text=${xr(i.text)}&url=${xr(i.url)}`};for(let i in Mp)tt(i).addEventListener("click",()=>{tt(i).href=Mp[i](Iu())});var Xp=i=>{tt("more").hidden=!i,tt("share").setAttribute("aria-expanded",i),_s()};tt("share").onclick=async()=>{let i=Iu();if(navigator.share)try{await navigator.share(i.url?{title:"Happy New Year",text:i.text,url:i.url}:{text:i.text});return}catch(e){if(e.name==="AbortError")return}Xp(tt("more").hidden)};tt("copy").onclick=async()=>{let i=Iu();try{await navigator.clipboard.writeText(i.both),tt("note").textContent="Copied. Paste it anywhere."}catch{tt("note").textContent=i.both}};tt("photo").onclick=()=>{let i={...In},e=Mi.t.value,t=document.createElement("canvas"),n=t.getContext("2d");t.width=1080,t.height=1920,_s(540,960,2,!0),Mi.t.value=9,oi.clear(),[["willow",-7,20,11,4],["palm",8,17,9,0],["peony",-2,11,6,2],["ring",9,29,8,5],["peony",-10,33,8,3]].forEach(([o,l,c,h,d])=>Xi(o,eo.set(l,c,-8),h,zi[d],0,.8));for(let o=0;o<9;o++)oi.step(.09);Object.assign(In,{h:Ru,off:0});let s=Yt;Yt="photo";let r=In.h;Dc(0),In.h=r,Cu(),li.render(),Yt=s,n.drawImage(Vn.domElement,0,0,1080,1920),_s(),Object.assign(In,i),Mi.t.value=e,Dc(0),li.render();let a=n.createLinearGradient(0,1380,0,1920);a.addColorStop(0,"rgba(7,10,30,0)"),a.addColorStop(.5,"rgba(7,10,30,.84)"),a.addColorStop(1,"rgba(7,10,30,.96)"),n.fillStyle=a,n.fillRect(0,1380,1080,540),n.textAlign="center",n.fillStyle="#ffd166",n.font="800 96px Unbounded",n.fillText(`${ai(qt)} points`,540,1705),n.fillStyle="#fff",n.font="600 44px Figtree",n.fillText(Nc()?`${Nc()}'s midnight fireworks. Beat that.`:"My midnight fireworks. Beat that.",540,1784),n.fillStyle="#ffd166",n.font="600 35px Figtree",n.fillText("Happy New Year, brought to you by Planet 09 AI",540,1858),t.toBlob(async o=>{let l=new File([o],"happy-new-year.png",{type:"image/png"});try{if(Su&&navigator.canShare?.({files:[l]})){await navigator.share({files:[l]});return}}catch(h){if(h.name==="AbortError")return}let c=document.createElement("a");c.href=URL.createObjectURL(o),c.download=l.name,c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),5e3),tt("note").textContent="Picture saved."},"image/png")};(async()=>{try{await Promise.all([document.fonts.load("800 40px Unbounded"),document.fonts.load("600 40px Figtree")])}catch{}Up=!0,zt.name&&zt.score&&(tt("dare").textContent=`${zt.name} scored ${ai(zt.score)}. Can you beat that?`),Eu=await hp(Si,oi,Su),_s(),Xi("peony",eo.set(0,20,-10),9,zi[0]);for(let i=0;i<6;i++)Dc(.05);Ja.visible=Qa.visible=bi.visible=dn.visible=!0,Vn.setRenderTarget(li.renderTarget1),Vn.compile(Si,bn),Vn.setRenderTarget(null),li.render(),dn.visible=!1,document.body.dataset.state="intro",Vn.setAnimationLoop(xy)})();

