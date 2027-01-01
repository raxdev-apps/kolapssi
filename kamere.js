(()=>{var mf=0,uh=1,gf=2;var os=1,xf=2,or=3,ki=0,en=1,rn=2,ni=0,lr=1,cr=2,fh=3,dh=4,_f=5;var ls=100,vf=101,yf=102,Mf=103,bf=104,Sf=200,Ef=201,wf=202,Tf=203,ph=204,mh=205,Af=206,Rf=207,Cf=208,If=209,Pf=210,Lf=211,Nf=212,Df=213,Uf=214,Ao=0,Ro=1,Co=2,Gs=3,Io=4,Po=5,Lo=6,No=7,gh=0,Ff=1,Of=2,Vn=0,xh=1,_h=2,vh=3,xa=4,yh=5,Mh=6,bh=7;var Sh=300,Hi=301,cs=302,ul=303,fl=304,_a=306,Vs=1e3,Kn=1001,Do=1002,Qe=1003,Bf=1004;var va=1005;var sn=1006,dl=1007;var Gi=1008;var Mn=1009,Eh=1010,wh=1011,hr=1012,pl=1013,Wn=1014,Nn=1015,Xn=1016,ml=1017,gl=1018,ur=1020,Th=35902,Ah=35899,Rh=1021,Ch=1022,Dn=1023,jn=1026,Vi=1027,xl=1028,_l=1029,Wi=1030,vl=1031;var yl=1033,ya=33776,Ma=33777,ba=33778,Sa=33779,Ml=35840,bl=35841,Sl=35842,El=35843,wl=36196,Tl=37492,Al=37496,Rl=37488,Cl=37489,Ea=37490,Il=37491,Pl=37808,Ll=37809,Nl=37810,Dl=37811,Ul=37812,Fl=37813,Ol=37814,Bl=37815,zl=37816,kl=37817,Hl=37818,Gl=37819,Vl=37820,Wl=37821,Xl=36492,ql=36494,Yl=36495,Zl=36283,$l=36284,wa=36285,Kl=36286;var zr=2300,Uo=2301,Eo=2302,jc=2303,Qc=2400,th=2401,eh=2402;var zf=3200;var Jl=0,kf=1,_i="",Ge="srgb",kr="srgb-linear",Hr="linear",xe="srgb";var wo=7680;var Hf=519,Gf=512,Vf=513,Wf=514,jl=515,Xf=516,qf=517,Ql=518,Yf=519,Ih=35044,tc=35048;var Ph="300 es",Hn=2e3,Ws=2001;function xp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _p(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zf(){let i=Xs("canvas");return i.style.display="block",i}var Iu={},qs=null;function Gr(...i){let t="THREE."+i.shift();qs?qs("log",t,...i):console.log(t,...i)}function $f(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=$f(i);let t="THREE."+i.shift();if(qs)qs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=$f(i);let t="THREE."+i.shift();if(qs)qs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function es(...i){let t=i.join(" ");t in Iu||(Iu[t]=!0,Vt(...i))}function Kf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jf={[Ao]:Ro,[Co]:Lo,[Io]:No,[Gs]:Po,[Ro]:Ao,[Lo]:Co,[No]:Io,[Po]:Gs},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,Vr=180/Math.PI;function pi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function vp(i,t){return(i%t+t)%t}function wc(i,t,e){return(1-e)*i+e*t}function $n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Oh=class Oh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oh.prototype.isVector2=!0;var gt=Oh,Xe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],m=r[a+1],g=r[a+2],M=r[a+3];if(u!==M||l!==d||c!==m||h!==g){let p=l*d+c*m+h*g+u*M;p<0&&(d=-d,m=-m,g=-g,M=-M,p=-p);let f=1-o;if(p<.9995){let S=Math.acos(p),L=Math.sin(S);f=Math.sin(f*S)/L,o=Math.sin(o*S)/L,l=l*f+d*o,c=c*f+m*o,h=h*f+g*o,u=u*f+M*o}else{l=l*f+d*o,c=c*f+m*o,h=h*f+g*o,u=u*f+M*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*m-c*d,t[e+1]=l*g+h*d+c*u-o*m,t[e+2]=c*g+h*m+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bh=class Bh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bh.prototype.isVector3=!0;var k=Bh,Tc=new k,Pu=new Xe,zh=class zh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],M=s[0],p=s[3],f=s[6],S=s[1],L=s[4],b=s[7],A=s[2],R=s[5],w=s[8];return r[0]=a*M+o*S+l*A,r[3]=a*p+o*L+l*R,r[6]=a*f+o*b+l*w,r[1]=c*M+h*S+u*A,r[4]=c*p+h*L+u*R,r[7]=c*f+h*b+u*w,r[2]=d*M+m*S+g*A,r[5]=d*p+m*L+g*R,r[8]=d*f+m*b+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,m=c*r-a*l,g=e*u+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=u*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=d*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=m*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zh.prototype.isMatrix3=!0;var Kt=zh,Ac=new Kt,Lu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yp(){let i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return es("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return es("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:t,whitePoint:n,transfer:Hr,toXYZ:Lu,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Lu,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var ae=yp();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bs,Fo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bs===void 0&&(bs=Xs("canvas")),bs.width=t.width,bs.height=t.height;let s=bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mp=0,Ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rc(s[a].image)):r.push(Rc(s[a]))}else r=Rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var bp=0,Cc=new k,tn=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=sn,a=Gi,o=Dn,l=Mn,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=pi(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Sh;tn.DEFAULT_ANISOTROPY=1;var kh=class kh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],M=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(c+1)/2,b=(m+1)/2,A=(f+1)/2,R=(h+d)/4,w=(u+M)/4,x=(g+p)/4;return L>b&&L>A?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=R/n,r=w/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=R/s,r=x/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=w/r,s=x/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-g)*(p-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-M)/S,this.z=(d-h)/S,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kh.prototype.isVector4=!0;var Ie=kh,Oo=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new tn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bo=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var hl=class hl{constructor(t,e,n,s,r,a,o,l,c,h,u,d,m,g,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,m,g,M,p)}set(t,e,n,s,r,a,o,l,c,h,u,d,m,g,M,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=M,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),a=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,m=a*u,g=o*h,M=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,m=l*u,g=c*h,M=c*u;e[0]=d+M*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=M+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,m=l*u,g=c*h,M=c*u;e[0]=d-M*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=M-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,m=a*u,g=o*h,M=o*u;e[0]=l*h,e[4]=g*c-m,e[8]=d*c+M,e[1]=l*u,e[5]=M*c+d,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=M-d*u,e[8]=g*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+g,e[10]=d-M*u}else if(t.order==="XZY"){let d=a*l,m=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+M,e[5]=a*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,Ep)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ri.crossVectors(n,Sn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ri.crossVectors(n,Sn)),Ri.normalize(),Za.crossVectors(Sn,Ri),s[0]=Ri.x,s[4]=Za.x,s[8]=Sn.x,s[1]=Ri.y,s[5]=Za.y,s[9]=Sn.y,s[2]=Ri.z,s[6]=Za.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],M=n[6],p=n[10],f=n[14],S=n[3],L=n[7],b=n[11],A=n[15],R=s[0],w=s[4],x=s[8],E=s[12],P=s[1],U=s[5],v=s[9],O=s[13],y=s[2],C=s[6],D=s[10],I=s[14],H=s[3],B=s[7],Y=s[11],Z=s[15];return r[0]=a*R+o*P+l*y+c*H,r[4]=a*w+o*U+l*C+c*B,r[8]=a*x+o*v+l*D+c*Y,r[12]=a*E+o*O+l*I+c*Z,r[1]=h*R+u*P+d*y+m*H,r[5]=h*w+u*U+d*C+m*B,r[9]=h*x+u*v+d*D+m*Y,r[13]=h*E+u*O+d*I+m*Z,r[2]=g*R+M*P+p*y+f*H,r[6]=g*w+M*U+p*C+f*B,r[10]=g*x+M*v+p*D+f*Y,r[14]=g*E+M*O+p*I+f*Z,r[3]=S*R+L*P+b*y+A*H,r[7]=S*w+L*U+b*C+A*B,r[11]=S*x+L*v+b*D+A*Y,r[15]=S*E+L*O+b*I+A*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],M=t[7],p=t[11],f=t[15],S=l*m-c*d,L=o*m-c*u,b=o*d-l*u,A=a*m-c*h,R=a*d-l*h,w=a*u-o*h;return e*(M*S-p*L+f*b)-n*(g*S-p*A+f*R)+s*(g*L-M*A+f*w)-r*(g*b-M*R+p*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],M=t[13],p=t[14],f=t[15],S=e*o-n*a,L=e*l-s*a,b=e*c-r*a,A=n*l-s*o,R=n*c-r*o,w=s*c-r*l,x=h*M-u*g,E=h*p-d*g,P=h*f-m*g,U=u*p-d*M,v=u*f-m*M,O=d*f-m*p,y=S*O-L*v+b*U+A*P-R*E+w*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/y;return t[0]=(o*O-l*v+c*U)*C,t[1]=(s*v-n*O-r*U)*C,t[2]=(M*w-p*R+f*A)*C,t[3]=(d*R-u*w-m*A)*C,t[4]=(l*P-a*O-c*E)*C,t[5]=(e*O-s*P+r*E)*C,t[6]=(p*b-g*w-f*L)*C,t[7]=(h*w-d*b+m*L)*C,t[8]=(a*v-o*P+c*x)*C,t[9]=(n*P-e*v-r*x)*C,t[10]=(g*R-M*b+f*S)*C,t[11]=(u*b-h*R-m*S)*C,t[12]=(o*E-a*U-l*x)*C,t[13]=(e*U-n*E+s*x)*C,t[14]=(M*L-g*A-p*S)*C,t[15]=(h*A-u*L+d*S)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,m=r*h,g=r*u,M=a*h,p=a*u,f=o*u,S=l*c,L=l*h,b=l*u,A=n.x,R=n.y,w=n.z;return s[0]=(1-(M+f))*A,s[1]=(m+b)*A,s[2]=(g-L)*A,s[3]=0,s[4]=(m-b)*R,s[5]=(1-(d+f))*R,s[6]=(p+S)*R,s[7]=0,s[8]=(g+L)*w,s[9]=(p-S)*w,s[10]=(1-(d+M))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ss.set(s[0],s[1],s[2]).length(),o=Ss.set(s[4],s[5],s[6]).length(),l=Ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let c=1/a,h=1/o,u=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Hn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),g,M;if(l)g=r/(a-r),M=a*r/(a-r);else if(o===Hn)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ws)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Hn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),g,M;if(l)g=1/(a-r),M=a/(a-r);else if(o===Hn)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ws)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};hl.prototype.isMatrix4=!0;var oe=hl,Ss=new k,On=new oe,Sp=new k(0,0,0),Ep=new k(1,1,1),Ri=new k,Za=new k,Sn=new k,Du=new oe,Uu=new Xe,xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Du,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wp=0,Fu=new k,Es=new Xe,li=new oe,$a=new k,Tr=new k,Tp=new k,Ap=new Xe,Ou=new k(1,0,0),Bu=new k(0,1,0),zu=new k(0,0,1),ku={type:"added"},Rp={type:"removed"},ws={type:"childadded",child:null},Ic={type:"childremoved",child:null},Oe=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new xn,n=new Xe,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Kt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Ou,t)}rotateY(t){return this.rotateOnAxis(Bu,t)}rotateZ(t){return this.rotateOnAxis(zu,t)}translateOnAxis(t,e){return Fu.copy(t).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ou,t)}translateY(t){return this.translateOnAxis(Bu,t)}translateZ(t){return this.translateOnAxis(zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$a.copy(t):$a.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Tr,$a,this.up):li.lookAt($a,Tr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(li),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ku),ws.child=t,this.dispatchEvent(ws),ws.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rp),Ic.child=t,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ku),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Oe.DEFAULT_UP=new k(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cp={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),f=this._getHandJoint(c,M);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function Pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=vp(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Pc(a,r,t+1/3),this.g=Pc(a,r,t),this.b=Pc(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=jf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ae.workingToColorSpace(cn.copy(this),t),Math.round(ne(cn.r*255,0,255))*65536+Math.round(ne(cn.g*255,0,255))*256+Math.round(ne(cn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Ge){ae.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(Ka);let n=wc(Ci.h,Ka.h,e),s=wc(Ci.s,Ka.s,e),r=wc(Ci.l,Ka.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Gt;Gt.NAMES=jf;var qr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ns=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new k,ci=new k,Lc=new k,hi=new k,Ts=new k,As=new k,Hu=new k,Nc=new k,Dc=new k,Uc=new k,Fc=new Ie,Oc=new Ie,Bc=new Ie,di=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),ci.subVectors(n,e),Lc.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(ci),l=Bn.dot(Lc),c=ci.dot(ci),h=ci.dot(Lc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Fc.setScalar(0),Oc.setScalar(0),Bc.setScalar(0),Fc.fromBufferAttribute(t,e),Oc.fromBufferAttribute(t,n),Bc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Fc,r.x),a.addScaledVector(Oc,r.y),a.addScaledVector(Bc,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),ci.subVectors(t,e),Bn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Bn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ts.subVectors(s,n),As.subVectors(r,n),Nc.subVectors(t,n);let l=Ts.dot(Nc),c=As.dot(Nc);if(l<=0&&c<=0)return e.copy(n);Dc.subVectors(t,s);let h=Ts.dot(Dc),u=As.dot(Dc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ts,a);Uc.subVectors(t,r);let m=Ts.dot(Uc),g=As.dot(Uc);if(g>=0&&m<=g)return e.copy(r);let M=m*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(As,o);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Hu.subVectors(r,s),o=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(Hu,o);let f=1/(p+M+d);return a=M*f,o=d*f,e.copy(n).addScaledVector(Ts,a).addScaledVector(As,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),ja.subVectors(this.max,Ar),Rs.subVectors(t.a,Ar),Cs.subVectors(t.b,Ar),Is.subVectors(t.c,Ar),Ii.subVectors(Cs,Rs),Pi.subVectors(Is,Cs),Ji.subVectors(Rs,Is);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-Ji.z,Ji.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,Ji.z,0,-Ji.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-Ji.y,Ji.x,0];return!zc(e,Rs,Cs,Is,ja)||(e=[1,0,0,0,1,0,0,0,1],!zc(e,Rs,Cs,Is,ja))?!1:(Qa.crossVectors(Ii,Pi),e=[Qa.x,Qa.y,Qa.z],zc(e,Rs,Cs,Is,ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new k,new k,new k,new k,new k,new k,new k,new k],zn=new k,Ja=new ti,Rs=new k,Cs=new k,Is=new k,Ii=new k,Pi=new k,Ji=new k,Ar=new k,ja=new k,Qa=new k,ji=new k;function zc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ji.fromArray(i,r);let o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var He=new k,to=new gt,Ip=0,ye=class extends Qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ih,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$n(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$n(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$n(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Yr=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zr=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pp=new ti,Rr=new k,kc=new k,ei=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(kc)),this.expandByPoint(Rr.copy(t.center).sub(kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Lp=0,Pn=new oe,Hc=new Oe,Ps=new k,En=new ti,Cr=new ti,Je=new k,le=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xp(t)?Zr:Yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Je.addVectors(En.min,Cr.min),En.expandByPoint(Je),Je.addVectors(En.max,Cr.max),En.expandByPoint(Je)):(En.expandByPoint(Cr.min),En.expandByPoint(Cr.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Je.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),Je.add(Ps)),s=Math.max(s,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new k,l[x]=new k;let c=new k,h=new k,u=new k,d=new gt,m=new gt,g=new gt,M=new k,p=new k;function f(x,E,P){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,P),d.fromBufferAttribute(r,x),m.fromBufferAttribute(r,E),g.fromBufferAttribute(r,P),h.sub(c),u.sub(c),m.sub(d),g.sub(d);let U=1/(m.x*g.y-g.x*m.y);isFinite(U)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(U),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(U),o[x].add(M),o[E].add(M),o[P].add(M),l[x].add(p),l[E].add(p),l[P].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let x=0,E=S.length;x<E;++x){let P=S[x],U=P.start,v=P.count;for(let O=U,y=U+v;O<y;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let L=new k,b=new k,A=new k,R=new k;function w(x){A.fromBufferAttribute(s,x),R.copy(A);let E=o[x];L.copy(E),L.sub(A.multiplyScalar(A.dot(E))).normalize(),b.crossVectors(R,E);let U=b.dot(l[x])<0?-1:1;a.setXYZW(x,L.x,L.y,L.z,U)}for(let x=0,E=S.length;x<E;++x){let P=S[x],U=P.start,v=P.count;for(let O=U,y=U+v;O<y;O+=3)w(t.getX(O+0)),w(t.getX(O+1)),w(t.getX(O+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),M=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*h;for(let f=0;f<h;f++)d[g++]=c[m++]}return new ye(d,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$r=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ih,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},fn=new k,$s=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Gc=new k,Np=new k,Dp=new Kt,kn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Gc.subVectors(n,e).cross(Np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dp.getNormalMatrix(t),s=this.coplanarPoint(Gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Up=0,Gn=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=lr,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=mh,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ks=class extends Gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ls,Ir=new k,Ns=new k,Ds=new k,Us=new gt,Pr=new gt,Qf=new oe,eo=new k,Lr=new k,no=new k,Gu=new gt,Vc=new gt,Vu=new gt,Kr=class extends Oe{constructor(t=new Ks){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $r(e,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new $s(n,3,0,!1)),Ls.setAttribute("uv",new $s(n,2,3,!1))}this.geometry=Ls,this.material=t,this.center=new gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ns.setFromMatrixScale(this.matrixWorld),Qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ns.multiplyScalar(-Ds.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;io(eo.set(-.5,-.5,0),Ds,a,Ns,s,r),io(Lr.set(.5,-.5,0),Ds,a,Ns,s,r),io(no.set(.5,.5,0),Ds,a,Ns,s,r),Gu.set(0,0),Vc.set(1,0),Vu.set(1,1);let o=t.ray.intersectTriangle(eo,Lr,no,!1,Ir);if(o===null&&(io(Lr.set(-.5,.5,0),Ds,a,Ns,s,r),Vc.set(0,1),o=t.ray.intersectTriangle(eo,no,Lr,!1,Ir),o===null))return;let l=t.ray.origin.distanceTo(Ir);l<t.near||l>t.far||e.push({distance:l,point:Ir.clone(),uv:di.getInterpolation(Ir,eo,Lr,no,Gu,Vc,Vu,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function io(i,t,e,n,s,r){Us.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Pr.x=r*Us.x-s*Us.y,Pr.y=s*Us.x+r*Us.y):Pr.copy(Us),i.copy(t),i.x+=Pr.x,i.y+=Pr.y,i.applyMatrix4(Qf)}var fi=new k,Wc=new k,so=new k,ro=new k,Js=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wc.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),ro.copy(this.origin).sub(Wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(so),o=ro.dot(this.direction),l=-ro.dot(so),c=ro.lengthSq(),h=Math.abs(1-a*a),u,d,m,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let M=1/h;u*=M,d*=M,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wc).addScaledVector(so,d),m}intersectSphere(t,e){if(t.radius<0)return null;fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,m=t.z-a.z,g=e.x-a.x,M=e.y-a.y,p=e.z-a.z,f=n.x-a.x,S=n.y-a.y,L=n.z-a.z,b=Math.abs(l),A=Math.abs(c),R=Math.abs(h),w,x,E,P,U,v,O,y,C,D,I,H;if(b>=A&&b>=R?(E=l,v=u,C=g,H=f,l>=0?(w=c,x=h,P=d,U=m,O=M,y=p,D=S,I=L):(w=h,x=c,P=m,U=d,O=p,y=M,D=L,I=S)):A>=R?(E=c,v=d,C=M,H=S,c>=0?(w=h,x=l,P=m,U=u,O=p,y=g,D=L,I=f):(w=l,x=h,P=u,U=m,O=g,y=p,D=f,I=L)):(E=h,v=m,C=p,H=L,h>=0?(w=l,x=c,P=u,U=d,O=g,y=M,D=f,I=S):(w=c,x=l,P=d,U=u,O=M,y=g,D=S,I=f)),E===0)return null;let B=w/E,Y=x/E,Z=1/E,ft=P-B*v,dt=U-Y*v,Lt=O-B*C,It=y-Y*C,qt=D-B*H,j=I-Y*H,st=qt*It-j*Lt,vt=ft*j-dt*qt,q=Lt*dt-It*ft;if(s){if(st<0||vt<0||q<0)return null}else if((st<0||vt<0||q<0)&&(st>0||vt>0||q>0))return null;let G=st+vt+q;if(G===0)return null;let ot=Z*(st*v+vt*C+q*H);return(G>0?ot<0:ot>0)?null:this.at(ot/G,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wu=new oe,Qi=new Js,ao=new ei,Xu=new k,oo=new k,lo=new k,co=new k,Xc=new k,ho=new k,qu=new k,uo=new k,de=class extends Oe{constructor(t=new le,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Xc.fromBufferAttribute(u,t),a?ho.addScaledVector(Xc,h):ho.addScaledVector(Xc.sub(e),h))}e.add(ho)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(ao.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(ao,Xu)===null||Qi.origin.distanceToSquared(Xu)>(t.far-t.near)**2))&&(Wu.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(Wu),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let p=d[g],f=a[p.materialIndex],S=Math.max(p.start,m.start),L=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let b=S,A=L;b<A;b+=3){let R=o.getX(b),w=o.getX(b+1),x=o.getX(b+2);s=fo(this,f,t,n,c,h,u,R,w,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let p=g,f=M;p<f;p+=3){let S=o.getX(p),L=o.getX(p+1),b=o.getX(p+2);s=fo(this,a,t,n,c,h,u,S,L,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let p=d[g],f=a[p.materialIndex],S=Math.max(p.start,m.start),L=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let b=S,A=L;b<A;b+=3){let R=b,w=b+1,x=b+2;s=fo(this,f,t,n,c,h,u,R,w,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let p=g,f=M;p<f;p+=3){let S=p,L=p+1,b=p+2;s=fo(this,a,t,n,c,h,u,S,L,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Fp(i,t,e,n,s,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ki,o),l===null)return null;uo.copy(o),uo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(uo);return c<e.near||c>e.far?null:{distance:c,point:uo.clone(),object:i}}function fo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,oo),i.getVertexPosition(l,lo),i.getVertexPosition(c,co);let h=Fp(i,t,e,n,oo,lo,co,qu);if(h){let u=new k;di.getBarycoord(qu,oo,lo,co,u),s&&(h.uv=di.getInterpolatedAttribute(s,o,l,c,u,new gt)),r&&(h.uv1=di.getInterpolatedAttribute(r,o,l,c,u,new gt)),a&&(h.normal=di.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};di.getNormal(oo,lo,co,d.normal),h.face=d,h.barycoord=u}return h}var Jr=class extends tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Qe,h=Qe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class extends ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new oe,Yu=new oe,po=[],Zu=new ti,Op=new oe,Nr=new de,Dr=new ei,_n=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Op)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Zu.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Zu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Dr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),t.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),Yu.multiplyMatrices(n,Fs),Nr.matrixWorld=Yu,Nr.raycast(t,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=r,l.object=this,e.push(l)}po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(s*this.count),s,this.count,xl,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ts=new ei,Bp=new gt(.5,.5),mo=new k,js=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],m=r[7],g=r[8],M=r[9],p=r[10],f=r[11],S=r[12],L=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,m-h,f-g,A-S).normalize(),s[1].setComponents(c+a,m+h,f+g,A+S).normalize(),s[2].setComponents(c+o,m+u,f+M,A+L).normalize(),s[3].setComponents(c-o,m-u,f-M,A-L).normalize(),n)s[4].setComponents(l,d,p,b).normalize(),s[5].setComponents(c-l,m-d,f-p,A-b).normalize();else if(s[4].setComponents(c-l,m-d,f-p,A-b).normalize(),e===Hn)s[5].setComponents(c+l,m+d,f+p,A+b).normalize();else if(e===Ws)s[5].setComponents(l,d,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=Bp.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mo.x=s.normal.x>0?t.max.x:t.min.x,mo.y=s.normal.y>0?t.max.y:t.min.y,mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qs=class extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},zo=new k,ko=new k,$u=new oe,Ur=new Js,go=new ei,qc=new k,Ku=new k,Ho=class extends Oe{constructor(t=new le,e=new Qs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)zo.fromBufferAttribute(e,s-1),ko.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=zo.distanceTo(ko);t.setAttribute("lineDistance",new Xt(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;$u.copy(s).invert(),Ur.copy(t.ray).applyMatrix4($u);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let M=m,p=g-1;M<p;M+=c){let f=h.getX(M),S=h.getX(M+1),L=xo(this,t,Ur,l,f,S,M);L&&e.push(L)}if(this.isLineLoop){let M=h.getX(g-1),p=h.getX(m),f=xo(this,t,Ur,l,M,p,g-1);f&&e.push(f)}}else{let m=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let M=m,p=g-1;M<p;M+=c){let f=xo(this,t,Ur,l,M,M+1,M);f&&e.push(f)}if(this.isLineLoop){let M=xo(this,t,Ur,l,g-1,m,g-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(zo.fromBufferAttribute(o,s),ko.fromBufferAttribute(o,r),e.distanceSqToSegment(zo,ko,qc,Ku)>n)return;qc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qc);if(!(c<t.near||c>t.far))return{distance:c,point:Ku.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ju=new k,ju=new k,jr=class extends Ho{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ju.fromBufferAttribute(e,s),ju.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ju.distanceTo(ju);t.setAttribute("lineDistance",new Xt(n,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var tr=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qu=new oe,nh=new Js,_o=new ei,vo=new k,is=class extends Oe{constructor(t=new le,e=new tr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;Qu.copy(s).invert(),nh.copy(t.ray).applyMatrix4(Qu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=d,M=m;g<M;g++){let p=c.getX(g);vo.fromBufferAttribute(u,p),tf(vo,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=d,M=m;g<M;g++)vo.fromBufferAttribute(u,g),tf(vo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function tf(i,t,e,n,s,r,a){let o=nh.distanceSqToPoint(i);if(o<e){let l=new k;nh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Qr=class extends tn{constructor(t=[],e=Hi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ni=class extends tn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends tn{constructor(t,e,n=Wn,s,r,a,o=Qe,l=Qe,c,h=jn,u=1){if(h!==jn&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Go=class extends Di{constructor(t,e=Wn,n=Hi,s,r,a=Qe,o=Qe,l,c=jn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ta=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ne=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function g(M,p,f,S,L,b,A,R,w,x,E){let P=b/w,U=A/x,v=b/2,O=A/2,y=R/2,C=w+1,D=x+1,I=0,H=0,B=new k;for(let Y=0;Y<D;Y++){let Z=Y*U-O;for(let ft=0;ft<C;ft++){let dt=ft*P-v;B[M]=dt*S,B[p]=Z*L,B[f]=y,c.push(B.x,B.y,B.z),B[M]=0,B[p]=0,B[f]=R>0?1:-1,h.push(B.x,B.y,B.z),u.push(ft/w),u.push(1-Y/x),I+=1}}for(let Y=0;Y<x;Y++)for(let Z=0;Z<w;Z++){let ft=d+Z+C*Y,dt=d+Z+C*(Y+1),Lt=d+(Z+1)+C*(Y+1),It=d+(Z+1)+C*Y;l.push(ft,dt,It),l.push(dt,Lt,It),H+=6}o.addGroup(m,H,E),m+=H,d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vn=class i extends le{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,m=2*u+d,g=n*2+r,M=s+1,p=new k,f=new k;for(let S=0;S<=g;S++){let L=0,b=0,A=0,R=0;if(S<=n){let E=S/n,P=E*Math.PI/2;b=-h-t*Math.cos(P),A=t*Math.sin(P),R=-t*Math.cos(P),L=E*u}else if(S<=n+r){let E=(S-n)/r;b=-h+E*e,A=t,R=0,L=u+E*d}else{let E=(S-n-r)/n,P=E*Math.PI/2;b=h+t*Math.sin(P),A=t*Math.cos(P),R=t*Math.sin(P),L=u+d+E*u}let w=Math.max(0,Math.min(1,L/m)),x=0;S===0?x=.5/s:S===g&&(x=-.5/s);for(let E=0;E<=s;E++){let P=E/s,U=P*Math.PI*2,v=Math.sin(U),O=Math.cos(U);f.x=-A*O,f.y=b,f.z=A*v,o.push(f.x,f.y,f.z),p.set(-A*O,R,A*v),p.normalize(),l.push(p.x,p.y,p.z),c.push(P+x,w)}if(S>0){let E=(S-1)*M;for(let P=0;P<s;P++){let U=E+P,v=E+P+1,O=S*M+P,y=S*M+P+1;a.push(U,v,O),a.push(v,y,O)}}}this.setIndex(a),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},dn=class i extends le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,h=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let m=n+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pe=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],g=0,M=[],p=n/2,f=0;S(),a===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(m,2));function S(){let b=new k,A=new k,R=0,w=(e-t)/n;for(let x=0;x<=r;x++){let E=[],P=x/r,U=P*(e-t)+t;for(let v=0;v<=s;v++){let O=v/s,y=O*l+o,C=Math.sin(y),D=Math.cos(y);A.x=U*C,A.y=-P*n+p,A.z=U*D,u.push(A.x,A.y,A.z),b.set(C,w,D).normalize(),d.push(b.x,b.y,b.z),m.push(O,1-P),E.push(g++)}M.push(E)}for(let x=0;x<s;x++)for(let E=0;E<r;E++){let P=M[E][x],U=M[E+1][x],v=M[E+1][x+1],O=M[E][x+1];(t>0||E!==0)&&(h.push(P,U,O),R+=3),(e>0||E!==r-1)&&(h.push(U,v,O),R+=3)}c.addGroup(f,R,0),f+=R}function L(b){let A=g,R=new gt,w=new k,x=0,E=b===!0?t:e,P=b===!0?1:-1;for(let v=1;v<=s;v++)u.push(0,p*P,0),d.push(0,P,0),m.push(.5,.5),g++;let U=g;for(let v=0;v<=s;v++){let y=v/s*l+o,C=Math.cos(y),D=Math.sin(y);w.x=E*D,w.y=p*P,w.z=E*C,u.push(w.x,w.y,w.z),d.push(0,P,0),R.x=C*.5+.5,R.y=D*.5*P+.5,m.push(R.x,R.y),g++}for(let v=0;v<s;v++){let O=A+v,y=U+v;b===!0?h.push(y,y+1,O):h.push(y+1,y,O),x+=3}c.addGroup(f,x,b===!0?1:2),f+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ss=class i extends pe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(a-h)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],a=[],o=new k,l=new oe;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ne(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ne(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},er=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vo=class extends er{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,m*=h,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ef=new k,nf=new k,Yc=new Lh,Zc=new Lh,$c=new Lh,Wo=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(nf.subVectors(s[0],s[1]).add(s[0]),c=nf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ef.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ef),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),m),M=Math.pow(u.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);M<1e-4&&(M=1),g<1e-4&&(g=M),p<1e-4&&(p=M),Yc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,M,p),Zc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,M,p),$c.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,M,p)}else this.curveType==="catmullrom"&&(Yc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Zc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),$c.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Yc.calc(l),Zc.calc(l),$c.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function zp(i,t){let e=1-i;return e*e*t}function kp(i,t){return 2*(1-i)*i*t}function Hp(i,t){return i*i*t}function Or(i,t,e,n){return zp(i,t)+kp(i,e)+Hp(i,n)}function Gp(i,t){let e=1-i;return e*e*e*t}function Vp(i,t){let e=1-i;return 3*e*e*i*t}function Wp(i,t){return 3*(1-i)*i*i*t}function Xp(i,t){return i*i*i*t}function Br(i,t,e,n,s){return Gp(i,t)+Vp(i,e)+Wp(i,n)+Xp(i,s)}var ea=class extends Tn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xo=class extends Tn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y),Br(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},na=class extends Tn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Tn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends Tn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends Tn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y),Or(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(sf(o,l.x,c.x,h.x,u.x),sf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},ih=Object.freeze({__proto__:null,ArcCurve:Vo,CatmullRomCurve3:Wo,CubicBezierCurve:ea,CubicBezierCurve3:Xo,EllipseCurve:er,LineCurve:na,LineCurve3:qo,QuadraticBezierCurve:ia,QuadraticBezierCurve3:Yo,SplineCurve:sa}),Zo=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ih[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ih[s.type]().fromJSON(s))}return this}},rs=class extends Zo{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new na(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ia(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ea(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new sa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new er(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ui=class extends rs{constructor(t){super(t),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new rs().fromJSON(s))}return this}};function qp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=td(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Jp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let m=i[d],g=i[d+1];m<o&&(o=m),g<l&&(l=g),m>h&&(h=m),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ra(r,a,e,o,l,c,0),a}function td(i,t,e,n,s){let r;if(s===l0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=rf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=rf(a/n|0,i[a],i[a+1],r);return r&&nr(r,r.next)&&(oa(r),r=r.next),r}function as(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(nr(e,e.next)||Le(e.prev,e,e.next)===0)){if(oa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ra(i,t,e,n,s,r,a){if(!i)return;!a&&r&&n0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Zp(i,n,s,r):Yp(i)){t.push(l.i,i.i,c.i),oa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$p(as(i),t),ra(i,t,e,n,s,r,2)):a===2&&Kp(i,t,e,n,s,r):ra(as(i),t,e,n,s,r,1);break}}}function Yp(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),m=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&Fr(s,o,r,l,a,c,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Zp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Le(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,m=Math.min(o,l,c),g=Math.min(h,u,d),M=Math.max(o,l,c),p=Math.max(h,u,d),f=sh(m,g,t,e,n),S=sh(M,p,t,e,n),L=i.prevZ,b=i.nextZ;for(;L&&L.z>=f&&b&&b.z<=S;){if(L.x>=m&&L.x<=M&&L.y>=g&&L.y<=p&&L!==s&&L!==a&&Fr(o,h,l,u,c,d,L.x,L.y)&&Le(L.prev,L,L.next)>=0||(L=L.prevZ,b.x>=m&&b.x<=M&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Fr(o,h,l,u,c,d,b.x,b.y)&&Le(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;L&&L.z>=f;){if(L.x>=m&&L.x<=M&&L.y>=g&&L.y<=p&&L!==s&&L!==a&&Fr(o,h,l,u,c,d,L.x,L.y)&&Le(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;b&&b.z<=S;){if(b.x>=m&&b.x<=M&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Fr(o,h,l,u,c,d,b.x,b.y)&&Le(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function $p(i,t){let e=i;do{let n=e.prev,s=e.next.next;!nr(n,s)&&nd(n,e,e.next,s)&&aa(n,s)&&aa(s,n)&&(t.push(n.i,e.i,s.i),oa(e),oa(e.next),e=i=s),e=e.next}while(e!==i);return as(e)}function Kp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&r0(a,o)){let l=id(a,o);a=as(a,a.next),l=as(l,l.next),ra(a,t,e,n,s,r,0),ra(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Jp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=td(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(s0(c))}s.sort(jp);for(let r=0;r<s.length;r++)e=Qp(s[r],e);return e}function jp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Qp(i,t){let e=t0(i,t);if(!e)return t;let n=id(e,i);return as(n,n.next),as(e,e.next)}function t0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(nr(i,e))return e;do{if(nr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ed(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);aa(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&e0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function e0(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function n0(i,t,e,n){let s=i;do s.z===0&&(s.z=sh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,i0(s)}function i0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function sh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function s0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ed(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Fr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&ed(i,t,e,n,s,r,a,o)}function r0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!a0(i,t)&&(aa(i,t)&&aa(t,i)&&o0(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||nr(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function nr(i,t){return i.x===t.x&&i.y===t.y}function nd(i,t,e,n){let s=Mo(Le(i,t,e)),r=Mo(Le(i,t,n)),a=Mo(Le(e,n,i)),o=Mo(Le(e,n,t));return!!(s!==r&&a!==o||s===0&&yo(i,e,t)||r===0&&yo(i,n,t)||a===0&&yo(e,i,n)||o===0&&yo(e,t,n))}function yo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Mo(i){return i>0?1:i<0?-1:0}function a0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&nd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function aa(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function o0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function id(i,t){let e=rh(i.i,i.x,i.y),n=rh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function rf(i,t,e,n){let s=rh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ah=class{static triangulate(t,e,n=2){return qp(t,e,n)}},Jn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];af(t),of(n,t);let a=t.length;e.forEach(af);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,of(n,e[l]);let o=ah.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function af(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function of(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var la=class i extends le{constructor(t=new Ui([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:c0,L,b=!1,A,R,w,x;if(f){L=f.getSpacedPoints(h),b=!0,d=!1;let J=f.isCatmullRomCurve3?f.closed:!1;A=f.computeFrenetFrames(h,J),R=new k,w=new k,x=new k}d||(p=0,m=0,g=0,M=0);let E=o.extractPoints(c),P=E.shape,U=E.holes;if(!Jn.isClockWise(P)){P=P.reverse();for(let J=0,F=U.length;J<F;J++){let K=U[J];Jn.isClockWise(K)&&(U[J]=K.reverse())}}function O(J){let K=10000000000000001e-36,X=J[0];for(let nt=1;nt<=J.length;nt++){let mt=nt%J.length,ut=J[mt],yt=ut.x-X.x,wt=ut.y-X.y,z=yt*yt+wt*wt,ee=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(X.x),Math.abs(X.y)),$t=K*ee*ee;if(z<=$t){J.splice(mt,1),nt--;continue}X=ut}}O(P),U.forEach(O);let y=U.length,C=P;for(let J=0;J<y;J++){let F=U[J];P=P.concat(F)}function D(J,F,K){return F||Yt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(F,K)}let I=P.length;function H(J,F,K){let X,nt,mt,ut=J.x-F.x,yt=J.y-F.y,wt=K.x-J.x,z=K.y-J.y,ee=ut*ut+yt*yt,$t=ut*z-yt*wt;if(Math.abs($t)>Number.EPSILON){let N=Math.sqrt(ee),_=Math.sqrt(wt*wt+z*z),$=F.x-yt/N,et=F.y+ut/N,rt=K.x-z/_,xt=K.y+wt/_,_t=((rt-$)*z-(xt-et)*wt)/(ut*z-yt*wt);X=$+ut*_t-J.x,nt=et+yt*_t-J.y;let at=X*X+nt*nt;if(at<=2)return new gt(X,nt);mt=Math.sqrt(at/2)}else{let N=!1;ut>Number.EPSILON?wt>Number.EPSILON&&(N=!0):ut<-Number.EPSILON?wt<-Number.EPSILON&&(N=!0):Math.sign(yt)===Math.sign(z)&&(N=!0),N?(X=-yt,nt=ut,mt=Math.sqrt(ee)):(X=ut,nt=yt,mt=Math.sqrt(ee/2))}return new gt(X/mt,nt/mt)}let B=[];for(let J=0,F=C.length,K=F-1,X=J+1;J<F;J++,K++,X++)K===F&&(K=0),X===F&&(X=0),B[J]=H(C[J],C[K],C[X]);let Y=[],Z,ft=B.concat();for(let J=0,F=y;J<F;J++){let K=U[J];Z=[];for(let X=0,nt=K.length,mt=nt-1,ut=X+1;X<nt;X++,mt++,ut++)mt===nt&&(mt=0),ut===nt&&(ut=0),Z[X]=H(K[X],K[mt],K[ut]);Y.push(Z),ft=ft.concat(Z)}let dt;if(p===0)dt=Jn.triangulateShape(C,U);else{let J=[],F=[];for(let K=0;K<p;K++){let X=K/p,nt=m*Math.cos(X*Math.PI/2),mt=g*Math.sin(X*Math.PI/2)+M;for(let ut=0,yt=C.length;ut<yt;ut++){let wt=D(C[ut],B[ut],mt);vt(wt.x,wt.y,-nt),X===0&&J.push(wt)}for(let ut=0,yt=y;ut<yt;ut++){let wt=U[ut];Z=Y[ut];let z=[];for(let ee=0,$t=wt.length;ee<$t;ee++){let N=D(wt[ee],Z[ee],mt);vt(N.x,N.y,-nt),X===0&&z.push(N)}X===0&&F.push(z)}}dt=Jn.triangulateShape(J,F)}let Lt=dt.length,It=g+M;for(let J=0;J<I;J++){let F=d?D(P[J],ft[J],It):P[J];b?(w.copy(A.normals[0]).multiplyScalar(F.x),R.copy(A.binormals[0]).multiplyScalar(F.y),x.copy(L[0]).add(w).add(R),vt(x.x,x.y,x.z)):vt(F.x,F.y,0)}for(let J=1;J<=h;J++)for(let F=0;F<I;F++){let K=d?D(P[F],ft[F],It):P[F];b?(w.copy(A.normals[J]).multiplyScalar(K.x),R.copy(A.binormals[J]).multiplyScalar(K.y),x.copy(L[J]).add(w).add(R),vt(x.x,x.y,x.z)):vt(K.x,K.y,u/h*J)}for(let J=p-1;J>=0;J--){let F=J/p,K=m*Math.cos(F*Math.PI/2),X=g*Math.sin(F*Math.PI/2)+M;for(let nt=0,mt=C.length;nt<mt;nt++){let ut=D(C[nt],B[nt],X);vt(ut.x,ut.y,u+K)}for(let nt=0,mt=U.length;nt<mt;nt++){let ut=U[nt];Z=Y[nt];for(let yt=0,wt=ut.length;yt<wt;yt++){let z=D(ut[yt],Z[yt],X);b?vt(z.x,z.y+L[h-1].y,L[h-1].x+K):vt(z.x,z.y,u+K)}}}qt(),j();function qt(){let J=s.length/3;if(d){let F=0,K=I*F;for(let X=0;X<Lt;X++){let nt=dt[X];q(nt[2]+K,nt[1]+K,nt[0]+K)}F=h+p*2,K=I*F;for(let X=0;X<Lt;X++){let nt=dt[X];q(nt[0]+K,nt[1]+K,nt[2]+K)}}else{for(let F=0;F<Lt;F++){let K=dt[F];q(K[2],K[1],K[0])}for(let F=0;F<Lt;F++){let K=dt[F];q(K[0]+I*h,K[1]+I*h,K[2]+I*h)}}n.addGroup(J,s.length/3-J,0)}function j(){let J=s.length/3,F=0;st(C,F),F+=C.length;for(let K=0,X=U.length;K<X;K++){let nt=U[K];st(nt,F),F+=nt.length}n.addGroup(J,s.length/3-J,1)}function st(J,F){let K=J.length;for(;--K>=0;){let X=K,nt=K-1;nt<0&&(nt=J.length-1);for(let mt=0,ut=h+p*2;mt<ut;mt++){let yt=I*mt,wt=I*(mt+1),z=F+X+yt,ee=F+nt+yt,$t=F+nt+wt,N=F+X+wt;G(z,ee,$t,N)}}}function vt(J,F,K){l.push(J),l.push(F),l.push(K)}function q(J,F,K){ot(J),ot(F),ot(K);let X=s.length/3,nt=S.generateTopUV(n,s,X-3,X-2,X-1);ht(nt[0]),ht(nt[1]),ht(nt[2])}function G(J,F,K,X){ot(J),ot(F),ot(X),ot(F),ot(K),ot(X);let nt=s.length/3,mt=S.generateSideWallUV(n,s,nt-6,nt-3,nt-2,nt-1);ht(mt[0]),ht(mt[1]),ht(mt[3]),ht(mt[1]),ht(mt[2]),ht(mt[3])}function ot(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function ht(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return h0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ih[s.type]().fromJSON(s)),new i(n,t.options)}},c0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,a),new gt(o,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],m=t[s*3+1],g=t[s*3+2],M=t[r*3],p=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-u),new gt(d,1-g),new gt(M,1-f)]:[new gt(o,1-l),new gt(h,1-u),new gt(m,1-g),new gt(p,1-f)]}};function h0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xi=class i extends le{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new k,d=new gt,m=new k,g=new k,M=new k,p=0,f=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,m.x=f*1,m.y=-p,m.z=f*0,M.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(M.x,M.y,M.z);break;default:p=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,m.x=f*1,m.y=-p,m.z=f*0,g.copy(m),m.x+=M.x,m.y+=M.y,m.z+=M.z,m.normalize(),l.push(m.x,m.y,m.z),M.copy(g)}for(let S=0;S<=e;S++){let L=n+S*h*s,b=Math.sin(L),A=Math.cos(L);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*b,u.y=t[R].y,u.z=t[R].x*A,a.push(u.x,u.y,u.z),d.x=S/e,d.y=R/(t.length-1),o.push(d.x,d.y);let w=l[3*R+0]*b,x=l[3*R+1],E=l[3*R+0]*A;c.push(w,x,E)}}for(let S=0;S<e;S++)for(let L=0;L<t.length-1;L++){let b=L+S*t.length,A=b,R=b+t.length,w=b+t.length+1,x=b+1;r.push(A,R,x),r.push(w,x,R)}this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("uv",new Xt(o,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var yn=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,m=[],g=[],M=[],p=[];for(let f=0;f<h;f++){let S=f*d-a;for(let L=0;L<c;L++){let b=L*u-r;g.push(b,-S,0),M.push(0,0,1),p.push(L/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){let L=S+c*f,b=S+c*(f+1),A=S+1+c*(f+1),R=S+1+c*f;m.push(L,b,R),m.push(b,A,R)}this.setIndex(m),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(M,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ca=class i extends le{constructor(t=new Ui([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),m=d.shape,g=d.holes;Jn.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,f=g.length;p<f;p++){let S=g[p];Jn.isClockWise(S)===!0&&(g[p]=S.reverse())}let M=Jn.triangulateShape(m,g);for(let p=0,f=g.length;p<f;p++){let S=g[p];m=m.concat(S)}for(let p=0,f=m.length;p<f;p++){let S=m[p];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let p=0,f=M.length;p<f;p++){let S=M[p],L=S[0]+u,b=S[1]+u,A=S[2]+u;n.push(L,b,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return u0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function u0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ce=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,d=new k,m=[],g=[],M=[],p=[];for(let f=0;f<=n;f++){let S=[],L=f/n,b=a+L*o,A=t*Math.cos(b),R=Math.sqrt(t*t-A*A),w=0;f===0&&a===0?w=.5/e:f===n&&l===Math.PI&&(w=-.5/e);for(let x=0;x<=e;x++){let E=x/e,P=s+E*r;u.x=-R*Math.cos(P),u.y=A,u.z=R*Math.sin(P),g.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),p.push(E+w,1-L),S.push(c++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<e;S++){let L=h[f][S+1],b=h[f][S],A=h[f+1][S],R=h[f+1][S+1];(f!==0||a>0)&&m.push(L,b,R),(f!==n-1||l<Math.PI)&&m.push(b,A,R)}this.setIndex(m),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(M,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fi=class i extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new k,m=new k,g=new k;for(let M=0;M<=n;M++){let p=a+M/n*o;for(let f=0;f<=s;f++){let S=f/s*r;m.x=(t+e*Math.cos(p))*Math.cos(S),m.y=(t+e*Math.cos(p))*Math.sin(S),m.z=e*Math.sin(p),c.push(m.x,m.y,m.z),d.x=t*Math.cos(S),d.y=t*Math.sin(S),g.subVectors(m,d).normalize(),h.push(g.x,g.y,g.z),u.push(f/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){let f=(s+1)*M+p-1,S=(s+1)*(M-1)+p-1,L=(s+1)*(M-1)+p,b=(s+1)*M+p;l.push(f,S,b),l.push(S,L,b)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(lf(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(lf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function lf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function f0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var sd={clone:hs,merge:hn},d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=p0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=f0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$o=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},be=class extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ha=class extends be{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ko=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jo=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Os(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Kc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case th:r=t,o=2*e-n;break;case eh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case th:a=t,l=2*n-e;break;case eh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),M=g*g,p=M*g,f=-d*p+2*d*M-d*g,S=(1+d)*p+(-1.5-2*d)*M+(-.5+d)*g+1,L=(-1-m)*p+(1.5+m)*M+.5*g,b=m*p-m*M;for(let A=0;A!==o;++A)r[A]=f*a[h+A]+S*a[c+A]+L*a[l+A]+b*a[u+A];return r}},Qo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},tl=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},el=class extends Oi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),M=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*M+a[l+p]*g;return r}let d=o*2,m=t-1;for(let g=0;g!==o;++g){let M=a[c+g],p=a[l+g],f=m*d+g*2,S=u[f],L=u[f+1],b=t*d+g*2,A=h[b],R=h[b+1],w=g0(n,e,S,A,s);r[g]=rd(w,M,L,R,p)}return r}};function rd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function m0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function g0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=rd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=m0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Os(e,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Os(t.times,Array),values:Os(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Kc(t.settings)&&(n.settings={inTangents:Os(t.settings.inTangents,Array),outTangents:Os(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new el(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zr:e=this.InterpolantFactoryMethodDiscrete;break;case Uo:e=this.InterpolantFactoryMethodLinear;break;case Eo:e=this.InterpolantFactoryMethodSmooth;break;case jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Kc(this.settings)&&(cf(this.settings.inTangents,t),cf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_p(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,m=u+n;for(let g=0;g!==n;++g){let M=e[u+g];if(M!==e[d+g]||M!==e[m+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Kc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Uo;var Bi=class extends An{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=zr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="color";var il=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="number";var sl=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Xe.slerpFlat(r,0,a,c-o,a,c,l);return r}},ua=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends An{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=zr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};rl.prototype.ValueTypeName="vector";var To={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(hf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!hf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var al=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ad=new al,ir=class{constructor(t){this.manager=t!==void 0?t:ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ir.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=new WeakMap,ol=class extends ir{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=To.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Bs.get(a);u===void 0&&(u=[],Bs.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Xs("img");function l(){h(),e&&e(this);let u=Bs.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onLoad&&m.onLoad(this)}Bs.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),To.remove(`image:${t}`);let d=Bs.get(this)||[];for(let m=0;m<d.length;m++){let g=d[m];g.onError&&g.onError(u)}Bs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),To.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var fa=class extends ir{constructor(t){super(t)}load(t,e,n,s){let r=new tn,a=new ol(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},sr=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},da=class extends sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jc=new oe,uf=new k,ff=new k,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(uf),ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ff),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Jc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ws||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bo=new k,So=new Xe,Zn=new k,ma=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bo,So,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,So,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(bo,So,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,So,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new k,df=new gt,pf=new gt,je=class extends ma{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,df,pf),e.subVectors(pf,df)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ec*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},oh=class extends pa{constructor(){super(new je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Vr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},rr=class extends sr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new oh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var ar=class extends ma{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lh=class extends pa{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ga=class extends sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new lh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zs=-90,ks=1,ll=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(zs,ks,t,e);s.layers=this.layers,this.add(s);let r=new je(zs,ks,t,e);r.layers=this.layers,this.add(r);let a=new je(zs,ks,t,e);a.layers=this.layers,this.add(a);let o=new je(zs,ks,t,e);o.layers=this.layers,this.add(o);let l=new je(zs,ks,t,e);l.layers=this.layers,this.add(l);let c=new je(zs,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},cl=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Dh="\\[\\]\\.:\\/",x0=new RegExp("["+Dh+"]","g"),Uh="[^"+Dh+"]",_0="[^"+Dh.replace("\\.","")+"]",v0=/((?:WC+[\/:])*)/.source.replace("WC",Uh),y0=/(WCOD+)?/.source.replace("WCOD",_0),M0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),b0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),S0=new RegExp("^"+v0+y0+M0+b0+"$"),E0=["material","materials","bones","map"],ch=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(x0,"")}static parseTrackName(t){let e=S0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=ch;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K1=new Float32Array(1);var Hh=class Hh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Hh.prototype.isMatrix2=!0;var hh=Hh;function Fh(i,t,e,n){let s=w0(n);switch(e){case Rh:return i*t;case xl:return i*t/s.components*s.byteLength;case _l:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case vl:return i*t*2/s.components*s.byteLength;case Ch:return i*t*3/s.components*s.byteLength;case Dn:return i*t*4/s.components*s.byteLength;case yl:return i*t*4/s.components*s.byteLength;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:case El:return Math.max(i,16)*Math.max(t,8)/4;case Ml:case Sl:return Math.max(i,8)*Math.max(t,8)/2;case wl:case Tl:case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Al:case Ea:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xl:case ql:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wa:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w0(i){switch(i){case Mn:case Eh:return{byteLength:1,components:1};case hr:case wh:case Xn:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case Wn:case pl:case Nn:return{byteLength:4,components:1};case Th:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Rd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function I0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],M=u[m];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let M=u[m];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,N0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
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
#endif`,B0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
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
#endif`,k0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nm=`vec3 transformedNormal = objectNormal;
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
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_m=`#ifdef USE_GRADIENTMAP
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
}`,vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Sm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Cm=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Im=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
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
}`,Bg=`#if DEPTH_PACKING == 3200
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
}`,zg=`#define DISTANCE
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
}`,kg=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`uniform float scale;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,Zg=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,$g=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,Jg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define PHONG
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
}`,tx=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,ex=`#define STANDARD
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
}`,nx=`#define STANDARD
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
}`,ix=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,lx=`uniform vec3 color;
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
}`,cx=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:P0,alphahash_pars_fragment:L0,alphamap_fragment:N0,alphamap_pars_fragment:D0,alphatest_fragment:U0,alphatest_pars_fragment:F0,aomap_fragment:O0,aomap_pars_fragment:B0,batching_pars_vertex:z0,batching_vertex:k0,begin_vertex:H0,beginnormal_vertex:G0,bsdfs:V0,iridescence_fragment:W0,bumpmap_pars_fragment:X0,clipping_planes_fragment:q0,clipping_planes_pars_fragment:Y0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:$0,color_fragment:K0,color_pars_fragment:J0,color_pars_vertex:j0,color_vertex:Q0,common:tm,cube_uv_reflection_fragment:em,defaultnormal_vertex:nm,displacementmap_pars_vertex:im,displacementmap_vertex:sm,emissivemap_fragment:rm,emissivemap_pars_fragment:am,colorspace_fragment:om,colorspace_pars_fragment:lm,envmap_fragment:cm,envmap_common_pars_fragment:hm,envmap_pars_fragment:um,envmap_pars_vertex:fm,envmap_physical_pars_fragment:Sm,envmap_vertex:dm,fog_vertex:pm,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:xm,gradientmap_pars_fragment:_m,lightmap_pars_fragment:vm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Mm,lights_pars_begin:bm,lights_toon_fragment:Em,lights_toon_pars_fragment:wm,lights_phong_fragment:Tm,lights_phong_pars_fragment:Am,lights_physical_fragment:Rm,lights_physical_pars_fragment:Cm,lights_fragment_begin:Im,lights_fragment_maps:Pm,lights_fragment_end:Lm,lightprobes_pars_fragment:Nm,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:zm,map_particle_fragment:km,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Vm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:qm,morphtarget_pars_vertex:Ym,morphtarget_vertex:Zm,normal_fragment_begin:$m,normal_fragment_maps:Km,normal_pars_fragment:Jm,normal_pars_vertex:jm,normal_vertex:Qm,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:ag,premultiplied_alpha_fragment:og,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:xg,skinning_pars_vertex:_g,skinning_vertex:vg,skinnormal_vertex:yg,specularmap_fragment:Mg,specularmap_pars_fragment:bg,tonemapping_fragment:Sg,tonemapping_pars_fragment:Eg,transmission_fragment:wg,transmission_pars_fragment:Tg,uv_pars_fragment:Ag,uv_pars_vertex:Rg,uv_vertex:Cg,worldpos_vertex:Ig,background_vert:Pg,background_frag:Lg,backgroundCube_vert:Ng,backgroundCube_frag:Dg,cube_vert:Ug,cube_frag:Fg,depth_vert:Og,depth_frag:Bg,distance_vert:zg,distance_frag:kg,equirect_vert:Hg,equirect_frag:Gg,linedashed_vert:Vg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:qg,meshlambert_vert:Yg,meshlambert_frag:Zg,meshmatcap_vert:$g,meshmatcap_frag:Kg,meshnormal_vert:Jg,meshnormal_frag:jg,meshphong_vert:Qg,meshphong_frag:tx,meshphysical_vert:ex,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ax,shadow_vert:ox,shadow_frag:lx,sprite_vert:cx,sprite_frag:hx},At={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},si={basic:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:hn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:hn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Gt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:hn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:hn([At.points,At.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:hn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:hn([At.common,At.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:hn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:hn([At.sprite,At.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:hn([At.common,At.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:hn([At.lights,At.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};si.physical={uniforms:hn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var ec={r:0,b:0,g:0},ux=new oe,Cd=new Kt;Cd.set(-1,0,0,0,1,0,0,0,1);function fx(i,t,e,n,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function m(S){let L=S.isScene===!0?S.background:null;if(L&&L.isTexture){let b=S.backgroundBlurriness>0;L=t.get(L,b)}return L}function g(S){let L=!1,b=m(S);b===null?p(a,o):b&&b.isColor&&(p(b,1),L=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,L){let b=m(L);b&&(b.isCubeTexture||b.mapping===_a)?(c===void 0&&(c=new de(new Ne(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:hs(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ux.makeRotationFromEuler(L.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cd),c.material.toneMapped=ae.getTransfer(b.colorSpace)!==xe,(h!==b||u!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new de(new yn(2,2),new qe({name:"BackgroundMaterial",uniforms:hs(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=ae.getTransfer(b.colorSpace)!==xe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,L){S.getRGB(ec,Nh(i)),e.buffers.color.setClear(ec.r,ec.g,ec.b,L,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,L=1){a.set(S),o=L,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:g,addToRenderList:M,dispose:f}}function dx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,v,O,y,C){let D=!1,I=u(U,y,O,v);r!==I&&(r=I,c(r.object)),D=m(U,y,O,C),D&&g(U,y,O,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,b(U,v,O,y),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,v,O,y){let C=y.wireframe===!0,D=n[v.id];D===void 0&&(D={},n[v.id]=D);let I=U.isInstancedMesh===!0?U.id:0,H=D[I];H===void 0&&(H={},D[I]=H);let B=H[O.id];B===void 0&&(B={},H[O.id]=B);let Y=B[C];return Y===void 0&&(Y=d(l()),B[C]=Y),Y}function d(U){let v=[],O=[],y=[];for(let C=0;C<e;C++)v[C]=0,O[C]=0,y[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:O,attributeDivisors:y,object:U,attributes:{},index:null}}function m(U,v,O,y){let C=r.attributes,D=v.attributes,I=0,H=O.getAttributes();for(let B in H)if(H[B].location>=0){let Z=C[B],ft=D[B];if(ft===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(ft=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(ft=U.instanceColor)),Z===void 0||Z.attribute!==ft||ft&&Z.data!==ft.data)return!0;I++}return r.attributesNum!==I||r.index!==y}function g(U,v,O,y){let C={},D=v.attributes,I=0,H=O.getAttributes();for(let B in H)if(H[B].location>=0){let Z=D[B];Z===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor));let ft={};ft.attribute=Z,Z&&Z.data&&(ft.data=Z.data),C[B]=ft,I++}r.attributes=C,r.attributesNum=I,r.index=y}function M(){let U=r.newAttributes;for(let v=0,O=U.length;v<O;v++)U[v]=0}function p(U){f(U,0)}function f(U,v){let O=r.newAttributes,y=r.enabledAttributes,C=r.attributeDivisors;O[U]=1,y[U]===0&&(i.enableVertexAttribArray(U),y[U]=1),C[U]!==v&&(i.vertexAttribDivisor(U,v),C[U]=v)}function S(){let U=r.newAttributes,v=r.enabledAttributes;for(let O=0,y=v.length;O<y;O++)v[O]!==U[O]&&(i.disableVertexAttribArray(O),v[O]=0)}function L(U,v,O,y,C,D,I){I===!0?i.vertexAttribIPointer(U,v,O,C,D):i.vertexAttribPointer(U,v,O,y,C,D)}function b(U,v,O,y){M();let C=y.attributes,D=O.getAttributes(),I=v.defaultAttributeValues;for(let H in D){let B=D[H];if(B.location>=0){let Y=C[H];if(Y===void 0&&(H==="instanceMatrix"&&U.instanceMatrix&&(Y=U.instanceMatrix),H==="instanceColor"&&U.instanceColor&&(Y=U.instanceColor)),Y!==void 0){let Z=Y.normalized,ft=Y.itemSize,dt=t.get(Y);if(dt===void 0)continue;let Lt=dt.buffer,It=dt.type,qt=dt.bytesPerElement,j=It===i.INT||It===i.UNSIGNED_INT||Y.gpuType===pl;if(Y.isInterleavedBufferAttribute){let st=Y.data,vt=st.stride,q=Y.offset;if(st.isInstancedInterleavedBuffer){for(let G=0;G<B.locationSize;G++)f(B.location+G,st.meshPerAttribute);U.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let G=0;G<B.locationSize;G++)p(B.location+G);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let G=0;G<B.locationSize;G++)L(B.location+G,ft/B.locationSize,It,Z,vt*qt,(q+ft/B.locationSize*G)*qt,j)}else{if(Y.isInstancedBufferAttribute){for(let st=0;st<B.locationSize;st++)f(B.location+st,Y.meshPerAttribute);U.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let st=0;st<B.locationSize;st++)p(B.location+st);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let st=0;st<B.locationSize;st++)L(B.location+st,ft/B.locationSize,It,Z,ft*qt,ft/B.locationSize*st*qt,j)}}else if(I!==void 0){let Z=I[H];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(B.location,Z);break;case 3:i.vertexAttrib3fv(B.location,Z);break;case 4:i.vertexAttrib4fv(B.location,Z);break;default:i.vertexAttrib1fv(B.location,Z)}}}}S()}function A(){E();for(let U in n){let v=n[U];for(let O in v){let y=v[O];for(let C in y){let D=y[C];for(let I in D)h(D[I].object),delete D[I];delete y[C]}}delete n[U]}}function R(U){if(n[U.id]===void 0)return;let v=n[U.id];for(let O in v){let y=v[O];for(let C in y){let D=y[C];for(let I in D)h(D[I].object),delete D[I];delete y[C]}}delete n[U.id]}function w(U){for(let v in n){let O=n[v];for(let y in O){let C=O[y];if(C[U.id]===void 0)continue;let D=C[U.id];for(let I in D)h(D[I].object),delete D[I];delete C[U.id]}}}function x(U){for(let v in n){let O=n[v],y=U.isInstancedMesh===!0?U.id:0,C=O[y];if(C!==void 0){for(let D in C){let I=C[D];for(let H in I)h(I[H].object),delete I[H];delete C[D]}delete O[y],Object.keys(O).length===0&&delete n[v]}}}function E(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfObject:x,releaseStatesOfProgram:w,initAttributes:M,enableAttribute:p,disableUnusedAttributes:S}}function px(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Dn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let x=w===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Mn&&w!==Nn&&!x&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:S,maxVaryings:L,maxFragmentUniforms:b,maxSamples:A,samples:R}}function gx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new kn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,L=S*4,b=f.clippingState||null;l.value=b,b=h(g,d,L,m);for(let A=0;A!==L;++A)b[A]=e[A];f.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,m,g){let M=u!==null?u.length:0,p=null;if(M!==0){if(p=l.value,g!==!0||p===null){let f=m+M*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<f)&&(p=new Float32Array(f));for(let L=0,b=m;L!==M;++L,b+=4)a.copy(u[L]).applyMatrix4(S,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var dr=4,xx=6,_x=20,vx=256,Ta=new ar,od=new Gt,Gh=null,Vh=0,Wh=0,Xh=!1,yx=new k,us=new k,mr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=yx}=r;Gh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Gh,Vh,Wh),this._renderer.xr.enabled=Xh,t.scissorTest=!1,fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hi||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Xn,format:Dn,colorSpace:kr,depthBuffer:!1},s=ld(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Mx(r)),this._blurMaterial=Sx(r,t,e),this._ggxMaterial=bx(r,t,e)}return s}_compileMaterial(t){let e=new de(new le,t);this._renderer.compile(e,Ta)}_sceneToCubeUV(t,e,n,s,r){let l=new je(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(od),u.toneMapping=Vn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new de(new Ne,new wn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,p=M.material,f=!1,S=t.background;S?S.isColor&&(p.color.copy(S),t.background=null,f=!0):(p.color.copy(od),f=!0);for(let L=0;L<6;L++){let b=L%3;b===0?(l.up.set(0,c[L],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[L],r.y,r.z)):b===1?(l.up.set(0,0,c[L]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[L],r.z)):(l.up.set(0,c[L],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[L]));let A=this._cubeSize;fr(s,b*A,L>2?A:0,A,A),u.setRenderTarget(s),f&&u.render(M,l),u.render(t,l)}u.toneMapping=m,u.autoClear=d,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Hi||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;fr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ta)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=c*1.25,m=u*d,{_lodMax:g}=this,M=this._sizeLods[n],p=3*M*(n>g-dr?n-g+dr:0),f=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=m,l.mipInt.value=g-e,fr(r,p,f,3*M,2*M),s.setRenderTarget(r),s.render(o,Ta),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,fr(t,p,f,3*M,2*M),s.setRenderTarget(t),s.render(o,Ta)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],u=3*h*(s>this._lodMax-dr?s-this._lodMax+dr:0),d=4*(this._cubeSize-h);fr(e,u,d,3*h,2*h),a.setRenderTarget(e),a.render(l,Ta)}};function Mx(i){let t=[],e=[],n=i,s=i-dr+1+xx;for(let r=0;r<s;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,m=3,g=new Float32Array(m*d*u),M=new Float32Array(m*d*u);for(let f=0;f<u;f++){let S=f%3*2/3-1,L=f>2?0:-1,b=[S,L,0,S+2/3,L,0,S+2/3,L+1,0,S,L,0,S+2/3,L+1,0,S,L+1,0];g.set(b,m*d*f);for(let A=0;A<d;A++){let R=h[A*2]*2-1,w=h[A*2+1]*2-1;f===0?us.set(1,w,R):f===1?us.set(-R,1,-w):f===2?us.set(-R,w,1):f===3?us.set(-1,w,-R):f===4?us.set(-R,-1,w):us.set(R,w,-1),us.toArray(M,(f*d+A)*m)}}let p=new le;p.setAttribute("position",new ye(g,m)),p.setAttribute("outputDirection",new ye(M,m)),e.push(new de(p,null)),n>dr&&n--}return{lodMeshes:e,sizeLods:t}}function ld(i,t,e){let n=new gn(i,t,e);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function bx(i,t,e){return new qe({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:vx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:rc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Sx(i,t,e){return new qe({name:"SphericalGaussianBlur",defines:{SAMPLES:_x,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:rc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function cd(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rc(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function hd(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function rc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ic=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ne(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:ni});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===Gi&&(e.minFilter=sn),new ll(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function Ex(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===ul||m===fl)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let M=new ic(g.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let m=d.mapping,g=m===ul||m===fl,M=m===Hi||m===cs;if(g||M){let p=e.get(d),f=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new mr(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let S=d.image;return g&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new mr(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,m){return m===ul?d.mapping=Hi:m===fl&&(d.mapping=cs),d}function l(d){let m=0,g=6;for(let M=0;M<g;M++)d[M]!==void 0&&m++;return m===g}function c(d){let m=d.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function wx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&es("WebGLRenderer: "+n+" extension not supported."),s}}}function Tx(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],i.ARRAY_BUFFER)}function c(u){let d=[],m=u.index,g=u.attributes.position,M=0;if(g===void 0)return;if(m!==null){let S=m.array;M=m.version;for(let L=0,b=S.length;L<b;L+=3){let A=S[L+0],R=S[L+1],w=S[L+2];d.push(A,R,R,w,w,A)}}else{let S=g.array;M=g.version;for(let L=0,b=S.length/3-1;L<b;L+=3){let A=L+0,R=L+1,w=L+2;d.push(A,R,R,w,w,A)}}let p=new(g.count>=65535?Zr:Yr)(d,1);p.version=M;let f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Ax(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),e.update(d,n,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let M=0;for(let p=0;p<m;p++)M+=d[p];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Rx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cx(i,t,e){let n=new WeakMap,s=new Ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let E=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],L=0;m===!0&&(L=1),g===!0&&(L=2),M===!0&&(L=3);let b=o.attributes.position.count*L,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let R=new Float32Array(b*A*4*u),w=new Wr(R,b,A,u);w.type=Nn,w.needsUpdate=!0;let x=L*4;for(let P=0;P<u;P++){let U=p[P],v=f[P],O=S[P],y=b*A*4*P;for(let C=0;C<U.count;C++){let D=C*x;m===!0&&(s.fromBufferAttribute(U,C),R[y+D+0]=s.x,R[y+D+1]=s.y,R[y+D+2]=s.z,R[y+D+3]=0),g===!0&&(s.fromBufferAttribute(v,C),R[y+D+4]=s.x,R[y+D+5]=s.y,R[y+D+6]=s.z,R[y+D+7]=0),M===!0&&(s.fromBufferAttribute(O,C),R[y+D+8]=s.x,R[y+D+9]=s.y,R[y+D+10]=s.z,R[y+D+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new gt(b,A)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let M=0;M<c.length;M++)m+=c[M];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ix(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Px={[xh]:"LINEAR_TONE_MAPPING",[_h]:"REINHARD_TONE_MAPPING",[vh]:"CINEON_TONE_MAPPING",[xa]:"ACES_FILMIC_TONE_MAPPING",[Mh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[yh]:"CUSTOM_TONE_MAPPING"};function Lx(i,t,e,n,s,r){let a=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new le;c.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let h=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new de(c,h),d=new ar(-1,1,1,-1,0,1),m=null,g=null,M=!1,p,f=null,S=[],L=!1;this.setSize=function(b,A){a.setSize(b,A),o!==null&&o.setSize(b,A),l!==null&&l.setSize(b,A);for(let R=0;R<S.length;R++){let w=S[R];w.setSize&&w.setSize(b,A)}},this.setEffects=function(b){S=b,L=S.length>0&&S[0].isRenderPass===!0;let A=a.width,R=a.height;S.length>0&&o===null&&(o=new gn(A,R,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(A,R,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<S.length;w++){let x=S[w];x.setSize&&x.setSize(A,R)}},this.begin=function(b,A){if(M||b.toneMapping===Vn&&S.length===0)return!1;if(f=A,A!==null){let R=A.width,w=A.height;(a.width!==R||a.height!==w)&&this.setSize(R,w)}return L===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=Vn,!0},this.hasRenderPass=function(){return L},this.end=function(b,A){b.toneMapping=p,M=!0;let R=a,w=o;for(let x=0;x<S.length;x++){let E=S[x];E.enabled!==!1&&(E.render(b,w,R,A),E.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(m!==b.outputColorSpace||g!==b.toneMapping){m=b.outputColorSpace,g=b.toneMapping,h.defines={},ae.getTransfer(m)===xe&&(h.defines.SRGB_TRANSFER="");let x=Px[g];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(f),b.render(u,d),f=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Id=new tn,Zh=new Di(1,1),Pd=new Wr,Ld=new Bo,Nd=new Qr,ud=[],fd=[],dd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ud[s];if(r===void 0&&(r=new Float32Array(s),ud[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ac(i,t){let e=fd[t];e===void 0&&(e=new Int32Array(t),fd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function Ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;md.set(n),i.uniformMatrix2fv(this.addr,!1,md),Ze(e,n)}}function Bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;pd.set(n),i.uniformMatrix3fv(this.addr,!1,pd),Ze(e,n)}}function zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;dd.set(n),i.uniformMatrix4fv(this.addr,!1,dd),Ze(e,n)}}function kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zh.compareFunction=e.isReversedDepthBuffer()?Ql:jl,r=Zh):r=Id,e.setTexture2D(t||r,s)}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ld,s)}function Kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nd,s)}function Jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pd,s)}function jx(i){switch(i){case 5126:return Nx;case 35664:return Dx;case 35665:return Ux;case 35666:return Fx;case 35674:return Ox;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Hx;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Jx}}function Qx(i,t){i.uniform1fv(this.addr,t)}function t_(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function e_(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function n_(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function i_(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function s_(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function r_(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function a_(i,t){i.uniform1iv(this.addr,t)}function o_(i,t){i.uniform2iv(this.addr,t)}function l_(i,t){i.uniform3iv(this.addr,t)}function c_(i,t){i.uniform4iv(this.addr,t)}function h_(i,t){i.uniform1uiv(this.addr,t)}function u_(i,t){i.uniform2uiv(this.addr,t)}function f_(i,t){i.uniform3uiv(this.addr,t)}function d_(i,t){i.uniform4uiv(this.addr,t)}function p_(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Zh:a=Id;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function m_(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ld,r[a])}function g_(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Nd,r[a])}function x_(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pd,r[a])}function __(i){switch(i){case 5126:return Qx;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return f_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return x_}}var $h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jx(e.type)}},Kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=__(e.type)}},Jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},qh=/(\w+)(\])?(\[|\.)?/g;function gd(i,t){i.seq.push(t),i.map[t.id]=t}function v_(i,t,e){let n=i.name,s=n.length;for(qh.lastIndex=0;;){let r=qh.exec(n),a=qh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gd(e,c===void 0?new $h(o,i,t):new Kh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Jh(o),gd(e,u)),e=u}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);v_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function xd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var y_=37297,M_=0;function b_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var _d=new Kt;function S_(i){ae._getMatrix(_d,ae.workingColorSpace,i);let t=`mat3( ${_d.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Hr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+b_(i.getShaderSource(t),o)}else return r}function E_(i,t){let e=S_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var w_={[xh]:"Linear",[_h]:"Reinhard",[vh]:"Cineon",[xa]:"ACESFilmic",[Mh]:"AgX",[bh]:"Neutral",[yh]:"Custom"};function T_(i,t){let e=w_[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new k;function A_(){ae.getLuminanceCoefficients(nc);let i=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function C_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function I_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ra(i){return i!==""}function yd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Md(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(i){return i.replace(P_,N_)}var L_=new Map;function N_(i,t){let e=te[t];if(e===void 0){let n=L_.get(t);if(n!==void 0)e=te[n],Vt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return jh(e)}var D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bd(i){return i.replace(D_,U_)}function U_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var F_={[os]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function O_(i){return F_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var B_={[Hi]:"ENVMAP_TYPE_CUBE",[cs]:"ENVMAP_TYPE_CUBE",[_a]:"ENVMAP_TYPE_CUBE_UV"};function z_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":B_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var k_={[cs]:"ENVMAP_MODE_REFRACTION"};function H_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":k_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G_={[gh]:"ENVMAP_BLENDING_MULTIPLY",[Ff]:"ENVMAP_BLENDING_MIX",[Of]:"ENVMAP_BLENDING_ADD"};function V_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":G_[i.combine]||"ENVMAP_BLENDING_NONE"}function W_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function X_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=O_(e),c=z_(e),h=H_(e),u=V_(e),d=W_(e),m=R_(e),g=C_(r),M=s.createProgram(),p,f,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ra).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ra).join(`
`),f.length>0&&(f+=`
`)):(p=[Sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),f=[Sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?te.tonemapping_pars_fragment:"",e.toneMapping!==Vn?T_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,E_("linearToOutputTexel",e.outputColorSpace),A_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),a=jh(a),a=yd(a,e),a=Md(a,e),o=jh(o),o=yd(o,e),o=Md(o,e),a=bd(a),o=bd(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let L=S+p+a,b=S+f+o,A=xd(s,s.VERTEX_SHADER,L),R=xd(s,s.FRAGMENT_SHADER,b);s.attachShader(M,A),s.attachShader(M,R),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function w(U){if(i.debug.checkShaderErrors){let v=s.getProgramInfoLog(M)||"",O=s.getShaderInfoLog(A)||"",y=s.getShaderInfoLog(R)||"",C=v.trim(),D=O.trim(),I=y.trim(),H=!0,B=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,A,R);else{let Y=vd(s,A,"vertex"),Z=vd(s,R,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+C+`
`+Y+`
`+Z)}else C!==""?Vt("WebGLProgram: Program Info Log:",C):(D===""||I==="")&&(B=!1);B&&(U.diagnostics={runnable:H,programLog:C,vertexShader:{log:D,prefix:p},fragmentShader:{log:I,prefix:f}})}s.deleteShader(A),s.deleteShader(R),x=new pr(s,M),E=I_(s,M)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(M,y_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M_++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=A,this.fragmentShader=R,this}var q_=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tu(t),e.set(t,n)),n}},tu=class{constructor(t){this.id=q_++,this.code=t,this.usedTimes=0}};function Y_(i){return i===Wi||i===Ea||i===wa}function Z_(i,t,e,n,s,r){let a=new Xr,o=new Qh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function M(x,E,P,U,v,O){let y=U.fog,C=v.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||D,I),B=H&&H.mapping===_a?H.image.height:null,Y=m[x.type];x.precision!==null&&(d=n.getMaxPrecision(x.precision),d!==x.precision&&Vt("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let Z=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ft=Z!==void 0?Z.length:0,dt=0;C.morphAttributes.position!==void 0&&(dt=1),C.morphAttributes.normal!==void 0&&(dt=2),C.morphAttributes.color!==void 0&&(dt=3);let Lt,It,qt,j;if(Y){let we=si[Y];Lt=we.vertexShader,It=we.fragmentShader}else{Lt=x.vertexShader,It=x.fragmentShader;let we=o.getVertexShaderStage(x),me=o.getFragmentShaderStage(x);o.update(x,we,me),qt=we.id,j=me.id}let st=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),q=v.isInstancedMesh===!0,G=v.isBatchedMesh===!0,ot=!!x.map,ht=!!x.matcap,J=!!H,F=!!x.aoMap,K=!!x.lightMap,X=!!x.bumpMap&&x.wireframe===!1,nt=!!x.normalMap,mt=!!x.displacementMap,ut=!!x.emissiveMap,yt=!!x.metalnessMap,wt=!!x.roughnessMap,z=x.anisotropy>0,ee=x.clearcoat>0,$t=x.dispersion>0,N=x.retroreflectivity>0,_=x.iridescence>0,$=x.sheen>0,et=x.transmission>0,rt=z&&!!x.anisotropyMap,xt=ee&&!!x.clearcoatMap,_t=ee&&!!x.clearcoatNormalMap,at=ee&&!!x.clearcoatRoughnessMap,ct=_&&!!x.iridescenceMap,Mt=_&&!!x.iridescenceThicknessMap,Bt=$&&!!x.sheenColorMap,Tt=$&&!!x.sheenRoughnessMap,bt=!!x.specularMap,kt=!!x.specularColorMap,Wt=!!x.specularIntensityMap,jt=et&&!!x.transmissionMap,W=et&&!!x.thicknessMap,St=!!x.gradientMap,lt=!!x.alphaMap,Et=x.alphaTest>0,Pt=!!x.alphaHash,pt=!!x.extensions,Ht=Vn;x.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let Ot={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Lt,fragmentShader:It,defines:x.defines,customVertexShaderID:qt,customFragmentShaderID:j,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:G,batchingColor:G&&v._colorsTexture!==null,instancing:q,instancingColor:q&&v.instanceColor!==null,instancingMorph:q&&v.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ot,matcap:ht,envMap:J,envMapMode:J&&H.mapping,envMapCubeUVHeight:B,aoMap:F,lightMap:K,bumpMap:X,normalMap:nt,displacementMap:mt,emissiveMap:ut,normalMapObjectSpace:nt&&x.normalMapType===kf,normalMapTangentSpace:nt&&x.normalMapType===Jl,packedNormalMap:nt&&x.normalMapType===Jl&&Y_(x.normalMap.format),metalnessMap:yt,roughnessMap:wt,anisotropy:z,anisotropyMap:rt,clearcoat:ee,clearcoatMap:xt,clearcoatNormalMap:_t,clearcoatRoughnessMap:at,dispersion:$t,retroreflection:N,iridescence:_,iridescenceMap:ct,iridescenceThicknessMap:Mt,sheen:$,sheenColorMap:Bt,sheenRoughnessMap:Tt,specularMap:bt,specularColorMap:kt,specularIntensityMap:Wt,transmission:et,transmissionMap:jt,thicknessMap:W,gradientMap:St,opaque:x.transparent===!1&&x.blending===lr&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:Et,alphaHash:Pt,combine:x.combine,mapUv:ot&&g(x.map.channel),aoMapUv:F&&g(x.aoMap.channel),lightMapUv:K&&g(x.lightMap.channel),bumpMapUv:X&&g(x.bumpMap.channel),normalMapUv:nt&&g(x.normalMap.channel),displacementMapUv:mt&&g(x.displacementMap.channel),emissiveMapUv:ut&&g(x.emissiveMap.channel),metalnessMapUv:yt&&g(x.metalnessMap.channel),roughnessMapUv:wt&&g(x.roughnessMap.channel),anisotropyMapUv:rt&&g(x.anisotropyMap.channel),clearcoatMapUv:xt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:_t&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&g(x.sheenRoughnessMap.channel),specularMapUv:bt&&g(x.specularMap.channel),specularColorMapUv:kt&&g(x.specularColorMap.channel),specularIntensityMapUv:Wt&&g(x.specularIntensityMap.channel),transmissionMapUv:jt&&g(x.transmissionMap.channel),thicknessMapUv:W&&g(x.thicknessMap.channel),alphaMapUv:lt&&g(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(nt||z),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!C.attributes.uv&&(ot||lt),fog:!!y,useFog:x.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&nt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:dt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:ot&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===xe,decodeVideoTextureEmissive:ut&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===rn,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:pt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&x.extensions.multiDraw===!0||G)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function p(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)E.push(P),E.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(f(E,x),S(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function f(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function S(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function L(x){let E=m[x.type],P;if(E){let U=si[E];P=sd.clone(U.uniforms)}else P=x.uniforms;return P}function b(x,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new X_(i,E,x,s),c.push(P),h.set(E,P)),P}function A(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function w(){o.dispose()}return{getParameters:M,getProgramCacheKey:p,getUniforms:L,acquireProgram:b,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:w}}function $_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function K_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ed(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,g,M,p,f){let S=i[t];return S===void 0?(S={id:d.id,object:d,geometry:m,material:g,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:p,group:f},i[t]=S):(S.id=d.id,S.object=d,S.geometry=m,S.material=g,S.materialVariant=a(d),S.groupOrder=M,S.renderOrder=d.renderOrder,S.z=p,S.group=f),t++,S}function l(d,m,g,M,p,f,S){S.reversedDepth===!0&&(p=-p);let L=o(d,m,g,M,p,f);g.transmission>0?n.push(L):g.transparent===!0?s.push(L):e.push(L)}function c(d,m,g,M,p,f){let S=o(d,m,g,M,p,f);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):e.unshift(S)}function h(d,m){e.length>1&&e.sort(d||K_),n.length>1&&n.sort(m||Ed),s.length>1&&s.sort(m||Ed)}function u(){for(let d=t,m=i.length;d<m;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function J_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new wd,i.set(n,[a])):s>=r.length?(a=new wd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function j_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Gt};break;case"SpotLight":e={position:new k,direction:new k,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var t1=0;function e1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function n1(i){let t=new j_,e=Q_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new oe,a=new oe;function o(c){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let m=0,g=0,M=0,p=0,f=0,S=0,L=0,b=0,A=0,R=0,w=0,x=0,E=0,P=0;c.sort(e1);for(let v=0,O=c.length;v<O;v++){let y=c[v],C=y.color,D=y.intensity,I=y.distance,H=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===Wi?H=y.shadow.map.texture:H=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)h+=C.r*D,u+=C.g*D,d+=C.b*D;else if(y.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(y.sh.coefficients[B],D);P++}else if(y.isSunLight){let B=t.get(y);if(B.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let Y=y.shadow,Z=e.get(y);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=Z,n.sunShadowMap[g]=H;let ft=Y.getViewportCount();for(let dt=0;dt<ft;dt++)n.sunShadowMatrix[M+dt]=Y.getMatrix(dt),n.sunShadowCascade[M+dt]=Y._cascadeData[dt];M+=ft,g++}n.sun[m]=B,m++}else if(y.isDirectionalLight){let B=t.get(y);if(B.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let Y=y.shadow,Z=e.get(y);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=y.shadow.matrix,A++}n.directional[p]=B,p++}else if(y.isSpotLight){let B=t.get(y);B.position.setFromMatrixPosition(y.matrixWorld),B.color.copy(C).multiplyScalar(D),B.distance=I,B.coneCos=Math.cos(y.angle),B.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),B.decay=y.decay,n.spot[S]=B;let Y=y.shadow;if(y.map&&(n.spotLightMap[x]=y.map,x++,Y.updateMatrices(y),y.castShadow&&E++),n.spotLightMatrix[S]=Y.matrix,y.castShadow){let Z=e.get(y);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,n.spotShadow[S]=Z,n.spotShadowMap[S]=H,w++}S++}else if(y.isRectAreaLight){let B=t.get(y);B.color.copy(C).multiplyScalar(D),B.halfWidth.set(y.width*.5,0,0),B.halfHeight.set(0,y.height*.5,0),n.rectArea[L]=B,L++}else if(y.isPointLight){let B=t.get(y);if(B.color.copy(y.color).multiplyScalar(y.intensity),B.distance=y.distance,B.decay=y.decay,y.castShadow){let Y=y.shadow,Z=e.get(y);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,Z.shadowCameraNear=Y.camera.near,Z.shadowCameraFar=Y.camera.far,n.pointShadow[f]=Z,n.pointShadowMap[f]=H,n.pointShadowMatrix[f]=y.shadow.matrix,R++}n.point[f]=B,f++}else if(y.isHemisphereLight){let B=t.get(y);B.skyColor.copy(y.color).multiplyScalar(D),B.groundColor.copy(y.groundColor).multiplyScalar(D),n.hemi[b]=B,b++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.sunLength!==m||U.directionalLength!==p||U.pointLength!==f||U.spotLength!==S||U.rectAreaLength!==L||U.hemiLength!==b||U.numSunShadows!==g||U.numDirectionalShadows!==A||U.numPointShadows!==R||U.numSpotShadows!==w||U.numSpotMaps!==x||U.numLightProbes!==P)&&(n.sun.length=m,n.directional.length=p,n.spot.length=S,n.rectArea.length=L,n.point.length=f,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+x-E,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,U.sunLength=m,U.directionalLength=p,U.pointLength=f,U.spotLength=S,U.rectAreaLength=L,U.hemiLength=b,U.numSunShadows=g,U.numDirectionalShadows=A,U.numPointShadows=R,U.numSpotShadows=w,U.numSpotMaps=x,U.numLightProbes=P,n.version=t1++)}function l(c,h){let u=0,d=0,m=0,g=0,M=0,p=0,f=h.matrixWorldInverse;for(let S=0,L=c.length;S<L;S++){let b=c[S];if(b.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(f),u++}else if(b.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),d++}else if(b.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),g++}else if(b.isRectAreaLight){let A=n.rectArea[M];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(f),a.identity(),r.copy(b.matrixWorld),r.premultiply(f),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(f),m++}else if(b.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:n}}function Td(i){let t=new n1(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){e.push(d)}function o(d){n.push(d)}function l(d){s.push(d)}function c(){t.setup(e)}function h(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function i1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Td(i),t.set(s,[o])):r>=a.length?(o=new Td(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var s1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,a1=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],o1=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Ad=new oe,Aa=new k,Yh=new k;function l1(i,t,e){let n=new js,s=new gt,r=new gt,a=new Ie,o=new Ko,l=new Jo,c={},h=e.maxTextureSize,u={[ki]:en,[en]:ki,[rn]:rn},d=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:s1,fragmentShader:r1}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new de(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let f=this.type;this.render=function(R,w,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;this.type===xf&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=os);let E=i.getRenderTarget(),P=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),v=i.state;v.setBlending(ni),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let O=f!==this.type;O&&w.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(C=>C.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,C=R.length;y<C;y++){let D=R[y],I=D.shadow;if(I===void 0){Vt("WebGLShadowMap:",D,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let H=I.getFrameExtents();s.multiply(H),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,I.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=B,I.map===null||O===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===or){if(D.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new gn(s.x,s.y,{format:Wi,type:Xn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),I.map.texture.name=D.name+".shadowMap",I.map.depthTexture=new Di(s.x,s.y,Nn),I.map.depthTexture.name=D.name+".shadowMapDepth",I.map.depthTexture.format=jn,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Qe,I.map.depthTexture.magFilter=Qe}else D.isPointLight?(I.map=new ic(s.x),I.map.depthTexture=new Go(s.x,Wn)):(I.map=new gn(s.x,s.y),I.map.depthTexture=new Di(s.x,s.y,Wn)),I.map.depthTexture.name=D.name+".shadowMap",I.map.depthTexture.format=jn,this.type===os?(I.map.depthTexture.compareFunction=B?Ql:jl,I.map.depthTexture.minFilter=sn,I.map.depthTexture.magFilter=sn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Qe,I.map.depthTexture.magFilter=Qe);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let Y=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();D.isPointLight!==!0&&I.updateMatrices(D,x);for(let Z=0;Z<Y;Z++){let ft=I.getCamera(Z);if(D.isPointLight){let dt=I.camera,Lt=I.matrix,It=D.distance||dt.far;It!==dt.far&&(dt.far=It,dt.updateProjectionMatrix()),Aa.setFromMatrixPosition(D.matrixWorld),dt.position.copy(Aa),Yh.copy(dt.position),Yh.add(a1[Z]),dt.up.copy(o1[Z]),dt.lookAt(Yh),dt.updateMatrixWorld(),Lt.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Ad.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Ad,dt.coordinateSystem,dt.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(I.map),i.clear());let dt=I.getViewport(Z);a.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),v.viewport(a)}n=I.getFrustum(Z),b(w,x,ft,D,this.type)}I.isPointLightShadow!==!0&&this.type===or&&S(I,x),I.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(E,P,U)};function S(R,w){let x=t.update(M);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null?R.mapPass=new gn(s.x,s.y,{format:Wi,type:Xn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(w,null,x,d,M,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value.set(R.map.width,R.map.height),m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(w,null,x,m,M,null)}function L(R,w,x,E){let P=null,U=x.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(U!==void 0)P=U;else if(P=x.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let v=P.uuid,O=w.uuid,y=c[v];y===void 0&&(y={},c[v]=y);let C=y[O];C===void 0&&(C=P.clone(),y[O]=C,w.addEventListener("dispose",A)),P=C}if(P.visible=w.visible,P.wireframe=w.wireframe,E===or?P.side=w.shadowSide!==null?w.shadowSide:w.side:P.side=w.shadowSide!==null?w.shadowSide:u[w.side],P.alphaMap=w.alphaMap,P.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,P.map=w.map,P.clipShadows=w.clipShadows,P.clippingPlanes=w.clippingPlanes,P.clipIntersection=w.clipIntersection,P.displacementMap=w.displacementMap,P.displacementScale=w.displacementScale,P.displacementBias=w.displacementBias,P.wireframeLinewidth=w.wireframeLinewidth,P.linewidth=w.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let v=i.properties.get(P);v.light=x}return P}function b(R,w,x,E,P){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&P===or)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,R.matrixWorld);let O=t.update(R),y=R.material;if(Array.isArray(y)){let C=O.groups;for(let D=0,I=C.length;D<I;D++){let H=C[D],B=y[H.materialIndex];if(B&&B.visible){let Y=L(R,B,E,P);R.onBeforeShadow(i,R,w,x,O,Y,H),i.renderBufferDirect(x,null,O,Y,R,H),R.onAfterShadow(i,R,w,x,O,Y,H)}}}else if(y.visible){let C=L(R,y,E,P);R.onBeforeShadow(i,R,w,x,O,C,null),i.renderBufferDirect(x,null,O,C,R,null),R.onAfterShadow(i,R,w,x,O,C,null)}}let v=R.children;for(let O=0,y=v.length;O<y;O++)b(v[O],w,x,E,P)}function A(R){R.target.removeEventListener("dispose",A);for(let x in c){let E=c[x],P=R.target.uuid;P in E&&(E[P].dispose(),delete E[P])}}}function c1(i,t){function e(){let W=!1,St=new Ie,lt=null,Et=new Ie(0,0,0,0);return{setMask:function(Pt){lt!==Pt&&!W&&(i.colorMask(Pt,Pt,Pt,Pt),lt=Pt)},setLocked:function(Pt){W=Pt},setClear:function(Pt,pt,Ht,Ot,we){we===!0&&(Pt*=Ot,pt*=Ot,Ht*=Ot),St.set(Pt,pt,Ht,Ot),Et.equals(St)===!1&&(i.clearColor(Pt,pt,Ht,Ot),Et.copy(St))},reset:function(){W=!1,lt=null,Et.set(-1,0,0,0)}}}function n(){let W=!1,St=!1,lt=null,Et=null,Pt=null;return{setReversed:function(pt){if(St!==pt){let Ht=t.get("EXT_clip_control");pt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),St=pt;let Ot=Pt;Pt=null,this.setClear(Ot)}},getReversed:function(){return St},setTest:function(pt){pt?st(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(pt){lt!==pt&&!W&&(i.depthMask(pt),lt=pt)},setFunc:function(pt){if(St&&(pt=Jf[pt]),Et!==pt){switch(pt){case Ao:i.depthFunc(i.NEVER);break;case Ro:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case Io:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Lo:i.depthFunc(i.GREATER);break;case No:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=pt}},setLocked:function(pt){W=pt},setClear:function(pt){Pt!==pt&&(Pt=pt,St&&(pt=1-pt),i.clearDepth(pt))},reset:function(){W=!1,lt=null,Et=null,Pt=null,St=!1}}}function s(){let W=!1,St=null,lt=null,Et=null,Pt=null,pt=null,Ht=null,Ot=null,we=null;return{setTest:function(me){W||(me?st(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(me){St!==me&&!W&&(i.stencilMask(me),St=me)},setFunc:function(me,Fn,qn){(lt!==me||Et!==Fn||Pt!==qn)&&(i.stencilFunc(me,Fn,qn),lt=me,Et=Fn,Pt=qn)},setOp:function(me,Fn,qn){(pt!==me||Ht!==Fn||Ot!==qn)&&(i.stencilOp(me,Fn,qn),pt=me,Ht=Fn,Ot=qn)},setLocked:function(me){W=me},setClear:function(me){we!==me&&(i.clearStencil(me),we=me)},reset:function(){W=!1,St=null,lt=null,Et=null,Pt=null,pt=null,Ht=null,Ot=null,we=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d={},m=new WeakMap,g=[],M=null,p=!1,f=null,S=null,L=null,b=null,A=null,R=null,w=null,x=new Gt(0,0,0),E=0,P=!1,U=null,v=null,O=null,y=null,C=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,H=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),I=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),I=H>=2);let Y=null,Z={},ft=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),Lt=new Ie().fromArray(ft),It=new Ie().fromArray(dt);function qt(W,St,lt,Et){let Pt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(W,pt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<lt;Ht++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(St+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return pt}let j={};j[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(Gs),X(!1),nt(uh),st(i.CULL_FACE),F(ni);function st(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function vt(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function q(W,St){return d[W]!==St?(i.bindFramebuffer(W,St),d[W]=St,W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=St),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=St),!0):!1}function G(W,St){let lt=g,Et=!1;if(W){lt=m.get(St),lt===void 0&&(lt=[],m.set(St,lt));let Pt=W.textures;if(lt.length!==Pt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Ht=Pt.length;pt<Ht;pt++)lt[pt]=i.COLOR_ATTACHMENT0+pt;lt.length=Pt.length,Et=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(lt)}function ot(W){return M!==W?(i.useProgram(W),M=W,!0):!1}let ht={[ls]:i.FUNC_ADD,[vf]:i.FUNC_SUBTRACT,[yf]:i.FUNC_REVERSE_SUBTRACT};ht[Mf]=i.MIN,ht[bf]=i.MAX;let J={[Sf]:i.ZERO,[Ef]:i.ONE,[wf]:i.SRC_COLOR,[ph]:i.SRC_ALPHA,[Pf]:i.SRC_ALPHA_SATURATE,[Cf]:i.DST_COLOR,[Af]:i.DST_ALPHA,[Tf]:i.ONE_MINUS_SRC_COLOR,[mh]:i.ONE_MINUS_SRC_ALPHA,[If]:i.ONE_MINUS_DST_COLOR,[Rf]:i.ONE_MINUS_DST_ALPHA,[Lf]:i.CONSTANT_COLOR,[Nf]:i.ONE_MINUS_CONSTANT_COLOR,[Df]:i.CONSTANT_ALPHA,[Uf]:i.ONE_MINUS_CONSTANT_ALPHA};function F(W,St,lt,Et,Pt,pt,Ht,Ot,we,me){if(W===ni){p===!0&&(vt(i.BLEND),p=!1);return}if(p===!1&&(st(i.BLEND),p=!0),W!==_f){if(W!==f||me!==P){if((S!==ls||A!==ls)&&(i.blendEquation(i.FUNC_ADD),S=ls,A=ls),me)switch(W){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cr:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",W);break}else switch(W){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",W);break}L=null,b=null,R=null,w=null,x.set(0,0,0),E=0,f=W,P=me}return}Pt=Pt||St,pt=pt||lt,Ht=Ht||Et,(St!==S||Pt!==A)&&(i.blendEquationSeparate(ht[St],ht[Pt]),S=St,A=Pt),(lt!==L||Et!==b||pt!==R||Ht!==w)&&(i.blendFuncSeparate(J[lt],J[Et],J[pt],J[Ht]),L=lt,b=Et,R=pt,w=Ht),(Ot.equals(x)===!1||we!==E)&&(i.blendColor(Ot.r,Ot.g,Ot.b,we),x.copy(Ot),E=we),f=W,P=!1}function K(W,St){W.side===rn?vt(i.CULL_FACE):st(i.CULL_FACE);let lt=W.side===en;St&&(lt=!lt),X(lt),W.blending===lr&&W.transparent===!1?F(ni):F(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let Et=W.stencilWrite;o.setTest(Et),Et&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ut(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(W){U!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),U=W)}function nt(W){W!==mf?(st(i.CULL_FACE),W!==v&&(W===uh?i.cullFace(i.BACK):W===gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),v=W}function mt(W){W!==O&&(I&&i.lineWidth(W),O=W)}function ut(W,St,lt){W?(st(i.POLYGON_OFFSET_FILL),(y!==St||C!==lt)&&(y=St,C=lt,a.getReversed()&&(St=-St),i.polygonOffset(St,lt))):vt(i.POLYGON_OFFSET_FILL)}function yt(W){W?st(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function wt(W){W===void 0&&(W=i.TEXTURE0+D-1),Y!==W&&(i.activeTexture(W),Y=W)}function z(W,St,lt){lt===void 0&&(Y===null?lt=i.TEXTURE0+D-1:lt=Y);let Et=Z[lt];Et===void 0&&(Et={type:void 0,texture:void 0},Z[lt]=Et),(Et.type!==W||Et.texture!==St)&&(Y!==lt&&(i.activeTexture(lt),Y=lt),i.bindTexture(W,St||j[W]),Et.type=W,Et.texture=St)}function ee(){let W=Z[Y];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function $t(){try{i.compressedTexImage2D(...arguments)}catch(W){Yt("WebGLState:",W)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(W){Yt("WebGLState:",W)}}function _(){try{i.texSubImage2D(...arguments)}catch(W){Yt("WebGLState:",W)}}function $(){try{i.texSubImage3D(...arguments)}catch(W){Yt("WebGLState:",W)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(W){Yt("WebGLState:",W)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(W){Yt("WebGLState:",W)}}function xt(){try{i.texStorage2D(...arguments)}catch(W){Yt("WebGLState:",W)}}function _t(){try{i.texStorage3D(...arguments)}catch(W){Yt("WebGLState:",W)}}function at(){try{i.texImage2D(...arguments)}catch(W){Yt("WebGLState:",W)}}function ct(){try{i.texImage3D(...arguments)}catch(W){Yt("WebGLState:",W)}}function Mt(W){return u[W]!==void 0?u[W]:i.getParameter(W)}function Bt(W,St){u[W]!==St&&(i.pixelStorei(W,St),u[W]=St)}function Tt(W){Lt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Lt.copy(W))}function bt(W){It.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),It.copy(W))}function kt(W,St){let lt=c.get(St);lt===void 0&&(lt=new WeakMap,c.set(St,lt));let Et=lt.get(W);Et===void 0&&(Et=i.getUniformBlockIndex(St,W.name),lt.set(W,Et))}function Wt(W,St){let Et=c.get(St).get(W);l.get(St)!==Et&&(i.uniformBlockBinding(St,Et,W.__bindingPointIndex),l.set(St,Et))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,Z={},d={},m=new WeakMap,g=[],M=null,p=!1,f=null,S=null,L=null,b=null,A=null,R=null,w=null,x=new Gt(0,0,0),E=0,P=!1,U=null,v=null,O=null,y=null,C=null,Lt.set(0,0,i.canvas.width,i.canvas.height),It.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:vt,bindFramebuffer:q,drawBuffers:G,useProgram:ot,setBlending:F,setMaterial:K,setFlipSided:X,setCullFace:nt,setLineWidth:mt,setPolygonOffset:ut,setScissorTest:yt,activeTexture:wt,bindTexture:z,unbindTexture:ee,compressedTexImage2D:$t,compressedTexImage3D:N,texImage2D:at,texImage3D:ct,pixelStorei:Bt,getParameter:Mt,updateUBOMapping:kt,uniformBlockBinding:Wt,texStorage2D:xt,texStorage3D:_t,texSubImage2D:_,texSubImage3D:$,compressedTexSubImage2D:et,compressedTexSubImage3D:rt,scissor:Tt,viewport:bt,reset:jt}}function h1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,u=new Set,d,m=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(N,_){return g?new OffscreenCanvas(N,_):Xs("canvas")}function p(N,_,$){let et=1,rt=$t(N);if((rt.width>$||rt.height>$)&&(et=$/Math.max(rt.width,rt.height)),et<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let xt=Math.floor(et*rt.width),_t=Math.floor(et*rt.height);d===void 0&&(d=M(xt,_t));let at=_?M(xt,_t):d;return at.width=xt,at.height=_t,at.getContext("2d").drawImage(N,0,0,xt,_t),Vt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+xt+"x"+_t+")."),at}else return"data"in N&&Vt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),N;return N}function f(N){return N.generateMipmaps}function S(N){i.generateMipmap(N)}function L(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(N,_,$,et,rt,xt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _t;et&&(_t=t.get("EXT_texture_norm16"),_t||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=_;if(_===i.RED&&($===i.FLOAT&&(at=i.R32F),$===i.HALF_FLOAT&&(at=i.R16F),$===i.UNSIGNED_BYTE&&(at=i.R8),$===i.UNSIGNED_SHORT&&_t&&(at=_t.R16_EXT),$===i.SHORT&&_t&&(at=_t.R16_SNORM_EXT)),_===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.R8UI),$===i.UNSIGNED_SHORT&&(at=i.R16UI),$===i.UNSIGNED_INT&&(at=i.R32UI),$===i.BYTE&&(at=i.R8I),$===i.SHORT&&(at=i.R16I),$===i.INT&&(at=i.R32I)),_===i.RG&&($===i.FLOAT&&(at=i.RG32F),$===i.HALF_FLOAT&&(at=i.RG16F),$===i.UNSIGNED_BYTE&&(at=i.RG8),$===i.UNSIGNED_SHORT&&_t&&(at=_t.RG16_EXT),$===i.SHORT&&_t&&(at=_t.RG16_SNORM_EXT)),_===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.RG8UI),$===i.UNSIGNED_SHORT&&(at=i.RG16UI),$===i.UNSIGNED_INT&&(at=i.RG32UI),$===i.BYTE&&(at=i.RG8I),$===i.SHORT&&(at=i.RG16I),$===i.INT&&(at=i.RG32I)),_===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.RGB8UI),$===i.UNSIGNED_SHORT&&(at=i.RGB16UI),$===i.UNSIGNED_INT&&(at=i.RGB32UI),$===i.BYTE&&(at=i.RGB8I),$===i.SHORT&&(at=i.RGB16I),$===i.INT&&(at=i.RGB32I)),_===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),$===i.UNSIGNED_INT&&(at=i.RGBA32UI),$===i.BYTE&&(at=i.RGBA8I),$===i.SHORT&&(at=i.RGBA16I),$===i.INT&&(at=i.RGBA32I)),_===i.RGB&&($===i.UNSIGNED_SHORT&&_t&&(at=_t.RGB16_EXT),$===i.SHORT&&_t&&(at=_t.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),_===i.RGBA){let ct=xt?Hr:ae.getTransfer(rt);$===i.FLOAT&&(at=i.RGBA32F),$===i.HALF_FLOAT&&(at=i.RGBA16F),$===i.UNSIGNED_BYTE&&(at=ct===xe?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&_t&&(at=_t.RGBA16_EXT),$===i.SHORT&&_t&&(at=_t.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function A(N,_){let $;return N?_===null||_===Wn||_===ur?$=i.DEPTH24_STENCIL8:_===Nn?$=i.DEPTH32F_STENCIL8:_===hr&&($=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Wn||_===ur?$=i.DEPTH_COMPONENT24:_===Nn?$=i.DEPTH_COMPONENT32F:_===hr&&($=i.DEPTH_COMPONENT16),$}function R(N,_){return f(N)===!0||N.isFramebufferTexture&&N.minFilter!==Qe&&N.minFilter!==sn?Math.log2(Math.max(_.width,_.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?_.mipmaps.length:1}function w(N){let _=N.target;_.removeEventListener("dispose",w),E(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&u.delete(_)}function x(N){let _=N.target;_.removeEventListener("dispose",x),U(_)}function E(N){let _=n.get(N);if(_.__webglInit===void 0)return;let $=N.source,et=m.get($);if(et){let rt=et[_.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&P(N),Object.keys(et).length===0&&m.delete($)}n.remove(N)}function P(N){let _=n.get(N);i.deleteTexture(_.__webglTexture);let $=N.source,et=m.get($);delete et[_.__cacheKey],a.memory.textures--}function U(N){let _=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(_.__webglFramebuffer[et]))for(let rt=0;rt<_.__webglFramebuffer[et].length;rt++)i.deleteFramebuffer(_.__webglFramebuffer[et][rt]);else i.deleteFramebuffer(_.__webglFramebuffer[et]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[et])}else{if(Array.isArray(_.__webglFramebuffer))for(let et=0;et<_.__webglFramebuffer.length;et++)i.deleteFramebuffer(_.__webglFramebuffer[et]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let et=0;et<_.__webglColorRenderbuffer.length;et++)_.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[et]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let $=N.textures;for(let et=0,rt=$.length;et<rt;et++){let xt=n.get($[et]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove($[et])}n.remove(N)}let v=0;function O(){v=0}function y(){return v}function C(N){v=N}function D(){let N=v;return N>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),v+=1,N}function I(N){let _=[];return _.push(N.wrapS),_.push(N.wrapT),_.push(N.wrapR||0),_.push(N.magFilter),_.push(N.minFilter),_.push(N.anisotropy),_.push(N.internalFormat),_.push(N.format),_.push(N.type),_.push(N.generateMipmaps),_.push(N.premultiplyAlpha),_.push(N.flipY),_.push(N.unpackAlignment),_.push(N.colorSpace),_.join()}function H(N,_){let $=n.get(N);if(N.isVideoTexture&&z(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){let et=N.image;if(et===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{vt($,N,_);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+_)}function B(N,_){let $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){vt($,N,_);return}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+_)}function Y(N,_){let $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){vt($,N,_);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+_)}function Z(N,_){let $=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&$.__version!==N.version){q($,N,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+_)}let ft={[Vs]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},dt={[Qe]:i.NEAREST,[Bf]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[dl]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Lt={[Gf]:i.NEVER,[Yf]:i.ALWAYS,[Vf]:i.LESS,[jl]:i.LEQUAL,[Wf]:i.EQUAL,[Ql]:i.GEQUAL,[Xf]:i.GREATER,[qf]:i.NOTEQUAL};function It(N,_){if(_.type===Nn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===sn||_.magFilter===dl||_.magFilter===va||_.magFilter===Gi||_.minFilter===sn||_.minFilter===dl||_.minFilter===va||_.minFilter===Gi)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,ft[_.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,ft[_.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,ft[_.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,dt[_.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,dt[_.minFilter]),_.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Lt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Qe||_.minFilter!==va&&_.minFilter!==Gi||_.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function qt(N,_){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,_.addEventListener("dispose",w));let et=_.source,rt=m.get(et);rt===void 0&&(rt={},m.set(et,rt));let xt=I(_);if(xt!==N.__cacheKey){rt[xt]===void 0&&(rt[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),rt[xt].usedTimes++;let _t=rt[N.__cacheKey];_t!==void 0&&(rt[N.__cacheKey].usedTimes--,_t.usedTimes===0&&P(_)),N.__cacheKey=xt,N.__webglTexture=rt[xt].texture}return $}function j(N,_,$){return Math.floor(Math.floor(N/$)/_)}function st(N,_,$,et){let xt=N.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,$,et,_.data);else{xt.sort((Bt,Tt)=>Bt.start-Tt.start);let _t=0;for(let Bt=1;Bt<xt.length;Bt++){let Tt=xt[_t],bt=xt[Bt],kt=Tt.start+Tt.count,Wt=j(bt.start,_.width,4),jt=j(Tt.start,_.width,4);bt.start<=kt+1&&Wt===jt&&j(bt.start+bt.count-1,_.width,4)===Wt?Tt.count=Math.max(Tt.count,bt.start+bt.count-Tt.start):(++_t,xt[_t]=bt)}xt.length=_t+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Bt=0,Tt=xt.length;Bt<Tt;Bt++){let bt=xt[Bt],kt=Math.floor(bt.start/4),Wt=Math.ceil(bt.count/4),jt=kt%_.width,W=Math.floor(kt/_.width),St=Wt,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),e.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,jt,W,St,lt,$,et,_.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function vt(N,_,$){let et=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(et=i.TEXTURE_3D);let rt=qt(N,_),xt=_.source;e.bindTexture(et,N.__webglTexture,i.TEXTURE0+$);let _t=n.get(xt);if(xt.version!==_t.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let lt=ae.getPrimaries(ae.workingColorSpace),Et=_.colorSpace===_i?null:ae.getPrimaries(_.colorSpace),Pt=_.colorSpace===_i||lt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let ct=p(_.image,!1,s.maxTextureSize);ct=ee(_,ct);let Mt=r.convert(_.format,_.colorSpace),Bt=r.convert(_.type),Tt=b(_.internalFormat,Mt,Bt,_.normalized,_.colorSpace,_.isVideoTexture);It(et,_);let bt,kt=_.mipmaps,Wt=_.isVideoTexture!==!0,jt=_t.__version===void 0||rt===!0,W=xt.dataReady,St=R(_,ct);if(_.isDepthTexture)Tt=A(_.format===Vi,_.type),jt&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Tt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Tt,ct.width,ct.height,0,Mt,Bt,null));else if(_.isDataTexture)if(kt.length>0){Wt&&jt&&e.texStorage2D(i.TEXTURE_2D,St,Tt,kt[0].width,kt[0].height);for(let lt=0,Et=kt.length;lt<Et;lt++)bt=kt[lt],Wt?W&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,bt.width,bt.height,Mt,Bt,bt.data):e.texImage2D(i.TEXTURE_2D,lt,Tt,bt.width,bt.height,0,Mt,Bt,bt.data);_.generateMipmaps=!1}else Wt?(jt&&e.texStorage2D(i.TEXTURE_2D,St,Tt,ct.width,ct.height),W&&st(_,ct,Mt,Bt)):e.texImage2D(i.TEXTURE_2D,0,Tt,ct.width,ct.height,0,Mt,Bt,ct.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Wt&&jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Tt,kt[0].width,kt[0].height,ct.depth);for(let lt=0,Et=kt.length;lt<Et;lt++)if(bt=kt[lt],_.format!==Dn)if(Mt!==null)if(Wt){if(W)if(_.layerUpdates.size>0){let Pt=Fh(bt.width,bt.height,_.format,_.type);for(let pt of _.layerUpdates){let Ht=bt.data.subarray(pt*Pt/bt.data.BYTES_PER_ELEMENT,(pt+1)*Pt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,pt,bt.width,bt.height,1,Mt,Ht)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,bt.width,bt.height,ct.depth,Mt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,Tt,bt.width,bt.height,ct.depth,0,bt.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,bt.width,bt.height,ct.depth,Mt,Bt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,Tt,bt.width,bt.height,ct.depth,0,Mt,Bt,bt.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Wt&&jt&&e.texStorage2D(i.TEXTURE_2D,St,Tt,kt[0].width,kt[0].height);for(let lt=0,Et=kt.length;lt<Et;lt++)bt=kt[lt],_.format!==Dn?Mt!==null?Wt?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,bt.width,bt.height,Mt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,Tt,bt.width,bt.height,0,bt.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?W&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,bt.width,bt.height,Mt,Bt,bt.data):e.texImage2D(i.TEXTURE_2D,lt,Tt,bt.width,bt.height,0,Mt,Bt,bt.data)}else if(_.isDataArrayTexture)if(Wt){if(jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Tt,ct.width,ct.height,ct.depth),W)if(_.layerUpdates.size>0){let lt=Fh(ct.width,ct.height,_.format,_.type);for(let Et of _.layerUpdates){let Pt=ct.data.subarray(Et*lt/ct.data.BYTES_PER_ELEMENT,(Et+1)*lt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Et,ct.width,ct.height,1,Mt,Bt,Pt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Mt,Bt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,ct.width,ct.height,ct.depth,0,Mt,Bt,ct.data);else if(_.isData3DTexture)Wt?(jt&&e.texStorage3D(i.TEXTURE_3D,St,Tt,ct.width,ct.height,ct.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Mt,Bt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,ct.width,ct.height,ct.depth,0,Mt,Bt,ct.data);else if(_.isFramebufferTexture){if(jt)if(Wt)e.texStorage2D(i.TEXTURE_2D,St,Tt,ct.width,ct.height);else{let lt=ct.width,Et=ct.height;for(let Pt=0;Pt<St;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,Tt,lt,Et,0,Mt,Bt,null),lt>>=1,Et>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let lt=i.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),ct.parentNode!==lt){lt.appendChild(ct),u.add(_),lt.onpaint=Et=>{let Pt=Et.changedElements;for(let pt of u)Pt.includes(pt.image)&&(pt.needsUpdate=!0)},lt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ct);else{let Pt=i.RGBA,pt=i.RGBA,Ht=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Pt,pt,Ht,ct)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(kt.length>0){if(Wt&&jt){let lt=$t(kt[0]);e.texStorage2D(i.TEXTURE_2D,St,Tt,lt.width,lt.height)}for(let lt=0,Et=kt.length;lt<Et;lt++)bt=kt[lt],Wt?W&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Mt,Bt,bt):e.texImage2D(i.TEXTURE_2D,lt,Tt,Mt,Bt,bt);_.generateMipmaps=!1}else if(Wt){if(jt){let lt=$t(ct);e.texStorage2D(i.TEXTURE_2D,St,Tt,lt.width,lt.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Bt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Tt,Mt,Bt,ct);f(_)&&S(et),_t.__version=xt.version,_.onUpdate&&_.onUpdate(_)}N.__version=_.version}function q(N,_,$){if(_.image.length!==6)return;let et=qt(N,_),rt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+$);let xt=n.get(rt);if(rt.version!==xt.__version||et===!0){e.activeTexture(i.TEXTURE0+$);let _t=ae.getPrimaries(ae.workingColorSpace),at=_.colorSpace===_i?null:ae.getPrimaries(_.colorSpace),ct=_.colorSpace===_i||_t===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Mt=_.isCompressedTexture||_.image[0].isCompressedTexture,Bt=_.image[0]&&_.image[0].isDataTexture,Tt=[];for(let pt=0;pt<6;pt++)!Mt&&!Bt?Tt[pt]=p(_.image[pt],!0,s.maxCubemapSize):Tt[pt]=Bt?_.image[pt].image:_.image[pt],Tt[pt]=ee(_,Tt[pt]);let bt=Tt[0],kt=r.convert(_.format,_.colorSpace),Wt=r.convert(_.type),jt=b(_.internalFormat,kt,Wt,_.normalized,_.colorSpace),W=_.isVideoTexture!==!0,St=xt.__version===void 0||et===!0,lt=rt.dataReady,Et=R(_,bt);It(i.TEXTURE_CUBE_MAP,_);let Pt;if(Mt){W&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,jt,bt.width,bt.height);for(let pt=0;pt<6;pt++){Pt=Tt[pt].mipmaps;for(let Ht=0;Ht<Pt.length;Ht++){let Ot=Pt[Ht];_.format!==Dn?kt!==null?W?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,0,0,Ot.width,Ot.height,kt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,jt,Ot.width,Ot.height,0,Ot.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,0,0,Ot.width,Ot.height,kt,Wt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,jt,Ot.width,Ot.height,0,kt,Wt,Ot.data)}}}else{if(Pt=_.mipmaps,W&&St){Pt.length>0&&Et++;let pt=$t(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,jt,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(Bt){W?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Tt[pt].width,Tt[pt].height,kt,Wt,Tt[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,jt,Tt[pt].width,Tt[pt].height,0,kt,Wt,Tt[pt].data);for(let Ht=0;Ht<Pt.length;Ht++){let we=Pt[Ht].image[pt].image;W?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,0,0,we.width,we.height,kt,Wt,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,jt,we.width,we.height,0,kt,Wt,we.data)}}else{W?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,kt,Wt,Tt[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,jt,kt,Wt,Tt[pt]);for(let Ht=0;Ht<Pt.length;Ht++){let Ot=Pt[Ht];W?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,0,0,kt,Wt,Ot.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,jt,kt,Wt,Ot.image[pt])}}}f(_)&&S(i.TEXTURE_CUBE_MAP),xt.__version=rt.version,_.onUpdate&&_.onUpdate(_)}N.__version=_.version}function G(N,_,$,et,rt,xt){let _t=r.convert($.format,$.colorSpace),at=r.convert($.type),ct=b($.internalFormat,_t,at,$.normalized,$.colorSpace),Mt=n.get(_),Bt=n.get($);if(Bt.__renderTarget=_,!Mt.__hasExternalTextures){let Tt=Math.max(1,_.width>>xt),bt=Math.max(1,_.height>>xt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,xt,ct,Tt,bt,_.depth,0,_t,at,null):e.texImage2D(rt,xt,ct,Tt,bt,0,_t,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),wt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,rt,Bt.__webglTexture,0,yt(_)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,rt,Bt.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(N,_,$){if(i.bindRenderbuffer(i.RENDERBUFFER,N),_.depthBuffer){let et=_.depthTexture,rt=et&&et.isDepthTexture?et.type:null,xt=A(_.stencilBuffer,rt),_t=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(_),xt,_.width,_.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(_),xt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,xt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,N)}else{let et=_.textures;for(let rt=0;rt<et.length;rt++){let xt=et[rt],_t=r.convert(xt.format,xt.colorSpace),at=r.convert(xt.type),ct=b(xt.internalFormat,_t,at,xt.normalized,xt.colorSpace);wt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(_),ct,_.width,_.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(_),ct,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ct,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(N,_,$){let et=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(_.depthTexture);if(rt.__renderTarget=_,(!rt.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),et){if(rt.__webglInit===void 0&&(rt.__webglInit=!0,_.depthTexture.addEventListener("dispose",w)),rt.__webglTexture===void 0){rt.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),It(i.TEXTURE_CUBE_MAP,_.depthTexture);let Mt=r.convert(_.depthTexture.format),Bt=r.convert(_.depthTexture.type),Tt;_.depthTexture.format===jn?Tt=i.DEPTH_COMPONENT24:_.depthTexture.format===Vi&&(Tt=i.DEPTH24_STENCIL8);for(let bt=0;bt<6;bt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Tt,_.width,_.height,0,Mt,Bt,null)}}else H(_.depthTexture,0);let xt=rt.__webglTexture,_t=yt(_),at=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,ct=_.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===jn)wt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,at,xt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,ct,at,xt,0);else if(_.depthTexture.format===Vi)wt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,at,xt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,ct,at,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function J(N){let _=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==N.depthTexture){let et=N.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),et){let rt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,et.removeEventListener("dispose",rt)};et.addEventListener("dispose",rt),_.__depthDisposeCallback=rt}_.__boundDepthTexture=et}if(N.depthTexture&&!_.__autoAllocateDepthBuffer)if($)for(let et=0;et<6;et++)ht(_.__webglFramebuffer[et],N,et);else{let et=N.texture.mipmaps;et&&et.length>0?ht(_.__webglFramebuffer[0],N,0):ht(_.__webglFramebuffer,N,0)}else if($){_.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[et]),_.__webglDepthbuffer[et]===void 0)_.__webglDepthbuffer[et]=i.createRenderbuffer(),ot(_.__webglDepthbuffer[et],N,!1);else{let rt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=_.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,xt)}}else{let et=N.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ot(_.__webglDepthbuffer,N,!1);else{let rt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,xt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function F(N,_,$){let et=n.get(N);_!==void 0&&G(et.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&J(N)}function K(N){let _=N.texture,$=n.get(N),et=n.get(_);N.addEventListener("dispose",x);let rt=N.textures,xt=N.isWebGLCubeRenderTarget===!0,_t=rt.length>1;if(_t||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=_.version,a.memory.textures++),xt){$.__webglFramebuffer=[];for(let at=0;at<6;at++)if(_.mipmaps&&_.mipmaps.length>0){$.__webglFramebuffer[at]=[];for(let ct=0;ct<_.mipmaps.length;ct++)$.__webglFramebuffer[at][ct]=i.createFramebuffer()}else $.__webglFramebuffer[at]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){$.__webglFramebuffer=[];for(let at=0;at<_.mipmaps.length;at++)$.__webglFramebuffer[at]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(_t)for(let at=0,ct=rt.length;at<ct;at++){let Mt=n.get(rt[at]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&wt(N)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let at=0;at<rt.length;at++){let ct=rt[at];$.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[at]);let Mt=r.convert(ct.format,ct.colorSpace),Bt=r.convert(ct.type),Tt=b(ct.internalFormat,Mt,Bt,ct.normalized,ct.colorSpace,N.isXRRenderTarget===!0),bt=yt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Tt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,$.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ot($.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),It(i.TEXTURE_CUBE_MAP,_);for(let at=0;at<6;at++)if(_.mipmaps&&_.mipmaps.length>0)for(let ct=0;ct<_.mipmaps.length;ct++)G($.__webglFramebuffer[at][ct],N,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ct);else G($.__webglFramebuffer[at],N,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);f(_)&&S(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let at=0,ct=rt.length;at<ct;at++){let Mt=rt[at],Bt=n.get(Mt),Tt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Tt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,Bt.__webglTexture),It(Tt,Mt),G($.__webglFramebuffer,N,Mt,i.COLOR_ATTACHMENT0+at,Tt,0),f(Mt)&&S(Tt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(at=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,et.__webglTexture),It(at,_),_.mipmaps&&_.mipmaps.length>0)for(let ct=0;ct<_.mipmaps.length;ct++)G($.__webglFramebuffer[ct],N,_,i.COLOR_ATTACHMENT0,at,ct);else G($.__webglFramebuffer,N,_,i.COLOR_ATTACHMENT0,at,0);f(_)&&S(at),e.unbindTexture()}N.depthBuffer&&J(N)}function X(N){let _=N.textures;for(let $=0,et=_.length;$<et;$++){let rt=_[$];if(f(rt)){let xt=L(N),_t=n.get(rt).__webglTexture;e.bindTexture(xt,_t),S(xt),e.unbindTexture()}}}let nt=[],mt=[];function ut(N){if(N.samples>0){if(wt(N)===!1){let _=N.textures,$=N.width,et=N.height,rt=i.COLOR_BUFFER_BIT,xt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(N),at=_.length>1;if(at)for(let Mt=0;Mt<_.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);let ct=N.texture.mipmaps;ct&&ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Mt=0;Mt<_.length;Mt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Mt]);let Bt=n.get(_[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,$,et,0,0,$,et,rt,i.NEAREST),l===!0&&(nt.length=0,mt.length=0,nt.push(i.COLOR_ATTACHMENT0+Mt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(nt.push(xt),mt.push(xt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,mt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Mt=0;Mt<_.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Mt]);let Bt=n.get(_[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let _=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function yt(N){return Math.min(s.maxSamples,N.samples)}function wt(N){let _=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function z(N){let _=a.render.frame;h.get(N)!==_&&(h.set(N,_),N.update())}function ee(N,_){let $=N.colorSpace,et=N.format,rt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==kr&&$!==_i&&(ae.getTransfer($)===xe?(et!==Dn||rt!==Mn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",$)),_}function $t(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=O,this.getTextureUnits=y,this.setTextureUnits=C,this.setTexture2D=H,this.setTexture2DArray=B,this.setTexture3D=Y,this.setTextureCube=Z,this.rebindTextures=F,this.setupRenderTarget=K,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=G,this.useMultisampledRTT=wt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function u1(i,t){function e(n,s=_i){let r,a=ae.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eh)return i.BYTE;if(n===wh)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===Rh)return i.ALPHA;if(n===Ch)return i.RGB;if(n===Dn)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===xl)return i.RED;if(n===_l)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===ya||n===Ma||n===ba||n===Sa)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ml||n===bl||n===Sl||n===El)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Ea||n===Il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===Tl)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rl)return r.COMPRESSED_R11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return r.COMPRESSED_RG11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pl||n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===ql||n===Yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===$l||n===wa||n===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var f1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d1=`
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

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:f1,fragmentShader:d1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,M=typeof XRWebGLBinding<"u",p=new eu,f={},S=e.getContextAttributes(),L=null,b=null,A=[],R=[],w=new gt,x=null,E=null,P=new je;P.viewport=new Ie;let U=new je;U.viewport=new Ie;let v=[P,U],O=new cl,y=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=A[j];return st===void 0&&(st=new Zs,A[j]=st),st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=A[j];return st===void 0&&(st=new Zs,A[j]=st),st.getGripSpace()},this.getHand=function(j){let st=A[j];return st===void 0&&(st=new Zs,A[j]=st),st.getHandSpace()};function D(j){let st=R.indexOf(j.inputSource);if(st===-1)return;let vt=A[st];vt!==void 0&&(vt.update(j.inputSource,j.frame,c||a),vt.dispatchEvent({type:j.type,data:j.inputSource}))}function I(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",H);for(let j=0;j<A.length;j++){let st=R[j];st!==null&&(R[j]=null,A[j].disconnect(st))}y=null,C=null,p.reset();for(let j in f)delete f[j];if(t.setRenderTarget(L),m=null,d=null,u=null,s=null,b=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(w.width,w.height,!1),E!==null){let j=E.camera;j.fov=E.fov,j.zoom=E.zoom,j.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",I),s.addEventListener("inputsourceschange",H),S.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(w),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,q=null,G=null;S.depth&&(G=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=S.stencil?Vi:jn,q=S.stencil?ur:Wn);let ot={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new gn(d.textureWidth,d.textureHeight,{format:Dn,type:Mn,depthTexture:new Di(d.textureWidth,d.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new gn(m.framebufferWidth,m.framebufferHeight,{format:Dn,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(j){for(let st=0;st<j.removed.length;st++){let vt=j.removed[st],q=R.indexOf(vt);q>=0&&(R[q]=null,A[q].disconnect(vt))}for(let st=0;st<j.added.length;st++){let vt=j.added[st],q=R.indexOf(vt);if(q===-1){for(let ot=0;ot<A.length;ot++)if(ot>=R.length){R.push(vt),q=ot;break}else if(R[ot]===null){R[ot]=vt,q=ot;break}if(q===-1)break}let G=A[q];G&&G.connect(vt)}}let B=new k,Y=new k;function Z(j,st,vt){B.setFromMatrixPosition(st.matrixWorld),Y.setFromMatrixPosition(vt.matrixWorld);let q=B.distanceTo(Y),G=st.projectionMatrix.elements,ot=vt.projectionMatrix.elements,ht=G[14]/(G[10]-1),J=G[14]/(G[10]+1),F=(G[9]+1)/G[5],K=(G[9]-1)/G[5],X=(G[8]-1)/G[0],nt=(ot[8]+1)/ot[0],mt=ht*X,ut=ht*nt,yt=q/(-X+nt),wt=yt*-X;if(st.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(wt),j.translateZ(yt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),G[10]===-1)j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let z=ht+yt,ee=J+yt,$t=mt-wt,N=ut+(q-wt),_=F*J/ee*z,$=K*J/ee*z;j.projectionMatrix.makePerspective($t,N,_,$,z,ee),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ft(j,st){st===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let st=j.near,vt=j.far;p.texture!==null&&(p.depthNear>0&&(st=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),O.near=U.near=P.near=st,O.far=U.far=P.far=vt,(y!==O.near||C!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),y=O.near,C=O.far),O.layers.mask=j.layers.mask|6,P.layers.mask=O.layers.mask&-5,U.layers.mask=O.layers.mask&-3;let q=j.parent,G=O.cameras;ft(O,q);for(let ot=0;ot<G.length;ot++)ft(G[ot],q);G.length===2?Z(O,P,U):O.projectionMatrix.copy(P.projectionMatrix),E===null&&j.isPerspectiveCamera&&(E={camera:j,fov:j.fov,zoom:j.zoom}),dt(j,O,q)};function dt(j,st,vt){vt===null?j.matrix.copy(st.matrixWorld):(j.matrix.copy(vt.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Vr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(j){return f[j]};let Lt=null;function It(j,st){if(h=st.getViewerPose(c||a),g=st,h!==null){let vt=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let q=!1;vt.length!==O.cameras.length&&(O.cameras.length=0,q=!0);for(let J=0;J<vt.length;J++){let F=vt[J],K=null;if(m!==null)K=m.getViewport(F);else{let nt=u.getViewSubImage(d,F);K=nt.viewport,J===0&&(t.setRenderTargetTextures(b,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(b))}let X=v[J];X===void 0&&(X=new je,X.layers.enable(J),X.viewport=new Ie,v[J]=X),X.matrix.fromArray(F.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(F.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(K.x,K.y,K.width,K.height),J===0&&(O.matrix.copy(X.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),q===!0&&O.cameras.push(X)}let G=s.enabledFeatures;if(G&&G.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let J=u.getDepthInformation(vt[0]);J&&J.isValid&&J.texture&&p.init(J,s.renderState)}if(G&&G.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let J=0;J<vt.length;J++){let F=vt[J].camera;if(F){let K=f[F];K||(K=new ta,f[F]=K);let X=u.getCameraImage(F);K.sourceTexture=X}}}}for(let vt=0;vt<A.length;vt++){let q=R[vt],G=A[vt];q!==null&&G!==void 0&&G.update(q,st,c||a)}Lt&&Lt(j,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let qt=new Rd;qt.setAnimationLoop(It),this.setAnimationLoop=function(j){Lt=j},this.dispose=function(){}}},p1=new oe,Dd=new Kt;Dd.set(-1,0,0,0,1,0,0,0,1);function m1(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Nh(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,S,L,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,b)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),M(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,S,L):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===en&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===en&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let S=t.get(f),L=S.envMap,b=S.envMapRotation;L&&(p.envMap.value=L,p.envMapRotation.value.setFromMatrix4(p1.makeRotationFromEuler(b)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Dd),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,S,L){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*S,p.scale.value=L*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,S){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===en&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function M(p,f){let S=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g1(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,A){let R=A.program;n.uniformBlockBinding(b,R)}function c(b,A){let R=s[b.id];R===void 0&&(p(b),R=h(b),s[b.id]=R,b.addEventListener("dispose",S));let w=A.program;n.updateUBOMapping(b,w);let x=t.render.frame;r[b.id]!==x&&(d(b),r[b.id]=x)}function h(b){let A=u();b.__bindingPointIndex=A;let R=i.createBuffer(),w=b.__size,x=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,w,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,R),R}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return Yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let A=s[b.id],R=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let x=0,E=R.length;x<E;x++){let P=R[x];if(Array.isArray(P))for(let U=0,v=P.length;U<v;U++)m(P[U],x,U,w);else m(P,x,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,A,R,w){if(M(b,A,R,w)===!0){let x=b.__offset,E=b.value;if(Array.isArray(E)){let P=0;for(let U=0;U<E.length;U++){let v=E[U],O=f(v);g(v,b.__data,P),typeof v!="number"&&typeof v!="boolean"&&!v.isMatrix3&&!ArrayBuffer.isView(v)&&(P+=O.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,b.__data)}}function g(b,A,R){typeof b=="number"||typeof b=="boolean"?A[0]=b:b.isMatrix3?(A[0]=b.elements[0],A[1]=b.elements[1],A[2]=b.elements[2],A[3]=0,A[4]=b.elements[3],A[5]=b.elements[4],A[6]=b.elements[5],A[7]=0,A[8]=b.elements[6],A[9]=b.elements[7],A[10]=b.elements[8],A[11]=0):ArrayBuffer.isView(b)?A.set(new b.constructor(b.buffer,b.byteOffset,A.length)):b.toArray(A,R)}function M(b,A,R,w){let x=b.value,E=A+"_"+R;if(w[E]===void 0)return typeof x=="number"||typeof x=="boolean"?w[E]=x:ArrayBuffer.isView(x)?w[E]=x.slice():w[E]=x.clone(),!0;{let P=w[E];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return w[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(P.equals(x)===!1)return P.copy(x),!0}}return!1}function p(b){let A=b.uniforms,R=0,w=16;for(let E=0,P=A.length;E<P;E++){let U=Array.isArray(A[E])?A[E]:[A[E]];for(let v=0,O=U.length;v<O;v++){let y=U[v],C=Array.isArray(y.value)?y.value:[y.value];for(let D=0,I=C.length;D<I;D++){let H=C[D],B=f(H),Y=R%w,Z=Y%B.boundary,ft=Y+Z;R+=Z,ft!==0&&w-ft<B.storage&&(R+=w-ft),y.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=R,R+=B.storage}}}let x=R%w;return x>0&&(R+=w-x),b.__size=R,b.__cache={},this}function f(b){let A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=48,A.storage=48):b.isMatrix4?(A.boundary=64,A.storage=64):b.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(A.boundary=16,A.storage=b.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",b),A}function S(b){let A=b.target;A.removeEventListener("dispose",S);let R=a.indexOf(A.__bindingPointIndex);a.splice(R,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function L(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:L}}var x1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function _1(){return ii===null&&(ii=new Jr(x1,16,16,Wi,Xn),ii.name="DFG_LUT",ii.minFilter=sn,ii.magFilter=sn,ii.wrapS=Kn,ii.wrapT=Kn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var sc=class{constructor(t={}){let{canvas:e=Zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Mn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=m,p=new Set([yl,vl,_l]),f=new Set([Mn,Wn,hr,ur,ml,gl]),S=new Uint32Array(4),L=new Int32Array(4),b=new k,A=null,R=null,w=[],x=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,v=null,O=null,y=null,C=null;this._outputColorSpace=Ge;let D=0,I=0,H=null,B=-1,Y=null,Z=new Ie,ft=new Ie,dt=null,Lt=new Gt(0),It=0,qt=e.width,j=e.height,st=1,vt=null,q=null,G=new Ie(0,0,qt,j),ot=new Ie(0,0,qt,j),ht=!1,J=new js,F=!1,K=!1,X=new oe,nt=new k,mt=new Ie,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function wt(){return H===null?st:1}let z=n;function ee(T,V){return e.getContext(T,V)}let $t,N,_,$,et,rt,xt,_t,at,ct,Mt,Bt,Tt,bt,kt,Wt,jt,W,St,lt,Et,Pt,pt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",we,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",Fn,!1),z===null){let V="webgl2";if(z=ee(V,T),z===null)throw ee(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(T){throw e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Fn,!1),Yt("WebGLRenderer: "+T.message),T}function Ht(){$t=new wx(z),$t.init(),Et=new u1(z,$t),N=new mx(z,$t,t,Et),_=new c1(z,$t),N.reversedDepthBuffer&&d&&_.buffers.depth.setReversed(!0),O=z.createFramebuffer(),y=z.createFramebuffer(),C=z.createFramebuffer(),$=new Rx(z),et=new $_,rt=new h1(z,$t,_,et,N,Et,$),xt=new Ex(P),_t=new I0(z),Pt=new dx(z,_t),at=new Tx(z,_t,$,Pt),ct=new Ix(z,at,_t,Pt,$),W=new Cx(z,N,rt),kt=new gx(et),Mt=new Z_(P,xt,$t,N,Pt,kt),Bt=new m1(P,et),Tt=new J_,bt=new i1($t),jt=new fx(P,xt,_,ct,g,l),Wt=new l1(P,ct,N),pt=new g1(z,$,N,_),St=new px(z,$t,$),lt=new Ax(z,$t,$),$.programs=Mt.programs,P.capabilities=N,P.extensions=$t,P.properties=et,P.renderLists=Tt,P.shadowMap=Wt,P.state=_,P.info=$}M!==Mn&&(E=new Lx(M,e.width,e.height,o,s,r));let Ot=new nu(P,z);this.xr=Ot,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=$t.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=$t.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(T){T!==void 0&&(st=T,this.setSize(qt,j,!1))},this.getSize=function(T){return T.set(qt,j)},this.setSize=function(T,V,it=!0){if(Ot.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}qt=T,j=V,e.width=Math.floor(T*st),e.height=Math.floor(V*st),it===!0&&(e.style.width=T+"px",e.style.height=V+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(qt*st,j*st).floor()},this.setDrawingBufferSize=function(T,V,it){qt=T,j=V,st=it,e.width=Math.floor(T*it),e.height=Math.floor(V*it),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(M===Mn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Z)},this.getViewport=function(T){return T.copy(G)},this.setViewport=function(T,V,it,Q){T.isVector4?G.set(T.x,T.y,T.z,T.w):G.set(T,V,it,Q),_.viewport(Z.copy(G).multiplyScalar(st).round())},this.getScissor=function(T){return T.copy(ot)},this.setScissor=function(T,V,it,Q){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,V,it,Q),_.scissor(ft.copy(ot).multiplyScalar(st).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(T){_.setScissorTest(ht=T)},this.setOpaqueSort=function(T){vt=T},this.setTransparentSort=function(T){q=T},this.getClearColor=function(T){return T.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,it=!0){let Q=0;if(T){let tt=!1;if(H!==null){let Ct=H.texture.format;tt=p.has(Ct)}if(tt){let Ct=H.texture.type,Dt=f.has(Ct),Rt=jt.getClearColor(),Ut=jt.getClearAlpha(),zt=Rt.r,Qt=Rt.g,re=Rt.b;Dt?(S[0]=zt,S[1]=Qt,S[2]=re,S[3]=Ut,z.clearBufferuiv(z.COLOR,0,S)):(L[0]=zt,L[1]=Qt,L[2]=re,L[3]=Ut,z.clearBufferiv(z.COLOR,0,L))}else Q|=z.COLOR_BUFFER_BIT}V&&(Q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(Q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),v=T},this.dispose=function(){e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Fn,!1),jt.dispose(),Tt.dispose(),bt.dispose(),et.dispose(),xt.dispose(),ct.dispose(),Pt.dispose(),pt.dispose(),Mt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",Mu),Ot.removeEventListener("sessionend",bu),Ki.stop()};function we(T){T.preventDefault(),Gr("WebGLRenderer: Context Lost."),U=!0}function me(){Gr("WebGLRenderer: Context Restored."),U=!1;let T=$.autoReset,V=Wt.enabled,it=Wt.autoUpdate,Q=Wt.needsUpdate,tt=Wt.type;Ht(),$.autoReset=T,Wt.enabled=V,Wt.autoUpdate=it,Wt.needsUpdate=Q,Wt.type=tt}function Fn(T){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qn(T){let V=T.target;V.removeEventListener("dispose",qn),hp(V)}function hp(T){up(T),et.remove(T)}function up(T){let V=et.get(T).programs;V!==void 0&&(V.forEach(function(it){Mt.releaseProgram(it)}),T.isShaderMaterial&&Mt.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,it,Q,tt,Ct){V===null&&(V=ut);let Dt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Rt=pp(T,V,it,Q,tt);_.setMaterial(Q,Dt);let Ut=it.index,zt=1;if(Q.wireframe===!0){if(Ut=at.getWireframeAttribute(it),Ut===void 0)return;zt=2}let Qt=it.drawRange,re=it.attributes.position,Ft=Qt.start*zt,ge=(Qt.start+Qt.count)*zt;Ct!==null&&(Ft=Math.max(Ft,Ct.start*zt),ge=Math.min(ge,(Ct.start+Ct.count)*zt)),Ut!==null?(Ft=Math.max(Ft,0),ge=Math.min(ge,Ut.count)):re!=null&&(Ft=Math.max(Ft,0),ge=Math.min(ge,re.count));let ke=ge-Ft;if(ke<0||ke===1/0)return;Pt.setup(tt,Q,Rt,it,Ut);let Ae,Me=St;if(Ut!==null&&(Ae=_t.get(Ut),Me=lt,Me.setIndex(Ae)),tt.isMesh)Q.wireframe===!0?(_.setLineWidth(Q.wireframeLinewidth*wt()),Me.setMode(z.LINES)):Me.setMode(z.TRIANGLES);else if(tt.isLine){let on=Q.linewidth;on===void 0&&(on=1),_.setLineWidth(on*wt()),tt.isLineSegments?Me.setMode(z.LINES):tt.isLineLoop?Me.setMode(z.LINE_LOOP):Me.setMode(z.LINE_STRIP)}else tt.isPoints?Me.setMode(z.POINTS):tt.isSprite&&Me.setMode(z.TRIANGLES);if(tt.isBatchedMesh)if($t.get("WEBGL_multi_draw"))Me.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let on=tt._multiDrawStarts,Nt=tt._multiDrawCounts,un=tt._multiDrawCount,fe=Ut?_t.get(Ut).bytesPerElement:1,In=et.get(Q).currentProgram.getUniforms();for(let Yn=0;Yn<un;Yn++)In.setValue(z,"_gl_DrawID",Yn),Me.render(on[Yn]/fe,Nt[Yn])}else if(tt.isInstancedMesh)Me.renderInstances(Ft,ke,tt.count);else if(it.isInstancedBufferGeometry){let on=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Nt=Math.min(it.instanceCount,on);Me.renderInstances(Ft,ke,Nt)}else Me.render(Ft,ke)};function yu(T,V,it,Q){v!==null&&T.isNodeMaterial&&v.setObject(Q,T),F===!0&&kt.setState(T,it,!1),T.transparent===!0&&T.side===rn&&T.forceSinglePass===!1?(T.side=en,T.needsUpdate=!0,Ya(T,V,Q),T.side=ki,T.needsUpdate=!0,Ya(T,V,Q),T.side=rn):Ya(T,V,Q)}this.compile=function(T,V,it=null){it===null&&(it=T),v!==null&&v.renderStart(T,V,it),R=bt.get(it),R.init(V),x.push(R),it.traverseVisible(function(tt){tt.isLight&&tt.layers.test(V.layers)&&(R.pushLight(tt),tt.castShadow&&R.pushShadow(tt))}),T!==it&&T.traverseVisible(function(tt){tt.isLight&&tt.layers.test(V.layers)&&(R.pushLight(tt),tt.castShadow&&R.pushShadow(tt))}),R.setupLights(),v!==null&&v.updateLights(R.state.lightsArray),K=this.localClippingEnabled,F=kt.init(this.clippingPlanes,K),F===!0&&kt.setGlobalState(this.clippingPlanes,V),v!==null&&Wt.render(R.state.shadowsArray,it,V);let Q=new Set;return T.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Ct=tt.material;if(Ct)if(Array.isArray(Ct))for(let Dt=0;Dt<Ct.length;Dt++){let Rt=Ct[Dt];yu(Rt,it,V,tt),Q.add(Rt)}else yu(Ct,it,V,tt),Q.add(Ct)}),R=x.pop(),v!==null&&v.renderEnd(),Q},this.compileAsync=function(T,V,it=null){let Q=this.compile(T,V,it);return new Promise(tt=>{function Ct(){if(Q.forEach(function(Dt){let Ut=et.get(Dt).currentProgram;(Ut===void 0||Ut.isReady())&&Q.delete(Dt)}),Q.size===0){tt(T);return}setTimeout(Ct,10)}$t.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let bc=null;function fp(T){bc&&bc(T)}function Mu(){Ki.stop()}function bu(){Ki.start()}let Ki=new Rd;Ki.setAnimationLoop(fp),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(T){bc=T,Ot.setAnimationLoop(T),T===null?Ki.stop():Ki.start()},Ot.addEventListener("sessionstart",Mu),Ot.addEventListener("sessionend",bu),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;v!==null&&v.renderStart(T,V);let it=Ot.enabled===!0&&Ot.isPresenting===!0,Q=E!==null&&(H===null||it)&&E.begin(P,H);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(V),V=Ot.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,V,H),R=bt.get(T,x.length),R.init(V),R.state.textureUnits=rt.getTextureUnits(),x.push(R),X.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),J.setFromProjectionMatrix(X,Hn,V.reversedDepth),K=this.localClippingEnabled,F=kt.init(this.clippingPlanes,K),A=Tt.get(T,w.length),A.init(),w.push(A),Ot.enabled===!0&&Ot.isPresenting===!0){let Dt=P.xr.getDepthSensingMesh();Dt!==null&&Sc(Dt,V,-1/0,P.sortObjects)}Sc(T,V,0,P.sortObjects),A.finish(),v!==null&&v.updateLights(R.state.lightsArray),P.sortObjects===!0&&A.sort(vt,q),yt=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,yt&&jt.addToRenderList(A,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),F===!0&&kt.beginShadows();let tt=R.state.shadowsArray;if(Wt.render(tt,T,V),F===!0&&kt.endShadows(),(Q&&E.hasRenderPass())===!1){let Dt=A.opaque,Rt=A.transmissive;if(R.setupLights(),V.isArrayCamera){let Ut=V.cameras;if(Rt.length>0)for(let zt=0,Qt=Ut.length;zt<Qt;zt++){let re=Ut[zt];Eu(Dt,Rt,T,re)}yt&&jt.render(T);for(let zt=0,Qt=Ut.length;zt<Qt;zt++){let re=Ut[zt];Su(A,T,re,re.viewport)}}else Rt.length>0&&Eu(Dt,Rt,T,V),yt&&jt.render(T),Su(A,T,V)}H!==null&&I===0&&(rt.updateMultisampleRenderTarget(H),rt.updateRenderTargetMipmap(H)),Q&&E.end(P),T.isScene===!0&&T.onAfterRender(P,T,V),Pt.resetDefaultState(),B=-1,Y=null,x.pop(),x.length>0?(R=x[x.length-1],rt.setTextureUnits(R.state.textureUnits),F===!0&&kt.setGlobalState(P.clippingPlanes,R.state.camera)):R=null,w.pop(),w.length>0?A=w[w.length-1]:A=null,v!==null&&v.renderEnd()};function Sc(T,V,it,Q){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)it=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLightProbeGrid)R.pushLightProbeGrid(T);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(J)){Q&&mt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(X);let Dt=ct.update(T),Rt=T.material;Rt.visible&&A.push(T,Dt,Rt,it,mt.z,null,V)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(J))){let Dt=ct.update(T),Rt=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),mt.copy(T.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),mt.copy(Dt.boundingSphere.center)),mt.applyMatrix4(T.matrixWorld).applyMatrix4(X)),Array.isArray(Rt)){let Ut=Dt.groups;for(let zt=0,Qt=Ut.length;zt<Qt;zt++){let re=Ut[zt],Ft=Rt[re.materialIndex];Ft&&Ft.visible&&A.push(T,Dt,Ft,it,mt.z,re,V)}}else Rt.visible&&A.push(T,Dt,Rt,it,mt.z,null,V)}}let Ct=T.children;for(let Dt=0,Rt=Ct.length;Dt<Rt;Dt++)Sc(Ct[Dt],V,it,Q)}function Su(T,V,it,Q){let{opaque:tt,transmissive:Ct,transparent:Dt}=T;R.setupLightsView(it),F===!0&&kt.setGlobalState(P.clippingPlanes,it),Q&&_.viewport(Z.copy(Q)),tt.length>0&&qa(tt,V,it),Ct.length>0&&qa(Ct,V,it),Dt.length>0&&qa(Dt,V,it),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function Eu(T,V,it,Q){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Q.id]===void 0){let Ft=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Q.id]=new gn(1,1,{generateMipmaps:!0,type:Ft?Xn:Mn,minFilter:Gi,samples:Math.max(4,N.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let Ct=R.state.transmissionRenderTarget[Q.id],Dt=Q.viewport||Z;Ct.setSize(Dt.z*P.transmissionResolutionScale,Dt.w*P.transmissionResolutionScale);let Rt=P.getRenderTarget(),Ut=P.getActiveCubeFace(),zt=P.getActiveMipmapLevel();P.setRenderTarget(Ct),P.getClearColor(Lt),It=P.getClearAlpha(),It<1&&P.setClearColor(16777215,.5),P.clear(),yt&&jt.render(it);let Qt=P.toneMapping;P.toneMapping=Vn;let re=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),R.setupLightsView(Q),F===!0&&kt.setGlobalState(P.clippingPlanes,Q),qa(T,it,Q),rt.updateMultisampleRenderTarget(Ct),rt.updateRenderTargetMipmap(Ct),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ge=0,ke=V.length;ge<ke;ge++){let Ae=V[ge],{object:Me,geometry:on,material:Nt,group:un}=Ae;if(Nt.side===rn&&Me.layers.test(Q.layers)){let fe=Nt.side;Nt.side=en,Nt.needsUpdate=!0,wu(Me,it,Q,on,Nt,un),Nt.side=fe,Nt.needsUpdate=!0,Ft=!0}}Ft===!0&&(rt.updateMultisampleRenderTarget(Ct),rt.updateRenderTargetMipmap(Ct))}P.setRenderTarget(Rt,Ut,zt),P.setClearColor(Lt,It),re!==void 0&&(Q.viewport=re),P.toneMapping=Qt}function qa(T,V,it){let Q=V.isScene===!0?V.overrideMaterial:null;for(let tt=0,Ct=T.length;tt<Ct;tt++){let Dt=T[tt],{object:Rt,geometry:Ut,group:zt}=Dt,Qt=Dt.material;Qt.allowOverride===!0&&Q!==null&&(Qt=Q),Rt.layers.test(it.layers)&&wu(Rt,V,it,Ut,Qt,zt)}}function wu(T,V,it,Q,tt,Ct){v!==null&&tt.isNodeMaterial&&v.setObject(T,tt),T.onBeforeRender(P,V,it,Q,tt,Ct),T.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),tt.onBeforeRender(P,V,it,Q,T,Ct),tt.transparent===!0&&tt.side===rn&&tt.forceSinglePass===!1?(tt.side=en,tt.needsUpdate=!0,P.renderBufferDirect(it,V,Q,tt,T,Ct),tt.side=ki,tt.needsUpdate=!0,P.renderBufferDirect(it,V,Q,tt,T,Ct),tt.side=rn):P.renderBufferDirect(it,V,Q,tt,T,Ct),T.onAfterRender(P,V,it,Q,tt,Ct)}function Ya(T,V,it){V.isScene!==!0&&(V=ut);let Q=et.get(T),tt=R.state.lights,Ct=R.state.shadowsArray,Dt=tt.state.version,Rt=Mt.getParameters(T,tt.state,Ct,V,it,R.state.lightProbeGridArray),Ut=Mt.getProgramCacheKey(Rt),zt=Q.programs;Q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;let Qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Q.envMap=xt.get(T.envMap||Q.environment,Qt),Q.envMapRotation=Q.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",qn),zt=new Map,Q.programs=zt);let re=zt.get(Ut);if(re!==void 0){if(Q.currentProgram===re&&Q.lightsStateVersion===Dt)return Au(T,Rt),re}else Rt.uniforms=Mt.getUniforms(T),v!==null&&T.isNodeMaterial&&v.build(T,it,Rt),T.onBeforeCompile(Rt,P),re=Mt.acquireProgram(Rt,Ut),zt.set(Ut,re),Q.uniforms=Rt.uniforms;let Ft=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=kt.uniform),Au(T,Rt),Q.needsLights=gp(T),Q.lightsStateVersion=Dt,Q.needsLights&&(Ft.ambientLightColor.value=tt.state.ambient,Ft.lightProbe.value=tt.state.probe,Ft.sunLights.value=tt.state.sun,Ft.sunLightShadows.value=tt.state.sunShadow,Ft.directionalLights.value=tt.state.directional,Ft.directionalLightShadows.value=tt.state.directionalShadow,Ft.spotLights.value=tt.state.spot,Ft.spotLightShadows.value=tt.state.spotShadow,Ft.rectAreaLights.value=tt.state.rectArea,Ft.ltc_1.value=tt.state.rectAreaLTC1,Ft.ltc_2.value=tt.state.rectAreaLTC2,Ft.pointLights.value=tt.state.point,Ft.pointLightShadows.value=tt.state.pointShadow,Ft.hemisphereLights.value=tt.state.hemi,Ft.sunShadowMatrix.value=tt.state.sunShadowMatrix,Ft.sunShadowCascade.value=tt.state.sunShadowCascade,Ft.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Ft.spotLightMatrix.value=tt.state.spotLightMatrix,Ft.spotLightMap.value=tt.state.spotLightMap,Ft.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.lightProbeGrid=R.state.lightProbeGridArray.length>0,Q.currentProgram=re,Q.uniformsList=null,re}function Tu(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=pr.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function Au(T,V){let it=et.get(T);it.outputColorSpace=V.outputColorSpace,it.batching=V.batching,it.batchingColor=V.batchingColor,it.instancing=V.instancing,it.instancingColor=V.instancingColor,it.instancingMorph=V.instancingMorph,it.skinning=V.skinning,it.morphTargets=V.morphTargets,it.morphNormals=V.morphNormals,it.morphColors=V.morphColors,it.morphTargetsCount=V.morphTargetsCount,it.numClippingPlanes=V.numClippingPlanes,it.numIntersection=V.numClipIntersection,it.vertexAlphas=V.vertexAlphas,it.vertexTangents=V.vertexTangents,it.toneMapping=V.toneMapping}function dp(T,V){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;b.setFromMatrixPosition(V.matrixWorld);for(let it=0,Q=T.length;it<Q;it++){let tt=T[it];if(tt.texture!==null&&tt.boundingBox.containsPoint(b))return tt}return null}function pp(T,V,it,Q,tt){V.isScene!==!0&&(V=ut),rt.resetTextureUnits();let Ct=V.fog,Dt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,Rt=H===null?P.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ae.workingColorSpace,Ut=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,zt=xt.get(Q.envMap||Dt,Ut),Qt=Q.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,re=!!it.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ft=!!it.morphAttributes.position,ge=!!it.morphAttributes.normal,ke=!!it.morphAttributes.color,Ae=Vn;Q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ae=P.toneMapping);let Me=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,on=Me!==void 0?Me.length:0,Nt=et.get(Q),un=R.state.lights;if(F===!0&&(K===!0||T!==Y)){let Te=T===Y&&Q.id===B;kt.setState(Q,T,Te)}let fe=!1;Q.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==un.state.version||Nt.outputColorSpace!==Rt||tt.isBatchedMesh&&Nt.batching===!1||!tt.isBatchedMesh&&Nt.batching===!0||tt.isBatchedMesh&&Nt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Nt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Nt.instancing===!1||!tt.isInstancedMesh&&Nt.instancing===!0||tt.isSkinnedMesh&&Nt.skinning===!1||!tt.isSkinnedMesh&&Nt.skinning===!0||tt.isInstancedMesh&&Nt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Nt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Nt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Nt.instancingMorph===!1&&tt.morphTexture!==null||Nt.envMap!==zt||Q.fog===!0&&Nt.fog!==Ct||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==kt.numPlanes||Nt.numIntersection!==kt.numIntersection)||Nt.vertexAlphas!==Qt||Nt.vertexTangents!==re||Nt.morphTargets!==Ft||Nt.morphNormals!==ge||Nt.morphColors!==ke||Nt.toneMapping!==Ae||Nt.morphTargetsCount!==on||!!Nt.lightProbeGrid!=R.state.lightProbeGridArray.length>0)&&(fe=!0):(fe=!0,Nt.__version=Q.version);let In=Nt.currentProgram;fe===!0&&(In=Ya(Q,V,tt),v&&Q.isNodeMaterial&&v.onUpdateProgram(Q,In,Nt));let Yn=!1,wi=!1,ys=!1,_e=In.getUniforms(),Fe=Nt.uniforms;if(_.useProgram(In.program)&&(Yn=!0,wi=!0,ys=!0),Q.id!==B&&(B=Q.id,wi=!0),Nt.needsLights){let Te=dp(R.state.lightProbeGridArray,tt);Nt.lightProbeGrid!==Te&&(Nt.lightProbeGrid=Te,wi=!0)}if(Yn||Y!==T){_.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_e.setValue(z,"projectionMatrix",T.projectionMatrix),_e.setValue(z,"viewMatrix",T.matrixWorldInverse);let Ai=_e.map.cameraPosition;Ai!==void 0&&Ai.setValue(z,nt.setFromMatrixPosition(T.matrixWorld)),N.logarithmicDepthBuffer&&_e.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&_e.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,wi=!0,ys=!0)}if(Nt.needsLights&&(un.state.sunShadowMap.length>0&&_e.setValue(z,"sunShadowMap",un.state.sunShadowMap,rt),un.state.directionalShadowMap.length>0&&_e.setValue(z,"directionalShadowMap",un.state.directionalShadowMap,rt),un.state.spotShadowMap.length>0&&_e.setValue(z,"spotShadowMap",un.state.spotShadowMap,rt),un.state.pointShadowMap.length>0&&_e.setValue(z,"pointShadowMap",un.state.pointShadowMap,rt)),tt.isSkinnedMesh){_e.setOptional(z,tt,"bindMatrix"),_e.setOptional(z,tt,"bindMatrixInverse");let Te=tt.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),_e.setValue(z,"boneTexture",Te.boneTexture,rt))}tt.isBatchedMesh&&(_e.setOptional(z,tt,"batchingTexture"),_e.setValue(z,"batchingTexture",tt._matricesTexture,rt),_e.setOptional(z,tt,"batchingIdTexture"),_e.setValue(z,"batchingIdTexture",tt._indirectTexture,rt),_e.setOptional(z,tt,"batchingColorTexture"),tt._colorsTexture!==null&&_e.setValue(z,"batchingColorTexture",tt._colorsTexture,rt));let Ti=it.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&W.update(tt,it,In),(wi||Nt.receiveShadow!==tt.receiveShadow)&&(Nt.receiveShadow=tt.receiveShadow,_e.setValue(z,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(Fe.envMapIntensity.value=V.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=_1()),wi){if(_e.setValue(z,"toneMappingExposure",P.toneMappingExposure),Nt.needsLights&&mp(Fe,ys),Ct&&Q.fog===!0&&Bt.refreshFogUniforms(Fe,Ct),Bt.refreshMaterialUniforms(Fe,Q,st,j,R.state.transmissionRenderTarget[T.id]),Nt.needsLights&&Nt.lightProbeGrid){let Te=Nt.lightProbeGrid;Fe.probesSH.value=Te.texture,Fe.probesMin.value.copy(Te.boundingBox.min),Fe.probesMax.value.copy(Te.boundingBox.max),Fe.probesResolution.value.copy(Te.resolution)}pr.upload(z,Tu(Nt),Fe,rt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(pr.upload(z,Tu(Nt),Fe,rt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&_e.setValue(z,"center",tt.center),_e.setValue(z,"modelViewMatrix",tt.modelViewMatrix),_e.setValue(z,"normalMatrix",tt.normalMatrix),_e.setValue(z,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let Te=Q.uniformsGroups;for(let Ai=0,Ms=Te.length;Ai<Ms;Ai++){let Cu=Te[Ai];pt.update(Cu,In),pt.bind(Cu,In)}}return In}function mp(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function gp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,V,it){let Q=et.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),et.get(T.texture).__webglTexture=V,et.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:it,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let it=et.get(T);it.__webglFramebuffer=V,it.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,it=0){H=T,D=V,I=it;let Q=null,tt=!1,Ct=!1;if(T){let Rt=et.get(T);if(Rt.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(z.FRAMEBUFFER,Rt.__webglFramebuffer),Z.copy(T.viewport),ft.copy(T.scissor),dt=T.scissorTest,_.viewport(Z),_.scissor(ft),_.setScissorTest(dt),B=-1;return}else if(Rt.__webglFramebuffer===void 0)rt.setupRenderTarget(T);else if(Rt.__hasExternalTextures)rt.rebindTextures(T,et.get(T.texture).__webglTexture,et.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Qt=T.depthTexture;if(Rt.__boundDepthTexture!==Qt){if(Qt!==null&&et.has(Qt)&&(T.width!==Qt.image.width||T.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(T)}}let Ut=T.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Ct=!0);let zt=et.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[V])?Q=zt[V][it]:Q=zt[V],tt=!0):T.samples>0&&rt.useMultisampledRTT(T)===!1?Q=et.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?Q=zt[it]:Q=zt,Z.copy(T.viewport),ft.copy(T.scissor),dt=T.scissorTest}else Z.copy(G).multiplyScalar(st).floor(),ft.copy(ot).multiplyScalar(st).floor(),dt=ht;if(it!==0&&(Q=O),_.bindFramebuffer(z.FRAMEBUFFER,Q)&&_.drawBuffers(T,Q),_.viewport(Z),_.scissor(ft),_.setScissorTest(dt),tt){let Rt=et.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,Rt.__webglTexture,it)}else if(Ct){let Rt=V;for(let Ut=0;Ut<T.textures.length;Ut++){let zt=et.get(T.textures[Ut]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ut,zt.__webglTexture,it,Rt)}}else if(T!==null&&it!==0){let Rt=et.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Rt.__webglTexture,it)}B=-1};function Ru(T){let V=et.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=N.textureFormatReadable(T.format),V.__typeReadable=N.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,it,Q,tt,Ct,Dt,Rt=0){if(!(T&&T.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ut=Ut[Dt]),Ut){_.bindFramebuffer(z.FRAMEBUFFER,Ut);try{let zt=T.textures[Rt],Qt=zt.format,re=zt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Rt);let Ft=Ru(zt);if(Ft.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-Q&&it>=0&&it<=T.height-tt&&z.readPixels(V,it,Q,tt,Et.convert(Qt),Et.convert(re),Ct)}finally{let zt=H!==null?et.get(H).__webglFramebuffer:null;_.bindFramebuffer(z.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,V,it,Q,tt,Ct,Dt,Rt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ut=Ut[Dt]),Ut)if(V>=0&&V<=T.width-Q&&it>=0&&it<=T.height-tt){_.bindFramebuffer(z.FRAMEBUFFER,Ut);let zt=T.textures[Rt],Qt=zt.format,re=zt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Rt);let Ft=Ru(zt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ge),z.bufferData(z.PIXEL_PACK_BUFFER,Ct.byteLength,z.STREAM_READ),z.readPixels(V,it,Q,tt,Et.convert(Qt),Et.convert(re),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let ke=H!==null?et.get(H).__webglFramebuffer:null;_.bindFramebuffer(z.FRAMEBUFFER,ke);let Ae=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Kf(z,Ae,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ge),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ct),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ge),z.deleteSync(Ae),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,it=0){let Q=Math.pow(2,-it),tt=Math.floor(T.image.width*Q),Ct=Math.floor(T.image.height*Q),Dt=V!==null?V.x:0,Rt=V!==null?V.y:0;rt.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,it,0,0,Dt,Rt,tt,Ct),_.unbindTexture()},this.copyTextureToTexture=function(T,V,it=null,Q=null,tt=0,Ct=0){let Dt,Rt,Ut,zt,Qt,re,Ft,ge,ke,Ae=T.isCompressedTexture?T.mipmaps[Ct]:T.image;if(it!==null)Dt=it.max.x-it.min.x,Rt=it.max.y-it.min.y,Ut=it.isBox3?it.max.z-it.min.z:1,zt=it.min.x,Qt=it.min.y,re=it.isBox3?it.min.z:0;else{let Fe=Math.pow(2,-tt);Dt=Math.floor(Ae.width*Fe),Rt=Math.floor(Ae.height*Fe),T.isDataArrayTexture?Ut=Ae.depth:T.isData3DTexture?Ut=Math.floor(Ae.depth*Fe):Ut=1,zt=0,Qt=0,re=0}Q!==null?(Ft=Q.x,ge=Q.y,ke=Q.z):(Ft=0,ge=0,ke=0);let Me=Et.convert(V.format),on=Et.convert(V.type),Nt;V.isData3DTexture?(rt.setTexture3D(V,0),Nt=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(rt.setTexture2DArray(V,0),Nt=z.TEXTURE_2D_ARRAY):(rt.setTexture2D(V,0),Nt=z.TEXTURE_2D),_.activeTexture(z.TEXTURE0),_.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),_.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),_.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);let un=_.getParameter(z.UNPACK_ROW_LENGTH),fe=_.getParameter(z.UNPACK_IMAGE_HEIGHT),In=_.getParameter(z.UNPACK_SKIP_PIXELS),Yn=_.getParameter(z.UNPACK_SKIP_ROWS),wi=_.getParameter(z.UNPACK_SKIP_IMAGES);_.pixelStorei(z.UNPACK_ROW_LENGTH,Ae.width),_.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ae.height),_.pixelStorei(z.UNPACK_SKIP_PIXELS,zt),_.pixelStorei(z.UNPACK_SKIP_ROWS,Qt),_.pixelStorei(z.UNPACK_SKIP_IMAGES,re);let ys=T.isDataArrayTexture||T.isData3DTexture,_e=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let Fe=et.get(T),Ti=et.get(V),Te=et.get(Fe.__renderTarget),Ai=et.get(Ti.__renderTarget);_.bindFramebuffer(z.READ_FRAMEBUFFER,Te.__webglFramebuffer),_.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ai.__webglFramebuffer);for(let Ms=0;Ms<Ut;Ms++)ys&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,et.get(T).__webglTexture,tt,re+Ms),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,et.get(V).__webglTexture,Ct,ke+Ms)),z.blitFramebuffer(zt,Qt,Dt,Rt,Ft,ge,Dt,Rt,z.DEPTH_BUFFER_BIT,z.NEAREST);_.bindFramebuffer(z.READ_FRAMEBUFFER,null),_.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(tt!==0||T.isRenderTargetTexture||et.has(T)){let Fe=et.get(T),Ti=et.get(V);_.bindFramebuffer(z.READ_FRAMEBUFFER,y),_.bindFramebuffer(z.DRAW_FRAMEBUFFER,C);for(let Te=0;Te<Ut;Te++)ys?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.__webglTexture,tt,re+Te):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Fe.__webglTexture,tt),_e?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ti.__webglTexture,Ct,ke+Te):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ti.__webglTexture,Ct),tt!==0?z.blitFramebuffer(zt,Qt,Dt,Rt,Ft,ge,Dt,Rt,z.COLOR_BUFFER_BIT,z.NEAREST):_e?z.copyTexSubImage3D(Nt,Ct,Ft,ge,ke+Te,zt,Qt,Dt,Rt):z.copyTexSubImage2D(Nt,Ct,Ft,ge,zt,Qt,Dt,Rt);_.bindFramebuffer(z.READ_FRAMEBUFFER,null),_.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else _e?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Nt,Ct,Ft,ge,ke,Dt,Rt,Ut,Me,on,Ae.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,Ct,Ft,ge,ke,Dt,Rt,Ut,Me,Ae.data):z.texSubImage3D(Nt,Ct,Ft,ge,ke,Dt,Rt,Ut,Me,on,Ae):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ct,Ft,ge,Dt,Rt,Me,on,Ae.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ct,Ft,ge,Ae.width,Ae.height,Me,Ae.data):z.texSubImage2D(z.TEXTURE_2D,Ct,Ft,ge,Dt,Rt,Me,on,Ae);_.pixelStorei(z.UNPACK_ROW_LENGTH,un),_.pixelStorei(z.UNPACK_IMAGE_HEIGHT,fe),_.pixelStorei(z.UNPACK_SKIP_PIXELS,In),_.pixelStorei(z.UNPACK_SKIP_ROWS,Yn),_.pixelStorei(z.UNPACK_SKIP_IMAGES,wi),Ct===0&&V.generateMipmaps&&z.generateMipmap(Nt),_.unbindTexture()},this.initRenderTarget=function(T){et.get(T).__webglFramebuffer===void 0&&rt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?rt.setTextureCube(T,0):T.isData3DTexture?rt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?rt.setTexture2DArray(T,0):rt.setTexture2D(T,0),_.unbindTexture()},this.resetState=function(){D=0,I=0,H=null,_.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Ca=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ie=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ia=(i,t,e)=>i+(t-i)*e,Un=(i,t,e)=>{let n=ie((e-i)/(t-i));return n*n*(3-2*n)},_r=class{constructor(t={}){this.p=[],this.n=[],this.u=[],this.c=[],this.x={},this.xs=t;for(let e in t)this.x[e]=[]}tri(t,e,n,s,r,a,o,l,c){this.p.push(...t,...e,...n),this.n.push(...s,...s,...s),this.u.push(...r,...a,...o);for(let h=0;h<3;h++){this.c.push(l[0],l[1],l[2]);for(let u in this.xs)this.x[u].push(...c[u])}}quad(t,e,n,s,r,a,o=[1,1,1],l){this.tri(t,e,n,r,a[0],a[1],a[2],o,l),this.tri(t,n,s,r,a[0],a[2],a[3],o,l)}geo(t,e=[1,1,1],n){t=t.index?t.toNonIndexed():t;let s=t.attributes.position,r=t.attributes.normal,a=t.attributes.uv;for(let o=0;o<s.count;o++){this.p.push(s.getX(o),s.getY(o),s.getZ(o)),this.n.push(r.getX(o),r.getY(o),r.getZ(o)),this.u.push(a?a.getX(o):0,a?a.getY(o):0),this.c.push(e[0],e[1],e[2]);for(let l in this.xs)this.x[l].push(...n[l])}return this}box(t,e,n,s,r,a,o=0,l,c){let h=new Ne(s,r,a);return o&&h.rotateY(o),h.translate(t,e+r/2,n),this.geo(h,l,c)}build(){let t=new le,e=(n,s)=>new Xt(n,s);t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("color",e(this.c,3));for(let n in this.xs)t.setAttribute(n,e(this.x[n],this.xs[n]));return t}};function Ud(i){let t=Object.keys(i.attributes);if(i.index||!i.attributes.position||t.some(c=>i.attributes[c].isInstancedBufferAttribute||i.attributes[c].isInterleavedBufferAttribute))return i;let e=i.attributes.position.count,n=i.attributes.position.array,s=t.map(c=>[i.attributes[c].array,i.attributes[c].itemSize]),r=new Uint32Array(e),a=new Uint32Array(e),o=0,l=(c,h)=>{for(let[u,d]of s)for(let m=0;m<d;m++)if(u[c*d+m]!==u[h*d+m])return!1;return!0};for(let c=0;c<e;c++){let h=-1;for(let u=o-1;u>=0&&u>=o-9;u--){let d=a[u];if(n[d*3]===n[c*3]&&n[d*3+1]===n[c*3+1]&&n[d*3+2]===n[c*3+2]&&l(d,c)){h=u;break}}h<0&&(a[o]=c,h=o++),r[c]=h}if(o>e*.9)return i;for(let c of t){let h=i.attributes[c],u=h.itemSize,d=h.array,m=new d.constructor(o*u);for(let M=0;M<o;M++)for(let p=0;p<u;p++)m[M*u+p]=d[a[M]*u+p];let g=new ye(m,u,h.normalized);g.usage=h.usage,i.setAttribute(c,g)}return i.setIndex(new ye(o<65536?new Uint16Array(r):r,1)),i}var Pa=[.02,.02,.022],pn=[.62,.63,.65],v1=[.72,.5,.18],y1=[.022,.022,.024],Fd=(i,t,e,n,s={})=>{let r=t/i.L,a=(n-i.wr)/(i.H-i.wr),o=l=>i.wr+(l-i.wr)*(l>i.wr?a:1);return{...i,L:t,W:e,H:n,wb:i.wb.map(l=>l*r),prof:i.prof.map(([l,c,h,u])=>[l*r,c,o(h),u]),cab:i.cab.map(([l,c,h,u,d])=>[l*r,o(c),o(h),u,d]),belt:o(i.belt||.95),ly:o(i.ly||.68),my:o(i.my||.99),mz:(i.mz??.55)*r,...s}},$e=(i,t,e,n,s,r,a=8)=>{let o=new k(...t),l=new k(...e).sub(o),c=l.length();i.geo(new pe(n,n,c,a).applyQuaternion(new Xe().setFromUnitVectors(new k(0,1,0),l.normalize())).translate(o.x+l.x*c/2,o.y+l.y*c/2,o.z+l.z*c/2),s,r)};function Od(i,t){let e=(w,x,E,P)=>({...i(w,x,E),...P}),{sport:n,muscle:s,hyper:r,suv:a}=t,o=e(3.95,1.78,1.5,{wr:.32,wb:[1.2,-1.22],ly:.7,my:1,mz:.62,belt:.96,seats:[.1,-.7],prof:[[-1.975,.4,.95,.8],[-1.9,.28,1.04,.92],[-1.6,.2,1.05,.985],[-.8,.18,.98,1],[0,.18,.955,1],[.8,.18,.95,.997],[1.35,.19,.9,.975],[1.75,.22,.81,.9],[1.9,.26,.73,.8],[1.975,.34,.6,.66]],cab:[[-1.9,1.02,1.08,.86,.8],[-1.72,1.02,1.38,.9,.72],[-1.45,1,1.48,.92,.7],[-.6,.96,1.5,.93,.69],[0,.94,1.5,.93,.69],[.45,.94,1.4,.93,.71],[.85,.93,1.17,.92,.77],[1.2,.92,.94,.9,.83]]}),l=e(4.7,1.9,1.42,{st:1,wr:.35,wb:[1.42,-1.42],ly:.66,my:.98,mz:.78,belt:.93,rim:[.16,.17,.18],prof:[[-2.35,.36,.92,.74],[-2.28,.26,1,.88],[-1.9,.2,1.01,.975],[-1.2,.17,.97,1],[0,.17,.935,1],[1.2,.17,.92,.995],[1.75,.18,.86,.965],[2.12,.2,.77,.88],[2.28,.24,.68,.77],[2.35,.32,.56,.62]],cab:[[-2.15,.985,1.02,.82,.74],[-1.6,.97,1.2,.88,.7],[-.95,.95,1.37,.92,.68],[-.25,.93,1.42,.93,.68],[.35,.92,1.37,.93,.69],[1,.91,1.13,.92,.75],[1.5,.895,.92,.9,.82]]}),c=e(4.5,1.86,1.34,{wr:.345,cal:[.1,.25,.6],ly:.64,my:.95,mz:.42,belt:.9,wb:[1.36,-1.3],seats:[-.1],prof:[[-2.25,.36,.86,.76],[-2.18,.26,.94,.89],[-1.85,.19,.97,.975],[-1.2,.17,.96,1],[-.3,.17,.92,.99],[.6,.17,.905,.99],[1.3,.17,.89,.995],[1.8,.18,.82,.95],[2.1,.21,.72,.86],[2.25,.3,.58,.68]],cab:[[-2,.95,.985,.84,.76],[-1.35,.94,1.16,.88,.7],[-.7,.92,1.31,.91,.68],[-.2,.91,1.34,.92,.68],[.2,.9,1.3,.92,.69],[.65,.9,1.11,.91,.75],[1.1,.89,.91,.89,.81]]}),h={...n,open:1,st:4,L:4.3,W:1.9,H:1.22,lea:[.3,.1,.05],cal:[.7,.05,.04],rim:[.55,.56,.58],seats:[-.25],prof:[[-2.15,.38,.84,.78],[-2.08,.26,.9,.9],[-1.8,.18,.93,.985],[-1.3,.15,.93,1],[-.5,.14,.86,.975],[.3,.14,.83,.97],[.9,.14,.84,.985],[1.35,.14,.82,.99],[1.75,.15,.73,.95],[2.02,.17,.62,.86],[2.15,.22,.48,.68]],wb:[1.3,-1.24],ly:.56,my:.93,mz:.72,belt:.84,ws:[.92,.84,.36,1.18]},u={...s,L:4.75,W:1.98,H:1.27,st:4,scoop:0,cal:[.72,.52,.06],rim:[.3,.3,.32],wb:[1.45,-1.36],ly:.6,my:.94,mz:.22,belt:.88,seats:[-.5],prof:[[-2.375,.38,.86,.8],[-2.3,.26,.93,.92],[-1.95,.18,.965,.99],[-1.35,.15,.97,1],[-.5,.14,.89,.975],[.4,.14,.875,.965],[1.1,.14,.885,.99],[1.6,.15,.83,.98],[2,.17,.73,.91],[2.25,.2,.62,.8],[2.375,.26,.5,.66]],cab:[[-2.1,.94,.965,.8,.72],[-1.5,.92,1.09,.85,.66],[-.95,.9,1.24,.88,.645],[-.5,.885,1.27,.89,.64],[-.1,.88,1.22,.89,.655],[.32,.88,1.05,.88,.71],[.78,.875,.89,.86,.78]]},d={...r,st:4,L:4.6,W:2.04,H:1.14,wing:1.17,prof:[[-2.3,.4,.9,.86],[-2.2,.26,.96,.96],[-1.8,.16,.97,1],[-1.2,.13,.93,1],[-.4,.12,.8,.955],[.4,.12,.735,.95],[1.1,.12,.745,.99],[1.55,.12,.66,.985],[2,.13,.48,.91],[2.3,.15,.34,.8]],cab:[[-1.5,.93,.97,.66,.56],[-.9,.88,1.08,.76,.55],[-.35,.8,1.14,.83,.55],[.05,.765,1.13,.85,.56],[.5,.745,1.03,.86,.6],[1,.735,.87,.85,.68],[1.45,.715,.735,.82,.76]],ly:.47,wb:[1.4,-1.34],belt:.77,rim:[.45,.33,.12]},m={...r,st:1,L:4.85,W:2.1,H:1.08,wing:0,prof:[[-2.42,.46,.8,.74],[-2.3,.28,.88,.9],[-1.95,.16,.92,.99],[-1.35,.12,.91,1],[-.6,.11,.7,.9],[.3,.11,.64,.86],[1,.11,.74,.96],[1.48,.11,.76,1],[1.95,.12,.6,.95],[2.25,.13,.44,.84],[2.42,.17,.33,.66]],cab:[[-2,.88,.9,.3,.22],[-1.3,.86,.99,.48,.36],[-.6,.72,1.07,.66,.46],[-.1,.665,1.08,.72,.48],[.4,.65,1,.74,.52],[.95,.7,.85,.7,.56],[1.45,.745,.765,.6,.52]],ly:.5,my:.83,mz:.85,wb:[1.48,-1.42],belt:.72,rim:[.06,.06,.065],extra(w,x){for(let E of[-1,1])w.tri([E*.02,.98,-.9],[E*.02,1.24,-2.3],[E*.02,.86,-2.3],[E,0,0],[0,0],[0,0],[0,0],[.05,.05,.055],x(1)),w.tri([E*.02,.98,-.9],[E*.02,.86,-2.3],[E*.02,1.24,-2.3],[-E,0,0],[0,0],[0,0],[0,0],[.05,.05,.055],x(1));w.box(0,.12,-2.36,1.5,.14,.12,0,[.03,.03,.034],x(1))}},g=e(5.5,2.02,1.86,{st:3,wr:.42,wb:[1.72,-1.75],ly:.84,my:1.22,mz:1.02,belt:1.09,seats:[.35],prof:[[-2.75,.5,.9,.95],[-2.7,.42,.92,.99],[-.86,.32,.92,1],[-.8,.3,1.12,1],[0,.28,1.1,1],[1.3,.28,1.1,1],[2,.3,1.06,.98],[2.42,.34,1,.93],[2.64,.38,.93,.87],[2.75,.46,.82,.79]],cab:[[-.8,1.11,1.15,.92,.86],[-.76,1.11,1.8,.93,.77],[-.5,1.1,1.86,.94,.76],[.5,1.09,1.86,.94,.76],[.85,1.085,1.76,.94,.77],[1.2,1.08,1.46,.93,.8],[1.62,1.07,1.1,.92,.85]],extra(w,x){for(let E of[-1,1])w.box(E*.965,.86,-1.76,.085,.3,1.92,0,[1,1,1],x(.4));w.box(0,.86,-2.7,1.98,.3,.08,0,[1,1,1],x(.4)),w.box(0,.905,-1.75,1.84,.02,1.84,0,[.035,.035,.038],x(1));for(let E=-4;E<=4;E++)w.box(E*.2,.92,-1.75,.05,.014,1.8,0,[.06,.06,.063],x(1));for(let E of[-1,1])$e(w,[E*.86,1.14,-.98],[E*.74,1.78,-.92],.032,pn,x(1)),$e(w,[E*.86,1.14,-1.85],[E*.74,1.76,-.94],.026,pn,x(1));$e(w,[-.74,1.78,-.92],[.74,1.78,-.92],.032,pn,x(1))}}),M=e(5.2,2.04,2.1,{wr:.36,wb:[1.75,-1.6],ly:.8,my:1.28,mz:1.42,belt:1.12,seats:[.95,0,-.95],prof:[[-2.6,.42,1.12,.93],[-2.54,.3,1.15,.98],[-2.1,.24,1.15,1],[0,.22,1.13,1],[1.4,.22,1.12,.997],[2,.24,1.06,.97],[2.38,.27,.94,.9],[2.54,.31,.82,.82],[2.6,.38,.7,.74]],cab:[[-2.56,1.13,1.17,.95,.92],[-2.5,1.13,1.96,.96,.86],[-2.3,1.13,2.08,.97,.85],[-1,1.12,2.1,.97,.85],[.95,1.11,2.1,.97,.85],[1.35,1.11,1.96,.96,.86],[1.8,1.09,1.55,.95,.88],[2.2,1.04,1.07,.93,.89]]}),p=Fd(a,5.25,2.08,1.88,{st:3,rim:[.62,.63,.65],wr:.42,extra(w,x){for(let E of[-1,1])$e(w,[E*.66,1.9,-1.95],[E*.66,1.9,.35],.02,pn,x(1)),w.box(E*1,.3,0,.16,.05,1.9,0,pn,x(1))}}),f=Fd(i(4.95,1.9,1.47),5.4,1.98,1.5,{st:3,rim:[.62,.63,.65],wr:.37,seats:[.1,-.95]}),S=(w,x)=>{for(let E of[-1,1]){let P=E*.93,U=1,v=[[P,U,-.9],[P,1.27,-2.55],[P,1.22,-2.74],[P,.9,-2.74],[P-E*.12,U,-.9],[P-E*.05,1.27,-2.55],[P-E*.05,1.22,-2.74],[P-E*.16,.9,-2.74]],O=[[0,0],[0,0],[0,0],[0,0]],y=[1,1,1],C=(D,I,H,B,Y)=>E>0?w.quad(v[D],v[I],v[H],v[B],Y,O,y,x(.4)):w.quad(v[B],v[H],v[I],v[D],Y,O,y,x(.4));C(0,3,2,1,[E,0,0]),C(4,5,6,7,[-E,.2,0]),C(0,1,5,4,[0,1,.1]),C(1,2,6,5,[0,1,0]),C(2,3,7,6,[0,0,-1]),w.geo(new ss(.055,.17,12).rotateX(-1.5708).translate(P-E*.04,1.12,-2.78),[1,.05,.03],x(8))}},L=e(5.5,2,1.36,{open:1,st:2,white:1,wr:.36,rim:pn,lea:[.75,.7,.62],wb:[1.62,-1.45],ly:.74,my:1.1,mz:.98,belt:.98,seats:[.05,-.72],ws:[1.18,.98,.72,1.36],prof:[[-2.75,.45,.92,.86],[-2.65,.34,1,.95],[-2.2,.24,1.02,.985],[-1.2,.22,.99,1],[0,.22,.975,1],[1.2,.22,.985,1],[2.1,.24,.97,.985],[2.55,.3,.92,.94],[2.75,.4,.8,.88]],extra(w,x,E){S(w,x);for(let P of[2.72,-2.76]){let U=new vn(.075,1.72,4,E?12:6).rotateZ(1.5708).translate(0,.42,P);w.geo(U,pn,x(1))}for(let P of[-1,1])w.geo(new Ce(.09,10,8).scale(1,1,1.4).translate(P*.45,.47,2.8),pn,x(1))}}),b=e(5.3,2,1.32,{st:2,wr:.315,rim:v1,sp:9,wb:[1.58,-1.4],ly:.66,my:1,mz:.62,belt:.92,seats:[0,-.85],prof:[[-2.65,.36,.88,.88],[-2.58,.24,.94,.955],[-2.1,.17,.96,.99],[-1.2,.15,.945,1],[0,.15,.925,1],[1.2,.15,.93,1],[2.05,.16,.9,.985],[2.5,.2,.85,.945],[2.65,.3,.74,.88]],cab:[[-1.75,.93,.96,.88,.82],[-1.25,.93,1.2,.9,.75],[-.95,.92,1.3,.91,.72],[-.3,.915,1.32,.92,.715],[.25,.91,1.3,.92,.72],[.6,.91,1.14,.91,.76],[1,.905,.925,.9,.83]],extra(w,x,E){for(let P of[2.63,-2.65])w.geo(new vn(.055,1.74,4,E?10:6).rotateZ(1.5708).translate(0,.36,P),pn,x(1))}}),A=e(3.9,1.86,1.42,{bare:1,st:2,wr:.36,white:1,rim:[.55,.06,.05],wb:[1.42,-1.25],ly:.92,mir:0,belt:1.1,seats:[-.55],prof:[[-1.8,.46,1,.52],[-1.72,.38,1.1,.62],[-.9,.34,1.12,.66],[0,.34,1.11,.62],[.5,.4,1.1,.5],[.62,.62,1.09,.44],[1.5,.64,1.07,.36],[1.62,.62,1.06,.34]],cab:[[-1.45,1.1,1.14,.58,.52],[-1.25,1.1,1.36,.61,.52],[-.8,1.1,1.42,.62,.52],[-.2,1.1,1.41,.6,.52],[.05,1.1,1.32,.59,.52],[.18,1.1,1.12,.57,.53]],extra(w,x,E){let P=x(1);for(let U of[-1,1]){$e(w,[U*.3,.46,1.9],[U*.42,.4,-1.7],.045,Pa,P),w.geo(new Ce(.12,14,10).scale(1,1,.8).translate(U*.44,.92,1.56),pn,P),w.geo(new dn(.095,16).translate(U*.44,.92,1.662),[1,.95,.85],x(8)),w.geo(new dn(.05,12).rotateY(Math.PI).translate(U*.34,.72,-1.83),[1,.04,.03],x(8));for(let v=0;v<4;v++)$e(w,[U*.2,.82,.72+v*.17],[U*.42,.66,.62+v*.17],.028,pn,P);$e(w,[U*.44,.62,1.2],[U*.52,.34,-1.5],.045,pn,P)}$e(w,[-.86,.36,1.42],[.86,.36,1.42],.04,pn,P),$e(w,[-.86,.36,-1.25],[.86,.36,-1.25],.05,Pa,P),w.box(0,.62,1.05,.4,.3,.66,0,[.3,.3,.31],P),w.box(0,1.06,1,.24,.16,.34,0,pn,P)}}),R=e(3.4,1.9,1.62,{bare:1,open:1,cage:1,wr:.42,rim:[.7,.55,.08],wb:[1.15,-1.12],ly:.74,mir:0,belt:.88,lea:[.05,.05,.055],seats:[-.2],prof:[[-1.55,.5,.8,.4],[-1.4,.4,.88,.52],[-.7,.34,.9,.7],[.1,.34,.88,.7],[.7,.38,.86,.56],[1.3,.46,.76,.4],[1.6,.52,.66,.3]],extra(w,x){let E=x(1),P=[.75,.75,.74],U=.03;for(let v of[-1,1]){let O=[[v*.52,.84,.72],[v*.5,1.56,.16],[v*.5,1.6,-.62],[v*.42,.86,-1.36]];for(let y=0;y<3;y++)$e(w,O[y],O[y+1],U,P,E);$e(w,[v*.6,.7,-.62],O[2],U,P,E),$e(w,[v*.6,.66,.62],[v*.6,.66,-.62],U,P,E),$e(w,[v*.3,.5,1.15],[v*.86,.42,1.15],.04,Pa,E),$e(w,[v*.3,.5,-1.12],[v*.86,.42,-1.12],.045,Pa,E),$e(w,[v*.34,.86,1],[v*.8,.46,1.12],.03,[.75,.1,.06],E),$e(w,[v*.36,.96,-1],[v*.8,.48,-1.08],.035,[.75,.1,.06],E),w.geo(new pe(.1,.1,.09,14).rotateX(1.5708).translate(v*.26,1.68,.12),Pa,E),w.geo(new dn(.085,14).translate(v*.26,1.68,.167),[1,.94,.8],x(8)),w.box(v*.3,.72,-1.52,.12,.06,.03,0,[1,.04,.03],x(8))}for(let v of[.16,-.62])$e(w,[-.5,v>0?1.56:1.6,v],[.5,v>0?1.56:1.6,v],U,P,E);$e(w,[-.5,1.6,-.62],[.42,.86,-1.36],.02,P,E),w.box(0,.56,-1.36,.62,.42,.42,0,[.22,.22,.23],E);for(let v of[-1,1])$e(w,[v*.2,.9,-1.45],[v*.26,1.1,-1.72],.045,pn,E);w.geo(new pe(.34,.34,.2,20).rotateX(1.35).translate(0,1.18,-1.28),y1,E)}});return{hatch:o,lumo:l,coupe:c,roadster:h,gt:u,wedge:d,orbita:m,pickup:g,van:M,regent:p,magnat:f,classic:L,reina:b,rusty:A,duna:R,chopper:{moto:1,bk:"chopper",L:2.45,W:.86,H:1.25,wr:.33,sit:-.1},kobra:{moto:1,bk:"kobra",L:2.05,W:.74,H:1.12,wr:.325},piccola:{moto:1,bk:"piccola",L:1.8,W:.68,H:1.1,wr:.25,sit:-.04}}}var Bd=[.02,.02,.022],oc=[.03,.04,.05],M1=[.022,.022,.024];var b1=(i,t,e,n,s)=>.5*(2*t+(e-i)*s+(2*i-5*t+4*e-n)*s*s+(3*t-i-3*e+n)*s*s*s),iu=(i,t)=>{let e=[];for(let n=0;n<i.length-1;n++){let s=i[Math.max(0,n-1)],r=i[n],a=i[n+1],o=i[Math.min(i.length-1,n+2)];for(let l=0;l<t;l++)e.push(r.map((c,h)=>{let u=l/t;return h?ie(b1(s[h],c,a[h],o[h],u),Math.min(c,a[h])-.012,Math.max(c,a[h])+.012):c+(a[0]-c)*u}))}return e.push(i[i.length-1]),e};function lc(i,t){let e=new _r({aK:1,aD:4,aE:4}),{L:n,W:s,H:r,prof:a,cab:o,wb:l,wr:c}=i,h=s/2,u=n/2,d=i.belt||.95,m=[u,h,c,d],g=[l[0],l[1],i.ly||.68,r],M=w=>({aK:[w],aD:m,aE:g}),p=(w,x,E,P=w,U=0,v=0)=>{let O=(y,C)=>{y+=U,C+=v;let D=P[Math.max(0,y-1)][C],I=P[Math.min(P.length-1,y+1)][C],H=P[y][Math.max(0,C-1)],B=P[y][Math.min(P[y].length-1,C+1)],Y=[I[0]-D[0],I[1]-D[1],I[2]-D[2]],Z=[B[0]-H[0],B[1]-H[1],B[2]-H[2]],ft=[Z[1]*Y[2]-Z[2]*Y[1],Z[2]*Y[0]-Z[0]*Y[2],Z[0]*Y[1]-Z[1]*Y[0]],dt=Math.hypot(...ft)||1;return ft.map(Lt=>Lt/dt)};for(let y=0;y<w.length-1;y++)for(let C=0;C<w[y].length-1;C++)for(let D of[1,-1]){let I=[[y,C],[y+1,C],[y+1,C+1],[y,C+1]].map(([dt,Lt])=>[w[dt][Lt],O(dt,Lt)]),H=I.map(([dt])=>[dt[0]*D,dt[1],dt[2]]),B=(w[y][0][1]+w[y][w[y].length-1][1])/2-(x===4?.6:0),Y=I.map(([dt,Lt])=>{let It=Lt[0]*dt[0]+Lt[1]*(dt[1]-B)*1.5+Lt[2]*dt[2]*.15<0?-1:1;return[Lt[0]*D*It,Lt[1]*It,Lt[2]*It]}),Z=M(x),ft=(...dt)=>{for(let Lt of dt){e.p.push(...H[Lt]),e.n.push(...Y[Lt]),e.u.push(0,0),e.c.push(...E);for(let It in Z)e.x[It].push(...Z[It])}};D>0?(ft(0,2,1),ft(0,3,2)):(ft(0,1,2),ft(0,2,3))}},f=t?3:1,S=iu(a,f).map(([w,x,E,P])=>{let U=h*P,v=E-x;return(t?[[.89,0],[.955,.09],[.985,.24],[.996,.46],[1,.6],[.988,.68],[.975,.8],[.935,.9],[.86,.965],[.7,.995],[.54,1.008],[.36,1.02],[.18,1.025],[0,1.026]]:[[.9,0],[.985,.2],[1,.6],[.96,.86],[.72,.99],[0,1.02]]).map(([O,y])=>[U*O,x+v*y,w])}),L=i.cop?.2:(i.st||0)*.02+(i.open?.01:0);p(S,L,[1,1,1]);let b=(w,x)=>{let E=w[0][1],P=w[w.length-1][1],U=Math.max(...w.map(C=>C[0])),v=C=>{let D=C[0]/U,I=(C[1]-(E+P)/2)/Math.max(.1,(P-E)/2),H=[.46*D*Math.abs(D)**.6,.34*I,x],B=Math.hypot(...H);return H.map(Y=>Y/B)},O=M(L),y=(...C)=>{for(let D of C){e.p.push(...D),e.n.push(...v(D)),e.u.push(0,0),e.c.push(1,1,1);for(let I in O)e.x[I].push(...O[I])}};for(let C=0;C<w.length-1;C++){let D=w[C],I=w[C+1],H=t?4:1,B=Z=>[D[0]*Z,D[1],D[2]],Y=Z=>[I[0]*Z,I[1],I[2]];for(let Z=-H;Z<H;Z++){let ft=Z/H,dt=(Z+1)/H;x>0?y(B(ft),B(dt),Y(dt),B(ft),Y(dt),Y(ft)):y(B(dt),B(ft),Y(ft),B(dt),Y(ft),Y(dt))}}};if(b(S[0],-1),b(S[S.length-1],1),i.open){let w=l[0]-c-.26,x=l[1]+c+.12,E=h*.76*(i.cage?.72:1),P=[.03,.03,.033],U=i.lea||[.05,.05,.055],v=M(1),O=w-x,y=(w+x)/2,C=d-.04;e.box(0,.24,y,E*2,.06,O+.1,0,P,v);for(let D of[-1,1])e.box(D*E,.26,y,.05,C-.24,O+.06,0,U.map(I=>I*.8),M(6)),e.box(D*E*.98,C-.05,y,.09,.06,O,0,P,v);e.box(0,.26,x,E*2,C-.22,.06,0,U.map(D=>D*.7),M(6)),e.box(0,.26,w,E*2,C-.24,.06,0,P,v),e.box(0,C-.24,w-.12,E*1.96,.22,.26,0,U.map(D=>D*.55),v);{let D=new Fi(.17,.016,t?8:5,t?22:10).rotateX(-.45).translate(h*.42,C-.02,w-.42);e.geo(D,Bd,v),e.geo(new pe(.02,.03,.3,6).rotateX(1.1).translate(h*.42,C-.08,w-.28),Bd,v)}for(let D of i.seats)for(let I of[-1,1]){let H=Math.min(.5,E*.86);e.geo(new vn(.1,H-.2,4,t?12:6).rotateZ(1.5708).scale(1,.75,2.1).translate(I*E*.5,.44,D+.12),U,M(6)),e.geo(new vn(.09,.36,4,t?12:6).scale(H/2/.09,1,.75).rotateX(-.2).translate(I*E*.5,.74,D-.16),U,M(6))}if(i.ws){let[D,I,H,B]=i.ws,Y=h*.78,Z=h*.62,ft=(dt,Lt,It)=>{let qt=new k(...dt),j=new k(...Lt).sub(qt),st=j.length();e.geo(new pe(It,It,st,8).applyQuaternion(new Xe().setFromUnitVectors(new k(0,1,0),j.normalize())).translate(qt.x+j.x*st/2,qt.y+j.y*st/2,qt.z+j.z*st/2),i.st===2?[.62,.63,.65]:[.03,.03,.033],v)};for(let dt of[-1,1])ft([dt*Y,I,D-.12],[dt*Z,B,H],.02);ft([-Z,B,H],[Z,B,H],.018),ft([-Y,I+.02,D-.1],[Y,I+.02,D-.1],.014)}}else{let w=iu(o,t?3:1).map(([v,O,y,C,D])=>{let I=h*C,H=h*D,B=y-O;return(t?[[0,0],[.3,.34],[.66,.68],[.94,.9],[1.06,.968],[1.17,.993]]:[[0,0],[.55,.58],[1,.95],[1.15,.99]]).map(([Y,Z])=>[I+(H-I)*Y,O+B*Z,v]).concat([[H*.5,y+.012,v],[0,y+.018,v]])}),x=Math.max(...o.map(v=>v[2])),E=w[0].length,P=v=>{let O=0;for(;O<o.length-2&&o[O+1][0]<v;)O++;let y=o[O],C=o[O+1],D=(v-y[0])/(C[0]-y[0]);return y[2]+(C[2]-y[2])*D>x-.085},U=t?4:3;p(w.map(v=>v.slice(0,U)),4,oc,w);for(let v=0;v<w.length-1;v++){let O=P(w[v][0][2])&&P(w[v+1][0][2]);p([w[v].slice(U-1),w[v+1].slice(U-1)],O?L:4,O?[1,1,1]:oc,w,v,U-1)}if(i.box)for(let[v,O]of[[w[0],-1],[w[w.length-1],1]])for(let y=0;y<v.length-1;y++){let C=v[y],D=v[y+1],I=[0,0,O],H=[[0,0],[0,0],[0,0],[0,0]],B=[[C[0],C[1],C[2]],[D[0],D[1],D[2]],[-D[0],D[1],D[2]],[-C[0],C[1],C[2]]];O>0?e.quad(B[0],B[1],B[2],B[3],I,H,oc,M(4)):e.quad(B[3],B[2],B[1],B[0],I,H,oc,M(4))}}let A=(w,x,E,P)=>{let U=new oe().makeRotationZ(-P*Math.PI/2);return w.applyMatrix4(U).translate(x,c,E)},R=h-.02;for(let w of l)for(let x of[-1,1]){let E=t?28:12,P=O=>O.map(y=>new gt(...y)),U=i.rim||[.52,.53,.55],v=[.035,.035,.038];if(e.geo(A(new xi(P(t?[[c*.69,-.01],[c*.76,.014],[c*.88,.016],[c*.965,-.004],[c,-.04],[c,-.185],[c*.95,-.215],[c*.7,-.22]]:[[c*.69,0],[c*.95,.01],[c,-.04],[c,-.2]]).reverse(),E),x*R,w,x),M1,M(2)),t){e.geo(A(new xi(P([[c*.6,-.14],[c*.615,-.045],[c*.665,-.012],[c*.7,.004],[c*.705,-.012]]),E),x*R,w,x),U,M(2)),e.geo(A(new dn(c*.66,E).rotateX(-Math.PI/2).translate(0,-.142,0),x*R,w,x),[.012,.012,.014],M(1.5)),e.geo(A(new pe(c*.46,c*.46,.02,E).translate(0,-.118,0),x*R,w,x),[.3,.3,.31],M(2)),i.cal&&e.geo(A(new Ne(c*.26,.05,c*.52).translate(c*.4,-.1,0),x*R,w,x),i.cal,M(1.5)),i.white&&e.geo(A(new xi(P([[c*.76,.017],[c*.91,.018]]).reverse(),E),x*R,w,x),[.85,.84,.8],M(2));let O=i.sp||5;for(let y=0;y<O;y++)for(let C of[-1,1]){let D=new Ne(c*.085*Math.sqrt(5/O),.034,c*.56,1,1,1),I=D.attributes.position;for(let H=0;H<I.count;H++){let B=I.getZ(H)>0;I.setX(H,I.getX(H)*(B?.85:1.25)),B?I.setY(H,I.getY(H)-.004):I.setY(H,I.getY(H)-.022)}e.geo(A(D.translate(C*c*.095,-.022,c*.37).rotateY(y*6.2832/O),x*R,w,x),U,M(2))}e.geo(A(new pe(c*.13,c*.17,.035,14).translate(0,-.026,0),x*R,w,x),U,M(2)),e.geo(A(new pe(c*.075,c*.075,.012,12).translate(0,-.005,0),x*R,w,x),v,M(2))}else{e.geo(A(new dn(c*.7,10).rotateX(-Math.PI/2).translate(0,-.03,0),x*R,w,x),[.03,.03,.032],M(2));for(let O=0;O<5;O++)e.geo(A(new Ne(c*.2,.01,c*.6).translate(0,-.02,c*.36).rotateY(O*1.25664),x*R,w,x),U.map(y=>y*.7),M(2))}if(!i.bare){let O=c+.062,y=.36,C=t?16:8,D=M(1.5),I=[.01,.01,.012],H=x*(h-.012),B=x*(h-y);for(let Z=0;Z<C;Z++){let ft=-.42+Z/C*3.98,dt=-.42+(Z+1)/C*3.98,Lt=(vt,q)=>[q,Math.min(d-.07,c+Math.sin(vt)*O),w+Math.cos(vt)*O],It=[Lt(ft,H),Lt(dt,H),Lt(dt,B),Lt(ft,B)],qt=(ft+dt)/2,j=[0,-Math.sin(qt),-Math.cos(qt)],st=[[0,0],[0,0],[0,0],[0,0]];x>0?e.quad(It[0],It[3],It[2],It[1],j,st,I,D):e.quad(It[0],It[1],It[2],It[3],j,st,I,D)}let Y=new dn(O,C+6).rotateY(x*Math.PI/2).translate(B,c,w);e.geo(Y,I,D)}}if(t&&n<7&&!i.open&&!i.bare){let w=M(9),x=[.035,.035,.038],E=iu(a,1).map(([y,C,D,I])=>{let H=y>u-1.6||y<-u+.9,B=h*I*.88,Y=D-(H?.3:.09),Z=y*.955;return[[B*.9,C+.05,Z],[B,C+.12,Z],[B,Y,Z],[B*.6,Y+.01,Z],[0,Y+.01,Z]]});p(E,9,x),[E[0],E[E.length-1]].forEach((y,C)=>{let D=C?1:-1,I=y[0][2],H=[[-y[1][0],y[1][1],I],[y[1][0],y[1][1],I],[y[2][0],y[2][1],I],[-y[2][0],y[2][1],I]],B=[[0,0],[0,0],[0,0],[0,0]];D>0?e.quad(H[0],H[1],H[2],H[3],[0,0,1],B,x,w):e.quad(H[1],H[0],H[3],H[2],[0,0,-1],B,x,w)});let U=E.filter(y=>y[0][2]>u-1.5).reduce((y,C)=>Math.min(y,C[4][1]),9),v=u-.88,O=Math.max(.36,U-.02);e.box(0,O,v,h*.62,.17,.62,0,[.2,.2,.21],w);for(let y of[-1,1])e.box(y*h*.22,O+.17,v,h*.16,.045,.52,0,[.42,.05,.04],w),e.box(y*h*.6,O,v+.14,h*.22,.12,.26,0,[.03,.03,.034],w);e.box(0,O-.12,u-.36,h*1.1,.24,.05,0,[.26,.27,.28],w);for(let y=0;y<6;y++)e.box(0,O-.1+y*.038,u-.33,h*1.05,.012,.012,0,[.1,.1,.105],w);e.box(0,.34,u-.24,h*1.5,.12,.07,0,[.3,.3,.31],w),e.box(0,.38,-u+.22,h*1.5,.12,.07,0,[.3,.3,.31],w),e.geo(new pe(.02,.02,h*1.1,6).rotateZ(1.5708).translate(0,O+.1,v+.36),[.05,.05,.055],w)}if(i.mir!==0)for(let w of[-1,1]){let x=new Ce(.115,t?10:5,t?8:4).scale(.95,.72,.62).translate(w*(h+.055),i.my||.99,i.mz??.55);e.geo(x,[1,1,1],M(.4)),t&&e.box(w*(h-.06),(i.my||.99)-.075,i.mz??.55,.16,.035,.07,0,[.02,.02,.022],M(1))}if(i.extra&&i.extra(e,M,t),t&&i.cabin!==0&&!i.open){let w=Math.min(1,(r-.3)/1.14)+(r>1.7?.16:0);for(let x of i.seats||[.05,-.85])for(let E of[-1,1])e.box(E*h*.42,.55,x-.18,.46,.55*w,.13,0,[.05,.045,.04],M(6)),e.box(E*h*.42,1.1*w,x-.2,.24,.16,.09,0,[.05,.045,.04],M(6));e.geo(new Ce(.105,8,7).scale(.9,1.15,1).translate(h*.42,1.09*w,.02),[.45,.28,.2],M(6.3)),e.geo(new vn(.17,.3,3,8).scale(1.1,1,.7).translate(h*.42,.76*w,.02),[.12,.14,.2],M(6.3))}if(i.bare||e.box(0,.16,0,s*.8,.1,n*.88,0,[.012,.012,.013],M(1)),t)for(let w of[-1,1])!i.sign&&!i.bare&&n<6&&e.geo(new pe(.035,.035,.1,8).rotateX(1.5708).translate(w*h*.62,.27,-u+.03),[.3,.3,.31],M(1));if(i.wing){e.box(0,i.wing,-u+.22,s*.86,.035,.32,0,[1,1,1],M(.4));for(let w of[-1,1])e.box(w*s*.26,.86,-u+.26,.05,i.wing-.86,.16,0,[.02,.02,.02],M(1)),e.box(w*s*.43,i.wing-.05,-u+.22,.03,.14,.36,0,[1,1,1],M(.4));e.box(0,.17,-u+.04,s*.66,.12,.12,0,[.02,.02,.02],M(1))}if(i.scoop&&(e.box(0,.94,u-1.35,.62,.085,.72,0,[1,1,1],M(.4)),e.box(0,.955,u-.985,.52,.05,.02,0,[.01,.01,.01],M(1))),i.cop){e.box(0,r+.02,-.1,1.12,.05,.3,0,[.02,.02,.022],M(1));for(let w of[-1,1])e.box(w*.31,r+.07,-.1,.5,.12,.27,0,[.5,.5,.55],M(7));e.box(0,.42,u+.05,s*.62,.3,.1,0,[.015,.015,.016],M(1))}return i.sign&&(e.box(0,r+.03,-.15,.34,.33,1.15,0,[1,1,1],M(5)),e.box(0,r+0,-.15,.5,.04,1,0,[.02,.02,.02],M(1))),e.build()}var vi=(i,t,e,n={})=>{let s=i/2,r=i/4.85;return{L:i,W:t,H:e,wr:n.wr||.34,wb:[s-.93,-s+1],prof:[[-s,.36,.84,.72],[-s+.05,.28,.93,.86],[-s+.25,.22,.99,.945],[-s+.7,.19,1,.99],[-s+1.5,.18,.97,1],[0,.18,.94,1],[s-1.5,.18,.935,.997],[s-.8,.19,.87,.975],[s-.3,.21,.79,.9],[s-.08,.25,.71,.78],[s,.33,.6,.62]],cab:[[-s+.55*r,.97,.995,.84,.8],[-s+1*r,.96,e-.22,.89,.74],[-s+1.45*r,.95,e-.06,.92,.7],[-s+2*r,.93,e,.93,.685],[s-2.6,.92,e,.93,.685],[s-2.15,.92,e-.07,.93,.7],[s-1.7,.915,e-.27,.92,.755],[s-1.24,.91,.935,.9,.81]],my:.985,mz:s-1.78,ly:.655,belt:.94,...n}},zd={sedan:vi(4.85,1.86,1.44),taxi:vi(4.95,1.88,1.5,{sign:1}),police:vi(4.95,1.9,1.47,{cop:1}),limo:vi(8.6,1.92,1.48,{seats:[2.1,.9,-.4,-1.7,-2.6]}),sport:{...vi(4.55,1.98,1.2,{wr:.355}),cal:[.75,.04,.03],rim:[.44,.45,.47],prof:[[-2.27,.4,.84,.76],[-2.2,.26,.9,.9],[-1.9,.18,.945,.985],[-1.35,.14,.95,1],[-.6,.13,.86,.975],[.2,.13,.81,.965],[.9,.13,.83,.985],[1.4,.13,.82,.99],[1.8,.14,.73,.95],[2.1,.16,.62,.87],[2.27,.2,.48,.7]],cab:[[-1.95,.92,.945,.78,.72],[-1.3,.9,1.06,.83,.66],[-.75,.86,1.17,.86,.635],[-.35,.84,1.2,.87,.63],[.05,.82,1.17,.87,.645],[.5,.815,1.02,.865,.7],[1.02,.81,.83,.85,.77]],ly:.56,my:.9,mz:.6,belt:.83,wb:[1.36,-1.32],seats:[-.2]},muscle:{...vi(4.9,1.97,1.29,{wr:.36}),cal:[.75,.55,.05],rim:[.44,.45,.47],prof:[[-2.45,.44,.86,.88],[-2.39,.32,.97,.955],[-2.1,.23,1,.99],[-1.3,.19,1,1],[-.5,.18,.95,.985],[.4,.18,.94,.985],[1.3,.18,.95,1],[2,.2,.93,.985],[2.34,.25,.89,.945],[2.45,.36,.78,.88]],cab:[[-2.05,.985,.995,.86,.8],[-1.4,.98,1.12,.88,.73],[-.85,.96,1.26,.9,.7],[-.35,.945,1.29,.9,.69],[.05,.94,1.25,.9,.705],[.42,.94,1.1,.89,.755],[.78,.94,.955,.87,.82]],ly:.7,my:1,mz:.38,belt:.95,wb:[1.5,-1.42],seats:[-.32],scoop:1},hyper:{...vi(4.62,2.06,1.12,{wr:.365}),cal:[.75,.55,.05],rim:[.1,.1,.11],prof:[[-2.31,.42,.8,.8],[-2.24,.28,.88,.93],[-1.9,.17,.93,.995],[-1.3,.13,.92,1],[-.55,.12,.8,.955],[.3,.12,.74,.94],[1,.12,.77,.985],[1.45,.12,.76,1],[1.85,.12,.64,.96],[2.15,.13,.5,.88],[2.31,.16,.36,.72]],cab:[[-1.7,.9,.925,.62,.54],[-1,.86,1.02,.74,.56],[-.45,.8,1.1,.81,.575],[0,.77,1.12,.84,.58],[.45,.755,1.06,.85,.61],[.9,.75,.93,.85,.66],[1.4,.745,.765,.82,.74]],ly:.5,my:.86,mz:.92,belt:.77,wb:[1.42,-1.36],seats:[.1],wing:1.08},moto:{moto:1,L:2.12,W:.78,H:1.1,wr:.32},suv:{...vi(5,2,1.82,{wr:.4}),prof:[[-2.5,.42,1.04,.84],[-2.44,.32,1.12,.93],[-2.1,.26,1.15,.99],[-1.4,.25,1.12,1],[0,.25,1.09,1],[1.2,.25,1.09,1],[1.9,.27,1.05,.98],[2.3,.31,.98,.91],[2.44,.35,.9,.84],[2.5,.42,.8,.74]],cab:[[-2.42,1.1,1.16,.9,.84],[-2.25,1.1,1.56,.92,.79],[-2.05,1.1,1.77,.935,.755],[-1.6,1.1,1.82,.94,.75],[.1,1.08,1.82,.94,.75],[.5,1.075,1.76,.94,.76],[.9,1.07,1.47,.93,.8],[1.32,1.06,1.09,.92,.85]],ly:.82,my:1.17,mz:.82,belt:1.09,wb:[1.5,-1.45],seats:[.15,-.85]},bus:{box:1,L:12.4,W:2.6,H:4.1,wr:.5,wb:[4.2,-3.4],belt:1.4,prof:[[-6.2,.45,1.35,.95],[-6.05,.35,1.4,1],[6,.35,1.4,1],[6.2,.45,1.35,.95]],cab:[[-6.15,1.4,4,.99,.95],[-6,1.4,4.1,.995,.96],[5.7,1.4,4.1,.995,.96],[6.15,1.4,4.05,.98,.93]],ly:.75,mir:0,cabin:0}},S1=Od(vi,zd),vr={...zd,...S1};var kd=`vec3 rxDx=dFdx(vO),rxDy=dFdy(vO); { vec3 o=vO; float f=vD.x,hw=vD.y,wr=vD.z,bl=vD.w,ax=abs(o.x),K=vK; vec3 n=normalize(vN0); float px=max(length(fwidth(o)),.0008); float sd=smoothstep(.55,.75,abs(n.x)); bool big=f>5.; vec3 paint=diffuseColor.rgb; float gap=0.;
  if(K>.1&&K<.3&&(sd>.5&&abs(o.z-((vE.x+vE.y)*.5+.02))<1.12&&o.y>.30||o.y>vE.w-.12&&n.y>.4)) diffuseColor.rgb=vec3(.86,.87,.88);
  int st=K<.1?int(K*50.+.01):0; if(K<.1&&fract(K*50.+.01)>.3&&ax<hw*.76&&o.z<vE.x-wr-.26&&o.z>vE.y+wr+.12&&n.y>.25) discard;
  if(K<.3){ float d1=length(vec2(o.z-vE.x,o.y-wr)),d2=length(vec2(o.z-vE.y,o.y-wr)),d=min(d1,d2); if(d<wr+.055&&ax>hw*.55&&o.y<bl) discard; 
    float lip=smoothstep(wr+.085,wr+.07,d)*step(o.y,bl); kR=.24; diffuseColor.rgb*=1.-.25*lip;
    #define LN(x) (1.-smoothstep(.0035,.0035+px,abs(x)))
    if(!big){ float s=sd*step(.30,o.y)*step(o.y,bl+.03); float dz=(vE.x+vE.y)*.5+.12; float hz=f>3.?1.35:.62; 
      gap+=s*(LN(o.z-(dz+(f>3.?.35:.12)))+LN(o.z-(vE.x-wr-.30+.10*(o.y-.5)))+(vE.w<1.3?0.:LN(o.z-(vE.y+wr+.10+.35*smoothstep(.55,.9,o.y)))))+sd*LN(o.y-.30)*step(o.z,vE.x-wr-.30)*step(vE.y+wr+.10,o.z);
      float hd=(1.-smoothstep(.0,.006+px,abs(o.y-(bl-.115))-.013))*(step(abs(o.z-(dz-.06)),.095)+(vE.w<1.3?0.:step(abs(o.z-(vE.y+wr+.36)),.095)))*sd; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55),hd*.55); gap+=hd*.0;
      gap+=step(.5,n.y)*(LN(ax-hw*.70)*step(f-1.45,o.z)*step(o.z,f-.30)+LN(o.z-(f-.30))*step(ax,hw*.70)+LN(o.z+f-.52)*step(ax,hw*.72)*step(o.z,-f+.8));
      float sill=smoothstep(.275,.265,o.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018),sill); kR=mix(kR,.75,sill); }
    diffuseColor.rgb*=1.-.82*clamp(gap,0.,1.); if(!big) diffuseColor.rgb*=mix(.42,1.,smoothstep(.18,bl*.72,o.y));
    /* front */
    float fr=smoothstep(f-.42,f-.40,o.z)*step(-.1,n.z),ly=vE.z,cx=ax/hw; 
    if(fr>.5&&o.y<ly+.16){ float g=(st==1||st==4?0.:1.)*step(cx,st==3?.56:st==2?.62:.44)*step(ly-(st==3?.34:.27),o.y)*step(o.y,ly-.03+(st==3?.10:0.)+.01*(1.-cx)); float lg=step(cx,.60)*step(o.y,.335)*step(.245,o.y); float sl=smoothstep(.35,.65,abs(fract(o.y*26.)-.5)*2.); if(g>.5){ diffuseColor.rgb=mix(vec3(.012),vec3(.24,.245,.25),sl*.75); kR=.35; float ed=max(smoothstep(.41,.42,cx),max(smoothstep(ly-.05,ly-.045,o.y),smoothstep(ly-.255,ly-.26,o.y))); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.63,.65),ed); } if(lg>.5){ diffuseColor.rgb=vec3(.012); kR=.8; }
      vec2 lp=vec2(cx-.72,(o.y-(ly+.005+.05*(cx-.6)))); float hl=step(abs(lp.x),st==4?.20:.235)*step(abs(lp.y),st==1?.026:st==4?.036:.052); if(st==2){ hl=0.; float r=length(vec2((cx-.79)*hw,o.y-ly-.005)); if(r<.118){ diffuseColor.rgb=mix(vec3(.80),vec3(.75,.76,.78),step(r,.095)); kR=.06; if(r<.095){ kR=.05; kE+=vec3(1.,.93,.80)*mix(.12,2.6,uNight)*smoothstep(.095,.02,r); } } } if(st==1&&abs(o.y-(ly+.035))<.011&&cx<.94){ diffuseColor.rgb=vec3(.9); kR=.05; kE+=vec3(.85,.95,1.)*mix(1.2,2.6,uNight); } if(st==4){ float ik=step(.26,cx)*step(cx,.84)*step(o.y,ly-.13)*step(.17,o.y); if(ik>.5){ diffuseColor.rgb=vec3(.010)+vec3(.03)*step(.8,abs(fract(o.y*22.)-.5)*2.); kR=.7; } } if(hl>.5&&!big||big&&step(abs(cx-.78),.12)*step(abs(o.y-ly),.09)>.5){ vec2 c2=vec2((fract((cx-.50)*5.2)-.5)/5.2*hw,lp.y); float r=length(c2); diffuseColor.rgb=mix(vec3(.05,.055,.06),vec3(.55,.57,.6),smoothstep(.036,.030,r)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9),smoothstep(.016,.012,r)); kR=.04; float dr=step(lp.y,-.036); kE+=vec3(1.,.95,.86)*(dr*mix(1.1,1.6,uNight)+smoothstep(.040,.010,r)*mix(.10,3.2,uNight)); } }
    /* back */
    float bk=smoothstep(f-.36,f-.34,-o.z)*step(n.z,.1); if(bk>.5){ float ty=ly+.12; float tl=step(.46,cx)*step(abs(o.y-ty-.02),big?.10:.062); float bar=step(cx,.46)*step(abs(o.y-ty-.02),st==1?.02:.010)*(big||st==2||st==3?0.:1.); if(st==2){ tl=step(length(vec2((cx-.74)*hw,o.y-ty+.02)),.085); } if(tl+bar>.5){ float c=smoothstep(.2,.8,abs(fract(cx*9.)-.5)*2.); diffuseColor.rgb=vec3(.20,.008,.008)+vec3(.1,.0,.0)*c; kR=.06; kE+=vec3(1.,.035,.02)*(mix(.05,.55,uNight)+vI.x*2.6)*(.55+.6*c); if(vI.w>.5&&cx>.70) kE=vec3(1.,.42,.03)*3.4*step(.5,fract(uT*1.35)); float rv=step(.50,cx)*step(cx,.60)*step(o.y,ty-.005); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.6),rv); kE*=1.-rv; } float pl=step(ax,.155)*step(abs(o.y-(ty-.17)),.075); if(pl>.5&&!big){ vec2 q=vec2(o.x/.31+.5,(o.y-(ty-.245))/.15); float ch=step(.22,q.y)*step(q.y,.72)*step(.08,q.x)*step(q.x,.92)*step(.30,fract(q.x*7.))*step(.35,fract(sin(dot(floor(vec2(q.x*21.,q.y*8.)),vec2(12.9,78.2)))*43758.5)); diffuseColor.rgb=mix(mix(vec3(.90),vec3(.05,.42,.16),max(step(abs(q.x-.5)*2.,1.)*step(.93,abs(q.x-.5)*2.),step(.78,abs(q.y-.5)*2.))),vec3(.03),ch); kR=.5; } diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.015),step(o.y,.36)*step(cx,.62)*(big?0.:1.)); }
    if(st==2){ float cb=0.; float cs=sd*(1.-smoothstep(.010,.010+px,abs(o.y-(bl-.27)))); if(cb+cs>.5){ diffuseColor.rgb=vec3(.80,.81,.83); kR=.06; } }
    if(big){ /* a city bus: doors on the right, a wave in a second colour, a skirt */ vec3 c2=mix(vec3(.93,.20,.36),vec3(.98,.52,.14),smoothstep(-f,f,o.z)); if(paint.r>paint.b*1.6) c2=vec3(.10,.16,.34); float wv=o.y-(.86+.24*sin(o.z*.42+.6)); diffuseColor.rgb=mix(diffuseColor.rgb,c2,sd*smoothstep(-.01,.01+px,wv)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05),step(o.y,.47)*sd);
      /* an advert between the wheels; on the side of the doors a shorter one */ if(sd>.5&&uRxOn>.5){ bool dr=o.x<0.; float z0=dr?.48:-2.62,z1=3.42,l=z1-z0,h=.80,y0=.50; vec2 q=vec2((o.z-z0)/l,(o.y-y0)/h); if(!dr) q.x=1.-q.x; if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){ float k=l/h/5.92; vec2 s=k<1.?vec2(k,1.):vec2(1.,1./k),e=vec2((dr?1.:-1.)/l,1./h)*s; vec3 c=rxAd(4,(q-.5)*s+.5,rxDx.zy*e,rxDy.zy*e,0.); diffuseColor.rgb=c; kE+=c*.55*uNight; kR=.3; } }
      if(o.x<0.&&sd>.5){ float dz=min(abs(o.z-5.35),abs(o.z+.35)); float dr=step(dz,.62)*step(.44,o.y)*step(o.y,1.39); if(dr>.5){ float fr2=max(smoothstep(.55,.56,dz),max(1.-smoothstep(.02,.03,dz),1.-smoothstep(.50,.51,o.y))); diffuseColor.rgb=mix(vec3(.012,.014,.016),vec3(.10),fr2); kR=mix(.05,.5,fr2); kE+=vec3(1.,.84,.58)*.20*uNight*(1.-fr2)*smoothstep(.5,1.4,o.y); } } } }
  else if(K>3.5&&K<4.5){ float v=o.z,e=0.; diffuseColor.rgb=vec3(.010,.012,.014); kR=.03; kG=1.; float s=smoothstep(.45,.6,abs(n.x)); if(big){ /* two decks of lit windows with people behind them, painted panels between, the line on a board in front */
      float y=o.y,lo=step(1.45,y)*step(y,2.26),up=step(2.88,y)*step(y,3.66),b0=y>2.6?2.88:1.45; bool sdw=abs(n.x)>.5; float dp=(.5-abs(fract(o.z/1.5)-.5))*1.5; float w=(lo+up)*(sdw?step(.065,dp)*step(abs(o.z),f-.42):step(ax,hw*.90)*(o.z<0.?up:1.)*(y>2.6?step(.035,ax):1.));
      vec3 c2=mix(vec3(.93,.20,.36),vec3(.98,.52,.14),smoothstep(-f,f,o.z)); if(vC3.r>vC3.b*1.6) c2=vec3(.10,.16,.34); vec3 pn=mix(c2,vC3,smoothstep(-.01,.01+px,y-(2.42+.20*sin(o.z*.42+.6)))); pn*=1.-.25*(smoothstep(.10,.065,dp)*(lo+up)*(sdw?1.:0.));
      if(w<.5){ diffuseColor.rgb=pn; kR=.26; kG=0.; if(o.z>0.&&!sdw&&abs(y-2.57)<.19&&ax<.98){ vec2 q=vec2(o.x*22.,(y-2.38)*22.); float ch=floor(q.x/5.),on=step(.42,fract(sin(dot(floor(q),vec2(12.9,78.2)))*43758.5))*step(1.,mod(floor(q.x),5.))*step(1.2,q.y)*step(q.y,7.2)*step(.25,fract(ch*.37+.1)); diffuseColor.rgb=vec3(.01); kR=.4; kE+=vec3(1.,.55,.08)*on*smoothstep(.48,.30,length(fract(q)-.5))*mix(1.1,2.4,uNight); } }
      else { float u=sdw?o.z:o.x*1.1+20.; float id=floor(u/.75),hs=fract(sin(id*12.9898+(y>2.6?7.7:0.)+sign(o.x)*(sdw?3.1:0.))*43758.5453); vec2 q=vec2((fract(u/.75)-.5)*.75+(hs-.5)*.16,y-b0); float man=step(.40,hs)*max(1.-smoothstep(.095,.115,length((q-vec2(0.,.42))*vec2(1.,.84))),(1.-smoothstep(.19,.21,abs(q.x)+max(0.,q.y-.18)*.9))*step(q.y,.30)); if(!sdw&&o.z>0.&&y<2.6) man=1.-smoothstep(.0,.03,length((vec2(o.x-.62,q.y-.34))*vec2(1.,.8))-.13);
        vec3 inn=mix(vec3(1.,.80,.52),vec3(.86,.92,1.),step(2.6,y)*.55)*(.34+.5*smoothstep(0.,.8,q.y)+1.1*smoothstep(.03,.0,abs(q.y-.70))); inn*=mix(1.,.10,man); kE+=inn*mix(.035,.34,uNight); } } else { float dz=(vE.x+vE.y)*.5+.12+(f>3.?.35:.12); e=s*(1.-smoothstep(.045,.045+px,abs(o.z-dz+.02))); if(f>3.) e=max(e,s*(1.-smoothstep(.04,.04+px,abs(mod(o.z+.3,1.35)-.67)))); float edge=smoothstep(vE.w-.085,vE.w-.075,o.y)*s; e=max(e,edge); e=max(e,s*(1.-smoothstep(bl+.016,bl+.022,o.y))); }
    float ps=smoothstep(.12,.30,abs(n.x))*(1.-smoothstep(.45,.6,abs(n.x)))*(big?0.:1.); diffuseColor.rgb=mix(diffuseColor.rgb,vC3,ps); if(ps>.5){ kR=.24; kG=0.; } diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014),e); if(e>.5){ kR=.3; } }
  else if(K>.5) { diffuseColor.rgb=vC2; kR=K>5.5?.9:.42; } if(K>.3&&K<.5) kR=.24; if(K>.9&&K<1.1) kR=vC2.r>.3?.28:.8; if(K>1.4&&K<2.3) kR=vC2.r>.2?.26:.86; }`;var fs={uNight:{value:0},uT:{value:0}},yi=[.03,.03,.033],La=[.5,.51,.53],E1=[.022,.022,.024],Hd=(i,t,e,n,s,r)=>{let a=Math.sign(t),o=c=>({aK:[c],aD:[r.f,1.2,n,1.2],aE:[e>0?e:99,e>0?99:e,.8,3]}),l=c=>c.rotateZ(-a*Math.PI/2).translate(t,n,e);i.geo(l(new pe(n,n,s,18)),E1,o(2)),i.geo(l(new pe(n*.62,n*.55,.03,12).translate(0,s/2,0)),[.33,.33,.34],o(2));for(let c=0;c<6;c++)i.geo(l(new Ne(.07,.05,.07).translate(Math.cos(c*1.047)*n*.36,s/2+.01,Math.sin(c*1.047)*n*.36)),[.08,.08,.08],o(2))},Na=()=>new _r({aK:1,aD:4,aE:4});function w1(){let i=Na(),t=8.1,e={f:t},n=h=>({aK:[h],aD:[t,1.27,.5,1.2],aE:[5.9,-4.5,.8,4]}),s=n(.4),r=n(1),a=[1,1,1];i.box(0,1.22,-1.35,2.54,2.78,13.5,0,a,s);for(let h of[-1,1])for(let u=0;u<12;u++)i.box(h*1.275,1.26,-7.5+u*1.12,.014,2.7,.05,0,[.9,.9,.9],s);for(let h of[-1,1])for(let u of[-8.1,5.4])i.box(h*1.24,1.2,u,.1,2.82,.08,0,La,r);i.box(0,1.05,-1.35,2.5,.2,13.4,0,yi,r),i.box(0,1.24,-8.115,2.4,2.7,.03,0,[.96,.96,.96],s),i.box(0,1.24,-8.14,.03,2.7,.03,0,yi,r);for(let h of[-1,1])i.box(h*.35,1.3,-8.15,.035,2.6,.04,0,La,r),i.box(h*.85,1.3,-8.15,.035,2.6,.04,0,La,r),i.box(h*.95,.72,-8.1,.44,.15,.05,0,[1,.03,.02],n(8.2)),i.box(h*1.15,.45,-2.2,.05,.5,4.6,0,La,r);i.box(0,.5,-8.05,2.4,.12,.08,0,[.75,.05,.04],r);for(let h=0;h<5;h++)i.box(-.96+h*.48,.505,-8.055,.22,.11,.08,0,[.9,.9,.88],r);i.box(0,.68,-8.1,.52,.13,.03,0,[.9,.9,.9],r);let o=new Ne(2.46,2.75,2.2,1,6,3),l=o.attributes.position;for(let h=0;h<l.count;h++){let u=l.getY(h),d=l.getZ(h);d>.9&&l.setZ(h,d-Math.max(0,u)*.14),u>1.3&&l.setX(h,l.getX(h)*.94)}o.computeVertexNormals(),i.geo(o.translate(0,2.2,6.95),a,n(.5)),i.box(0,3.5,6.5,2.3,.42,1.3,0,a,n(.5)),i.box(0,.38,7,2.44,.5,2.1,0,yi,r);let c=new yn(2.2,1.06).rotateX(-.14).translate(0,2.72,8);i.geo(c,[.02,.03,.035],n(1));for(let h of[-1,1])i.box(h*1.235,2.2,7.15,.02,.85,1.05,0,[.02,.03,.035],r),i.box(h*.9,.72,8.02,.42,.22,.06,0,[1,.95,.85],n(8)),i.box(h*1.42,2.3,7.85,.2,.7,.1,0,yi,r);i.box(0,1.1,8.03,1.7,.75,.05,0,yi,r);for(let h=0;h<4;h++)i.box(0,1.2+h*.17,8.06,1.6,.03,.02,0,La,r);i.box(0,.55,5.1,1,.3,2.6,0,yi,r);for(let h of[6.9,3.5])for(let u of[-1,1])Hd(i,u*1.07,h,.5,h>5?.32:.56,e);for(let h of[-4,-5.3,-6.6])for(let u of[-1,1])Hd(i,u*1.07,h,.5,.36,e);return i.build()}var au=(i,t)=>{let e=Na();for(let n of[i,t]){let s=n.index?n.toNonIndexed():n,r=(a,o)=>{let l=s.attributes[o].array;for(let c=0;c<l.length;c++)a.push(l[c])};r(e.p,"position"),r(e.n,"normal"),r(e.u,"uv"),r(e.c,"color");for(let a of["aK","aD","aE"])r(e.x[a],a)}return e.build()},Gd={...vr.van,L:5.2};function T1(i){let t=Na(),e=[3,1.13,.36,1.2],n=u=>({aK:[u],aD:e,aE:[1.75,-1.6,.8,3.1]}),s=[.96,.95,.91],r=n(1),a=[.02,.03,.035],o=new Ne(2.28,2.35,4.5,2,2,2),l=o.attributes.position;for(let u=0;u<l.count;u++)l.getY(u)>1&&(l.setX(u,l.getX(u)*.95),l.setZ(u,l.getZ(u)*.985));o.computeVertexNormals(),t.geo(o.translate(0,1.85,-1.05),s,r);let c=new Ne(2.2,.85,1.5,1,1,2),h=c.attributes.position;for(let u=0;u<h.count;u++)h.getZ(u)>.5&&h.setY(u,h.getY(u)*.55-.05);c.computeVertexNormals(),t.geo(c.translate(0,2.58,1.85),s,r);for(let u of[-1,1])t.box(u*1.145,1.75,-.4,.02,.5,1,0,a,r),t.box(u*1.145,1.75,-2.4,.02,.5,.8,0,a,r),t.box(u*1.143,1.25,-1.05,.012,.1,4.4,0,[1,1,1],n(.4)),t.box(u*1.143,1.08,-1.05,.012,.05,4.4,0,[1,1,1],n(.4)),t.box(u*.98,.95,-3.31,.16,.34,.03,0,[1,.03,.02],n(8.2));return t.box(0,1.85,-3.31,1.3,.55,.02,0,a,r),t.box(0,.86,-3.32,.52,.12,.02,0,[.9,.9,.9],r),t.box(.45,3.02,-1.2,.5,.12,.5,0,[.7,.7,.7],r),au(lc({...Gd,mir:1},i),t.build())}function Vd(i){let t=Na(),e=a=>({aK:[a],aD:[2.6,1.02,.36,1.12],aE:[1.75,-1.6,.8,2.1]}),n=e(1),s=[.72,.03,.04],r=[.93,.93,.9];t.box(0,2.1,.55,1.5,.06,.34,0,yi,n);for(let a of[-1,1])t.box(a*.48,2.16,.55,.5,.17,.3,0,[1,.6,.05],e(7));t.box(0,2.1,-2.2,1.5,.05,.22,0,yi,n),t.box(0,2.15,-2.2,1.4,.12,.18,0,[1,.6,.05],e(7));for(let a=0;a<8;a++){let o=a%2?r:s,l=-.85+a*.243;new le().setAttribute("position",new Xt([l,.62,-2.63,l+.2,1,-2.63,l+0,1,-2.63,l,.62,-2.63,l+.243,.62,-2.63,l+.243,1,-2.63],3)),t.box(l+.12,.62,-2.62,.243,.36,.03,0,o,n);for(let h of[-1,1])t.box(h*1.025,.78,-1.9+a*.5,.03,.26,.5,0,o,n)}return au(lc({...Gd},i),t.build())}var Ve={};for(let i of["sedan","hatch","lumo","suv","coupe","pickup","van"])Ve[i]={L:vr[i].L,W:vr[i].W,H:vr[i].H,geo:t=>lc(vr[i],t),cap:46};Ve.pickup.cap=Ve.coupe.cap=Ve.lumo.cap=Ve.van.cap=24;Ve.truck={L:16.2,W:2.55,H:4,geo:w1,cap:18};Ve.camp={L:6.3,W:2.28,H:3.1,geo:T1,cap:22};Ve.kombi={L:5.3,W:2.04,H:2.3,geo:Vd,cap:3};function A1(i){let t=Na(),e=o=>({aK:[o],aD:[4,1.3,.36,1.12],aE:[1.75,-1.6,.8,2.1]}),n=e(1),s=[.98,.72,.02],r=[.03,.03,.03];for(let o=0;o<10;o++){let l=-1.62+o*.36,c=new Ne(.36,.95,.09);c.rotateX(-.25).translate(l,.62,3.15-(l+1.6)*.26),t.geo(c,o%2?s:r,n);let h=new Ne(.36,.14,.16).translate(l,1.1,3.28-(l+1.6)*.26);t.geo(h,s,n)}t.box(0,.5,2.75,.9,.2,.6,0,yi,n);for(let o of[-1,1])t.box(o*1.5,1.1,3.1-(o+1)*.42,.04,.75,.04,0,[1,.25,.02],n);let a=new pe(1,.45,.95,4,1).rotateY(Math.PI/4).scale(1,1,1.5).translate(0,2.35,-1.2);return t.geo(a,s,n),au(Vd(i),t.build())}Ve.plug={L:6.2,W:2.5,H:2.9,geo:A1,cap:2};var R1=Object.keys(Ve),su={},C1=(i,t)=>{var e;return su[e=i+t]||(su[e]=Ud(Ve[i].geo(t)))},Da=[15921904,15001063,14672612,1381914,2764083,9212054,12172480,5988198,9245977,11740703,1720186,2911912,2054725,12167564,14725152],ds=[2060213,13185066,15329766,3115605,14715424,3359066],ru=null;function I1(i){if(ru)return ru;let t=new(i?be:ha)({vertexColors:!0,roughness:.3,metalness:0});return i||(t.clearcoat=.85,t.clearcoatRoughness=.05),t.onBeforeCompile=e=>{Object.assign(e.uniforms,fs),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aK; attribute vec4 aD,aE,aI; attribute vec2 aJ; varying float vK; varying vec3 vC2,vO,vN0,vC3; varying vec4 vD,vE,vI;`).replace("#include <project_vertex>",`vK=aK; vO=position; vC2=color; vN0=normal; vD=aD; vE=aE; vI=aI; vC3=instanceColor.rgb;
      if(aK>1.7&&aK<2.3){ float az=position.z>0.?aE.x:aE.y; vec2 q=transformed.yz-vec2(aD.z,az); float c=cos(aI.y),s=sin(aI.y); transformed.yz=vec2(aD.z,az)+vec2(q.x*c-q.y*s,q.x*s+q.y*c); }
      else { float f=aD.x,h=fract(sin(dot(floor(position.xy*5.),vec2(12.9,78.2)))*43758.5); float a=smoothstep(f-1.0,f,position.z)*aJ.x,b=smoothstep(-f+1.0,-f,position.z)*aJ.y; transformed.z+=-a*(.42+.30*h)+b*(.38+.28*h); transformed.y+=(a*.16+b*.12)*(h-.25); transformed.x+=(a+b)*.10*(h-.5); }
      #include <project_vertex>`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight,uT; varying float vK; varying vec3 vC2,vO,vN0,vC3; varying vec4 vD,vE,vI; float kR=.3,kG=0.; vec3 kE=vec3(0.); const float uRxOn=0.; vec3 rxAd(int a,vec2 b,vec2 c,vec2 d,float e){ return vec3(1.); }`).replace("#include <color_fragment>",`#include <color_fragment>
`+kd).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=kR;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
if(vK<.5&&kR<.25) metalnessFactor=.3;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=kE; if(vK>7.9&&vK<8.1) totalEmissiveRadiance+=vC2*mix(.7,3.,uNight); if(vK>8.1) totalEmissiveRadiance+=vC2*(mix(.10,.6,uNight)+vI.x*2.6)+(vI.w>.5?vec3(1.,.4,.02)*2.5*step(.5,fract(uT*1.35)):vec3(0.)); if(vK>6.5&&vK<7.5){ float f=fract(uT*1.9+(vO.x>0.?0.:.5)+(vO.z<0.?.25:0.)); totalEmissiveRadiance+=vec3(1.,.48,.03)*(.25+vI.z*step(f,.28)*7.); }`)},ru=t}function Wd(i,t,e=1){let n={},s=new Gt,r=new oe,a=new Xe,o=new xn,l=new k,c=new k(1,1,1),h=I1(t);for(let v of R1)for(let O of v==="truck"?[0]:[0,1]){let y=O?Math.min(16,Ve[v].cap):Ve[v].cap,C=C1(v,O),D=new le;D.index=C.index;for(let Y in C.attributes)D.setAttribute(Y,C.attributes[Y]);let I=new gi(new Float32Array(y*4),4),H=new gi(new Float32Array(y*2),2);I.setUsage(tc),H.setUsage(tc),D.setAttribute("aI",I),D.setAttribute("aJ",H);let B=new _n(D,h,y);B.castShadow=B.receiveShadow=!0,B.frustumCulled=!1;for(let Y=0;Y<y;Y++)B.setColorAt(Y,s.set(16777215));B.count=0,B.aI=I,B.aJ=H,B.cap=y,n[v+O]=B,i.add(B)}let u=new _n(new yn(1,1).rotateX(-Math.PI/2),new qe({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u=(uv-.5)*2.; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; void main(){ vec2 q=max(abs(u)-vec2(.56,.80),0.)/vec2(.44,.20); float a=max(0.,1.-length(q)); gl_FragColor=vec4(0.,0.,0.,.72*a*a*(3.-2.*a)); }",polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-7}),260);u.frustumCulled=!1,u.renderOrder=1,i.add(u);let d=document.createElement("canvas");d.width=1024,d.height=210;{let v=d.getContext("2d");v.fillStyle="#6a49c8",v.fillRect(0,0,1024,210),v.fillStyle="#ffe9a0",v.beginPath(),v.arc(110,105,62,0,7),v.fill(),v.fillStyle="#6a49c8",v.beginPath(),v.arc(142,86,56,0,7),v.fill(),v.fillStyle="#fff",v.font="900 120px Overpass,Arial",v.textBaseline="middle",v.fillText("ZASPANKO",215,88),v.font="700 44px Overpass,Arial",v.fillStyle="#e8defc",v.fillText("vzmetnice, po katerih spi\u0161 \u0161e v koloni",218,168)}let m=new Ni(d);m.colorSpace=Ge,m.anisotropy=8;let g=new le,M=[],p=[];for(let v of[-1,1]){let O=v*1.29,y=v>0?5.2:-7.9,C=v>0?-7.9:5.2;M.push(O,1.35,y,O,1.35,C,O,3.9,C,O,1.35,y,O,3.9,C,O,3.9,y),p.push(0,0,1,0,1,1,0,0,1,1,0,1)}g.setAttribute("position",new Xt(M,3)),g.setAttribute("uv",new Xt(p,2)),g.computeVertexNormals();let f=new _n(g,new be({map:m,roughness:.55}),3);f.frustumCulled=!1,i.add(f);let S=420,L=new Float32Array(S*3),b=new Float32Array(S*3),A=new Float32Array(S),R=new le;R.setAttribute("position",new ye(L,3)),R.setAttribute("c",new ye(b,3)),R.setAttribute("s",new ye(A,1));let w={value:400},x=new is(R,new qe({transparent:!0,depthWrite:!1,blending:cr,uniforms:{uS:w},vertexShader:"attribute vec3 c; attribute float s; varying vec3 v; uniform float uS; void main(){ v=c; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=clamp(s*uS/-p.z,0.,160.); gl_Position.z-=.004*gl_Position.w; }",fragmentShader:"varying vec3 v; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=max(0.,1.-d); gl_FragColor=vec4(v*(a*a*.55+pow(a,8.)*1.2),1.); }"}));x.frustumCulled=!1,x.renderOrder=5,i.add(x);let E=new _n(new yn(1,1).rotateX(-Math.PI/2).translate(0,0,-.5),new qe({transparent:!0,depthWrite:!1,blending:cr,vertexShader:"varying vec2 u,w; varying vec3 c; void main(){ u=vec2(uv.x*2.-1.,1.-uv.y); c=instanceColor; vec4 p=instanceMatrix*vec4(position,1.); w=p.xz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"varying vec2 u,w; varying vec3 c; void main(){ float x=abs(u.x)-.62; float d=u.y; float a=exp(-x*x*22.)*smoothstep(0.,.08,d)*pow(max(0.,1.-d),1.4); float g=.66+.34*sin(w.x*3.1+sin(w.y*1.7)*2.)*sin(w.y*5.7+w.x); gl_FragColor=vec4(c*a*g,1.); }",polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),150);E.setColorAt(0,s.set(0)),E.frustumCulled=!1,E.renderOrder=2,i.add(E);let P=0,U=(v,O,y,C,D,I,H)=>{if(P>=S)return;let B=P++;L[B*3]=v,L[B*3+1]=O,L[B*3+2]=y,b[B*3]=C,b[B*3+1]=D,b[B*3+2]=I,A[B]=H};return{lamp:U,size:v=>{w.value=v},begin(){for(let v in n)n[v].count=0;u.count=f.count=E.count=0,P=0},add(v,O,y,C,D,I){let H=n[v.k+(C<46&&v.k!=="truck"?1:0)];if(H.count>=H.cap&&(H=n[v.k+0]),H.count>=H.cap)return;let B=H.count++,Y=Ve[v.k];o.set(y,v.h,v.roll||0,"YXZ"),r.compose(l.set(v.x,O+(v.y||0),v.z),a.setFromEuler(o),c),H.setMatrixAt(B,r),H.setColorAt(B,s.set(v.cl)),H.aI.setXYZW(B,v.br,v.sp%6.2832,v.on?1:0,v.hz?1:0),H.aJ.setXY(B,v.cf||0,v.cr||0),v.zs&&f.count<3&&f.setMatrixAt(f.count++,r);let Z=Math.sin(v.h),ft=Math.cos(v.h);u.count<260&&(o.set(y,v.h,0,"YXZ"),r.compose(l.set(v.x,O+.03,v.z),a.setFromEuler(o),new k(Y.W*1.42,1,Y.L*1.16)),u.setMatrixAt(u.count++,r));let dt=ft>0,Lt=Y.L/2,It=Y.W*.38,qt=v.k==="truck";if(dt){let j=v.br,st=D*.35+j*(.35+.45*D);if(st>.04&&!(v.hz&&!j))for(let vt of[-1,1])U(v.x-Z*Lt+ft*vt*It,O+(qt?.8:.82),v.z-ft*Lt-Z*vt*It,st,st*.05,st*.03,.75+D*.7+j*.5)}else if(D>.05)for(let j of[-1,1])U(v.x+Z*Lt+ft*j*It,O+.68,v.z+ft*Lt-Z*j*It,.8*D,.74*D,.6*D,1.5+D*1.3);if(v.hz&&fs.uT.value*1.35%1>.5)for(let j of[-1,1])U(v.x-Z*Lt+ft*j*It,O+.82,v.z-ft*Lt-Z*j*It,.9,.38,.02,1.5);if(v.on){let j=fs.uT.value*1.9%1;for(let st of[-1,1])(j+(st>0?0:.5))%1<.28&&U(v.x+ft*st*.48,O+2.35,v.z-Z*st*.48,1.2,.58,.05,4.2)}if(I&&E.count<150&&C<150){let j=dt?v.z-ft*Lt:v.z+ft*Lt,st=(dt?.16+.5*v.br:.55)*I*(.3+.7*D),vt=Math.min(13,3+C*.1);r.makeTranslation(v.x,O+.035,j).scale(l.set(Y.W*1.05,1,vt)),E.setColorAt(E.count,dt?s.setRGB(st,st*.07,st*.05):s.setRGB(st,st*.92,st*.76)),E.setMatrixAt(E.count++,r)}},end(){for(let v in n){let O=n[v];O.visible=O.count>0,O.count&&(O.instanceMatrix.needsUpdate=O.instanceColor.needsUpdate=O.aI.needsUpdate=O.aJ.needsUpdate=!0)}u.instanceMatrix.needsUpdate=!0,f.visible=f.count>0,f.instanceMatrix.needsUpdate=!0,E.visible=E.count>0,E.count&&(E.instanceMatrix.needsUpdate=E.instanceColor.needsUpdate=!0),R.setDrawRange(0,P);for(let v of["position","c","s"])R.attributes[v].needsUpdate=!0}}}var Se=[-4.4,-8.15],Xd=-11.9,Pe=54,Xi=-120,Ua=560,yr=-6.3,qd=[["hatch",30],["sedan",20],["suv",20],["van",7],["lumo",6],["coupe",4],["pickup",4],["camp",4],["truck",11]];function Yd(i,t){let e=Ca(i.seed),n=qd.reduce((p,f)=>p+f[1],0)+(i.camp||0),s=1,r=20,a={t:0,lanes:[[],[]],opp:[[],[]],wrecks:[],van:null,inc:null,pas:0,pasOn:!1,back:0,flow:i.flow,nerves:100,queue:0,slow:0,v0:i.v0,parts:[],cones:[],crew:[],passed:0,next:i.first,cool:0,done:0},o=p=>{for(;;){let f=e()*n;for(let[S,L]of qd){let b=S==="camp"?L+(i.camp||0):L;if((f-=b)<0){if(S==="truck"&&p!==1)break;return S}}}},l=0,c=(p,f,S)=>{let L=o(p);/truck|camp/.test(L)?l>0?L="hatch":l=2:l--;let b={id:s++,k:L,L:Ve[L].L,l:p,z:f,v:S,x:Se[p],h:0,a:0,cl:L==="truck"?ds[e()*ds.length|0]:L==="camp"?[13643834,3117008,3840608][e()*3|0]:Da[e()*Da.length|0],f:.88+e()*.24,br:0,sp:e()*6,still:0,mad:e(),T:.95+e()*.5};return L==="truck"&&(b.f=.72,--r<0&&(r=16+e()*14|0,b.zs=1,b.cl=6965704)),b},h=(p,f)=>{let S=c(p,f,20);return S.h=Math.PI,S.x=-Se[p],S};for(let p of[0,1]){for(let f=Ua;f>Xi;){let S=c(p,f,i.v0);a.lanes[p].push(S),f-=S.L+15+e()*30}for(let f=Xi;f<Ua;){let S=h(p,f);a.opp[p].push(S),f+=S.L+24+e()*55}}let u=(p,f,S,L)=>{let b=p.v,A=1.7*(1-(b/Math.max(.5,S))**4);if(f){let R=Math.max(.3,f.s),w=2.1+Math.max(0,b*p.T+b*(b-f.v)/(2*Math.sqrt(1.7*2.4)));A-=1.7*(w/R)**2}return ie(A,p.hit?-9:-7.5,2.2)},d=()=>a.inc;a.crash=()=>{if(a.inc||a.van)return!1;let p=a.lanes[1],f=p.findIndex((b,A)=>b.z<22&&b.z>-62&&b.k!=="truck"&&!b.zs&&p[A+1]&&p[A+1].k!=="truck");if(f<0)return!1;let S=p[f],L=p[f+1];return S.z-L.z>34&&(L.z=S.z-30),S.z-L.z<S.L/2+L.L/2+9&&(S.z=L.z+20),S.v=Math.max(S.v,20),L.v=Math.max(L.v,23),a.inc={k:"nalet",st:"pred",t:0,z:Pe,a:S,b:L},S.stunt=L.stunt=1,a.parts.push({k:"vzm",x:Se[1]+.3,z:Pe+5,y:0,h:.5,drop:1}),t("vzm",a.inc),!0},a.mattress=()=>a.inc||a.van?!1:(a.inc={k:"predmet",st:"stoji",t:0,z:Pe},a.parts.push({k:"vzm",x:Se[1],z:Pe,y:0,h:.4,drop:1}),t("predmet",a.inc),!0);let m=(p,f,S,L,b,A={})=>({id:s++,k:p,L:Ve[p].L,l:1,x:f,z:S,h:L,v:0,a:0,cl:b,f:1,br:0,sp:0,still:0,mad:.5,T:1,hz:1,...A});a.place=p=>{if(a.inc||a.van)return!1;let f=p==="pocez",S=a.inc={k:p,st:"stoji",t:0,z:Pe,all:f?1:0},L=()=>Da[e()*Da.length|0],b=()=>["hatch","sedan","suv"][e()*3|0];for(let A of f?[0,1]:[1])a.lanes[A]=a.lanes[A].filter(R=>R.z<-8-R.L/2||R.z>Pe+24+R.L/2);if(/krava|predmet|kajak|sadje/.test(p)){l=9;for(let A of[0,1])a.lanes[A]=a.lanes[A].filter(R=>!/truck|camp/.test(R.k)||R.z>Pe+24+R.L/2)}if(p==="krava"&&(a.lanes[0]=a.lanes[0].filter(A=>A.z<10||A.z>Pe+10)),p==="nalet"){let A=m(b(),Se[1]-.5,Pe+2.9,.46,L(),{cr:.75}),R=m(b(),Se[1]+.5,Pe-2.7,-.3,L(),{cf:.85});a.wrecks.push(A,R);for(let w=0;w<22;w++)a.parts.push({k:"del",x:Se[1]+(e()-.5)*4,y:.03,z:Pe+(e()-.3)*7,h:e()*6,w:0,rest:1,vy:0,vx:0,vz:0,s:.05+e()*(w<4?.5:.12),c:w<4?1:0})}if(p==="okvara"&&a.wrecks.push(m("truck",Se[1]-.7,Pe+5,-.02,ds[e()*ds.length|0],{cf:.03,sm:8.4})),p==="avtodom"&&a.wrecks.push(m("camp",Se[1]-.5,Pe+2,-.03,[13643834,3117008,3840608][e()*3|0],{cf:.05,sm:3})),p==="pocez"&&a.wrecks.push(m("truck",yr-.4,Pe+2,1.13,ds[e()*ds.length|0])),p==="predmet"&&a.parts.push({k:"vzm",x:Se[1],z:Pe,y:0,h:.4,drop:1}),p==="kajak"&&a.parts.push({k:"kaj",x:Se[1]+.2,z:Pe,y:0,h:.75,drop:1}),p==="krava"&&a.parts.push({k:"krava",x:yr-.6,z:Pe-3,y:0,h:1.9,w:e()*6}),p==="sadje"){a.wrecks.push(m("truck",Xd+.35,Pe+15,0,14715424,{off:1}));for(let A=0;A<90;A++){let R=Math.pow(e(),.7);a.parts.push({k:"man",x:Se[1]-2.2+e()*4.6+R*.8,y:.07,z:Pe-5+e()*15,s:.8+e()*.5})}}return t(p==="nalet"?"stoji":"ovira",S),!0},a.heliGo=()=>{a.inc&&!a.heli&&(a.heli={t:0,x:a.wrecks[0]?a.wrecks[0].x:Se[1],z:a.inc.z},a.inc.st="heli")},a.arrive=p=>{let f=a.inc;a.van||(a.van={id:s++,k:"kombi",L:5.3,l:0,x:Se[1]+.2,z:f.z-14,v:0,h:0,cl:16742912,br:0,sp:0,on:1,cor:1,ext:1,f:1,T:.8,still:0,mad:0});let S=a.van;S.st="dela",S.v=0,S.br=0,S.t=0,f.st="dela",f.need=f.k==="nalet"?8:5;let L=a.lanes[0],b=L.indexOf(S);b>=0&&L.splice(b,1);for(let A=0;A<5;A++)a.cones.push({x:-6.35-A*.55,z:S.z-7-A*3.4,s:-A*.16});if(a.crew=[{x:S.x+1.4,z:S.z+1,tx:-7.2,tz:f.z-6,p:0},{x:S.x-1.3,z:S.z,tx:-9.9,tz:f.z-1.5,p:2}],p)for(let A of a.crew)A.x=A.tx,A.z=A.tz;t("dela",f)},a.send=()=>{if(!a.inc||a.van||a.inc.st==="pred")return!1;a.van={id:s++,k:"kombi",L:5.3,l:0,z:Xi+6,v:16,x:Se[0],h:0,cl:16742912,br:0,sp:0,on:1,st:"pot",f:1,T:.8,still:0,mad:0};let p=a.lanes[0];for(;p.length&&p[p.length-1].z<a.van.z+9;)p.pop(),a.back++;return p.push(a.van),!0},a.lane=()=>a.pas>0?!1:(a.pas=16,!0);let g=(p,f)=>{for(let S=0;S<26;S++)a.parts.push({k:"del",x:p+(e()-.5)*1.6,y:.5+e()*.6,z:f+(e()-.5),vx:(e()-.5)*7,vy:2+e()*4.5,vz:(e()-.25)*12,h:e()*6,w:(e()-.5)*20,s:.05+e()*(S<4?.5:.12),c:S<4?1:0})},M=p=>{a.t+=p;let f=a.inc;f&&(f.t+=p),a.pas=Math.max(0,a.pas-p);let S=a.ext;a.pasOn=a.pas>0||!!(S&&!a.van&&f&&S.st==="way"&&!S.stuck&&S.tr<9)||a.van&&a.van.st==="pot"&&a.van.cor;let L=a.pasOn?1:0,b=a.ext&&a.ext.stuck&&!a.ext.pas&&a.van&&a.van.z>6,A=f&&(f.st==="stoji"||f.st==="dela"),R=A||f&&f.st==="odmik",w=R?f.z-21:0,x=0,E=0,P=1e9;for(let y of[0,1]){let C=a.lanes[y];for(let D=0;D<C.length;D++){let I=C[D];if(I.stunt||I===a.van&&I.cor)continue;let H=D-1;for(;H>=0&&C[H]===a.van&&a.van.cor;)H--;let B=H>=0?C[H]:null,Y=B?{s:B.z-I.z-(B.L+I.L)/2,v:B.v}:null,Z=a.v0*I.f*(y?.94:1.05);if(a.pasOn&&I.v<9&&(Z=Math.min(Z,5)),R&&(y===1||f.all)&&I.z<f.z-12){let ft=w-I.z-I.L/2;(!Y||ft<Y.s)&&(Y={s:Math.max(.2,ft),v:0})}if(A&&Math.abs(I.z-f.z+4)<26&&I!==a.van&&(Z=Math.min(Z,2.9+I.mad*1.6)),f&&f.st==="odmik"&&Math.abs(I.z-f.z)<20&&(Z=Math.min(Z,8)),A&&!f.all&&y===0&&I!==a.van&&I.z<f.z-6){let ft=a.lanes[1].find(dt=>dt.z<f.z-12&&!dt.stunt);if(ft&&ft.z>w-16&&ft.z>I.z+.5&&ft.z-I.z<20&&I.gave!==ft.id&&!I.done){let dt=ft.z-I.z-(ft.L+I.L)/2;(!Y||dt<Y.s)&&(Y={s:Math.max(.3,dt),v:ft.v}),I.giving=ft.id}}I.a=u(I,Y,Z,p),I.v=Math.max(0,I.v+I.a*p),I.z+=I.v*p,I.br+=((I.a<-.7||I.v<.25?1:0)-I.br)*Math.min(1,p*9),I.sp+=I.v*p/.33,I.v<.5?I.still+=p:I.v>3&&(I.still=0),I.v<6&&I.z<(f?f.z+5:999)&&(x++,P=Math.min(P,I.z)),I.v<1.2&&E++}for(let D=C.length-1;D>=0;D--){let I=C[D];if(I.stunt||I===a.van||I.k==="kombi"||a.van&&a.van.cor&&a.van.st==="pot"&&I.z-a.van.z>-16&&I.z-a.van.z<46||!(A&&!f.all&&y===1&&I.z<f.z-12&&I.z>f.z-190&&!(a.pasOn&&I.v<1&&I.z<w-20))||I.mv>0)continue;let B=a.lanes[0],Y=null,Z=null;for(let j of B)if(!(a.van&&j===a.van&&a.van.cor))if(j.z>=I.z)Y=j;else{Z=j;break}let ft=I.z>w-34,dt=Y?Y.z-I.z-(Y.L+I.L)/2:99,Lt=Z?I.z-Z.z-(Z.L+I.L)/2:99;if(!(dt>(ft?1.1:2.5+I.v*.5)&&Lt>(ft?Z&&Z.v<2.5?.9:3+(Z?Z.v*.5:0):4+(Z?Math.max(0,Z.v-I.v)*1.6+Z.v*.35:0))))continue;C.splice(D,1);let qt=B.findIndex(j=>j.z<I.z);B.splice(qt<0?B.length:qt,0,I),I.l=0,I.done=1,I.mv=2.6,Z&&(Z.gave=I.id,Z.done=1)}}for(let y of[0,1])for(let C of a.lanes[y]){if(C.stunt||C===a.van)continue;C.mv=Math.max(0,(C.mv||0)-p);let D=Se[C.l];L&&C.z>(a.van?a.van.z-14:-200)&&C.z<(b?a.van.z+1:f?f.z-2:999)?D+=C.l?-1.45:1.25:C.l===0&&f&&Math.abs(C.z-f.z)<18?D+=.5:D+=Math.sin(C.id*1.7)*.22;let I=D-C.x,H=Math.max(.12,Math.min(S?2.4:1.6,C.v*.28+(L?S?1.7:.75:.1))),B=ie(I*1.5,-H,H);C.x+=B*p,C.h+=(Math.atan2(B,Math.max(2.4,C.v))*.9-C.h)*Math.min(1,p*5)}for(let y of a.lanes)for(;y.length&&y[0].z>Ua;)y.shift(),a.passed++;a.back+=a.flow*(A?1:x>6?.4:.66)*p,!A&&a.back>1&&(a.back=Math.max(1,a.back-p*4));for(let y=0;y<2&&a.back>=1;y++){let C=A&&e()<.35||e()<.5?0:1,D=a.lanes[C],I=D[D.length-1];if(I&&I.z-I.L/2<Xi+20+(I.v>12?14:0))break;let H=c(C,Xi,I?Math.min(a.v0,I.v+2):a.v0);if(I&&I.z-I.L/2-H.L/2-Xi<4)break;D.push(H),a.back--}for(let y of[0,1]){let C=a.opp[y];for(let I=0;I<C.length;I++){let H=C[I],B=I?C[I-1]:null,Y=a.v0*H.f*(y?.95:1.06);A&&Math.abs(H.z-f.z)<40&&(Y*=.62),H.a=u(H,B?{s:H.z-B.z-(B.L+H.L)/2,v:B.v}:null,Y,p),H.v=Math.max(0,H.v+H.a*p),H.z-=H.v*p,H.sp+=H.v*p/.33,H.br=0,H.x=-Se[y]+Math.sin(H.id)*.2}for(;C.length&&C[0].z<Xi;)C.shift();let D=C[C.length-1];(!D||D.z<Ua-30-(D.gap??(D.gap=e()*70)))&&C.push(h(y,Ua))}if(f&&f.k==="nalet"){let{a:y,b:C}=f;if(f.st==="pred"){let D=Pe-3-y.z,I=y.v*y.v/(2*8.2);(D<I||y.braking)&&(y.braking||(y.braking=1,t("cvil",f)),y.v=Math.max(0,y.v-8.4*p),y.br=1),y.z+=y.v*p,y.x+=(Se[1]-y.x)*p,y.sp+=y.v*p/.33;let H=y.z-C.z-(y.L+C.L)/2;if(y.braking&&H<7&&(C.v=Math.max(0,C.v-7*p),C.br=1),C.z+=C.v*p,C.sp+=C.v*p/.33,H<=.25){f.st="trk",f.t=0;let B=C.v-y.v;f.hard=ie(B/12,.45,1),y.kv=y.v+B*.62,C.kv=C.v*.32,y.kw=.95,C.kw=-.62,y.kx=-.9,C.kx=.7,y.cr=.55*f.hard+.3,C.cf=.6*f.hard+.35,g((y.x+C.x)/2,(y.z+C.z)/2+1),f.z=Math.round(y.z),t("trk",f)}else f.t>9&&(y.stunt=C.stunt=0,y.braking=0,a.inc=null,a.parts=a.parts.filter(B=>B.k!=="vzm"))}else if(f.st==="trk"){for(let D of[y,C]){D.z+=D.kv*p,D.x+=D.kx*p,D.h+=D.kw*p;let I=Math.max(0,1-8*p/Math.max(1,D.kv));D.kv*=I,D.kx*=1-p*1.6,D.kw*=1-p*2.1,D.v=D.kv,D.br=1,D.roll=Math.sin(f.t*9)*.05*Math.max(0,1-f.t)}if(f.t>1.7){f.st="stoji",f.t=0,f.z=(y.z+C.z)/2;for(let D of[y,C]){D.hz=1,D.v=0,D.br=0,D.roll=0;let I=a.lanes[1],H=I.indexOf(D);H>=0&&I.splice(H,1),a.wrecks.push(D)}t("stoji",f)}}}let U=a.ext;if(U&&f&&!a.van&&(U.st==="way"&&(U.stuck?U.tr<2.2||U.near:U.tr<6.5)||U.st==="fix"||U.st==="gone"&&U.had)&&(a.van={id:s++,k:"kombi",L:5.3,l:0,z:Math.max(-62,f.z-24-Math.min(U.tr||0,5)*20),v:19,x:yr,h:0,cl:16742912,br:0,sp:0,on:1,st:"pot",cor:1,ext:1,f:1,T:.8,still:0,mad:0}),U&&f&&!a.van&&U.st==="gone"&&!U.had&&!a.heli&&a.heliGo(),U&&U.pas&&(a.pas=Math.max(a.pas,.4)),a.heli){let y=a.heli;if(y.t+=p,y.t>2.1){let C=Math.pow(y.t-2.1,2)*2.4;for(let D of a.wrecks)D.off||(D.y=C);for(let D of a.parts)D.k!=="del"&&D.k!=="man"&&(D.y=C)}y.t>4.9&&(a.heli=null,a.wrecks=a.wrecks.filter(C=>C.off),a.parts=[],a.inc=null,a.done++,a.next=a.t+26+e()*14,t("prosto",f))}let v=a.van;if(v&&v.ext&&v.st==="pot"&&f){let y=f.z-14,C=U||{st:"gone"},D=C.st==="way"?C.stuck?Math.min(Math.max(v.z+1,11),y-24):y-7-ie(C.tr-.4,0,9)*17:y;D=Math.max(D,v.z);let I=D-v.z,H=Math.min(C.st==="way"?24:31,I*1.25+(D===y?.5:0)),B=v.v;v.v=Math.max(0,v.v+ie(H-v.v,-15*p,10*p)),v.br=v.v<B-.01?1:0;let Y=v.z>y-15?Se[1]+.2:yr;v.x+=ie((Y-v.x)*1.9,-3.2,3.2)*p*Math.min(1,v.v*.3),v.h+=(ie((Y-v.x)*.1,-.3,.3)-v.h)*p*5,v.z+=v.v*p,v.sp+=v.v*p/.36,v.z>y-.9&&C.st!=="way"&&a.arrive()}else if(v&&v.ext&&v.st==="dela"&&U)v.h*=.97,v.t+=p,f.p=U.st==="fix"?U.p:1,U.st==="gone"&&v.t>.9&&(v.ext=0,v.st="caka",v.t=0,f.st="odmik",f.t=0,t("odmik",f));else if(v){if(v.sp+=v.v*p/.36,v.st==="pot"){let y=f?f.z-14:0;if(!v.cor&&a.pas>0&&v.v<8&&(v.cor=1,t("pelje",f)),v.cor){let C=y-v.z,D=Math.min(15,Math.max(0,C)*.55+.6);v.v+=ie(D-v.v,-6*p,2.6*p),v.br=D<v.v-.3?1:0;let I=C<16?Se[1]+.2:yr;v.x+=ie((I-v.x)*1.4,-2.2,2.2)*p*Math.min(1,v.v*.4),v.h+=(ie((I-v.x)*.1,-.3,.3)-v.h)*p*4,v.z+=v.v*p,a.lanes[0].sort((B,Y)=>Y.z-B.z)}else v.h*=.95,v.x+=(Se[0]-v.x)*p,f&&v.z>y-24&&(v.cor=1),v.v<1.5&&!v.stuck&&a.t>2&&(v.stuck=1,t("obticI",f));f&&v.z>y-.7&&a.arrive()}else if(v.st==="dela")v.h*=.97,v.t+=p,f.p=ie(v.t/f.need),v.t>f.need&&(v.st="caka",v.t=0,f.st="odmik",f.t=0,t("odmik",f));else if(v.st==="caka"){if(v.t+=p,v.t>3.4){v.st="domov",v.cor=0,a.crew=[],a.cones=[],a.parts=[],a.inc=null,a.pas=0,a.done++,a.next=a.t+26+e()*14,t("prosto",f);let y=a.lanes[1],C=y.findIndex(D=>D.z<v.z);y.splice(C<0?y.length:C,0,v),v.l=1}}else if(v.st==="domov"&&(v.on=v.z<160,v.x+=(Se[1]-v.x)*p,v.h*=.95,v.z>420)){let y=a.lanes[1].indexOf(v);y>=0&&a.lanes[1].splice(y,1),a.van=null,t("doma")}}for(let[y,C]of a.wrecks.entries())if(f&&f.st==="odmik"&&!C.off){let D=Xd,I=f.z+12-y*9;C.x+=ie(D-C.x,-1.9,1.9)*p*1.5,C.z+=ie(I-C.z,-2.5,2.5)*p,C.h+=(0-C.h)*p*1.6,C.sp+=p*3}else f||(C.off=1,C.w=(C.w||0)+p,C.w>14+y*2&&(C.v=Math.min(7,(C.v||0)+p*.8),C.z+=C.v*p,C.sp+=C.v*p*3));a.wrecks=a.wrecks.filter(y=>y.z<330);for(let y of a.parts)y.vy!==void 0&&!y.rest?(y.vy-=9.8*p,y.x+=y.vx*p,y.y+=y.vy*p,y.z+=y.vz*p,y.h+=y.w*p,y.y<.03&&(y.y=.03,Math.abs(y.vy)<1.4&&(y.rest=1),y.vy*=-.32,y.vx*=.55,y.vz*=.55,y.w*=.5)):y.drop&&(y.y=Math.max(0,1.2-a.inc?.t*3||0));for(let y of a.parts)y.k==="krava"&&(y.w+=p,f&&f.st==="odmik"&&(y.h+=(-1.5708-y.h)*Math.min(1,p*2.5),y.x-=2.6*p,y.go=1));a.mimo&&(a.mimo=a.mimo.filter(y=>(y.z+=y.v*p,y.sp+=y.v*p/.45,y.z<420)));for(let y of a.crew){let C=y.tx-y.x,D=y.tz-y.z,I=Math.hypot(C,D);y.p+=p,y.go=I>.15,y.go?(y.x+=C/I*1.5*p,y.z+=D/I*1.5*p,y.h=Math.atan2(C,D)):y.h=.3}a.slow=x,a.still=E,a.queue=x>5?Math.max(0,(f?f.z:Pe)-Math.max(Xi,P)+a.back*4.2)*.011:0,a.back>260&&(a.back=260);let O=A||x>14;if(a.nerves=ie(a.nerves+(O?-(.35+a.queue*.1):1.5)*p,0,100),a.active=A||f&&f.st==="odmik",i.auto&&!f&&!v&&a.t>a.next&&x<8){let y=i.types?i.types[e()*i.types.length|0]:"nalet";!a.done||y==="nalet"?a.crash()||(a.next=a.t+1):a.nova?a.nova(y):a.place(y)}};return a.step=p=>{let f=Math.ceil(p/.034);for(let S=0;S<f;S++)M(p/f)},a}function bn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new le,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m])}if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Zd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let m=[];for(let M=0;M<a[h].length;++M)m.push(a[h][M][d]);let g=Zd(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Zd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ye(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,m=h.count;d<m;d++)for(let g=0;g<e;g++){let M=h.getComponent(d,g);o.setComponent(d+u,g,M)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var cc=(i,t)=>{let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Mr=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return Ia(Ia(cc(e,n),cc(e+1,n),a),Ia(cc(e,n+1),cc(e+1,n+1),a),o)},ou=(i,t,e=4)=>{let n=.5,s=0;for(let r=0;r<e;r++)s+=n*Mr(i,t),i=i*2.03+17.1,t=t*2.03+9.7,n*=.5;return s},P1=(i,t,e=5)=>{let n=.5,s=0,r=1;for(let a=0;a<e;a++){let o=1-Math.abs(Mr(i,t)*2-1);o*=o*r,r=ie(o*1.8),s+=n*o,i=i*2.1+31.7,t=t*2.1+11.3,n*=.5}return s},lu="float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y); } float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s; }",We=i=>new Gt(i);function cu(i){let t=new qe({side:en,depthWrite:!1,fog:!1,uniforms:{a:{value:We(i.sky[0])},b:{value:We(i.sky[1])},c:{value:We(i.sky[2])},sun:{value:new k(...i.sun).normalize()},sc:{value:We(i.sunc)},cl:{value:i.cloud},cc:{value:We(i.cloudc)},t:{value:0},env:{value:0}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`varying vec3 d; uniform vec3 a,b,c,sun,sc,cc; uniform float cl,t,env; ${lu} void main(){ vec3 n=normalize(d); float y=max(0.,n.y); vec3 k=mix(c,b,smoothstep(0.,.16,y)); k=mix(k,a,smoothstep(.10,.75,y)); float s=max(0.,dot(n,sun)); k+=sc*(pow(s,6.)*.16+pow(s,60.)*.35+pow(s,1400.)*12.*(1.-cl*.8)); vec2 p=n.xz/(y+.13)*1.15+t*.004; float f=fb(p*1.25+fb(p*2.1)*.55); float w=smoothstep(1.-cl*.98,1.16-cl*.55,f+.24)*smoothstep(.015,.14,y); float l=fb(p*1.25+sun.xz*.22+fb(p*2.1)*.55); k=mix(k,cc*(.80+.42*clamp((f-l)*3.+.35,0.,1.)),w*.92); gl_FragColor=vec4(k,1.); if(env<.5){ 
#include <tonemapping_fragment>
#include <colorspace_fragment>
 } }`}),e=new de(new Ce(4200,48,24),t);return e.frustumCulled=!1,e.renderOrder=-10,e}var Fa=null;function L1(){if(Fa)return Fa;Fa=[];let i=256,t=512,e=document.createElement("canvas");e.width=i*4,e.height=t;let n=e.getContext("2d"),s=Ca(7),r=(h,u,d,m=1)=>`hsla(${h},${u}%,${d}%,${m})`,a=(h,u)=>{n.save(),n.translate(h+i/2,0),n.fillStyle="#4a3a2c",n.fillRect(-4,t-40,8,40);let d=900;for(let m=0;m<d;m++){let g=Math.pow(m/d,.8),M=6+g*(t-44),p=.72+.28*Math.abs(Math.sin(g*46)),f=3+Math.pow(g,.9)*92*p,S=s()<.5?-1:1,L=Math.pow(s(),.55)*f,b=1-L/(f+1),A=15+(1-b)*13+(S<0?4:0)+s()*6+(1-g)*4;for(let R=0;R<9;R++){let w=S*Math.max(0,L-R*4*s()),x=M+L*.34+(s()-.5)*8;n.strokeStyle=u&&s()<.4?r(212,18,74+s()*22):r(86+s()*32,22+s()*10,A*.92),n.lineWidth=.9+s()*1.1,n.beginPath(),n.moveTo(w,x),n.lineTo(w+S*(3+s()*6),x+3+s()*7),n.stroke()}}n.restore()},o=(h,u)=>{n.save(),n.translate(h+i/2,0),n.fillStyle="#5a4a3a",n.fillRect(-5,t-130,10,130);let d=[];for(let m=0;m<60;m++){let g=s()*6.28,M=Math.pow(s(),.5);d.push([Math.cos(g)*M*88,215+Math.sin(g)*M*165,20+s()*24])}d.sort((m,g)=>g[1]-m[1]);for(let[m,g,M]of d)for(let p=0;p<300;p++){let f=s()*6.28,S=Math.pow(s(),.55)*M,L=m+Math.cos(f)*S,b=g+Math.sin(f)*S*.9,A=-(b-g)/M*.5+-(L-m)/M*.25+(330-g)/330*.3;n.fillStyle=r(u+s()*18-A*6,30+s()*10,ie(20+A*14+s()*8,11,44)),n.beginPath(),n.ellipse(L,b,1.3+s()*1.7,.9+s()*1.1,s()*3,0,7),n.fill()}n.restore()};a(0,0),a(i,1),o(i*2,92),o(i*3,78);let l=n.getImageData(0,0,e.width,t),c=l.data;for(let h=0;h<c.length;h+=4)if(c[h+3]<8){let u=(h>>2)%e.width/i|0;c[h]=[28,60,50,62][u],c[h+1]=[44,78,70,74][u],c[h+2]=[30,70,26,26][u]}n.putImageData(l,0,0);for(let h=0;h<4;h++){let u=document.createElement("canvas");u.width=i,u.height=t,u.getContext("2d").putImageData(l,-h*i,0);let d=new Ni(u);d.colorSpace=Ge,d.anisotropy=4,Fa.push(d)}return Fa}function N1(i){let t=[],e=[],n=[],s=[];for(let a=0;a<3;a++){let o=a*1.0472,l=Math.cos(o),c=Math.sin(o),h=t.length/3;for(let[u,d]of[[0,0],[1,0],[1,1],[0,1]]){t.push((u-.5)*.5*l,d,(u-.5)*.5*c);let m=(u-.5)*l,g=(u-.5)*c;e.push(m*1.3,.85,g*1.3),n.push(.01+u*.98,.004+d*.99)}s.push(h,h+1,h+2,h,h+2,h+3)}let r=new le;return r.setAttribute("position",new Xt(t,3)),r.setAttribute("normal",new Xt(e,3)),r.setAttribute("uv",new Xt(n,2)),r.setIndex(s),r}var ce=(i,t,e,n=0,s=0,r=0,a=0)=>{let o=new Ne(i,t,e);return a&&o.rotateY(a),o.translate(n,s,r)},se=(i,t)=>{let e=We(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let o=0;o<n;o++)s[o*3]=e.r,s[o*3+1]=e.g,s[o*3+2]=e.b;i=i.index?i.toNonIndexed():i;let r=i.attributes.position.count,a=new Float32Array(r*3);for(let o=0;o<r;o++)a[o*3]=e.r,a[o*3+1]=e.g,a[o*3+2]=e.b;return i.setAttribute("color",new ye(a,3)),i.deleteAttribute("uv"),i};function D1(i){let t=7+i()*3,e=9+i()*4,n=4.6+i()*1.6,s=[se(ce(t,n,e,0,n/2,0),["#f0ece0","#f4e6c4","#e9dccb","#f2f1ec"][i()*4|0])],r=["#8e3d2a","#7a3324","#5c3a31","#a04a30"][i()*4|0],a=.72,o=t/2+.7;for(let c of[-1,1]){let h=ce(o/Math.cos(a)+.1,.22,e+1.3);h.rotateZ(-c*a).translate(c*o/2,n+Math.tan(a)*o/2-.35,0),s.push(se(h,r))}let l=new Ui([new gt(-t/2,0),new gt(t/2,0),new gt(0,Math.tan(a)*t/2)]);for(let c of[-1,1])s.push(se(new ca(l).rotateY(c>0?0:Math.PI).translate(0,n,c*e/2),"#efe8d8"));for(let c of[-1,1]){for(let h=0;h<3;h++)for(let u of[1.5,3.7])s.push(se(ce(.06,1.1,.9,c*t/2,u,-e/3+h*e/3),"#39474f"));for(let h of[-1.7,1.7])for(let u of[1.5,3.7,5.9])u<n+1.4&&s.push(se(ce(.9,1.1,.06,h*(u>5?.4:1),u,c*e/2),"#39474f"))}return s.push(se(ce(.7,1.6,.7,t*.18,n+t*.42,e*.2),"#a9705a")),bn(s)}function U1(){let i=[se(ce(8,7,15,0,3.5,2),"#f6f3ea"),se(ce(4.4,15,4.4,0,7.5,-7.4),"#f7f4ec")];for(let e of[-1,1])i.push(se(ce(6.6,.25,15.8).rotateZ(-e*.85).translate(e*2.2,9.3,2),"#93402b"));let t=new xi([[2.7,0],[2.6,.5],[1.9,1.3],[2.3,2.3],[2.2,3.1],[1.3,4.1],[.6,4.8],[.75,5.5],[.3,6.3],[.06,8.2],[0,8.4]].map(e=>new gt(...e)),14);i.push(se(t.translate(0,15,-7.4),"#3f7466")),i.push(se(ce(.12,1.5,.12,0,24,-7.4),"#d8b040"),se(ce(.8,.12,.12,0,24.1,-7.4),"#d8b040"));for(let e of[0,1,2,3]){let n=Math.sin(e*Math.PI/2),s=Math.cos(e*Math.PI/2);i.push(se(ce(e%2?.08:1.1,2,e%2?1.1:.08,n*2.22,12,-7.4+s*2.22),"#3b4a50"))}for(let e of[-1,1])for(let n=0;n<3;n++)i.push(se(ce(.08,2.6,1.1,e*4.01,4,-2+n*4),"#41515a"));return bn(i)}function F1(){let i=[];for(let t=0;t<6;t++)i.push(se(ce(.28,5,.28,0,2.5,t*3.4),"#6a4d35"));for(let t=0;t<7;t++)i.push(se(ce(.1,.12,17.3,0,.9+t*.55,8.5),"#7d5c40"));for(let t=0;t<5;t++)t!==2&&i.push(se(ce(.55,2.5,3.1,0,2.9,1.7+t*3.4),"#c9a548"));for(let t of[-1,1])i.push(se(ce(1.5,.12,18.4).rotateZ(-t*.7).translate(t*.5,5.3,8.5),"#7c3527"));return bn(i)}function $d(i,t,e){let n=new ns,s=Ca(i.seed+3),r=i.cx,a=i.hy,o={uT:{value:0},uWet:{value:i.wet||0},uSnow:{value:i.snow||0},uRs:{value:i.snow||0},uGr:{value:t.grass},uCut:{value:i.tunnel||9e9},uG0:{value:We(i.ground[0])},uG1:{value:We(i.ground[1])},uF0:{value:We(i.forest)}};n.fog=new qr(We(i.fogc),i.fog);let l=cu(i);n.add(l);let c=new ga(We(i.sunc),i.sunI);c.position.set(...i.sun).normalize().multiplyScalar(160).add(new k(0,0,55)),c.target.position.set(r(55),0,55),c.castShadow=i.sunI>.4;let h=e?1024:2048;c.shadow.mapSize.set(h,h);let u=c.shadow.camera;u.left=-62,u.right=62,u.top=78,u.bottom=-62,u.near=20,u.far=340,c.shadow.bias=-6e-4,c.shadow.normalBias=.06,c.shadow.radius=3,n.add(c,c.target,new da(We(i.hemi[0]),We(i.hemi[1]),i.hemi[2]));let d=q=>i.via?Un(i.via[0],i.via[0]+90,q)*(1-Un(i.via[1]-90,i.via[1],q)):0,m=(q,G)=>{let ot=Math.abs(q-r(G)),ht=Un(15,15+i.flat,ot),J=Math.hypot(q,G),F=d(G),K=a(G)-.45-F*(i.drop||0)*(.9+.2*Mr(q*.02,G*.02));if(K+=ht*((ou(q*.0052+i.seed,G*.0052)-.42)*i.hill*(1-.35*F)+(ou(q*.03,G*.03,3)-.45)*4),K+=Math.max(0,ot-15)*i.bank*ht,K+=P1(q*85e-5+i.seed*1.7,G*85e-5+4)*i.mtn*Un(420,1900,J),i.tunnel){let X=Un(i.tunnel-8,i.tunnel+120,G);K+=X*105*(.75+.5*ou(q*.008,G*.008)),ot<15&&G>i.tunnel+1&&(K=Math.max(K,a(G)+11.5+(G-i.tunnel)*.5))}return i.sea&&q>0&&(K=Ia(K,-60,Un(700,1100,q+G*.35)*Un(300,700,G))),K};{let q=[],G=[];for(let nt=-70,mt=5;nt<3600;nt+=mt)q.push(nt),nt>260&&(mt*=1.045);i.tunnel&&q.push(i.tunnel-.1,i.tunnel+1.2),q.sort((nt,mt)=>nt-mt);for(let nt=0,mt=4;nt<2600;nt+=mt)G.push(nt),nt&&G.push(-nt),nt>24&&(mt*=1.11);G.sort((nt,mt)=>nt-mt);let ot=[],ht=[];for(let nt of q)for(let mt of G){let ut=r(Math.min(nt,700))+mt*(1+Math.max(0,nt-200)*5e-4);ot.push(ut,m(ut,nt),nt)}let J=G.length;for(let nt=0;nt<q.length-1;nt++)for(let mt=0;mt<J-1;mt++){let ut=nt*J+mt;ht.push(ut,ut+J,ut+1,ut+1,ut+J,ut+J+1)}let F=new le;F.setAttribute("position",new Xt(ot,3)),F.setIndex(ht),F.computeVertexNormals();let K=new be({roughness:.96,envMapIntensity:.55});K.onBeforeCompile=nt=>{Object.assign(nt.uniforms,o),nt.vertexShader=nt.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP,wN;`).replace("#include <project_vertex>",`wP=position; wN=normal;
#include <project_vertex>`),nt.fragmentShader=nt.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP,wN; uniform sampler2D uGr; uniform float uSnow,uCut; uniform vec3 uG0,uG1,uF0; ${lu}`).replace("#include <color_fragment>",`if(wP.z>uCut-.5&&abs(wP.x-${r(i.tunnel||0).toFixed(2)})<14.&&wP.y<${(a(i.tunnel||0)+9.5).toFixed(2)}) discard;
      vec3 N=normalize(wN); float ds=length(wP-cameraPosition),a=vn(wP.xz*.045),b=vn(wP.xz*.31+7.); vec3 tx=texture2D(uGr,wP.xz*.16).rgb; float lu=dot(tx,vec3(.3,.55,.15))*3.4; vec3 g=mix(uG0,uG1,clamp(a*.8+b*.45-.1,0.,1.)); float l2=dot(texture2D(uGr,wP.xz*.037+.3).rgb,vec3(.3,.55,.15))*3.4; g*=mix(1.,lu,.95*exp(-ds*.007))*mix(1.,l2,.7); g*=.86+.28*vn(wP.xz*.9); float f=smoothstep(.47,.60,vn(wP.xz*.0105+3.)*.7+vn(wP.xz*.03)*.3+smoothstep(120.,420.,ds)*.08+max(0.,wP.y-20.)*.0016); float tr=vn(wP.xz*.55)*.5+vn(wP.xz*.19)*.5; g=mix(g,uF0*(.45+1.1*tr),f); float rk=smoothstep(.80,.62,N.y)*smoothstep(40.,170.,wP.y); g=mix(g,vec3(.36,.36,.37)*(.55+.9*fb(wP.xz*.05+wP.y*.06)),rk); float sn=smoothstep(${(i.snowline||9e3).toFixed(1)},${((i.snowline||9e3)+170).toFixed(1)},wP.y+(fb(wP.xz*.012)-.5)*220.)*smoothstep(.42,.66,N.y); sn=max(sn,uSnow*smoothstep(.35,.75,N.y+b*.2)*(1.-f*.60*(1.-smoothstep(.42,.74,tr)))); g=mix(g,vec3(.86,.90,.95),sn); diffuseColor.rgb=g;`)};let X=new de(F,K);X.receiveShadow=!0,n.add(X)}if(i.sea){let q=new de(new yn(7e3,5e3).rotateX(-Math.PI/2).translate(3200,-34,2600),new be({color:1859462,roughness:.18,metalness:.1}));n.add(q)}let g=(q,G,ot,ht,J)=>{let F=[],K=[],X=[],nt=q.length,mt=[];for(let yt=G;yt<=ot+.01;yt+=yt<160?ht:ht*2.5)mt.push(Math.min(yt,ot));for(let yt of mt)for(let[wt,z]of q)F.push(r(yt)+wt,a(yt)+z,yt),K.push(wt,yt);for(let yt=0;yt<mt.length-1;yt++)for(let wt=0;wt<nt-1;wt++){let z=yt*nt+wt;X.push(z,z+nt,z+1,z+1,z+nt,z+nt+1)}let ut=new le;return ut.setAttribute("position",new Xt(F,3)),ut.setAttribute("uv",new Xt(K,2)),ut.setIndex(X),ut.computeVertexNormals(),ut},M=i.tunnel?i.tunnel+190:900;{let q=new be({roughness:.9,side:rn});q.onBeforeCompile=ht=>{Object.assign(ht.uniforms,o,{uRd:{value:t.road}}),ht.vertexShader=ht.vertexShader.replace("#include <common>",`#include <common>
varying vec2 q; varying vec3 wP;`).replace("#include <project_vertex>",`q=uv; wP=position;
#include <project_vertex>`),ht.fragmentShader=ht.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 q; varying vec3 wP; uniform sampler2D uRd; uniform float uWet,uRs,uT; float rR=.9,rM=0.; ${lu} float ln(float x,float c,float w){ float a=fwidth(x)*.75; return 1.-smoothstep(w-a,w+a,abs(x-c)); }`).replace("#include <color_fragment>",`float X=abs(q.x); vec3 t=texture2D(uRd,q*.22).rgb; float tr=exp(-pow((abs(abs(X-6.27)-1.87)-.82)/.30,2.)); float big=vn(q*vec2(.5,.035)); vec3 c=t*mix(1.15,1.5,big)*(1.-.13*tr); c*=mix(1.,1.22,smoothstep(10.1,10.6,X)); c*=1.-.25*(1.-smoothstep(.01,.03,abs(fract(q.y/11.+.3)-.5)*.0+abs(vn(vec2(q.y*.13,2.))-.5)))*step(abs(fract(q.x*.5)-.5),.02);
      float wear=.80+.20*vn(q*6.); float dash=step(fract(q.y/18.),.334); float mk=max(max(ln(X,2.42,.10),ln(X,10.05,.10)),ln(X,6.27,.075)*dash); c=mix(c,vec3(.80,.81,.80)*wear,mk*.95);
      float pd=smoothstep(.52,.66,vn(q*vec2(.55,.10))*.7+vn(q*vec2(1.7,.4)+5.)*.3+.10*tr); c*=mix(1.,.55,uWet); rR=mix(.92,mix(.34,.07,pd),uWet); rM=0.; float sw=(1.-tr*.80)*smoothstep(.30,.95,vn(q*vec2(1.3,.05))*.55+vn(q*vec2(3.1,.4))*.25+.55*smoothstep(9.2,11.,X)+.42*(1.-smoothstep(.1,.85,abs(X-6.27)))+.35*(1.-smoothstep(2.2,3.,X))); c=mix(c,vec3(.80,.84,.89),uRs*clamp(sw+max(0.,uRs-.55)*.9,0.,1.)*.96); diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=rR;`)};let G=g([[-13.1,-.02],[-10.2,0],[-2,.05],[2,.05],[10.2,0],[13.1,-.02]],-75,M,4),ot=new de(G,q);ot.receiveShadow=!0,n.add(ot)}let p=new be({color:11119269,roughness:.9,side:rn}),f=new be({color:11844285,roughness:.42,metalness:.75,side:rn}),S=(q,G,ot=1)=>{let ht=new de(q,G);return ht.castShadow=!!ot,ht.receiveShadow=!0,n.add(ht),ht},L=i.tunnel||900;i.brezSredine||S(g([[-.42,.02],[-.36,.12],[-.14,.42],[-.1,1],[.1,1],[.14,.42],[.36,.12],[.42,.02]],-75,L,4),p);{let q=ce(.5,.02,.5)}for(let q of[-1,1])S(g([[q*12.86,.46],[q*12.8,.54],[q*12.87,.62],[q*12.8,.7],[q*12.86,.78]],-75,L,4),f);let b=new oe;{let q=Math.floor((Math.min(L,420)+70)/4),G=new _n(ce(.07,.85,.14,0,.38,0),f,q*2),ot=0;for(let ht=0;ht<q;ht++)for(let J of[-1,1]){let F=-70+ht*4;b.makeTranslation(r(F)+J*12.93,a(F),F),G.setMatrixAt(ot++,b)}G.castShadow=!0,n.add(G)}if(i.via){for(let G of[-1,1])S(g([[G*13,.28],[G*13.55,.28],[G*13.55,-.9],[G*9,-3.1],[G*4,-3.1]],i.via[0]-4,i.via[1]+4,4),p);let q=[];for(let G=i.via[0]+30;G<i.via[1]-10;G+=46)for(let ot of[-1,1]){let ht=a(G)-3,J=m(r(G)+7*ot,G)-4;q.push(ce(3.4,ht-J,2.6,r(G)+ot*7,(ht+J)/2,G))}S(bn(q),p)}if(i.tunnel){let q=i.tunnel,G=r(q),ot=a(q),ht=new Ui;ht.moveTo(-26,-1),ht.lineTo(26,-1),ht.lineTo(21,11.5),ht.lineTo(-21,11.5),ht.closePath();for(let X of[-1,1]){let nt=new rs;nt.moveTo(X*7.2-5.3,-1),nt.lineTo(X*7.2-5.3,2.2),nt.absarc(X*7.2,2.2,5.3,Math.PI,0,!0),nt.lineTo(X*7.2+5.3,-1),nt.closePath(),ht.holes.push(nt)}let J=new la(ht,{depth:1.4,bevelEnabled:!1,curveSegments:24});S(J.translate(G,ot,q-1.6),new be({color:12567229,roughness:.85}));let F=new be({color:7172201,roughness:.9,side:en,emissive:1380876}),K=new wn({color:new Gt(3.4,2.7,1.6),fog:!1});for(let X of[-1,1]){let nt=[];for(let wt=0;wt<=18;wt++){let z=Math.PI*wt/18;nt.push([X*7.2-Math.cos(z)*5.3,2.2+Math.sin(z)*5.3])}nt.unshift([X*7.2-5.3,-.2]),nt.push([X*7.2+5.3,-.2]);let mt=S(g(nt,q-1.5,q+190,6),new be({color:7829615,roughness:.9,side:rn,emissive:1840910}),0),ut=[];for(let wt=0;wt<24;wt++)ut.push(ce(.28,.08,1.6,r(q+wt*8)+X*7.2,a(q+wt*8)+7.1,q+3+wt*8));n.add(new de(bn(ut),K));let yt=new de(new yn(13,9).rotateY(Math.PI).translate(r(q+190)+X*7.2,a(q+190)+3.5,q+189),new wn({color:723464,fog:!1}));n.add(yt)}}let A=(q,G,ot)=>{let ht=document.createElement("canvas");ht.width=q,ht.height=G,ot(ht.getContext("2d"),q,G);let J=new Ni(ht);return J.colorSpace=Ge,J.anisotropy=8,J},R=i.gantry,w=null;{let q=r(R),G=a(R),ot=[];for(let F of[-13.9,-1])ot.push(ce(.42,8.6,.42,q+F,G+4.1,R));for(let F of[7.1,8.3])for(let K of[-.35,.35])ot.push(ce(13.2,.14,.14,q-7.45,G+F,R+K));for(let F=0;F<12;F++){let K=ce(.09,1.6,.09);K.rotateZ(F%2?.78:-.78).translate(q-13.4+F*1.09,G+7.7,R-.35),ot.push(K)}S(bn(ot),f);let ht=A(640,320,(F,K,X)=>{F.fillStyle="#00713d",F.beginPath(),F.roundRect(0,0,K,X,26),F.fill(),F.strokeStyle="#fff",F.lineWidth=8,F.beginPath(),F.roundRect(10,10,K-20,X-20,20),F.stroke(),F.fillStyle="#fff",F.textBaseline="middle",F.font="800 78px Overpass,Arial",i.signs.forEach((nt,mt)=>F.fillText(nt,176,92+mt*128*(2/i.signs.length)*(i.signs.length===2?1.05:1))),F.beginPath(),F.roundRect(34,120,112,76,12),F.fill(),F.fillStyle="#00713d",F.font="900 58px Overpass,Arial",F.textAlign="center",F.fillText(i.road,90,162)}),J=new be({map:ht,roughness:.5,emissiveMap:ht,emissive:16777215,emissiveIntensity:.12});S(new yn(5.6,2.8).rotateY(Math.PI).translate(q-10.4,G+7.8,R-.55),J),S(ce(5.7,2.9,.1,q-10.4,G+7.8,R-.48),new be({color:7107703})),w=A(512,224,()=>{}),w.draw=(F,K)=>{let X=w.image.getContext("2d");X.fillStyle="#070907",X.fillRect(0,0,512,224),X.fillStyle=K?"#ff5038":"#ffb52e",X.font="900 58px Doto,monospace",X.textAlign="center",X.textBaseline="middle";let nt=F.toUpperCase().split("|");nt.forEach((mt,ut)=>X.fillText(mt,256,112+(ut-(nt.length-1)/2)*74,490)),w.needsUpdate=!0},S(new yn(5.6,2.45).rotateY(Math.PI).translate(q-4.2,G+7.8,R-.55),new wn({map:w,color:new Gt(1.5,1.5,1.5)})),S(ce(5.9,2.75,.3,q-4.2,G+7.8,R-.38),new be({color:2304042,roughness:.6}))}{let q=L1(),G=e?1500:2600,ot=[[],[],[],[]],ht=new xn,J=new Xe,F=new k,K=new k;for(let X=0,nt=0;nt<G&&X<G*9;X++){let mt=-5+Math.pow(s(),1.45)*640,ut=23+Math.pow(s(),1.35)*(90+mt*.6),yt=r(mt)+(s()<.5?-1:1)*ut;if(Mr(yt*.0105+3,mt*.0105)*.7+Mr(yt*.03,mt*.03)*.3<.44&&s()>i.sparse||d(mt)>.15&&ut<24||i.tunnel&&mt>i.tunnel-14&&ut<30||i.houses&&i.houses.some(N=>Math.hypot(N[0]+r(N[1])-yt,N[1]-mt)<17))continue;let z=s()<i.spruce,ee=(z?9+s()*11:7+s()*6)*(ut<34?.72:1),$t=z?i.snow?1:0:s()<.5?2:3;!z&&i.snow&&s()<.8||(ot[$t].push([yt,m(yt,mt)-.4,mt,ee,s()]),nt++)}ot.forEach((X,nt)=>{if(!X.length)return;let mt=new be({map:q[nt],alphaTest:.42,side:rn,roughness:1,envMapIntensity:.5});mt.alphaToCoverage=!e,mt.onBeforeCompile=wt=>{wt.fragmentShader=wt.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")};let ut=new _n(N1(nt),mt,X.length),yt=new Gt;X.forEach(([wt,z,ee,$t,N],_)=>{ht.set(0,N*6.28,0),b.compose(F.set(wt,z,ee),J.setFromEuler(ht),K.set($t*(.95+N*.25),$t,$t*(.95+N*.25))),ut.setMatrixAt(_,b);let $=.78+N*.4;ut.setColorAt(_,yt.setRGB($*i.treeT[0],$*i.treeT[1],$*i.treeT[2]))}),ut.castShadow=!0,ut.receiveShadow=!1,ut.frustumCulled=!1,n.add(ut)})}{let q=new be({vertexColors:!0,roughness:.9}),G=[],ot=(ht,J,F,K)=>{let X=J+r(F);ht.rotateY(K).translate(X,m(X,F)-.5,F),G.push(ht)};for(let[ht,J,F,K]of i.houses||[])ot(F===1?U1():F===2?F1():D1(s),ht,J,K??s()*3);G.length&&S(bn(G),q)}let x=(()=>{let q=[se(ce(.42,.05,.42,0,.025,0),"#c84a10")];for(let[G,ot,ht,J,F]of[[.17,.125,.16,.24,"#ff6a14"],[.125,.09,.35,.14,"#f4f4f0"],[.09,.055,.5,.16,"#ff6a14"],[.055,.03,.64,.12,"#f4f4f0"]])q.push(se(new pe(ot,G,J,14).translate(0,ht,0),F));return bn(q)})(),E=new be({vertexColors:!0,roughness:.6}),P=new _n(x,E,8),U=new _n(ce(1,.35,1),new be({color:9147544,roughness:.25,metalness:.3}),60),v=new de(bn([se(ce(2,.24,1.5,0,.14,0),"#f1f4f6"),se(ce(2.02,.08,1.52,0,.14,0),"#7fb2d6"),...Array.from({length:9},(q,G)=>se(ce(.03,.012,1.46,-.84+G*.21,.262,0),"#b9cfdc"))]),E);v.visible=!1;for(let q of[P,U])q.castShadow=!0,q.receiveShadow=!0,q.frustumCulled=!1,q.count=0,n.add(q);v.castShadow=!0,n.add(v);let O=()=>{let q=new Ln,G=(ot,ht,J,F)=>{let K=new de(se(ot,ht),E);return K.position.set(J,F,0),K.castShadow=!0,q.add(K),K};G(bn([new vn(.2,.4,4,10).scale(1,1,.72)]),"#ff6a00",0,1.18);for(let ot of[1.05,1.28])G(new pe(.212,.212,.06,12).scale(1,1,.74),"#f0f4c8",0,ot);return G(new Ce(.115,12,10),"#d9a07c",0,1.66),G(new Ce(.135,12,8,0,6.3,0,1.6),"#f4f4f0",0,1.68),q.L=[-1,1].map(ot=>G(new vn(.085,.62,3,8).translate(0,-.38,0),"#ff6a00",ot*.11,.86)),q.A=[-1,1].map(ot=>G(new vn(.06,.46,3,8).translate(0,-.26,0),"#ff6a00",ot*.27,1.42)),q.visible=!1,n.add(q),q},y=[O(),O()],C=[[.42,1.18,.42,.44],[.4,1.22,-.5,.36],[-.42,1.2,.1,.5],[-.36,1.1,-.85,.4],[.1,1.4,-.95,.42],[-.3,.95,.8,.28],[.14,.36,.5,.17]],D=(()=>{let q=new Ln,G=(ut,yt)=>{let wt=ut.index?ut.toNonIndexed():ut,z=wt.attributes.position,ee=new Float32Array(z.count*3),$t=We("#f4f0e6"),N=We("#4a2d1e");for(let _=0;_<z.count;_++){let $=z.getX(_),et=z.getY(_),rt=z.getZ(_),xt=.72+.62*Mr($*5+9,rt*5+et*4),_t=yt||(C.some(([at,ct,Mt,Bt])=>Math.hypot($-at,et-ct,rt-Mt)<Bt*xt)?N:$t);ee[_*3]=_t.r,ee[_*3+1]=_t.g,ee[_*3+2]=_t.b}return wt.setAttribute("color",new ye(ee,3)),wt.deleteAttribute("uv"),wt},ot=We("#efe9dc"),ht=We("#2b2320"),J=We("#dba394"),F=new Ce(1,90,60),K=F.attributes.position;for(let ut=0;ut<K.count;ut++){let yt=K.getZ(ut),wt=K.getY(ut);K.setXYZ(ut,K.getX(ut)*.44*(1+.1*yt),1.05+wt*(wt<0?.46:.42),Math.sign(yt)*Math.pow(Math.abs(yt),.72)*1.08)}F.computeVertexNormals();let X=[G(F)];for(let ut of[-1,1])for(let yt of[-.72,.74])X.push(G(new pe(.115,.075,.86,10).translate(ut*.25,.46,yt),ot)),X.push(G(new pe(.085,.095,.1,10).translate(ut*.25,.05,yt),ht));X.push(G(new Ce(.2,14,10).scale(1,.8,1.1).translate(0,.62,-.42),J)),X.push(G(new pe(.03,.022,.85,6).rotateX(.12).translate(0,.95,-1.14),ot)),X.push(G(new Ce(.07,8,6).translate(0,.5,-1.2),ht));let nt=ut=>{let yt=new de(bn(ut),new be({vertexColors:!0,roughness:.85}));return yt.castShadow=!0,yt};q.add(nt(X));let mt=nt([G(new pe(.17,.27,.62,12).rotateX(.95).translate(0,.02,.12)),G(new Ce(.2,16,12).scale(.85,1,1.15).translate(0,.3,.42)),G(new Ce(.145,14,10).scale(1,.85,1).translate(0,.18,.68),J),...[-1,1].flatMap(ut=>[G(new ss(.035,.2,8).rotateZ(-ut*.9).translate(ut*.17,.52,.36),We("#d9cba5")),G(new Ce(.1,10,8).scale(1.4,.55,.5).translate(ut*.27,.4,.36),We("#4a2d1e")),G(new Ce(.03,8,6).translate(ut*.15,.36,.56),ht),G(new Ce(.022,6,5).translate(ut*.06,.2,.81),ht)])]);return mt.position.set(0,1.28,1),q.add(mt),q.H=mt,q.visible=!1,q.scale.setScalar(1.5),n.add(q),q})(),I=(()=>{let q=new Ce(1,28,14),G=q.attributes.position;for(let ht=0;ht<G.count;ht++){let J=G.getZ(ht),F=G.getY(ht);G.setXYZ(ht,G.getX(ht)*.36*(1-J*J*.5),.26+F*(F>0?.15:.24)+J*J*.12,J*2.1)}q.computeVertexNormals();let ot=new de(bn([se(q,"#f0401c"),se(new Fi(.27,.045,8,20).rotateX(Math.PI/2).scale(.9,1,1.5).translate(0,.4,-.15),"#111"),se(new pe(.25,.25,.02,20).scale(.9,1,1.5).translate(0,.405,-.15),"#1b1512"),se(ce(.09,.02,1.1,0,.42,1),"#ffe15a"),se(new pe(.02,.02,2.1,6).rotateX(1.5).rotateY(.9).translate(1,.06,.4),"#222"),se(ce(.2,.02,.44,1.82,.05,1.05),"#ffcf1f")]),E);return ot.castShadow=!0,ot.visible=!1,ot.scale.setScalar(1.3),n.add(ot),ot})(),H=new _n(new Ce(.13,10,8),new be({color:16742922,roughness:.55}),90);H.castShadow=!0,H.count=0,H.frustumCulled=!1,n.add(H);let B=(()=>{let q=new Ln,G="#d3202a",ot="#f4f4f0",ht="#1c2428",J=new Ce(1,24,16).scale(1.05,1.1,2.3),F=[se(J,G),se(new Ce(.98,20,14).scale(.98,.86,1.1).translate(0,.12,1.42),ht),se(new pe(.34,.14,5,12).rotateX(-Math.PI/2).translate(0,.4,-4),ot),se(ce(.1,1.5,.8,0,.9,-6.4),G),se(ce(1.9,.08,.5,0,.5,-5.9),G),se(ce(.5,.5,.9,0,1.2,0),ot)];for(let mt of[-1,1]){F.push(se(new pe(.06,.06,3.6,8).rotateX(Math.PI/2).translate(mt*1.1,-1.5,.2),ht));for(let ut of[-.8,1])F.push(se(ce(.07,.7,.07,mt*.95,-1.15,ut),ht))}let K=new de(bn(F),new be({vertexColors:!0,roughness:.35}));K.castShadow=!0,q.add(K);let X=new Ln;X.position.y=1.6;for(let mt=0;mt<2;mt++){let ut=new de(new Ne(.34,.04,11),new be({color:2304042}));ut.rotation.y=mt*Math.PI/2,X.add(ut)}X.add(new de(new dn(5.5,40).rotateX(-Math.PI/2),new wn({color:3160122,transparent:!0,opacity:.16,side:rn,depthWrite:!1}))),q.add(X),q.ro=X;let nt=new de(new pe(.03,.03,1,6).translate(0,-.5,0),new wn({color:1382682}));return q.add(nt),q.c=nt,q.visible=!1,n.add(q),q})(),Y=()=>{let q=new Set;n.traverse(G=>{G.geometry&&G.geometry.dispose();for(let ot of[].concat(G.material||[]))q.has(ot)||(q.add(ot),ot.map&&ot.map.dispose(),ot.dispose());G.isInstancedMesh&&G.dispose()}),n.environment?.dispose(),c.shadow.map?.dispose()},Z=(q,G,ot,ht,J)=>{let F=new le;F.setAttribute("position",new ye(new Float32Array(q*3),3));let K=new tr({size:G,color:ot,transparent:!0,opacity:ht,depthWrite:!1,map:J,sizeAttenuation:!0}),X=new is(F,K);return X.frustumCulled=!1,n.add(X),X},ft=A(64,64,q=>{let G=q.createRadialGradient(32,32,0,32,32,32);G.addColorStop(0,"#fff"),G.addColorStop(1,"#fff0"),q.fillStyle=G,q.fillRect(0,0,64,64)}),dt=[];for(let q=0;q<14;q++){let G=new Kr(new Ks({map:ft,color:14080731,transparent:!0,opacity:0,depthWrite:!1}));G.visible=!1,n.add(G),dt.push(G)}let Lt=null,It=null;if(i.flakes){Lt=Z(e?900:1600,.16,16777215,.95,ft);let q=Lt.geometry.attributes.position;for(let G=0;G<q.count;G++)q.setXYZ(G,(s()-.5)*60,s()*26-4,s()*80)}if(i.rain){let q=e?700:1300,G=new le,ot=new Float32Array(q*6);for(let ht=0;ht<q;ht++){let J=(s()-.5)*54,F=s()*26-6,K=s()*70+1;ot.set([J,F,K,J+.05,F+.85,K],ht*6)}G.setAttribute("position",new ye(ot,3)),It=new jr(G,new Qs({color:13622756,transparent:!0,opacity:.26})),It.frustumCulled=!1,n.add(It)}let qt=new xn,j=new Xe,st=new k,vt=new k;return{scene:n,sun:c,SK:l,u:o,H:m,led:w,cx:r,hy:a,disp:Y,sync(q,G,ot){l.position.copy(ot.position),l.material.uniforms.t.value+=G,o.uT.value+=G,P.count=0;for(let F of q.cones)b.makeTranslation(r(F.z)+F.x,a(F.z)+.02,F.z),P.setMatrixAt(P.count++,b);P.instanceMatrix.needsUpdate=!0,v.visible=D.visible=I.visible=!1,U.count=H.count=0;{let F=q.heli;if(B.visible=!!F,F){let K=F.t,X=K>2.1?Math.pow(K-2.1,2)*2.4:0,nt=13+34*Math.pow(Math.max(0,1-K/1.7),2)+X;B.position.set(r(F.z)+F.x,a(F.z)+nt,F.z-3*Math.max(0,1-K/1.7)),B.rotation.set(.05*Math.sin(K*2),.5,.05*Math.sin(K*1.7)),B.ro.rotation.y+=G*31,B.c.scale.y=K>1.7?11.2:.5+4*ie(K/1.7)}}for(let F of q.parts){if(F.k==="man"){b.makeScale(F.s,F.s,F.s).setPosition(r(F.z)+F.x,a(F.z)+F.y,F.z),H.count<90&&H.setMatrixAt(H.count++,b);continue}if(F.k==="krava"){D.visible=!0,D.position.set(r(F.z)+F.x,a(F.z)+F.y+(F.go?Math.abs(Math.sin(F.w*7))*.05:0),F.z),D.rotation.y=F.h,D.H.rotation.set(.12*Math.sin(F.w*.9)+(Math.sin(F.w*.35)>.6?.5:0),.55*Math.sin(F.w*.6),.05*Math.sin(F.w*2.3));continue}if(F.k==="kaj"){I.visible=!0,I.position.set(r(F.z)+F.x,a(F.z)+F.y,F.z),I.rotation.y=F.h;continue}F.k==="vzm"?(v.visible=!0,v.position.set(r(F.z)+F.x,a(F.z)+F.y,F.z),v.rotation.y=F.h):U.count<60&&(qt.set(F.h*.7,F.h,F.h*.3),b.compose(st.set(r(F.z)+F.x,a(F.z)+F.y,F.z),j.setFromEuler(F.rest?qt.set(0,F.h,0):qt),vt.set(F.s*1.6,F.s*(F.c?.5:1),F.s)),U.setMatrixAt(U.count++,b))}U.instanceMatrix.needsUpdate=H.instanceMatrix.needsUpdate=!0,y.forEach((F,K)=>{let X=q.crew[K];if(F.visible=!!X,!X)return;F.position.set(r(X.z)+X.x,a(X.z),X.z),F.rotation.y=X.h;let nt=X.go?Math.sin(X.p*9)*.5:0;F.L[0].rotation.x=nt,F.L[1].rotation.x=-nt,F.A[0].rotation.x=-nt-(X.go?0:.9+Math.sin(X.p*6)*.35),F.A[1].rotation.x=nt-(X.go?0:.9-Math.sin(X.p*6)*.35)});let ht=q.wrecks.find(F=>F.cf&&!F.off)||(q.inc&&q.inc.st==="trk"?q.inc.b:null),J=ht&&q.inc;if(dt.forEach((F,K)=>{if(F.life=(F.life??K/14)+G*.42,F.life>1&&(F.life-=1,F.at=J?[r(ht.z)+ht.x+Math.sin(ht.h)*(ht.sm||1.9),a(ht.z)+1,ht.z+Math.cos(ht.h)*(ht.sm||1.9)]:null),F.visible=!!F.at,!F.at)return;let X=F.life;F.position.set(F.at[0]+Math.sin(K*7)*.3+X*1.3,F.at[1]+X*3.6,F.at[2]+Math.cos(K*5)*.3),F.scale.setScalar(.5+X*2.6),F.material.opacity=.42*Math.sin(Math.PI*Math.min(1,X*1.05))*(1-X*.4)}),Lt){let F=Lt.geometry.attributes.position,K=F.array;for(let X=0;X<K.length;X+=3)K[X]+=(Math.sin(o.uT.value+X)*.5+.7)*G,K[X+1]-=(1.7+X%7*.12)*G,K[X+1]<-6&&(K[X+1]+=26),K[X]>30&&(K[X]-=60);F.needsUpdate=!0,Lt.position.set(ot.position.x,ot.position.y-6,0)}if(It){let F=It.geometry.attributes.position,K=F.array;for(let X=0;X<K.length;X+=6){let nt=21*G;K[X+1]-=nt,K[X+4]-=nt,K[X+1]<-12&&(K[X+1]+=26,K[X+4]+=26)}F.needsUpdate=!0,It.position.set(ot.position.x,ot.position.y-2,0)}}}}var hc={prim:{cesta:"A1 Primorka",ime:"Ravbarkomanda",road:"A1",signs:["Postojna","Koper"],ground:["#5f7a34","#8f9a50"],forest:"#27451f",spruce:.55,sparse:.2,flat:60,hill:70,bank:.05,mtn:360,seed:4,cx:i=>i>0?-i*i*42e-5:0,hy:i=>i*.006,via:[128,420],drop:34,gantry:104,houses:[[62,74,0,.4],[84,92,0,1.2],[70,112,0,2]],v0:29,flow:1.35,camp:12,first:3.2,ura:900,types:["nalet","predmet","kajak","sadje","nalet","avtodom"]},gor:{cesta:"A2 Gorenjka",ime:"Karavanke",road:"A2",signs:["Jesenice","Karavanke"],ground:["#587a38","#7f9a4c"],forest:"#22422a",spruce:.9,sparse:.25,flat:42,hill:90,bank:.16,mtn:1700,snowline:620,seed:9,cx:i=>Math.sin(i*.009)*3.2,hy:i=>i*.012,tunnel:222,gantry:112,houses:[[-64,120,0,.3]],v0:24,flow:1.25,camp:9,first:34,ura:492,types:["avtodom","krava","kajak","nalet","okvara"]},stl:{cesta:"A1 \u0160tajerka",ime:"Trojane",road:"A1",signs:["Celje","Maribor"],ground:["#4f6a35","#667a42"],forest:"#1f3a22",spruce:.6,sparse:.22,flat:34,hill:95,bank:.14,mtn:420,seed:21,cx:i=>i>0?i*i*5e-4:0,hy:i=>i*.014,gantry:108,houses:[[-66,96,1,2.6],[-50,124,0,.3],[-78,140,0,1.4],[-58,158,0,2.2],[46,120,0,1]],v0:26,flow:1.3,camp:2,first:56,ura:1120,types:["okvara","nalet","sadje","predmet","okvara"]},dll:{cesta:"A2 Dolenjka",ime:"Ivan\u010Dna Gorica",road:"A2",signs:["Trebnje","Novo mesto"],ground:["#7b8b4c","#a3a35e"],forest:"#3a4c30",spruce:.35,sparse:.08,flat:70,hill:34,bank:0,mtn:120,seed:33,cx:i=>Math.sin(i*.006)*7,hy:()=>0,gantry:92,houses:[[34,46,2,1.45],[-46,88,1,.5],[-62,104,0,1]],v0:27,flow:1.25,camp:3,first:78,ura:395,types:["krava","nalet","predmet","okvara"]},pom:{cesta:"A5 Pomurka",ime:"Murska Sobota",road:"A5",signs:["M. Sobota","Lendava"],ground:["#8f9a45","#c2ad58"],forest:"#3c5230",spruce:.08,sparse:.03,flat:150,hill:9,bank:0,mtn:26,seed:47,cx:i=>Math.sin(i*.003)*9,hy:()=>0,gantry:98,houses:[[44,70,0,1.6],[58,88,0,.1],[72,78,0,1.5],[52,112,1,2.9],[-70,120,0,.6],[-84,136,0,2]],v0:29,flow:1.15,camp:2,first:100,ura:1e3,types:["krava","okvara","predmet","nalet","kajak"]}},Jd={sonce:{N:.06,sun:[.55,.62,.25],sunc:"#fff0d2",sunI:3.5,hemi:["#bcdcf5","#5b6a45",1.15],exp:.92,sky:["#2f74c4","#8fc3ea","#e6eee9"],cloud:.34,cloudc:"#ffffff",fogc:"#c3d6dd",fog:42e-5,treeT:[1.15,1.12,.95],temp:29},sneg:{N:.45,sun:[-.4,.42,.3],sunc:"#dfe9f6",sunI:1.15,hemi:["#d5e2f0","#aab6c2",1.7],exp:.92,sky:["#8fa5ba","#b9c8d5","#d7dfe6"],cloud:.85,cloudc:"#dfe6ec",fogc:"#c9d4de",fog:.00115,treeT:[.95,1,1.05],snow:.95,flakes:1,snowline:-100,ground:["#8a9488","#9aa39a"],forest:"#2b4038",temp:-4},naliv:{N:.72,sun:[.3,.5,.6],sunc:"#aebccb",sunI:.35,hemi:["#8fa0b2","#3e463c",.95],exp:1,sky:["#39485a","#5b6c7d","#8b98a2"],cloud:.95,cloudc:"#7d8b98",fogc:"#6d7b86",fog:.0034,treeT:[.8,.86,.84],wet:1,rain:1,temp:13},megla:{N:.6,sun:[.75,.2,.62],sunc:"#ffd9a6",sunI:1.6,hemi:["#d7dde0","#7b7f6c",1.3],exp:1,sky:["#a9b7c2","#d3d3cc","#f0dcc0"],cloud:.2,cloudc:"#f4ece0",fogc:"#d9d4c8",fog:.0082,treeT:[.95,.95,.9],temp:5}},ob=Object.keys(Jd),Kd=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),Rn=(i,t,e)=>{let n=Kd(i),s=Kd(t);return"#"+n.map((r,a)=>Math.round(r+(s[a]-r)*e).toString(16).padStart(2,"0")).join("")};function uc(i,t,e=0){let n=hc[i],s=Jd[t],r={...n,...s,k:i,w:t,n:e};if(t!=="sneg"&&(r.ground=n.ground,r.forest=n.forest,r.snowline=n.snowline),t==="sonce"&&e<.1)return r;if(e>0){let a=Un(.15,1,e),o=Un(0,.3,e)*(1-Un(.4,.85,e))*(t==="sonce"?1:.3);r.sky=[Rn(r.sky[0],"#060c22",a),Rn(Rn(r.sky[1],"#e08a5a",o*.7),"#101a38",a),Rn(Rn(r.sky[2],"#ffb46a",o),"#27304e",a)],r.sunc=Rn(Rn(r.sunc,"#ffa45a",o),"#7f95c4",a),r.sunI*=1-.8*a-.25*o,r.hemi=[Rn(r.hemi[0],"#4a5f96",a),Rn(r.hemi[1],"#1a2030",a),r.hemi[2]*(1-.42*a)],r.fogc=Rn(Rn(r.fogc,"#e0a888",o*.5),"#141c30",a),r.cloudc=Rn(Rn(r.cloudc,"#ffc9a0",o*.7),"#242d48",a),r.cloud=Math.max(r.cloud,.3),t==="sonce"&&(r.sun=[.5,.62-.44*Math.max(o,a*.55),.55]),r.N=Math.max(r.N,e),r.exp*=1+.12*a,r.noc=a}return r}var Yi=Math.min(screen.width,screen.height)<600||(navigator.deviceMemory||8)<4,Zi=matchMedia("(prefers-reduced-motion:reduce)").matches,ri=(i,t,e)=>i+(t-i)*e,br=(i,t=24)=>`<svg viewBox="0 0 ${t} ${t}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,Er={zem:br('<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14m6-12v14"/>'),x:br('<path d="m6 6 12 12M18 6 6 18"/>'),vreme:br('<path d="M7 17.500a4 4 0 0 1 .4-8A5.500 5.500 0 0 1 18 11a3.300 3.300 0 0 1-.5 6.500zM9 21v.1M13 21v.1M17 21v.1"/>'),luna:br('<path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"/>'),dron:br('<circle cx="5.500" cy="6" r="3"/><circle cx="18.500" cy="6" r="3"/><circle cx="5.500" cy="18" r="3"/><circle cx="18.500" cy="18" r="3"/><path d="m7.700 8.100 2 1.900m6.600-1.900-2 1.900m-6.600 5.900 2-1.900m6.600 1.900-2-1.900M9.700 10h4.600v4H9.700z"/>'),kljuc:'<i class="km-kl" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7.500 11V8a4.500 4.500 0 0 1 9 0v3" fill="none" stroke="currentColor" stroke-width="3"/><rect x="5" y="10.500" width="14" height="10" rx="2.500" fill="currentColor"/></svg></i>',tok:br('<path d="M4 15v-3.500L6 7h12l2 4.500V15zM4 11.500h16M6.500 15v2m11-2v2"/>')},De=null,Be=null,ze,Ba,uu=null,Ue=null,Zt=null,Jt=[],Ee=0,nn=!1,ka=0,ms=0,ai=1,oi=1,vc=1,Si=0,Ei=0,mn=1,Sr=0,gs=0,an=null,xc=0,fc=1,jd=0,Qd=0,dc=0,pc=0,hu=0,xs=2,Mi=[],O1=0,fu="",yc="",za=0,du=0,Cn=0,_s=!1,ps=!1,qi=0,mc=0,ue=i=>Ue.querySelector(i),he=(i,...t)=>Zt.t(i,...t),Ke=()=>window.KZ,tp=i=>new Promise(t=>new fa().load(i,e=>{e.wrapS=e.wrapT=Vs,e.anisotropy=Yi?4:8,e.colorSpace=Ge,t(e)},void 0,()=>t(new tn)));async function B1(){De||(Be=document.createElement("canvas"),Be.className="km-gl",De=new sc({canvas:Be,antialias:!0,powerPreference:"high-performance"}),De.toneMapping=xa,De.shadowMap.enabled=!0,De.shadowMap.type=os,ze=new je(40,1,.5,9e3),Ba=ze.clone(),X1(),uu=await Promise.all([tp("road.webp"),tp("grass.webp")]))}function gu(i,t){let e=$d(i,{road:uu[0],grass:uu[1]},Yi),n=new mr(De),s=new ns,r=cu(i);if(r.material.uniforms.env.value=1,s.add(r),s.add(new de(new dn(4e3,24).rotateX(-Math.PI/2).translate(0,-14,0),new wn({color:new Gt(i.snow?12174027:5067586).multiplyScalar(1-.85*(i.noc||0))}))),e.scene.environment=n.fromScene(s,.02,1,9e3).texture,e.scene.environmentIntensity=(i.snow?.55:.75)*(1-.3*(i.noc||0)),n.dispose(),i.noc>.3){let o=new rr(16769712,950*i.noc,90,.62,.7,1.6);o.position.set(i.cx(44)+9,i.hy(44)+17,40),o.target.position.set(i.cx(52)-6,i.hy(52),52),e.scene.add(o,o.target);let l=new rr(16767392,420*i.noc,70,.8,.8,1.6);l.position.set(i.cx(20)-14,i.hy(20)+13,14),l.target.position.set(i.cx(22)-5,i.hy(22),24),e.scene.add(l,l.target)}let a={o:i,w:e,V:Wd(e.scene,Yi),msg:[""],key:i.k+i.w+(i.n*4|0)};return ip(a,t),a}function ip(i,t={}){i.S=Yd({...i.o,...t,seed:i.o.seed+Math.random()*1e5|0},rp(i)),i.mute=1;for(let e=0;e<40;e++)i.S.step(.05);i.mute=0,i.S.t=0,i.S.next=i.o.first,i.S.nerves=100,i.S.nova=e=>{i===Jt[Ee]?Wa(()=>Ha(i,e,130)):Ha(i,e,130)}}var Ha=(i,t,e)=>{i.mute=1,i.S.place(t);for(let s=0;s<e;s++)i.S.step(.05);i.mute=0;let n=i.S.inc;n&&(i.fokT=/krava|kajak|predmet|sadje/.test(t)?3.4:0,rp(i)(t==="nalet"?"stoji":t==="predmet"?"predmet":"ovira",n),i===Jt[Ee]&&nn&&z1(t))};function z1(i){let t=Ke(),e=-.25;i==="krava"?t.moo(e):i==="okvara"||i==="avtodom"?t.okvara(e):i==="sadje"?t.sadje(e):i==="pocez"?(t.skid(e,1.1),t.zrak(e)):(i==="predmet"||i==="kajak")&&t.thud(e)}var wr={vzm:"Vzmetnica na cesti|kdo jo pogre\u0161a?",predmet:"Vzmetnica na cesti|skoraj nova",trk:"Nalet|gledal je v telefon",stoji:"Nalet|po\u0161lji kombi",pelje:"Re\u0161evalni pas|na sredino!",obticI:"Kombi stoji v koloni|re\u0161evalni pas!",dela:"Ekipa je na kraju|ne snemajte",odmik:"Umikamo vozila|\u0161e malo",prosto:"Cesta je prosta|za zdaj",mir:"Priporo\u010Damo|potrpe\u017Eljivost",krava:"Krava na cesti|vinjete nima",okvara:"Okvara tovornjaka|motor je rekel ne",avtodom:"Pokvarjen avtodom|kuha se kava",sadje:"Razsute mandarine|ne pobirajte",kajak:"Kajak na cesti|reka je drugje",pocez:"Tovornjak po\u010Dez|vsi stojijo"},ep=["Meni se mudi!","A bo kaj?","Spet.","Burek se hladi!","Morje zapirajo ob osmih!","Kdo je tu \u0161ef?","Jaz sem sedmi!","Mami, lulat!","Ali smo \u017Ee tam?","Saj bi \u0161el z vlakom \u2026","Snemam!","Pusti me noter!","Zadrga, ljudje, zadrga!","Pa saj ni petek!"],sp=(i,t)=>ie((t.o.cx(i.z)+i.x-ze.position.x)/16,-.8,.8)*(i.z<0?.6:-.8),rp=i=>(t,e)=>{if(i.mute||!Zt)return;let n=i===Jt[Ee]&&nn,s=Ke(),r=Zt.nacin==="prosto",a=t==="ovira"?e.k:t;if(r&&wr[a]&&(i.msg=[he(wr[a]),/trk|stoji|obtic|vzm|predmet|krava|okvara|avtodom|sadje|kajak|pocez/.test(a)],i.w.led.draw(i.msg[0],i.msg[1]),t==="prosto"&&setTimeout(()=>{nn&&Zt&&!i.S.inc&&(i.msg=[he(wr.mir)],i.w.led.draw(i.msg[0]),$i())},7e3),n&&$i()),n){let o=e?sp({z:e.z,x:Se[1]},i):0;if(t==="vzm"&&setTimeout(()=>s.thud(o),250),t==="cvil"&&s.skid(o,1.5),t==="trk"){s.crash(o,e.hard),Sr=.5;let l=ue(".km-blisk");l.classList.remove("on"),l.offsetWidth,l.classList.add("on");try{navigator.vibrate?.(60)}catch{}}r&&(t==="dela"||t==="pelje")&&s.radio()}else r&&nn&&(t==="trk"||t==="ovira")&&s.radio();r&&t==="prosto"&&s.ok(),t==="doma"&&xs++,r&&bi()};function Va(i,t,e,n=0,s=0,r=1,a=0){let o=ie((1.25-e)/.6,0,1),l=Pe-4;i.fov=ri(33,50,o)/r,i.aspect=e,i.position.set(t.cx(0)+.6,t.hy(0)+ri(10.5,12.5,o),0);let c=t.cx(l)-ri(3.6,5.2,o),h=t.hy(l)+ri(2.4,.6,o),u=Math.atan2(c-i.position.x,l)+n,d=Math.atan2(h-i.position.y,l)+s,m=a*a*(3-2*a),g=Pe-2;i.fov/=1+.75*m,u+=(Math.atan2(t.cx(g)+Se[1]+1-i.position.x,g)-u)*m,d+=(Math.atan2(t.hy(g)+.8-i.position.y,g)-d)*m,i.lookAt(i.position.x+Math.sin(u)*Math.cos(d),i.position.y+Math.sin(d),i.position.z+Math.cos(u)*Math.cos(d)),i.updateProjectionMatrix()}var Oa=new je,k1=new k;function H1(i,t,e,n){if(Va(i,t,e,Si,Ei,mn,gs*(1-qi)),qi=ie(qi+(ps?n:-n)*(Zi?9:.55)),!qi)return;Zi||(mc+=n);let s=ie((1.25-e)/.6,0,1),r=Zi?.5:.5-.5*Math.cos(mc*.13),a=ri(-10+36*r,22,gs*.8),o=Math.sin(mc*.19)*8-2,l=a+36,c=t.cx(l)-3.5-t.cx(a)-o,h=t.hy(a)+ri(25,30,s)-7*gs+Math.sin(mc*.9)*.25,u=Math.atan2(c,36)+Si*1.5,d=Math.atan2(t.hy(l)-h,Math.hypot(c,36))+Ei*1.5;Oa.position.set(t.cx(a)+o,h,a),Oa.lookAt(k1.set(Oa.position.x+Math.sin(u)*Math.cos(d),h+Math.sin(d),a+Math.cos(u)*Math.cos(d)));let m=qi*qi*(3-2*qi);i.position.lerp(Oa.position,m),i.quaternion.slerp(Oa.quaternion,m),i.fov=ri(i.fov,ri(44,60,s)/mn,m),i.updateProjectionMatrix()}function Ga(i,t,e){let{S:n,V:s,o:r}=i;s.begin();let a=o=>{if(o.z<-30||o.z>540||r.tunnel&&o.z>r.tunnel+120)return;let l=Math.hypot(o.z-t.position.z,o.x-t.position.x),c=(r.hy(o.z+1)-r.hy(o.z-1))/2,h=Math.atan((r.cx(o.z+1)-r.cx(o.z-1))/2),u=o.x,d=o.h;o.x=r.cx(o.z)+u,o.h=d+h,s.add(o,r.hy(o.z),Math.cos(d)>0?-Math.atan(c):Math.atan(c),l,r.N,r.wet||0),o.x=u,o.h=d};for(let o of n.lanes)for(let l of o)a(l);for(let o of n.opp)for(let l of o)a(l);for(let o of n.wrecks)a(o);if(n.mimo)for(let o of n.mimo)a(o);n.van&&!n.lanes[0].includes(n.van)&&!n.lanes[1].includes(n.van)&&a(n.van),s.end(),i.w.sync(n,e,t)}function pu(){if(!Ue)return;let i=ue(".km-pogled").getBoundingClientRect();ai=Math.max(2,i.width),oi=Math.max(2,i.height),De.setPixelRatio(Math.min(devicePixelRatio||1,2)*vc),De.setSize(ai,oi,!1)}function Wa(i){let t=ue(".km-sum");t.classList.remove("on"),t.offsetWidth,t.classList.add("on"),O1=.16,Mi.forEach(n=>n.e.remove()),Mi=[],gs=0;let e=Cn;setTimeout(()=>{nn&&e===Cn&&(i(),$i(),bi())},150)}function $i(){let i=Jt[Ee];if(!i||!Ue)return;let t=Zt.nacin==="igra";if(ue(".km-ime").textContent=t&&an?.ime||i.o.ime,ue(".km-cesta").textContent=t?an?.cesta||i.o.cesta:he(i.o.cesta),ue(".km-vreme").textContent=t?_s?he("No\u010Dna kamera"):Zt.vreme(an.sim).napis:`${i.o.temp<0?"\u2212":""}${Math.abs(i.o.temp)} \xB0C`,!t){let e=ue(".km-led");e.innerHTML=i.msg[0].split("|").map(n=>`<span>${n}</span>`).join(""),e.classList.toggle("bad",!!i.msg[1]),Ue.querySelectorAll(".km-stena button").forEach((n,s)=>n.setAttribute("aria-pressed",s===Ee))}}var G1=i=>i.toLocaleString(Zt.loc,{minimumFractionDigits:1,maximumFractionDigits:1})+" km";function bi(){if(!Ue||!Jt[Ee])return;let i=Jt[Ee],t=i.S,e=t.inc;if(Zt.nacin==="igra")return V1();let n=e&&e.st==="stoji"&&!t.van,s=t.van&&t.van.st==="pot"&&!t.van.cor,r=u=>ue(`[data-k=${u}]`);r("kombi").disabled=!(n&&xs),r("pas").disabled=t.pas>0||!!(t.van&&t.van.cor),r("kombi").classList.toggle("utrip",!!(n&&xs)),r("pas").classList.toggle("utrip",!!s),ue(".km-kn").textContent=xs,r("nova").disabled=!!e||!!t.van;let a=ue(".km-kol");a.textContent=G1(t.queue),a.className="km-kol "+(t.queue>2.5?"r":t.queue>0?"o":"");let o=ue(".km-ziv");o.style.transform=`scaleX(${t.nerves/100})`,o.style.background=t.nerves>62?"#35c46f":t.nerves>32?"#ffb020":"#ff4a4f";let l=Math.floor(i.o.ura+t.t*.5),c=Math.floor(t.t*30%60),h=u=>String(u).padStart(2,"0");ue(".km-ura").textContent=`${h((l/60|0)%24)}:${h(l%60)}:${h(c)}`,ap(e&&e.st==="dela"?e.p||0:-1),Jt.forEach((u,d)=>{let m=ue(".km-stena").children[d];if(!m)return;let g=u.S.inc,M=g&&g.st!=="pred",p=M?g.st==="dela"?"Ekipa dela":g.st==="odmik"?"Umikamo":u.S.van?"Na poti":Zt.tip(g.k):u.S.queue>.4?"Gne\u010Da":"Te\u010De",f=m.querySelector("em"),S=he(p);m.classList.toggle("al",!!M&&!u.S.van),m.classList.toggle("de",!!M&&!!u.S.van),f.textContent!==S&&(f.textContent=S)})}var ap=i=>{let t=ue(".km-nap");t.hidden=i<0,i>=0&&(t.querySelector("i").style.transform=`scaleX(${ie(i)})`)};function V1(){let i=Zt.cilji(),t=ue(".km-stena"),e=i.map(h=>h.id+h.st).join()+"|"+an?.id;e!==fu&&(fu=e,t.innerHTML=i.map(h=>`<button data-c="${h.id}" class="${h.st}" aria-pressed="${h.id===an?.id}">${h.ikona||Er.tok}<span><b>${h.ime}</b><em>${h.napis}</em></span></button>`).join(""),t.querySelectorAll("button").forEach(h=>h.onclick=()=>{let u=Zt.cilji().find(d=>d.id===h.dataset.c);if(u){if(Ke().tap(),u.burek)return u.klik();u.id!==an?.id&&vs(u)}}));let n=i.find(h=>h.id===an?.id),s=ue(".km-akc"),r=n&&n.x&&n.x.st==="new";s.hidden=!r;let a=n&&n.x?Zt.ekipa(n.x,n.sim):null;ap(a&&a.st==="fix"?a.p:-1);let o=ue(".km-stan"),l=a&&!r?a.st==="wait"?he("Vsi kombiji so zasedeni"):a.st==="way"?a.stuck&&!a.pas?he("Kombi je obti\u010Dal. Odpri re\u0161evalni pas."):he("Kombi je na poti"):"":"";o.hidden=!l,o.textContent!==l&&(o.textContent=l),ue(".km-ura").textContent=Zt.ura();let c=Zt.led();c[0]!==yc&&Jt[Ee]&&(yc=c[0],Jt[Ee].w.led.draw(c[0],c[1]))}async function vs(i){an=i,xc=0,za=.5,Si=Ei=0,mn=1;let t=Zt.vreme(i.sim),e=Zt.kraj(i.sim),n=_s?1:t.n<.12?0:t.n<.6?.45:1,s=e+t.w+(n*4|0);Zt.fokus(i.sim);let r=l=>{Ee=Jt.indexOf(l),ip(l,{auto:0}),l.sim=i.sim;let c=l.S,h=i.sim;if(c.v0=ie(Zt.hitrost(h,i.x?i.x.s-1.5:i.s)/3.6,2,33),i.x){let u=Zt.ekipa(i.x,h);i.x.type==="nalet"&&i.x.age<7&&i.x.st!=="fix"&&!Zi?(l.mute=1,c.flow=1.6,l.mute=0,c.crash()):(c.flow=1.9,Ha(l,i.x.type,60+Math.min(260,i.x.age*34)),u.st==="fix"&&(l.mute=1,c.arrive(!0),l.mute=0)),c.flow=1.3}else if(Zt.kolona(h,i.s)){c.v0=Math.min(c.v0,5);for(let u=0;u<100;u++)c.step(.05)}l.w.u.uRs.value=h.snow||0,yc="",$i(),bi()},a=Jt.find(l=>l.key===s);if(a)return Wa(()=>r(a));let o=++Cn;if(Ue.classList.add("veze"),await new Promise(l=>requestAnimationFrame(()=>setTimeout(l,30))),!(!nn||o!==Cn)){for(;Jt.length>=(Yi?2:3);){let l=Jt.find(c=>c!==Jt[Ee])||Jt[0];l.w.disp(),Jt.splice(Jt.indexOf(l),1),Ee=Math.max(0,Math.min(Ee,Jt.length-1))}a=gu(uc(e,t.w,n),{auto:0}),Jt.push(a),Va(ze,a.o,ai/oi),Ga(a,ze,.02);try{await De.compileAsync(a.w.scene,ze)}catch{}!nn||o!==Cn||(r(a),Ue.classList.remove("veze"),ms=performance.now())}}function W1(i,t){let e=an;if(!e)return;let n=i.S,s=e.sim;if(e.x){let o=Zt.ekipa(e.x,s);if(o.st!=="gone"&&(e.had=e.had||o.st==="way"||o.st==="fix"),n.ext={...o,had:e.had},o.st==="gone"&&!e.had&&!n.heli&&n.inc&&!e.heli&&(e.heli=1,Ke().heli()),!n.inc&&n.t>1&&(xc+=t,xc>2.4)){let l=Zt.cilji().filter(h=>!h.burek),c=l.find(h=>h.x&&h.x.st==="new")||l.find(h=>h.x)||l[0];c&&c.id!==e.id?vs(c):xc=-9}}else n.ext=null;n.v0=ri(n.v0,ie(Zt.hitrost(s,e.x?e.x.s+1:e.s)/3.6,e.x?9:2,33),Math.min(1,t)),n.nerves=Zt.zivci();let r=i.w.u.uRs;r.value=ri(r.value,s.snow||0,Math.min(1,t*1.5));let a=Zt.vreme(s);if(!Ue.classList.contains("veze")&&i.o.w!==a.w&&(du+=t)>1.2){du=0;let o=e.had;vs(e),an.had=o}if(s.plowOn>0?(i.plT=(i.plT??.2)-t,i.plT<0&&!(n.inc&&n.inc.all)&&(i.plT=7,(n.mimo||(n.mimo=[])).push({id:-1,k:"plug",L:6.2,x:Se[0],z:-28,h:0,v:11,cl:16742912,br:0,sp:0,on:1}),Ke().plug(-.3))):i.plT=.2,e.vil){if(za-=t,!n.lov&&za<0&&s.vill&&s.vill.cd<=0){let o={camp:"camp",truck:"truck",plow:"plug"}[s.vill.k]||"truck",l=s.vill.col==="#7b5cd6";n.lov={id:-2,k:o,L:Ve[o].L,x:Se[0],z:-26,h:0,v:15,cl:l?6965704:s.vill.col?parseInt(s.vill.col.slice(1),16):15790314,zs:l?1:0,br:0,sp:0},(n.mimo||(n.mimo=[])).push(n.lov);for(let c of n.lanes)for(let h=c.length;h--;)c===n.lanes[0]&&c[h].z<90&&c.splice(h,1)}n.lov&&(n.back=Math.min(n.back,.5),n.lanes[0]=n.lanes[0].filter(o=>o.z>n.lov.z+20),n.lov.z>190||s.vill.cd>0&&!n.lov.hit?(n.lov=null,za=1.2,_c(0)):_c(n.lov))}else _c(0)}function _c(i){let t=ue(".km-lov");if(!i||i.hit){t.hidden=!0;return}let e=Mc(i,Jt[Ee],1.6);t.hidden=!e,e&&(t.style.transform=`translate(${e[0]}px,${e[1]}px) translate(-50%,-50%)`)}var gc=new k,Mc=(i,t,e=0)=>(gc.set(t.o.cx(i.z)+i.x,t.o.hy(i.z)+e,i.z).project(ze),gc.z<1?[(gc.x*.5+.5)*ai,(.5-gc.y*.5)*oi]:null);function xu(i,t,e){if(Zi&&!e||Mi.length>(ai<600?2:4))return;let n=document.createElement("div");n.className="km-obl"+(e?" hup":""),n.textContent=t,ue(".km-pogled").append(n),Mi.push({e:n,c:i,t:0})}function _u(i,t,e){i.hup=t.S.t+1.6,Ke().horn(i,sp(i,t),Math.abs(i.z)),i.z>12&&i.z<130&&xu(i,he(e||(Math.random()<.62?t.o.flakes&&Math.random()<.4?"Kje je plug?":t.o.fog>.005&&Math.random()<.4?"Kje sploh smo?":t.S.inc&&t.S.inc.k==="krava"&&Math.random()<.5?"Muuu!":ep[Math.random()*ep.length|0]:i.k==="truck"?"TUUUUU!":"Tu-tuuut!")),!!e)}function np(i,t){let e=i.S,n=0,s=0;for(let o of[...e.lanes,...e.opp])for(let l of o)l.z>-40&&l.z<130&&(n+=l.v,s++);if(Ke().bed(s?ie(n/s/26,0,1):.2,e.still,i.o.rain?1:0,i.o.flakes?1:0),fc-=t,fc>0)return;let r=[];for(let o of e.lanes)for(let l of o)l.still>2.2&&l.z>-40&&l.z<150&&l.k!=="kombi"&&!(l.hup>e.t)&&r.push(l);let a=1-e.nerves/100;if(!r.length){fc=.4;return}e.inc&&e.inc.k==="krava"&&Math.random()<.16&&Ke().moo(-.2),fc=(.9+Math.random()*2.1)/(.55+a*1.9+Math.min(1,r.length/18)),_u(r[Math.random()*r.length|0],i)}function vu(i){if(!nn)return;if(ka=requestAnimationFrame(vu),document.hidden){ms=i;return}let t=(i-ms)/1e3||0,e=Math.min(.05,t);ms=i;let n=Jt[Ee],s=Zt.tece();if(!n)return;fs.uT.value+=e;let r=Zt.nacin==="prosto",a=s?e:0;if(r){for(let o of Jt)o.S.step(e);np(n,e)}else s&&!Ue.classList.contains("veze")?(W1(n,e),n.S.step(e),np(n,e)):Ke().quiet();if(r&&(Qd-=e)<0&&Jt.length>1){Qd=Yi?.5:.26,dc=(dc+1)%Jt.length;let o=Jt[dc],l=ue(".km-stena").children[dc]?.querySelector("canvas");if(l&&o!==n){let c=l.width,h=l.height;Va(Ba,o.o,c/h),Ga(o,Ba,.3),fs.uNight.value=o.o.N,De.toneMappingExposure=o.o.exp,De.shadowMap.autoUpdate=!o.sh,o.sh=1;let u=De.getPixelRatio();o.V.size(h/(2*Math.tan(Ba.fov*Math.PI/360))),De.setViewport(0,0,c/u,h/u),De.setScissor(0,0,c/u,h/u),De.setScissorTest(!0),De.render(o.w.scene,Ba),De.setScissorTest(!1),l.getContext("2d").drawImage(Be,0,Be.height-h,c,h,0,0,c,h),De.setViewport(0,0,ai,oi),De.shadowMap.autoUpdate=!0}else l&&l.dataset.p!==n.key&&(l.dataset.p=n.key)}{let o=n.S.inc,l=!Zi&&o&&o.k==="nalet"&&(o.st==="pred"&&o.a.braking||o.st==="trk"||o.st==="stoji"&&o.a&&o.t<2.6)||!Zi&&o&&n.fokT>0;n.fokT>0&&a&&(n.fokT-=e),gs=ie(gs+(l?e*1.5:-e*.7),0,1)}if(H1(ze,n.o,ai/oi,e),Sr>0&&!Zi&&(Sr-=e,ze.rotateX((Math.random()-.5)*.024*Sr),ze.rotateY((Math.random()-.5)*.024*Sr)),ze.updateMatrixWorld(),Ga(n,ze,a),fs.uNight.value=n.o.N,De.toneMappingExposure=n.o.exp,n.V.size(Be.height/(2*Math.tan(ze.fov*Math.PI/360))),De.render(n.w.scene,ze),n.sh=1,r&&n._sl!==(i/1500|0)){n._sl=i/1500|0;let o=ue(".km-stena").children[Ee]?.querySelector("canvas");if(o){let l=Math.max(o.width/Be.width,o.height/Be.height);o.getContext("2d").drawImage(Be,(o.width-Be.width*l)/2,(o.height-Be.height*l)/2,Be.width*l,Be.height*l)}}for(let o=Mi.length-1;o>=0;o--){let l=Mi[o];l.t+=e;let c=l.t<2.1?Mc(l.c,n,Ve[l.c.k].H+.5):null;if(!c){l.e.remove(),Mi.splice(o,1);continue}let h=l.e.offsetWidth/2+6;l.e.style.transform=`translate(${ie(c[0],h,ai-h)}px,${ie(c[1],74,oi-30)}px) translate(-50%,-100%)`}(jd-=e)<0&&(jd=r?.2:.12,bi()),t<.4&&(t>.024?pc++:hu++,pc+hu>90&&(pc>50&&vc>.55&&(vc-=.12,pu()),pc=hu=0))}function X1(){let i=new Map,t=0,e=0;Be.addEventListener("pointerdown",s=>{i.set(s.pointerId,[s.clientX,s.clientY]),t=0;try{Be.setPointerCapture(s.pointerId)}catch{}}),Be.addEventListener("pointermove",s=>{let r=i.get(s.pointerId);if(!r)return;let a=s.clientX-r[0],o=s.clientY-r[1];if(t+=Math.abs(a)+Math.abs(o),i.set(s.pointerId,[s.clientX,s.clientY]),i.size===1){let l=ze.fov*Math.PI/180/oi;Si=ie(Si+a*l,-.55,.55),Ei=ie(Ei+o*l,-.3,.2)}else{let[l,c]=[...i.values()],h=Math.hypot(l[0]-c[0],l[1]-c[1]);e&&(mn=ie(mn*h/e,1,3.2)),e=h}});let n=s=>{let r=Jt[Ee];if(i.size===1&&t<8&&s.type==="pointerup"&&r){let a=Be.getBoundingClientRect(),o=s.clientX-a.left,l=s.clientY-a.top,c=null,h=60;for(let m of[...r.S.lanes.flat(),...r.S.wrecks,...r.S.mimo||[]]){let g=Mc(m,r,.8);if(!g||m.z<2)continue;let M=Math.hypot(g[0]-o,g[1]-l);M<h&&(h=M,c=m)}let u=r.S.parts.find(m=>m.k==="krava"),d=u&&Mc(u,r,1);d&&Math.hypot(d[0]-o,d[1]-l)<50?(Ke().moo(-.2),xu({...u,k:"sedan"},he("Muuu!"),1)):c&&c===r.S.lov?op():c&&_u(c,r,c.hz?"Kdo bo to pla\u010Dal?":"Tuuuut!")}i.delete(s.pointerId),e=0};Be.addEventListener("pointerup",n),Be.addEventListener("pointercancel",n),Be.addEventListener("wheel",s=>{s.preventDefault(),mn=ie(mn*(s.deltaY<0?1.12:.89),1,3.2)},{passive:!1})}function op(){let i=Jt[Ee].S.lov;if(i&&!i.hit&&Zt.zadetek()){i.hit=1,i.v=34,za=2;let t={...i};xu(i,he("Opa\u017Een!"),1),_c(0)}}async function lp(i,t){let e=Jt[Ee],n=++Cn;if(Ue.classList.add("veze"),await new Promise(a=>setTimeout(a,60)),!nn||n!==Cn)return;let s=Jt.indexOf(e),r=gu(uc(e.o.k,i,t?1:0),{auto:1});r.nc=t,t&&(r.o.ura=1395,r.o.temp-=9),r.S.next=12,r.msg=[he(wr.mir)],r.w.led.draw(r.msg[0]),e.w.disp(),Jt[s]=r,Va(ze,r.o,ai/oi),Ga(r,ze,.02);try{await De.compileAsync(r.w.scene,ze)}catch{}nn&&(Ue.classList.remove("veze"),Xa(),Wa(()=>{}),ms=performance.now())}function Xa(){if(!Ue)return;let i=Zt.nacin==="prosto",t=[["kam_noc","luna","No\u010Dna kamera",i?!!Jt[Ee]?.nc:_s],["kam_dron","dron","Dron",ps]].filter(s=>i||Zt.ima(s[0])),e=ue(".km-do"),n=t.map(([s,r,a,o])=>`<button data-d="${s}" aria-label="${he(a)}" title="${he(a)}" aria-pressed="${o}">${Er[r]}${Zt.ima(s)?"":Er.kljuc}</button>`).join("");e.h!==n&&(e.h=n,e.innerHTML=n,e.querySelectorAll("button").forEach(s=>s.onclick=()=>{Ke().tap();let r=s.dataset.d;if(!Zt.ima(r))return Zt.kupi(r);if(r==="kam_dron")ps=!ps,Si=Ei=0,mn=1;else{if(Ue.classList.contains("veze"))return;if(i)lp(Jt[Ee].o.w,!Jt[Ee].nc);else if(_s=!_s,an){let a=an,o=a.had;vs(a),a.had=o}}Xa()})),ue(".km-lz i").textContent=he(ps?"Dron v \u017Eivo":"V \u017Eivo")}function q1(i){let t=Zt.nacin==="prosto",e=(n,s,r)=>`<button data-k="${n}" class="km-g">${r}<span>${he(s)}</span></button>`;if(Ue=document.createElement("div"),Ue.id="kam",Ue.className=t?"prosto veze":"igra veze",Ue.innerHTML=`${t?`<header class="km-glava"><div class="km-led" role="status" aria-live="polite"></div><button class="km-zvok" aria-label="${he("Zvok")}"></button><button class="km-x" aria-label="${he("Zapri")}">${Er.x}</button></header>`:""}<section class="km-okvir" aria-label="${he("Kamera v \u017Eivo")}"><div class="km-pogled"><div class="km-sum"></div><div class="km-blisk"></div><div class="km-lz"><i>${he("V \u017Eivo")}</i><b class="km-ime"></b><small class="km-cesta"></small></div><div class="km-dz"><b class="km-ura"></b><span class="km-vreme"></span></div><div class="km-zo"><button data-z="1" aria-label="${he("Pribli\u017Eaj")}">+</button><button data-z="-1" aria-label="${he("Oddalji")}">\u2212</button>${t?`<button data-v aria-label="${he("Zamenjaj vreme")}">${Er.vreme}</button>`:""}</div><div class="km-do"></div>${t?"":`<button class="km-x km-zem">${Er.zem}<span>${he("Zemljevid")}</span></button>`}<div class="km-nap" hidden>${he("Ekipa \u010Disti cesto")}<u><i></i></u></div><p class="km-stan" hidden></p><button class="km-akc btn yel" hidden>${Zt.ikK}${he("Po\u0161lji kombi")}</button><button class="km-lov" hidden aria-label="${he("Ozna\u010Di osumljenca")}"><i></i></button><div class="km-vez"><rx-kocke size="56"></rx-kocke><b>${he("Povezujem kamero")}</b></div></div></section><nav class="km-stena" aria-label="${he("Kamere")}"></nav>${t?`<section class="km-pult"><div class="km-sta"><div>${he("Kolona")} <b class="km-kol">0 km</b></div><div class="km-zv">${he("\u017Divci")}<u><i class="km-ziv"></i></u></div></div><div class="km-gum">${e("kombi","Po\u0161lji kombi",`<em class="km-kn">2</em>${Zt.ikK}`)}${e("pas","Re\u0161evalni pas",Zt.ikP)}${e("hupa","Hupaj",'<svg viewBox="0 0 48 42" aria-hidden="true"><path d="M8 17h9L33 7v28L17 25H8a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3z" fill="#ffcf1f"/><path d="M37 14c3 4 3 10 0 14m5-19c5 7 5 17 0 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>')}${e("nova","Nova ovira",Zt.ikO)}</div></section>`:""}`,i.append(Ue),ue(".km-pogled").prepend(Be),Xa(),Ue.querySelectorAll(".km-x").forEach(n=>n.onclick=()=>{Ke().tap(),cp()}),Ue.querySelectorAll("[data-z]").forEach(n=>n.onclick=()=>{let s=+n.dataset.z;mn=ie(s>0?mn*1.35:mn/1.35,1,3.2),mn<1.05&&(mn=1,Si=Ei=0),Ke().tap()}),ue(".km-akc").onclick=()=>{an&&(Zt.poslji(an.x),bi())},ue(".km-lov").onclick=op,t){let n=a=>ue(`[data-k=${a}]`),s=()=>Jt[Ee],r=()=>{let a=Zt.zvok();ue(".km-zvok").innerHTML=a};ue(".km-zvok").onclick=()=>{Zt.zvok(1),r()},r(),n("kombi").onclick=()=>{xs&&s().S.send()&&(xs--,Ke().go(),s().msg=[he("Kombi je na poti|potrpite")],s().w.led.draw(s().msg[0]),$i(),bi())},n("pas").onclick=()=>{s().S.lane()&&(Ke().go(),s().msg=[he(wr.pelje)],s().w.led.draw(s().msg[0]),$i(),bi())},n("hupa").onclick=()=>{let a=s(),o=a.S.lanes.flat().filter(l=>l.z>14&&l.z<75&&l.k!=="kombi");o.length&&_u(o[Math.random()*o.length|0],a,"Tuuuut!")},n("nova").onclick=()=>{let a=s(),o=["krava","sadje","kajak","okvara","avtodom","nalet","pocez","predmet"],l=a.nt=((a.nt??o.indexOf(a.o.types.find(c=>c!=="nalet"&&c!=="predmet"))-1)+1)%o.length;Ke().tap(),o[l]==="nalet"?a.S.crash()||(a.S.next=a.S.t+.5):Wa(()=>Ha(a,o[l],130))},ue("[data-v]").onclick=()=>{let a=s(),o=["sonce","naliv","sneg","megla"];Ke().tap(),lp(o[(o.indexOf(a.o.w)+1)%4],a.nc)}}}var Y1={prim:"sonce",gor:"sneg",stl:"naliv",dll:"megla",pom:"sonce"};async function Z1(){let i=Object.keys(hc),t=Cn;ue(".km-stena").innerHTML=i.map((n,s)=>`<button aria-pressed="${!s}" disabled><canvas width="${Yi?200:300}" height="${Yi?127:180}"></canvas><span><b>${he(hc[n].cesta).slice(3)}</b><em>\u2026</em></span></button>`).join("");let e=[...ue(".km-stena").children];e.forEach((n,s)=>n.onclick=()=>{s===Ee||!Jt[s]||(Ke().radio(),Ee=s,Si=Ei=0,mn=1,Wa(()=>{}),$i(),Xa())});for(let n=0;n<i.length;n++){let s=gu(uc(i[n],Y1[i[n]]),{auto:1});s.msg=[he(wr.mir)],s.w.led.draw(s.msg[0]),Va(ze,s.o,ai/oi),Ga(s,ze,.02);try{await De.compileAsync(s.w.scene,ze)}catch{}if(!nn||t!==Cn){s.w.disp();return}Jt.push(s),e[n].disabled=!1,n||(Ue.classList.remove("veze"),$i(),bi(),ms=performance.now(),ka=requestAnimationFrame(vu)),await new Promise(r=>setTimeout(r,Yi?260:80))}}var mu=null;async function $1(i,t,e){if(nn){e&&vs(e);return}Zt=i,nn=!0,Cn++,an=null,fu=yc="",gs=Sr=Si=Ei=du=qi=0,ps=ps&&i.ima("kam_dron"),_s=_s&&i.ima("kam_noc"),mn=1,xs=2,Mi=[],Jt.length&&(Zt.nacin==="prosto"||Jt[0].S0)&&(Jt.forEach(s=>s.w.disp()),Jt=[]),Ee=0;let n=Cn;if(await B1(),!(!nn||n!==Cn)){if(q1(t),pu(),mu=new ResizeObserver(pu),mu.observe(ue(".km-pogled")),Zt.nacin==="prosto")return Z1();await vs(e),nn&&(ms=performance.now(),cancelAnimationFrame(ka),ka=requestAnimationFrame(vu))}}function cp(){if(!nn)return;nn=!1,Cn++,cancelAnimationFrame(ka),mu?.disconnect(),Ke().quiet(),Mi=[],Ue?.remove(),Zt.nacin==="prosto"&&(Jt.forEach(e=>e.w.disp()),Jt=[]),Ue=null;let t=Zt.zaprto;Zt=null,an=null,t&&t()}window.KolapsKam={open:$1,close:cp,dodatki:Xa,get on(){return nn},get cilj(){return an},test:{get A(){return Jt},get act(){return Ee},get px(){return vc},hud:bi,postavi:Ha,pokazi:i=>vs(i)}};})();
