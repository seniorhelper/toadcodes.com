var Fh=0,Dl=1,Oh=2;var lr=1,Bh=2,_s=3,yi=0,Ie=1,ve=2,Vn=0,ys=1,Ul=2,Fl=3,Ol=4,Ua=5;var cn=100,zh=101,kh=102,Hh=103,Vh=104,Gh=200,cr=201,Wh=202,qh=203,Bl=204,Ms=205,Xh=206,Yh=207,Zh=208,Jh=209,Kh=210,$h=211,Qh=212,jh=213,tu=214,na=0,sa=1,ra=2,cs=3,aa=4,oa=5,la=6,ca=7,zl=0,eu=1,iu=2,Zi=0,kl=1,Hl=2,Vl=3,Gl=4,Wl=5,ql=6,Xl=7;var Yl=300,hn=301,An=302,hr=303,ur=304,_n=1e3,Gi=1001,ha=1002,Re=1003,Fa=1004;var Zl=1005;var Oe=1006,nu=1007;var fi=1008;var oi=1009,Jl=1010,Kl=1011,Ss=1012,Oa=1013,Ni=1014,Mi=1015,Di=1016,Ba=1017,za=1018,Gn=1020,$l=35902,Ql=35899,jl=1021,tc=1022,pi=1023,qi=1026,Ji=1027,ec=1028,ka=1029,En=1030,Ha=1031;var Va=1033,dr=33776,fr=33777,pr=33778,mr=33779,Ga=35840,Wa=35841,qa=35842,Xa=35843,Ya=36196,Za=37492,Ja=37496,Ka=37488,$a=37489,gr=37490,Qa=37491,ja=37808,to=37809,eo=37810,io=37811,no=37812,so=37813,ro=37814,ao=37815,oo=37816,lo=37817,co=37818,ho=37819,uo=37820,fo=37821,po=36492,mo=36494,go=36495,xo=36283,vo=36284,xr=36285,_o=36286;var Os=2300,ua=2301,ea=2302,Al=2303,El=2400,Tl=2401,Rl=2402;var su=3200;var yo=0,ru=1,un="",ui="srgb",Bs="srgb-linear",zs="linear",ge="srgb";var ia=7680;var au=519,ou=512,lu=513,cu=514,ic=515,hu=516,uu=517,nc=518,sc=519,du=35044,bs=35048;var rc="300 es",vi=2e3,hs=2001;function Fd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Od={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Od.Float16Array=Float16Array);function Bd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ks(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fu(){let n=ks("canvas");return n.style.display="block",n}var ah={},us=null;function ac(...n){let t="THREE."+n.shift();us?us("log",t,...n):console.log(t,...n)}function pu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vt(...n){n=pu(n);let t="THREE."+n.shift();if(us)us("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ht(...n){n=pu(n);let t="THREE."+n.shift();if(us)us("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Wi(...n){let t=n.join(" ");t in ah||(ah[t]=!0,Vt(...n))}function mu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var gu={[na]:na,[ra]:la,[aa]:aa,[cs]:oa,[sa]:sa,[la]:ra,[ca]:ca,[oa]:cs},Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qo=Math.PI/180,da=180/Math.PI;function vr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function zd(n,t){return(n%t+t)%t}function jo(n,t,e){return(1-e)*n+e*t}function Mo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function oc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Hd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var fc=class fc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fc.prototype.isVector2=!0;var Wt=fc,We=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],f=r[a+0],p=r[a+1],v=r[a+2],x=r[a+3];if(d!==x||c!==f||l!==p||u!==v){let g=c*f+l*p+u*v+d*x;g<0&&(f=-f,p=-p,v=-v,x=-x,g=-g);let h=1-o;if(g<.9995){let _=Math.acos(g),A=Math.sin(_);h=Math.sin(h*_)/A,o=Math.sin(o*_)/A,c=c*h+f*o,l=l*h+p*o,u=u*h+v*o,d=d*h+x*o}else{c=c*h+f*o,l=l*h+p*o,u=u*h+v*o,d=d*h+x*o;let _=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=_,l*=_,u*=_,d*=_}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[a],f=r[a+1],p=r[a+2],v=r[a+3];return t[e]=o*v+u*d+c*p-l*f,t[e+1]=c*v+u*f+l*d-o*p,t[e+2]=l*v+u*p+o*f-c*d,t[e+3]=u*v-o*d-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),d=o(r/2),f=c(i/2),p=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=f*u*d+l*p*v,this._y=l*p*d-f*u*v,this._z=l*u*v+f*p*d,this._w=l*u*d-f*p*v;break;case"YXZ":this._x=f*u*d+l*p*v,this._y=l*p*d-f*u*v,this._z=l*u*v-f*p*d,this._w=l*u*d+f*p*v;break;case"ZXY":this._x=f*u*d-l*p*v,this._y=l*p*d+f*u*v,this._z=l*u*v+f*p*d,this._w=l*u*d-f*p*v;break;case"ZYX":this._x=f*u*d-l*p*v,this._y=l*p*d+f*u*v,this._z=l*u*v-f*p*d,this._w=l*u*d+f*p*v;break;case"YZX":this._x=f*u*d+l*p*v,this._y=l*p*d+f*u*v,this._z=l*u*v-f*p*d,this._w=l*u*d-f*p*v;break;case"XZY":this._x=f*u*d-l*p*v,this._y=l*p*d-f*u*v,this._z=l*u*v+f*p*d,this._w=l*u*d+f*p*v;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],f=i+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pc=class pc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+c*l+a*d-o*u,this.y=i+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return tl.copy(this).projectOnVector(t),this.sub(tl)}reflect(t){return this.sub(tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pc.prototype.isVector3=!0;var D=pc,tl=new D,oh=new We,mc=class mc{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],p=i[5],v=i[8],x=s[0],g=s[3],h=s[6],_=s[1],A=s[4],w=s[7],E=s[2],S=s[5],m=s[8];return r[0]=a*x+o*_+c*E,r[3]=a*g+o*A+c*S,r[6]=a*h+o*w+c*m,r[1]=l*x+u*_+d*E,r[4]=l*g+u*A+d*S,r[7]=l*h+u*w+d*m,r[2]=f*x+p*_+v*E,r[5]=f*g+p*A+v*S,r[8]=f*h+p*w+v*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,f=o*c-u*r,p=l*r-a*c,v=e*d+i*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=d*x,t[1]=(s*l-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(el.makeScale(t,e)),this}rotate(t){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(el.makeRotation(-t)),this}translate(t,e){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mc.prototype.isMatrix3=!0;var Xt=mc,el=new Xt,lh=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){let n={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=rn(s.r),s.g=rn(s.g),s.b=rn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===un?zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bs]:{primaries:t,whitePoint:i,transfer:zs,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),n}var re=Vd();function rn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Jn,fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Jn===void 0&&(Jn=ks("canvas")),Jn.width=t.width,Jn.height=t.height;let s=Jn.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Jn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rn(e[i]/255)*255):e[i]=rn(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gd=0,ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(il(s[a].image)):r.push(il(s[a]))}else r=il(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function il(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Wd=0,nl=new D,ti=class n extends Xi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Gi,s=Gi,r=Oe,a=fi,o=pi,c=oi,l=n.DEFAULT_ANISOTROPY,u=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=vr(),this.name="",this.source=new ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _n:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _n:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Yl;ti.DEFAULT_ANISOTROPY=1;var gc=class gc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],v=c[9],x=c[2],g=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(v+g)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,w=(p+1)/2,E=(h+1)/2,S=(u+f)/4,m=(d+x)/4,M=(v+g)/4;return A>w&&A>E?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=S/i,r=m/i):w>E?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=S/s,r=M/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=m/r,s=M/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-v)*(g-v)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-v)/_,this.y=(d-x)/_,this.z=(f-u)/_,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gc.prototype.isVector4=!0;var $t=gc,pa=class extends Xi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ti({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ds(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends pa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Hs=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Da=class Da{constructor(t,e,i,s,r,a,o,c,l,u,d,f,p,v,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,u,d,f,p,v,x,g)}set(t,e,i,s,r,a,o,c,l,u,d,f,p,v,x,g){let h=this.elements;return h[0]=t,h[4]=e,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=v,h[11]=x,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Da().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Kn.setFromMatrixColumn(t,0).length(),r=1/Kn.setFromMatrixColumn(t,1).length(),a=1/Kn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,p=a*d,v=o*u,x=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=p+v*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=v+p*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*u,p=c*d,v=l*u,x=l*d;e[0]=f+x*o,e[4]=v*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-v,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*u,p=c*d,v=l*u,x=l*d;e[0]=f-x*o,e[4]=-a*d,e[8]=v+p*o,e[1]=p+v*o,e[5]=a*u,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*u,p=a*d,v=o*u,x=o*d;e[0]=c*u,e[4]=v*l-p,e[8]=f*l+x,e[1]=c*d,e[5]=x*l+f,e[9]=p*l-v,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,p=a*l,v=o*c,x=o*l;e[0]=c*u,e[4]=x-f*d,e[8]=v*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=p*d+v,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*c,p=a*l,v=o*c,x=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=f*d+x,e[5]=a*u,e[9]=p*d-v,e[2]=v*d-p,e[6]=o*u,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qd,t,Xd)}lookAt(t,e,i){let s=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),mn.crossVectors(i,ci),mn.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),mn.crossVectors(i,ci)),mn.normalize(),Rr.crossVectors(ci,mn),s[0]=mn.x,s[4]=Rr.x,s[8]=ci.x,s[1]=mn.y,s[5]=Rr.y,s[9]=ci.y,s[2]=mn.z,s[6]=Rr.z,s[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],p=i[13],v=i[2],x=i[6],g=i[10],h=i[14],_=i[3],A=i[7],w=i[11],E=i[15],S=s[0],m=s[4],M=s[8],P=s[12],R=s[1],L=s[5],V=s[9],C=s[13],U=s[2],N=s[6],z=s[10],O=s[14],W=s[3],k=s[7],Z=s[11],at=s[15];return r[0]=a*S+o*R+c*U+l*W,r[4]=a*m+o*L+c*N+l*k,r[8]=a*M+o*V+c*z+l*Z,r[12]=a*P+o*C+c*O+l*at,r[1]=u*S+d*R+f*U+p*W,r[5]=u*m+d*L+f*N+p*k,r[9]=u*M+d*V+f*z+p*Z,r[13]=u*P+d*C+f*O+p*at,r[2]=v*S+x*R+g*U+h*W,r[6]=v*m+x*L+g*N+h*k,r[10]=v*M+x*V+g*z+h*Z,r[14]=v*P+x*C+g*O+h*at,r[3]=_*S+A*R+w*U+E*W,r[7]=_*m+A*L+w*N+E*k,r[11]=_*M+A*V+w*z+E*Z,r[15]=_*P+A*C+w*O+E*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],p=t[14],v=t[3],x=t[7],g=t[11],h=t[15],_=c*p-l*f,A=o*p-l*d,w=o*f-c*d,E=a*p-l*u,S=a*f-c*u,m=a*d-o*u;return e*(x*_-g*A+h*w)-i*(v*_-g*E+h*S)+s*(v*A-x*E+h*m)-r*(v*w-x*S+g*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],v=t[12],x=t[13],g=t[14],h=t[15],_=e*o-i*a,A=e*c-s*a,w=e*l-r*a,E=i*c-s*o,S=i*l-r*o,m=s*l-r*c,M=u*x-d*v,P=u*g-f*v,R=u*h-p*v,L=d*g-f*x,V=d*h-p*x,C=f*h-p*g,U=_*C-A*V+w*L+E*R-S*P+m*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/U;return t[0]=(o*C-c*V+l*L)*N,t[1]=(s*V-i*C-r*L)*N,t[2]=(x*m-g*S+h*E)*N,t[3]=(f*S-d*m-p*E)*N,t[4]=(c*R-a*C-l*P)*N,t[5]=(e*C-s*R+r*P)*N,t[6]=(g*w-v*m-h*A)*N,t[7]=(u*m-f*w+p*A)*N,t[8]=(a*V-o*R+l*M)*N,t[9]=(i*R-e*V-r*M)*N,t[10]=(v*S-x*w+h*_)*N,t[11]=(d*w-u*S-p*_)*N,t[12]=(o*P-a*L-c*M)*N,t[13]=(e*L-i*P+s*M)*N,t[14]=(x*A-v*E-g*_)*N,t[15]=(u*E-d*A+f*_)*N,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,f=r*l,p=r*u,v=r*d,x=a*u,g=a*d,h=o*d,_=c*l,A=c*u,w=c*d,E=i.x,S=i.y,m=i.z;return s[0]=(1-(x+h))*E,s[1]=(p+w)*E,s[2]=(v-A)*E,s[3]=0,s[4]=(p-w)*S,s[5]=(1-(f+h))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(v+A)*m,s[9]=(g-_)*m,s[10]=(1-(f+x))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Kn.set(s[0],s[1],s[2]).length(),o=Kn.set(s[4],s[5],s[6]).length(),c=Kn.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ri.copy(this);let l=1/a,u=1/o,d=1/c;return Ri.elements[0]*=l,Ri.elements[1]*=l,Ri.elements[2]*=l,Ri.elements[4]*=u,Ri.elements[5]*=u,Ri.elements[6]*=u,Ri.elements[8]*=d,Ri.elements[9]*=d,Ri.elements[10]*=d,e.setFromRotationMatrix(Ri),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=vi,c=!1){let l=this.elements,u=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),v,x;if(c)v=r/(a-r),x=a*r/(a-r);else if(o===vi)v=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===hs)v=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=vi,c=!1){let l=this.elements,u=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),v,x;if(c)v=1/(a-r),x=a/(a-r);else if(o===vi)v=-2/(a-r),x=-(a+r)/(a-r);else if(o===hs)v=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Da.prototype.isMatrix4=!0;var fe=Da,Kn=new D,Ri=new fe,qd=new D(0,0,0),Xd=new D(1,1,1),mn=new D,Rr=new D,ci=new D,hh=new fe,uh=new We,_i=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yd=0,dh=new D,$n=new We,ji=new fe,Cr=new D,Ns=new D,Zd=new D,Jd=new We,fh=new D(1,0,0),ph=new D(0,1,0),mh=new D(0,0,1),gh={type:"added"},Kd={type:"removed"},Qn={type:"childadded",child:null},sl={type:"childremoved",child:null},rl=!0,al=!0,ii=class n extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new _i,i=new We,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Xt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=rl,this.matrixWorldAutoUpdate=al,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $n.setFromAxisAngle(t,e),this.quaternion.multiply($n),this}rotateOnWorldAxis(t,e){return $n.setFromAxisAngle(t,e),this.quaternion.premultiply($n),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Cr.copy(t):Cr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Ns,Cr,this.up):ji.lookAt(Cr,Ns,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),$n.setFromRotationMatrix(ji),this.quaternion.premultiply($n.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kd),sl.child=t,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,Zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),al}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),al=t}};ii.DEFAULT_UP=new D(0,1,0);var Le=class extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},$d={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),h=this._getHandJoint(l,x);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,v=.005;l.inputState.pinching&&f>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($d)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},In={h:0,s:0,l:0};function ol(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ui){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=zd(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ol(a,r,t+1/3),this.g=ol(a,r,t),this.b=ol(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=ui){function i(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ui){let i=xu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rn(t.r),this.g=rn(t.g),this.b=rn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ui){return re.workingToColorSpace(Ze.copy(this),t),Math.round(ie(Ze.r*255,0,255))*65536+Math.round(ie(Ze.g*255,0,255))*256+Math.round(ie(Ze.b*255,0,255))}getHexString(t=ui){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Ze.copy(this),e);let i=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=ui){re.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,i=Ze.g,s=Ze.b;return t!==ui?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(In),Ci.s===0&&(Ci.h=In.h),In.s===0&&(In.h=Ci.h);let i=jo(Ci.h,In.h,e),s=jo(Ci.s,In.s,e),r=jo(Ci.l,In.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new jt;jt.NAMES=xu;var Fn=class extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pi=new D,tn=new D,ll=new D,en=new D,jn=new D,ts=new D,xh=new D,cl=new D,hl=new D,ul=new D,dl=new $t,fl=new $t,pl=new $t,Gs=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pi.subVectors(s,e),tn.subVectors(i,e),ll.subVectors(t,e);let a=Pi.dot(Pi),o=Pi.dot(tn),c=Pi.dot(ll),l=tn.dot(tn),u=tn.dot(ll),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-o*u)*f,v=(a*u-o*c)*f;return r.set(1-p-v,v,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,en)===null?!1:en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,en)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,en.x),c.addScaledVector(a,en.y),c.addScaledVector(o,en.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return dl.setScalar(0),fl.setScalar(0),pl.setScalar(0),dl.fromBufferAttribute(t,e),fl.fromBufferAttribute(t,i),pl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(dl,r.x),a.addScaledVector(fl,r.y),a.addScaledVector(pl,r.z),a}static isFrontFacing(t,e,i,s){return Pi.subVectors(i,e),tn.subVectors(t,e),Pi.cross(tn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),tn.subVectors(this.a,this.b),Pi.cross(tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;jn.subVectors(s,i),ts.subVectors(r,i),cl.subVectors(t,i);let c=jn.dot(cl),l=ts.dot(cl);if(c<=0&&l<=0)return e.copy(i);hl.subVectors(t,s);let u=jn.dot(hl),d=ts.dot(hl);if(u>=0&&d<=u)return e.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(i).addScaledVector(jn,a);ul.subVectors(t,r);let p=jn.dot(ul),v=ts.dot(ul);if(v>=0&&p<=v)return e.copy(r);let x=p*l-c*v;if(x<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(i).addScaledVector(ts,o);let g=u*v-p*d;if(g<=0&&d-u>=0&&p-v>=0)return xh.subVectors(r,s),o=(d-u)/(d-u+(p-v)),e.copy(s).addScaledVector(xh,o);let h=1/(g+x+f);return a=x*h,o=f*h,e.copy(i).addScaledVector(jn,a).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pr.copy(i.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ds),Ir.subVectors(this.max,Ds),es.subVectors(t.a,Ds),is.subVectors(t.b,Ds),ns.subVectors(t.c,Ds),!ml(Qd,es,is,ns,Ir)))return!1;gn.subVectors(is,es),xn.subVectors(ns,is),Ln.subVectors(es,ns);let e=[0,-gn.z,gn.y,0,-xn.z,xn.y,0,-Ln.z,Ln.y,gn.z,0,-gn.x,xn.z,0,-xn.x,Ln.z,0,-Ln.x,-gn.y,gn.x,0,-xn.y,xn.x,0,-Ln.y,Ln.x,0];return ml(e,es,is,ns,Ir)?(Lr.crossVectors(gn,xn),e=[Lr.x,Lr.y,Lr.z],ml(e,es,is,ns,Ir)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},nn=[new D,new D,new D,new D,new D,new D,new D,new D],Ii=new D,Pr=new Yi,es=new D,is=new D,ns=new D,gn=new D,xn=new D,Ln=new D,Ds=new D,Ir=new D,Lr=new D,Nn=new D,Qd=[1,0,0,0,1,0,0,0,1];function ml(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Nn.fromArray(n,r);let o=s.x*Math.abs(Nn.x)+s.y*Math.abs(Nn.y)+s.z*Math.abs(Nn.z),c=t.dot(Nn),l=e.dot(Nn),u=i.dot(Nn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var De=new D,Nr=new Wt,jd=0,Fe=class extends Xi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=du,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=t!==void 0?oc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Nr.fromBufferAttribute(this,e),Nr.applyMatrix3(t),this.setXY(e,Nr.x,Nr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hd(t,this.array)}};var Ws=class extends Fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var qs=class extends Fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ae=class extends Fe{constructor(t,e,i){super(new Float32Array(t),e,i)}},tf=new Yi,Us=new D,gl=new D,On=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):tf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);let e=Us.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Us,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(gl)),this.expandByPoint(Us.copy(t.center).sub(gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ef=0,xi=new fe,xl=new ii,ss=new D,hi=new Yi,Fs=new Yi,Hi=new D,Dr=new D,Ur=new D,Pe=class n extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fd(t)?qs:Ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return xl.lookAt(t),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Dr.addVectors(this.boundingBox.min,hi.min),Ur.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Dr),this.boundingBox.expandByPoint(Ur)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Dr.addVectors(hi.min,Fs.min),Ur.addVectors(hi.max,Fs.max),hi.expandByPoint(Dr),hi.expandByPoint(Ur)):(hi.expandByPoint(Fs.min),hi.expandByPoint(Fs.max))}hi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Hi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Hi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Hi.fromBufferAttribute(o,l),c&&(ss.fromBufferAttribute(t,l),Hi.add(ss)),s=Math.max(s,i.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Fe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new D,c[P]=new D;let u=new D,d=new D,f=new D,p=new Wt,v=new Wt,x=new Wt,g=new D,h=new D;function _(P,R,L){l[P]=l[R]=l[L]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,R),f.fromBufferAttribute(i,L),p.fromBufferAttribute(r,P),v.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),d.sub(u),f.sub(u),v.sub(p),x.sub(p);let V=1/(v.x*x.y-x.x*v.y);isFinite(V)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(f,-v.y).multiplyScalar(V),h.copy(f).multiplyScalar(v.x).addScaledVector(d,-x.x).multiplyScalar(V),o[P].add(g),o[R].add(g),o[L].add(g),c[P].add(h),c[R].add(h),c[L].add(h))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let P=0,R=A.length;P<R;++P){let L=A[P],V=L.start,C=L.count;for(let U=V,N=Math.min(t.count,V+C);U<N;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let w=new D,E=new D,S=new D,m=new D;function M(P){S.fromBufferAttribute(s,P),m.copy(S);let R=o[P];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(m.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(m,w).normalize()),E.crossVectors(m,R);let V=E.dot(c[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,V)}for(let P=0,R=i.count;P<R;++P)l[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,u=new D,d=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){let v=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Hi.fromBufferAttribute(t,e),Hi.normalize(),t.setXYZ(e,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u),p=0,v=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*u;for(let h=0;h<u;h++)f[v++]=l[p++]}return new Fe(f,u,d)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let f=l[u],p=t(f,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vl=new D,nf=new D,sf=new Xt,Li=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=vl.subVectors(i,e).cross(nf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||sf.getNormalMatrix(t),s=this.coplanarPoint(vl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rf=0,an=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=ys,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=Ms,this.blendEquation=cn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Li().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var sn=new D,_l=new D,Fr=new D,Or=new D,Bn=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(sn.copy(this.origin).addScaledVector(this.direction,e),sn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){_l.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),Or.copy(this.origin).sub(_l);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fr),o=Or.dot(this.direction),c=-Or.dot(Fr),l=Or.lengthSq(),u=Math.abs(1-a*a),d,f,p,v;if(u>0)if(d=a*c-o,f=a*o-c,v=r*u,d>=0)if(f>=-v)if(f<=v){let x=1/u;d*=x,f*=x,p=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f<=-v?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=v?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_l).addScaledVector(Fr,f),p}intersectSphere(t,e){if(t.radius<0)return null;sn.subVectors(t.center,this.origin);let i=sn.dot(this.direction),s=sn.dot(sn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,sn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=t.x-a.x,f=t.y-a.y,p=t.z-a.z,v=e.x-a.x,x=e.y-a.y,g=e.z-a.z,h=i.x-a.x,_=i.y-a.y,A=i.z-a.z,w=Math.abs(c),E=Math.abs(l),S=Math.abs(u),m,M,P,R,L,V,C,U,N,z,O,W;if(w>=E&&w>=S?(P=c,V=d,N=v,W=h,c>=0?(m=l,M=u,R=f,L=p,C=x,U=g,z=_,O=A):(m=u,M=l,R=p,L=f,C=g,U=x,z=A,O=_)):E>=S?(P=l,V=f,N=x,W=_,l>=0?(m=u,M=c,R=p,L=d,C=g,U=v,z=A,O=h):(m=c,M=u,R=d,L=p,C=v,U=g,z=h,O=A)):(P=u,V=p,N=g,W=A,u>=0?(m=c,M=l,R=d,L=f,C=v,U=x,z=h,O=_):(m=l,M=c,R=f,L=d,C=x,U=v,z=_,O=h)),P===0)return null;let k=m/P,Z=M/P,at=1/P,pt=R-k*V,Ct=L-Z*V,G=C-k*N,lt=U-Z*N,ot=z-k*W,vt=O-Z*W,ct=ot*lt-vt*G,Rt=pt*vt-Ct*ot,Zt=G*Ct-lt*pt;if(s){if(ct<0||Rt<0||Zt<0)return null}else if((ct<0||Rt<0||Zt<0)&&(ct>0||Rt>0||Zt>0))return null;let Ot=ct+Rt+Zt;if(Ot===0)return null;let ht=at*(ct*V+Rt*N+Zt*W);return(Ot>0?ht<0:ht>0)?null:this.at(ht/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ps=class extends an{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vh=new fe,Dn=new Bn,Br=new On,_h=new D,zr=new D,kr=new D,Hr=new D,yh=new D,Mh=new D,Sh=new D,Vr=new Wt,Gr=new Wt,Wr=new Wt,yl=new $t,qr=new $t,bh=new D,Xr=new D,Ve=class extends ii{constructor(t=new Pe,e=new ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){qr.setScalar(0);for(let l=0,u=a.length;l<u;l++){let d=c[l];d!==0&&(yl.fromBufferAttribute(a[l],e),o?qr.addScaledVector(yl,d):qr.addScaledVector(yl.sub(i),d))}i.add(qr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(r),Dn.copy(t.ray).recast(t.near),!(Br.containsPoint(Dn.origin)===!1&&(Dn.intersectSphere(Br,_h)===null||Dn.origin.distanceToSquared(_h)>(t.far-t.near)**2))&&(vh.copy(r).invert(),Dn.copy(t.ray).applyMatrix4(vh),!(i.boundingBox!==null&&Dn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Dn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=f.length;v<x;v++){let g=f[v],h=a[g.materialIndex],_=Math.max(g.start,p.start),A=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let w=_,E=A;w<E;w+=3){let S=o.getX(w),m=o.getX(w+1),M=o.getX(w+2);s=Yr(this,h,t,i,l,u,d,S,m,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=v,h=x;g<h;g+=3){let _=o.getX(g),A=o.getX(g+1),w=o.getX(g+2);s=Yr(this,a,t,i,l,u,d,_,A,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,x=f.length;v<x;v++){let g=f[v],h=a[g.materialIndex],_=Math.max(g.start,p.start),A=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let w=_,E=A;w<E;w+=3){let S=w,m=w+1,M=w+2;s=Yr(this,h,t,i,l,u,d,S,m,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=v,h=x;g<h;g+=3){let _=g,A=g+1,w=g+2;s=Yr(this,a,t,i,l,u,d,_,A,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function af(n,t,e,i,s,r,a,o){let c;if(t.side===Ie?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===yi,o),c===null)return null;Xr.copy(o),Xr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Xr);return l<e.near||l>e.far?null:{distance:l,point:Xr.clone(),object:n}}function Yr(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,zr),n.getVertexAttribute("position",c,kr),n.getVertexAttribute("position",l,Hr);let u=af(n,t,e,i,zr,kr,Hr,bh);if(u){let d=new D;Gs.getBarycoord(bh,zr,kr,Hr,d),s&&(n.getVertexAttribute("uv",o,Vr),n.getVertexAttribute("uv",c,Gr),n.getVertexAttribute("uv",l,Wr),u.uv=new Wt().addScaledVector(Vr,d.x).addScaledVector(Gr,d.y).addScaledVector(Wr,d.z)),r&&(n.getVertexAttribute("uv1",o,Vr),n.getVertexAttribute("uv1",c,Gr),n.getVertexAttribute("uv1",l,Wr),u.uv1=new Wt().addScaledVector(Vr,d.x).addScaledVector(Gr,d.y).addScaledVector(Wr,d.z)),a&&(n.getVertexAttribute("normal",o,yh),n.getVertexAttribute("normal",c,Mh),n.getVertexAttribute("normal",l,Sh),u.normal=new D().addScaledVector(yh,d.x).addScaledVector(Mh,d.y).addScaledVector(Sh,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new D,materialIndex:0};Gs.getNormal(zr,kr,Hr,f.normal),u.face=f,u.barycoord=d}return u}var ms=class extends ti{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Re,u=Re,d,f){super(null,a,o,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xs=class extends Fe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Un=new On,of=new Wt(.5,.5),Zr=new D,yn=class{constructor(t=new Li,e=new Li,i=new Li,s=new Li,r=new Li,a=new Li){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7],v=r[8],x=r[9],g=r[10],h=r[11],_=r[12],A=r[13],w=r[14],E=r[15];if(s[0].setComponents(l-a,p-u,h-v,E-_).normalize(),s[1].setComponents(l+a,p+u,h+v,E+_).normalize(),s[2].setComponents(l+o,p+d,h+x,E+A).normalize(),s[3].setComponents(l-o,p-d,h-x,E-A).normalize(),i)s[4].setComponents(c,f,g,w).normalize(),s[5].setComponents(l-c,p-f,h-g,E-w).normalize();else if(s[4].setComponents(l-c,p-f,h-g,E-w).normalize(),e===vi)s[5].setComponents(l+c,p+f,h+g,E+w).normalize();else if(e===hs)s[5].setComponents(c,f,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Un.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Un.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Un)}intersectsSprite(t){Un.center.set(0,0,0);let e=of.distanceTo(t.center);return Un.radius=.7071067811865476+e,Un.applyMatrix4(t.matrixWorld),this.intersectsSphere(Un)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Zr.x=s.normal.x>0?t.max.x:t.min.x,Zr.y=s.normal.y>0?t.max.y:t.min.y,Zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wh=new fe,ga=class n{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new yn),i[s].setFromProjectionMatrix(wh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new yn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var xa=class extends an{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ah=new fe,Cl=new Bn,Jr=new On,Kr=new D,Ys=class extends ii{constructor(t=new Pe,e=new xa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jr.copy(i.boundingSphere),Jr.applyMatrix4(s),Jr.radius+=r,t.ray.intersectsSphere(Jr)===!1)return;Ah.copy(s).invert(),Cl.copy(t.ray).applyMatrix4(Ah);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let v=f,x=p;v<x;v++){let g=l.getX(v);Kr.fromBufferAttribute(d,g),Eh(Kr,g,c,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,x=p;v<x;v++)Kr.fromBufferAttribute(d,v),Eh(Kr,v,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Eh(n,t,e,i,s,r,a){let o=Cl.distanceSqToPoint(n);if(o<e){let c=new D;Cl.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Zs=class extends ti{constructor(t=[],e=hn,i,s,r,a,o,c,l,u){super(t,e,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Js=class extends ti{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var on=class extends ti{constructor(t,e,i=Ni,s,r,a,o=Re,c=Re,l,u=qi,d=1){if(u!==qi&&u!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ks=class extends on{constructor(t,e=Ni,i=hn,s,r,a=Re,o=Re,c,l=qi){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$s=class extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mn=class n extends Pe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],f=0,p=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(d,2));function v(x,g,h,_,A,w,E,S,m,M,P){let R=w/m,L=E/M,V=w/2,C=E/2,U=S/2,N=m+1,z=M+1,O=0,W=0,k=new D;for(let Z=0;Z<z;Z++){let at=Z*L-C;for(let pt=0;pt<N;pt++){let Ct=pt*R-V;k[x]=Ct*_,k[g]=at*A,k[h]=U,l.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[h]=S>0?1:-1,u.push(k.x,k.y,k.z),d.push(pt/m),d.push(1-Z/M),O+=1}}for(let Z=0;Z<M;Z++)for(let at=0;at<m;at++){let pt=f+at+N*Z,Ct=f+at+N*(Z+1),G=f+(at+1)+N*(Z+1),lt=f+(at+1)+N*Z;c.push(pt,Ct,lt),c.push(Ct,G,lt),W+=6}o.addGroup(p,W,P),p+=W,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qs=class n extends Pe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new D,u=new Wt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let p=i+d/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var va=class n extends Pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(r.slice(),3)),this.setAttribute("uv",new Ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let A=new D,w=new D,E=new D;for(let S=0;S<e.length;S+=3)p(e[S+0],A),p(e[S+1],w),p(e[S+2],E),c(A,w,E,_)}function c(_,A,w,E){let S=E+1,m=[];for(let M=0;M<=S;M++){m[M]=[];let P=_.clone().lerp(w,M/S),R=A.clone().lerp(w,M/S),L=S-M;for(let V=0;V<=L;V++)V===0&&M===S?m[M][V]=P:m[M][V]=P.clone().lerp(R,V/L)}for(let M=0;M<S;M++)for(let P=0;P<2*(S-M)-1;P++){let R=Math.floor(P/2);P%2===0?(f(m[M][R+1]),f(m[M+1][R]),f(m[M][R])):(f(m[M][R+1]),f(m[M+1][R+1]),f(m[M+1][R]))}}function l(_){let A=new D;for(let w=0;w<r.length;w+=3)A.x=r[w+0],A.y=r[w+1],A.z=r[w+2],A.normalize().multiplyScalar(_),r[w+0]=A.x,r[w+1]=A.y,r[w+2]=A.z}function u(){let _=new D;for(let A=0;A<r.length;A+=3){_.x=r[A+0],_.y=r[A+1],_.z=r[A+2];let w=g(_)/2/Math.PI+.5,E=h(_)/Math.PI+.5;a.push(w,1-E)}v(),d()}function d(){for(let _=0;_<a.length;_+=6){let A=a[_+0],w=a[_+2],E=a[_+4],S=Math.max(A,w,E),m=Math.min(A,w,E);S>.9&&m<.1&&(A<.2&&(a[_+0]+=1),w<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,A){let w=_*3;A.x=t[w+0],A.y=t[w+1],A.z=t[w+2]}function v(){let _=new D,A=new D,w=new D,E=new D,S=new Wt,m=new Wt,M=new Wt;for(let P=0,R=0;P<r.length;P+=9,R+=6){_.set(r[P+0],r[P+1],r[P+2]),A.set(r[P+3],r[P+4],r[P+5]),w.set(r[P+6],r[P+7],r[P+8]),S.set(a[R+0],a[R+1]),m.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),E.copy(_).add(A).add(w).divideScalar(3);let L=g(E);x(S,R+0,_,L),x(m,R+2,A,L),x(M,R+4,w,L)}}function x(_,A,w,E){E<0&&_.x===1&&(a[A]=_.x-1),w.x===0&&w.z===0&&(a[A]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function h(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var _a=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Wt:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],a=[],o=new D,c=new fe;for(let p=0;p<=t;p++){let v=p/t;s[p]=this.getTangentAt(v,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,v))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],p*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function lc(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,p=(o-a)/u-(c-a)/(u+d)+(c-o)/d;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Th=new D,Rh=new D,Ml=new lc,Sl=new lc,bl=new lc,zn=class extends _a{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Rh.subVectors(s[0],s[1]).add(s[0]),l=Rh);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Th.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Th),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),v<1e-4&&(v=x),g<1e-4&&(g=x),Ml.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,v,x,g),Sl.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,v,x,g),bl.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,v,x,g)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Sl.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),bl.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return i.set(Ml.calc(c),Sl.calc(c),bl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var js=class n extends va{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ln=class n extends Pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,d=t/o,f=e/c,p=[],v=[],x=[],g=[];for(let h=0;h<u;h++){let _=h*f-a;for(let A=0;A<l;A++){let w=A*d-r;v.push(w,-_,0),x.push(0,0,1),g.push(A/o),g.push(1-h/c)}}for(let h=0;h<c;h++)for(let _=0;_<o;_++){let A=_+l*h,w=_+l*(h+1),E=_+1+l*(h+1),S=_+1+l*h;p.push(A,w,S),p.push(w,E,S)}this.setIndex(p),this.setAttribute("position",new Ae(v,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var kn=class n extends Pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new D,f=new D,p=[],v=[],x=[],g=[];for(let h=0;h<=i;h++){let _=[],A=h/i,w=a+A*o,E=t*Math.cos(w),S=Math.sqrt(t*t-E*E),m=0;h===0&&a===0?m=.5/e:h===i&&c===Math.PI&&(m=-.5/e);for(let M=0;M<=e;M++){let P=M/e,R=s+P*r;d.x=-S*Math.cos(R),d.y=E,d.z=S*Math.sin(R),v.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(P+m,1-A),_.push(l++)}u.push(_)}for(let h=0;h<i;h++)for(let _=0;_<e;_++){let A=u[h][_+1],w=u[h][_],E=u[h+1][_],S=u[h+1][_+1];(h!==0||a>0)&&p.push(A,w,S),(h!==i-1||c<Math.PI)&&p.push(w,E,S)}this.setIndex(p),this.setAttribute("position",new Ae(v,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var tr=class n extends Pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],d=[],f=new D,p=new D,v=new D;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let h=0;h<=s;h++){let _=h/s*r;p.x=(t+e*Math.cos(g))*Math.cos(_),p.y=(t+e*Math.cos(g))*Math.sin(_),p.z=e*Math.sin(g),l.push(p.x,p.y,p.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),v.subVectors(p,f).normalize(),u.push(v.x,v.y,v.z),d.push(h/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let h=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,A=(s+1)*(x-1)+g,w=(s+1)*x+g;c.push(h,_,w),c.push(_,A,w)}this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Wn(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ch(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ch(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ke(n){let t={};for(let e=0;e<n.length;e++){let i=Wn(n[e]);for(let s in i)t[s]=i[s]}return t}function Ch(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function lf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var vu={clone:Wn,merge:Ke},cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends an{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cf,this.fragmentShader=hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wn(t.uniforms),this.uniformsGroups=lf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new $t().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ya=class extends ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},er=class extends an{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ma=class extends an{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sa=class extends an{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function $r(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Sn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ba=class extends Sn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tl:r=t,o=2*e-i;break;case Rl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Tl:a=t,c=2*i-e;break;case Rl:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(i-e)/(s-e),x=v*v,g=x*v,h=-f*g+2*f*x-f*v,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*v+1,A=(-1-p)*g+(1.5+p)*x+.5*v,w=p*g-p*x;for(let E=0;E!==o;++E)r[E]=h*a[u+E]+_*a[l+E]+A*a[c+E]+w*a[d+E];return r}},wa=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(i-e)/(s-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*u;return r}},Aa=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ea=class extends Sn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let v=(i-e)/(s-e),x=1-v;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*v;return r}let f=o*2,p=t-1;for(let v=0;v!==o;++v){let x=a[l+v],g=a[c+v],h=p*f+v*2,_=d[h],A=d[h+1],w=t*f+v*2,E=u[w],S=u[w+1],m=df(i,e,_,E,s);r[v]=_u(m,x,A,S,g)}return r}};function _u(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function uf(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function df(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=_u(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=uf(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var di=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rs(e,this.TimeBufferType),this.values=rs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:rs(t.times,Array),values:rs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),$r(t.settings)&&(i.settings={inTangents:rs(t.settings.inTangents,Array),outTangents:rs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ea(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Os:e=this.InterpolantFactoryMethodDiscrete;break;case ua:e=this.InterpolantFactoryMethodLinear;break;case ea:e=this.InterpolantFactoryMethodSmooth;break;case Al:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return ea;case this.InterpolantFactoryMethodBezier:return Al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;$r(this.settings)&&(Ph(this.settings.inTangents,t),Ph(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;$r(this.settings)&&(Ih(this.settings.inTangents,t),Ih(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ht("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ht("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Bd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ht("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ea,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*i,f=d-i,p=d+i;for(let v=0;v!==i;++v){let x=e[d+v];if(x!==e[f+v]||x!==e[p+v]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,$r(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ph(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Ih(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=ua;var bn=class extends di{constructor(t,e,i){super(t,e,i)}};bn.prototype.ValueTypeName="bool";bn.prototype.ValueBufferType=Array;bn.prototype.DefaultInterpolation=Os;bn.prototype.InterpolantFactoryMethodLinear=void 0;bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends di{constructor(t,e,i,s){super(t,e,i,s)}};Ta.prototype.ValueTypeName="color";var Ra=class extends di{constructor(t,e,i,s){super(t,e,i,s)}};Ra.prototype.ValueTypeName="number";var Ca=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)We.slerpFlat(r,0,a,l-o,a,l,c);return r}},ir=class extends di{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}};ir.prototype.ValueTypeName="quaternion";ir.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends di{constructor(t,e,i){super(t,e,i)}};wn.prototype.ValueTypeName="string";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=Os;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends di{constructor(t,e,i,s){super(t,e,i,s)}};Pa.prototype.ValueTypeName="vector";var Ia=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],v=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yu=new Ia,La=class{constructor(t){this.manager=t!==void 0?t:yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};La.DEFAULT_MATERIAL_NAME="__DEFAULT";var gs=class extends ii{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},nr=class extends gs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wl=new fe,Lh=new D,Nh=new D,sr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yn,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lh),Nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(wl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===hs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Qr=new D,jr=new We,Vi=new D,rr=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qr,jr,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,jr,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Qr,jr,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,jr,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vn=new D,Dh=new Wt,Uh=new Wt,Je=class extends rr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return da*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vn.x,vn.y).multiplyScalar(-t/vn.z),vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vn.x,vn.y).multiplyScalar(-t/vn.z)}getViewSize(t,e){return this.getViewBounds(t,Dh,Uh),e.subVectors(Uh,Dh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pl=class extends sr{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0}},ar=class extends gs{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Pl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Hn=class extends rr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Il=class extends sr{constructor(){super(new Hn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.target=new ii,this.shadow=new Il}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var or=class extends Pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var as=-90,os=1,vs=class extends ii{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(as,os,t,e);s.layers=this.layers,this.add(s);let r=new Je(as,os,t,e);r.layers=this.layers,this.add(r);let a=new Je(as,os,t,e);a.layers=this.layers,this.add(a);let o=new Je(as,os,t,e);o.layers=this.layers,this.add(o);let c=new Je(as,os,t,e);c.layers=this.layers,this.add(c);let l=new Je(as,os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===hs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,p),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Na=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hc="\\[\\]\\.:\\/",ff=new RegExp("["+hc+"]","g"),uc="[^"+hc+"]",pf="[^"+hc.replace("\\.","")+"]",mf=/((?:WC+[\/:])*)/.source.replace("WC",uc),gf=/(WCOD+)?/.source.replace("WCOD",pf),xf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),vf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),_f=new RegExp("^"+mf+gf+xf+vf+"$"),yf=["material","materials","bones","map"],ta=["__proto__","constructor","prototype"],Ll=class{constructor(t,e,i){let s=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ff,"")}static parseTrackName(t){let e=_f.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);yf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ta.includes(i)||ta.includes(e.objectIndex)||ta.includes(s)||ta.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Ll;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ux=new Float32Array(1);var xc=class xc{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};xc.prototype.isMatrix2=!0;var Nl=xc;function dc(n,t,e,i){let s=Mf(i);switch(e){case jl:return n*t;case ec:return n*t/s.components*s.byteLength;case ka:return n*t/s.components*s.byteLength;case En:return n*t*2/s.components*s.byteLength;case Ha:return n*t*2/s.components*s.byteLength;case tc:return n*t*3/s.components*s.byteLength;case pi:return n*t*4/s.components*s.byteLength;case Va:return n*t*4/s.components*s.byteLength;case dr:case fr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case pr:case mr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wa:case Xa:return Math.max(n,16)*Math.max(t,8)/4;case Ga:case qa:return Math.max(n,8)*Math.max(t,8)/2;case Ya:case Za:case Ka:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ja:case gr:case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case eo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case io:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case no:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case so:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ro:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ao:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case oo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case co:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ho:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case uo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case po:case mo:case go:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xo:case vo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xr:case _o:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mf(n){switch(n){case oi:case Jl:return{byteLength:1,components:1};case Ss:case Kl:case Di:return{byteLength:2,components:1};case Ba:case za:return{byteLength:2,components:4};case Ni:case Oa:case Mi:return{byteLength:4,components:1};case $l:case Ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vu(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function bf(n){let t=new WeakMap;function e(c,l){let u=c.array,d=c.usage,f=u.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,u,d),c.onUploadCallback();let v;if(u instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=n.HALF_FLOAT;else if(u instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=n.SHORT;else if(u instanceof Uint32Array)v=n.UNSIGNED_INT;else if(u instanceof Int32Array)v=n.INT;else if(u instanceof Int8Array)v=n.BYTE;else if(u instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,u){let d=l.array,f=l.updateRanges;if(n.bindBuffer(u,c),f.length===0)n.bufferSubData(u,0,d);else{f.sort(s);let p=0;for(let v=1;v<f.length;v++){let x=f[p],g=f[v];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,f[p]=g)}f.length=p+1;for(let v=0,x=f.length;v<x;v++){let g=f[v];n.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Af=`#ifdef USE_ALPHAHASH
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
#endif`,Ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pf=`#ifdef USE_AOMAP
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
#endif`,If=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lf=`#ifdef USE_BATCHING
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
#endif`,Nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Of=`#ifdef USE_IRIDESCENCE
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
#endif`,Bf=`#ifdef USE_BUMPMAP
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yf=`#define PI 3.141592653589793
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
} // validated`,Zf=`vec3 transformedNormal = objectNormal;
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
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ep=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hp=`#ifdef USE_GRADIENTMAP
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
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mp=`#ifdef USE_ANISOTROPY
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
#endif`,gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yp=`PhysicalMaterial material;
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
#endif`,Mp=`uniform sampler2D dfgLUT;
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
}`,Sp=`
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ap=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Np=`#if defined( USE_POINTS_UV )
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
#endif`,Dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Op=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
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
#endif`,kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,Yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wm=`uniform sampler2D t2D;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform float backgroundBlurriness;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Pm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Lm=`#define DISTANCE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 diffuse;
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
}`,zm=`#define LAMBERT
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
}`,km=`#define LAMBERT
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
}`,Hm=`#define MATCAP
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
}`,Vm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,qm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define STANDARD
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
}`,Jm=`#define TOON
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
}`,Km=`#define TOON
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
}`,$m=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,t0=`uniform vec3 color;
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
}`,e0=`uniform float rotation;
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
}`,i0=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:wf,alphahash_pars_fragment:Af,alphamap_fragment:Ef,alphamap_pars_fragment:Tf,alphatest_fragment:Rf,alphatest_pars_fragment:Cf,aomap_fragment:Pf,aomap_pars_fragment:If,batching_pars_vertex:Lf,batching_vertex:Nf,begin_vertex:Df,beginnormal_vertex:Uf,bsdfs:Ff,iridescence_fragment:Of,bumpmap_pars_fragment:Bf,clipping_planes_fragment:zf,clipping_planes_pars_fragment:kf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Vf,color_fragment:Gf,color_pars_fragment:Wf,color_pars_vertex:qf,color_vertex:Xf,common:Yf,defaultnormal_vertex:Zf,displacementmap_pars_vertex:Jf,displacementmap_vertex:Kf,emissivemap_fragment:$f,emissivemap_pars_fragment:Qf,colorspace_fragment:jf,colorspace_pars_fragment:tp,envmap_fragment:ep,envmap_common_pars_fragment:ip,envmap_pars_fragment:np,envmap_pars_vertex:sp,envmap_physical_pars_fragment:mp,envmap_vertex:rp,fog_vertex:ap,fog_pars_vertex:op,fog_fragment:lp,fog_pars_fragment:cp,gradientmap_pars_fragment:hp,lightmap_pars_fragment:up,lights_lambert_fragment:dp,lights_lambert_pars_fragment:fp,lights_pars_begin:pp,lights_toon_fragment:gp,lights_toon_pars_fragment:xp,lights_phong_fragment:vp,lights_phong_pars_fragment:_p,lights_physical_fragment:yp,lights_physical_pars_fragment:Mp,lights_fragment_begin:Sp,lights_fragment_maps:bp,lights_fragment_end:wp,lightprobes_pars_fragment:Ap,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Cp,map_fragment:Pp,map_pars_fragment:Ip,map_particle_fragment:Lp,map_particle_pars_fragment:Np,metalnessmap_fragment:Dp,metalnessmap_pars_fragment:Up,morphinstance_vertex:Fp,morphcolor_vertex:Op,morphnormal_vertex:Bp,morphtarget_pars_vertex:zp,morphtarget_vertex:kp,normal_fragment_begin:Hp,normal_fragment_maps:Vp,normal_pars_fragment:Gp,normal_pars_vertex:Wp,normal_vertex:qp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:Zp,clearcoat_pars_fragment:Jp,iridescence_pars_fragment:Kp,opaque_fragment:$p,packing:Qp,premultiplied_alpha_fragment:jp,project_vertex:tm,dithering_fragment:em,dithering_pars_fragment:im,roughnessmap_fragment:nm,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:am,shadowmap_vertex:om,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:hm,skinning_vertex:um,skinnormal_vertex:dm,specularmap_fragment:fm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:xm,transmission_pars_fragment:vm,uv_pars_fragment:_m,uv_pars_vertex:ym,uv_vertex:Mm,worldpos_vertex:Sm,background_vert:bm,background_frag:wm,backgroundCube_vert:Am,backgroundCube_frag:Em,cube_vert:Tm,cube_frag:Rm,depth_vert:Cm,depth_frag:Pm,distance_vert:Im,distance_frag:Lm,equirect_vert:Nm,equirect_frag:Dm,linedashed_vert:Um,linedashed_frag:Fm,meshbasic_vert:Om,meshbasic_frag:Bm,meshlambert_vert:zm,meshlambert_frag:km,meshmatcap_vert:Hm,meshmatcap_frag:Vm,meshnormal_vert:Gm,meshnormal_frag:Wm,meshphong_vert:qm,meshphong_frag:Xm,meshphysical_vert:Ym,meshphysical_frag:Zm,meshtoon_vert:Jm,meshtoon_frag:Km,points_vert:$m,points_frag:Qm,shadow_vert:jm,shadow_frag:t0,sprite_vert:e0,sprite_frag:i0},Mr=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Zs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Wn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ie,blending:Vn});r.uniforms.tEquirect.value=e;let a=new Ve(s,r),o=e.minFilter;return e.minFilter===fi&&(e.minFilter=Oe),new vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},wo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vs(1,10,null),this._boxMesh=new Ve(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===hn||t.mapping===An?(this._cubemapMaterial===null&&(this._cubemapMaterial=Su(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Su(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ao(n,t,e){return new Mr(n,{minFilter:fi,generateMipmaps:t,type:Di,colorSpace:Bs,depthBuffer:e})}function As(n,t,e){return new ai({name:n,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Ie,blending:Vn,depthTest:!1,depthWrite:!1})}function Mu(n){return As(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Su(n){return As(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var n0=256,bu=256,s0=512,yc=class{constructor(t){this._cubeMapGenerator=new wo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Mo(6/r),16),n0),o=Math.min(2*a,bu),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ao(a,!1,!1),i.texture.minFilter=Oe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=r0());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===hn||t.mapping===An?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Mo(s),bu),s0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ao(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function r0(){return As("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},$i={basic:{uniforms:Ke([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ke([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ke([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ke([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ke([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new jt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ke([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ke([At.points,At.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ke([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ke([At.common,At.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ke([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ke([At.sprite,At.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Ke([At.common,At.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Ke([At.lights,At.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};$i.physical={uniforms:Ke([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var So={r:0,b:0,g:0},a0=new fe,Gu=new Xt;Gu.set(-1,0,0,0,1,0,0,0,1);function o0(n,t,e,i,s,r){let a=new jt(0),o=s===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,v=null;function x(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let m=S.mapping;(m===hn||m===An||m===hr||m===ur)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(E):S=t.get(S)}return S}function g(E){let S=E.background,m=p.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(E,m));let M=E.backgroundBlurriness;if(m.texture!==S||m.version!==S.pmremVersion||m.blurriness!==M){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;v===null&&(v=new yc(n)),m.renderTarget=v.fromTexture(S,M,m.renderTarget),m.texture!==S&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),S.addEventListener("dispose",m.onTextureDispose),m.texture=S),m.version=S.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function h(E){let S=!1,m=x(E);m===null?A(a,o):m&&m.isColor&&(A(m,1),S=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,S){let m=x(S);m&&m.isCubeTexture?(l===void 0&&(l=new Ve(new Mn(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Wn($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(a0.makeRotationFromEuler(S.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Gu),l.material.toneMapped=re.getTransfer(m.colorSpace)!==ge,(u!==m||d!==m.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,d=m.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new Ve(new ln(2,2),new ai({name:"BackgroundMaterial",uniforms:Wn($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=re.getTransfer(m.colorSpace)!==ge,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||d!==m.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=m,d=m.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function A(E,S){E.getRGB(So,cc(n)),e.buffers.color.setClear(So.r,So.g,So.b,S,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:h,addToRenderList:_,dispose:w}}function l0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(L,V,C,U,N){let z=!1,O=d(L,U,C,V);r!==O&&(r=O,l(r.object)),z=p(L,U,C,N),z&&v(L,U,C,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,w(L,V,C,U),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function d(L,V,C,U){let N=U.wireframe===!0,z=i[V.id];z===void 0&&(z={},i[V.id]=z);let O=L.isInstancedMesh===!0?L.id:0,W=z[O];W===void 0&&(W={},z[O]=W);let k=W[C.id];k===void 0&&(k={},W[C.id]=k);let Z=k[N];return Z===void 0&&(Z=f(c()),k[N]=Z),Z}function f(L){let V=[],C=[],U=[];for(let N=0;N<e;N++)V[N]=0,C[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:C,attributeDivisors:U,object:L,attributes:{},index:null}}function p(L,V,C,U){let N=r.attributes,z=V.attributes,O=0,W=C.getAttributes();for(let k in W)if(W[k].location>=0){let at=N[k],pt=z[k];if(pt===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(pt=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(pt=L.instanceColor)),at===void 0||at.attribute!==pt||pt&&at.data!==pt.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function v(L,V,C,U){let N={},z=V.attributes,O=0,W=C.getAttributes();for(let k in W)if(W[k].location>=0){let at=z[k];at===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(at=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(at=L.instanceColor));let pt={};pt.attribute=at,at&&at.data&&(pt.data=at.data),N[k]=pt,O++}r.attributes=N,r.attributesNum=O,r.index=U}function x(){let L=r.newAttributes;for(let V=0,C=L.length;V<C;V++)L[V]=0}function g(L){h(L,0)}function h(L,V){let C=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;C[L]=1,U[L]===0&&(n.enableVertexAttribArray(L),U[L]=1),N[L]!==V&&(n.vertexAttribDivisor(L,V),N[L]=V)}function _(){let L=r.newAttributes,V=r.enabledAttributes;for(let C=0,U=V.length;C<U;C++)V[C]!==L[C]&&(n.disableVertexAttribArray(C),V[C]=0)}function A(L,V,C,U,N,z,O){O===!0?n.vertexAttribIPointer(L,V,C,N,z):n.vertexAttribPointer(L,V,C,U,N,z)}function w(L,V,C,U){x();let N=U.attributes,z=C.getAttributes(),O=V.defaultAttributeValues;for(let W in z){let k=z[W];if(k.location>=0){let Z=N[W];if(Z===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let at=Z.normalized,pt=Z.itemSize,Ct=t.get(Z);if(Ct===void 0)continue;let G=Ct.buffer,lt=Ct.type,ot=Ct.bytesPerElement,vt=lt===n.INT||lt===n.UNSIGNED_INT||Z.gpuType===Oa;if(Z.isInterleavedBufferAttribute){let ct=Z.data,Rt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Zt=Z.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Ot=0;Ot<k.locationSize;Ot++)h(k.location+Ot,ct.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ot=0;Ot<k.locationSize;Ot++)g(k.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,G);for(let Ot=0;Ot<k.locationSize;Ot++)A(k.location+Ot,pt/k.locationSize,lt,at,Rt*ot,(Zt+pt/k.locationSize*Ot)*ot,vt)}else{if(Z.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)h(k.location+ct,Z.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ct=0;ct<k.locationSize;ct++)g(k.location+ct);n.bindBuffer(n.ARRAY_BUFFER,G);for(let ct=0;ct<k.locationSize;ct++)A(k.location+ct,pt/k.locationSize,lt,at,pt*ot,pt/k.locationSize*ct*ot,vt)}}else if(O!==void 0){let at=O[W];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(k.location,at);break;case 3:n.vertexAttrib3fv(k.location,at);break;case 4:n.vertexAttrib4fv(k.location,at);break;default:n.vertexAttrib1fv(k.location,at)}}}}_()}function E(){P();for(let L in i){let V=i[L];for(let C in V){let U=V[C];for(let N in U){let z=U[N];for(let O in z)u(z[O].object),delete z[O];delete U[N]}}delete i[L]}}function S(L){if(i[L.id]===void 0)return;let V=i[L.id];for(let C in V){let U=V[C];for(let N in U){let z=U[N];for(let O in z)u(z[O].object),delete z[O];delete U[N]}}delete i[L.id]}function m(L){for(let V in i){let C=i[V];for(let U in C){let N=C[U];if(N[L.id]===void 0)continue;let z=N[L.id];for(let O in z)u(z[O].object),delete z[O];delete N[L.id]}}}function M(L){for(let V in i){let C=i[V],U=L.isInstancedMesh===!0?L.id:0,N=C[U];if(N!==void 0){for(let z in N){let O=N[z];for(let W in O)u(O[W].object),delete O[W];delete N[z]}delete C[U],Object.keys(C).length===0&&delete i[V]}}}function P(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function c0(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),e.update(l,i,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let p=0;p<u;p++)f+=l[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function h0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==pi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let M=m===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==oi&&m!==Mi&&!M&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Vt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:w,maxSamples:E,samples:S}}function u0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Li,o=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,p){let v=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,h=n.get(d);if(!s||v===null||v.length===0||r&&!g)r?u(null):l();else{let _=r?0:i,A=_*4,w=h.clippingState||null;c.value=w,w=u(v,f,A,p);for(let E=0;E!==A;++E)w[E]=e[E];h.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,p,v){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,v!==!0||g===null){let h=p+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<h)&&(g=new Float32Array(h));for(let A=0,w=p;A!==x;++A,w+=4)a.copy(d[A]).applyMatrix4(_,o),a.normal.toArray(g,w),g[w+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var wu=256,d0=3,f0=20,Wu=256,qu=16,p0=3,m0=new D,g0=new jt,Eo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=m0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,v=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(g0));let g=new vs(i,s,u);return g.position.copy(o),g.update(c,t),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=v,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wu,Mo(t))}_fromTexture(t,e){t.mapping===hn||t.mapping===An?this._setSize(t.image.length===0?wu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ao(t,!1,!1),i=Math.log2(t)-d0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ao(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=x0(),this._integrationMaterial=v0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-p0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Wu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function x0(){return As("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wu}u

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
	`)}function v0(){return As("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qu}},`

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
	`)}function _0(){return As("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f0}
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
	`)}function y0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===hr||p===ur)if(t.has(f)){let v=t.get(f).texture;return o(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let x=new Mr(v.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,v=p===hr||p===ur,x=p===hn||p===An;if(v||x){let g=e.get(f),h=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return i===null&&(i=new Eo(n)),g=v?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return v&&_&&_.height>0||x&&_&&c(_)?(i===null&&(i=new Eo(n)),g=v?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,p){return p===hr?f.mapping=hn:p===ur&&(f.mapping=An),f}function c(f){let p=0,v=6;for(let x=0;x<v;x++)f[x]!==void 0&&p++;return p===v}function l(f){let p=f.target;p.removeEventListener("dispose",l);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function M0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Wi("WebGLRenderer: "+i+" extension not supported."),s}}}function S0(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let x=r.get(v);x&&(t.remove(x),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function l(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(v){let x=v.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function d(v){let x=v.index,g=v.attributes.position,h=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,A=g.count>=65535?qs:Ws,w=new A(Math.ceil(_/3)*6,1),E=w.array;if(x!==null){let m=x.array;h=x.version;for(let M=0,P=0;M<_;M+=3){let R=m[M+0],L=m[M+1],V=m[M+2];E[P++]=R,E[P++]=L,E[P++]=L,E[P++]=V,E[P++]=V,E[P++]=R}}else{h=g.version;for(let m=0,M=0;m<_;m+=3){let P=m+0,R=m+1,L=m+2;E[M++]=P,E[M++]=R,E[M++]=R,E[M++]=L,E[M++]=L,E[M++]=P}}w.version=h;let S=r.get(v);S&&t.remove(S),r.set(v,w)}function f(v){let x=r.get(v);if(x){let g=v.index;g!==null&&x.version<g.version&&d(v)}else d(v);return r.get(v)}function p(){for(let v in s){let x=s[v].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function b0(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function l(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*a,p),e.update(f,i,p))}function u(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function w0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function A0(n,t,e){let i=new WeakMap,s=new $t;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let P=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;p===!0&&(A=1),v===!0&&(A=2),x===!0&&(A=3);let w=o.attributes.position.count*A,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let S=new Float32Array(w*E*4*d),m=new Hs(S,w,E,d);m.type=Mi,m.needsUpdate=!0;let M=A*4;for(let R=0;R<d;R++){let L=g[R],V=h[R],C=_[R],U=w*E*4*R;for(let N=0;N<L.count;N++){let z=N*M;p===!0&&(s.fromBufferAttribute(L,N),S[U+z+0]=s.x,S[U+z+1]=s.y,S[U+z+2]=s.z,S[U+z+3]=0),v===!0&&(s.fromBufferAttribute(V,N),S[U+z+4]=s.x,S[U+z+5]=s.y,S[U+z+6]=s.z,S[U+z+7]=0),x===!0&&(s.fromBufferAttribute(C,N),S[U+z+8]=s.x,S[U+z+9]=s.y,S[U+z+10]=s.z,S[U+z+11]=C.itemSize===4?s.w:1)}}f={count:d,texture:m,size:new Wt(w,E)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function E0(n,t,e,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,f=t.get(l,d);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var T0={[kl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Vl]:"CINEON_TONE_MAPPING",[Gl]:"ACES_FILMIC_TONE_MAPPING",[ql]:"AGX_TONE_MAPPING",[Xl]:"NEUTRAL_TONE_MAPPING",[Wl]:"CUSTOM_TONE_MAPPING"};function R0(n,t,e,i,s,r){let a=new ei(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Pe;u.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let d=new ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ve(u,d),p=new Hn(-1,1,1,-1,0,1),v=null,x=null,g=!1,h,_=null,A=[],w=!1,E=performance.now();this.setSize=function(S,m){a.setSize(S,m),o!==null&&o.setSize(S,m),c!==null&&c.setSize(S,m);for(let M=0;M<A.length;M++){let P=A[M];P.setSize&&P.setSize(S,m)}},this.setEffects=function(S){A=S,w=A.length>0&&A[0].isRenderPass===!0;let m=a.width,M=a.height;A.length>0&&o===null&&(o=new ei(m,M,{type:Di,depthBuffer:!1,stencilBuffer:!1}),c=new ei(m,M,{type:Di,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&A.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new on(m,M),r===!0&&(l.format=Ji,l.type=Gn)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<A.length;R++){let L=A[R];L.setSize&&L.setSize(m,M),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(S,m){if(g||S.toneMapping===Zi&&A.length===0)return!1;if(_=m,m!==null){let M=m.width,P=m.height;(a.width!==M||a.height!==P)&&this.setSize(M,P)}return w===!1&&S.setRenderTarget(a),h=S.toneMapping,S.toneMapping=Zi,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=h,g=!0;let m=performance.now(),M=(m-E)/1e3;E=m;let P=a,R=o;for(let L=0;L<A.length;L++){let V=A[L];V.enabled!==!1&&(V.render(S,R,P,M),V.needsSwap!==!1&&(P=R,R=R===o?c:o))}if(v!==S.outputColorSpace||x!==S.toneMapping){v=S.outputColorSpace,x=S.toneMapping,d.defines={},re.getTransfer(v)===ge&&(d.defines.SRGB_TRANSFER="");let L=T0[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(_),S.render(f,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Xu=new ti,Yu=new on(1,1),Zu=new Ks(1),Ju=new Hs,Ku=new ma,$u=new Zs,Au=[],Eu=[],Tu=new Float32Array(16),Ru=new Float32Array(9),Cu=new Float32Array(4);function Es(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Au[s];if(r===void 0&&(r=new Float32Array(s),Au[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ro(n,t){let e=Eu[t];e===void 0&&(e=new Int32Array(t),Eu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function C0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function P0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),ze(e,t)}}function I0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),ze(e,t)}}function L0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),ze(e,t)}}function N0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Cu.set(i),n.uniformMatrix2fv(this.addr,!1,Cu),ze(e,i)}}function D0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Ru.set(i),n.uniformMatrix3fv(this.addr,!1,Ru),ze(e,i)}}function U0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Tu.set(i),n.uniformMatrix4fv(this.addr,!1,Tu),ze(e,i)}}function F0(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function O0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),ze(e,t)}}function B0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),ze(e,t)}}function z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),ze(e,t)}}function k0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function H0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),ze(e,t)}}function V0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),ze(e,t)}}function G0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),ze(e,t)}}function Co(n){return n.version===0&&(n.compareFunction=sc,n.needsUpdate=!0),n}function W0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Co(Yu):r=Xu,e.setTexture2D(t||r,s)}function q0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ku,s)}function X0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Co(Zu):r=$u,e.setTextureCube(t||r,s)}function Y0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ju,s)}function Z0(n){switch(n){case 5126:return C0;case 35664:return P0;case 35665:return I0;case 35666:return L0;case 35674:return N0;case 35675:return D0;case 35676:return U0;case 5124:case 35670:return F0;case 35667:case 35671:return O0;case 35668:case 35672:return B0;case 35669:case 35673:return z0;case 5125:return k0;case 36294:return H0;case 36295:return V0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return Y0}}function J0(n,t){n.uniform1fv(this.addr,t)}function K0(n,t){let e=Es(t,this.size,2);n.uniform2fv(this.addr,e)}function $0(n,t){let e=Es(t,this.size,3);n.uniform3fv(this.addr,e)}function Q0(n,t){let e=Es(t,this.size,4);n.uniform4fv(this.addr,e)}function j0(n,t){let e=Es(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function tg(n,t){let e=Es(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function eg(n,t){let e=Es(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ig(n,t){n.uniform1iv(this.addr,t)}function ng(n,t){n.uniform2iv(this.addr,t)}function sg(n,t){n.uniform3iv(this.addr,t)}function rg(n,t){n.uniform4iv(this.addr,t)}function ag(n,t){n.uniform1uiv(this.addr,t)}function og(n,t){n.uniform2uiv(this.addr,t)}function lg(n,t){n.uniform3uiv(this.addr,t)}function cg(n,t){n.uniform4uiv(this.addr,t)}function hg(n,t,e){let i=this.cache,s=t.length,r=Ro(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Co(Yu):a=Xu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ug(n,t,e){let i=this.cache,s=t.length,r=Ro(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ku,r[a])}function dg(n,t,e){let i=this.cache,s=t.length,r=Ro(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Co(Zu):a=$u;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function fg(n,t,e){let i=this.cache,s=t.length,r=Ro(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ju,r[a])}function pg(n){switch(n){case 5126:return J0;case 35664:return K0;case 35665:return $0;case 35666:return Q0;case 35674:return j0;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ig;case 35667:case 35671:return ng;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}var Mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Z0(e.type)}},Sc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pg(e.type)}},bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},vc=/(\w+)(\])?(\[|\.)?/g;function Pu(n,t){n.seq.push(t),n.map[t.id]=t}function mg(n,t,e){let i=n.name,s=i.length;for(vc.lastIndex=0;;){let r=vc.exec(i),a=vc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Pu(e,l===void 0?new Mc(o,n,t):new Sc(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new bc(o),Pu(e,d)),e=d}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);mg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Iu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var gg=37297,xg=0;function vg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Lu=new Xt;function _g(n){re._getMatrix(Lu,re.workingColorSpace,n);let t=`mat3( ${Lu.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case zs:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Nu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vg(n.getShaderSource(t),o)}else return r}function yg(n,t){let e=_g(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mg={[kl]:"Linear",[Hl]:"Reinhard",[Vl]:"Cineon",[Gl]:"ACESFilmic",[ql]:"AgX",[Xl]:"Neutral",[Wl]:"Custom"};function Sg(n,t){let e=Mg[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bo=new D;function bg(){re.getLuminanceCoefficients(bo);let n=bo.x.toFixed(4),t=bo.y.toFixed(4),e=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function Ag(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Eg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function yr(n){return n!==""}function Du(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(n){return n.replace(Tg,Rg)}function Rg(n,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wc(e)}var Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(n){return n.replace(Cg,Pg)}function Pg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ou(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ig={[lr]:"SHADOWMAP_TYPE_PCF",[_s]:"SHADOWMAP_TYPE_VSM"};function Lg(n){return Ig[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ng={[An]:"ENVMAP_MODE_REFRACTION"};function Dg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ng[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ug={[zl]:"ENVMAP_BLENDING_MULTIPLY",[eu]:"ENVMAP_BLENDING_MIX",[iu]:"ENVMAP_BLENDING_ADD"};function Fg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ug[n.combine]||"ENVMAP_BLENDING_NONE"}function Og(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Lg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Dg(e),d=Fg(e),f=wg(e),p=Ag(r),v=s.createProgram(),x,g,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yr).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yr).join(`
`),g.length>0&&(g+=`
`)):(x=[Ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),g=[Ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?te.tonemapping_pars_fragment:"",e.toneMapping!==Zi?Sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,yg("linearToOutputTexel",e.outputColorSpace),bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),a=wc(a),a=Du(a,e),a=Uu(a,e),o=wc(o),o=Du(o,e),o=Uu(o,e),a=Fu(a),o=Fu(o),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=h+x+a,A=h+g+o,w=Iu(s,s.VERTEX_SHADER,_),E=Iu(s,s.FRAGMENT_SHADER,A);s.attachShader(v,w),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(v)||"",V=s.getShaderInfoLog(w)||"",C=s.getShaderInfoLog(E)||"",U=L.trim(),N=V.trim(),z=C.trim(),O=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,w,E);else{let k=Nu(s,w,"vertex"),Z=Nu(s,E,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+k+`
`+Z)}else U!==""?Vt("WebGLProgram: Program Info Log:",U):(N===""||z==="")&&(W=!1);W&&(R.diagnostics={runnable:O,programLog:U,vertexShader:{log:N,prefix:x},fragmentShader:{log:z,prefix:g}})}s.deleteShader(w),s.deleteShader(E),m=new ws(s,v),M=Eg(s,v)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(v,gg)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=E,this}var Bg=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ec(t),e.set(t,i)),i}},Ec=class{constructor(t){this.id=Bg++,this.code=t,this.usedTimes=0}};function zg(n){return n===En||n===gr||n===xr}function kg(n,t,e,i,s,r){let a=new Vs,o=new Ac,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return c.add(m),m===0?"uv":`uv${m}`}function v(m,M,P,R,L,V){let C=R.fog,U=L.geometry,N=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,O=t.get(m.envMap||N,z),W=f[m.type],k=i.precision;m.precision!==null&&(k=i.getMaxPrecision(m.precision),k!==m.precision&&Vt("WebGLProgram.getParameters:",m.precision,"not supported, using",k,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,at=Z!==void 0?Z.length:0,pt=0;U.morphAttributes.position!==void 0&&(pt=1),U.morphAttributes.normal!==void 0&&(pt=2),U.morphAttributes.color!==void 0&&(pt=3);let Ct,G,lt,ot;if(W){let wt=$i[W];Ct=wt.vertexShader,G=wt.fragmentShader}else{Ct=m.vertexShader,G=m.fragmentShader;let wt=o.getVertexShaderStage(m),Qt=o.getFragmentShaderStage(m);o.update(m,wt,Qt),lt=wt.id,ot=Qt.id}let vt=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),Rt=L.isInstancedMesh===!0,Zt=L.isBatchedMesh===!0,Ot=!!m.map,ht=!!m.matcap,Pt=!!O,nt=Pt&&O.isPMREMTexture===!0,qt=!!m.aoMap,zt=!!m.lightMap,he=!!m.bumpMap&&m.wireframe===!1,Ut=!!m.normalMap,Jt=!!m.displacementMap,j=!!m.emissiveMap,Te=!!m.metalnessMap,xe=!!m.roughnessMap,Yt=m.anisotropy>0,F=m.clearcoat>0,de=m.diffuseRoughness>0,et=m.dispersion>0,rt=m.retroreflectivity>0,it=m.iridescence>0,Nt=m.sheen>0,mt=m.transmission>0,_t=Yt&&!!m.anisotropyMap,T=F&&!!m.clearcoatMap,y=F&&!!m.clearcoatNormalMap,H=F&&!!m.clearcoatRoughnessMap,tt=de&&!!m.diffuseRoughnessMap,Q=it&&!!m.iridescenceMap,dt=it&&!!m.iridescenceThicknessMap,ft=Nt&&!!m.sheenColorMap,J=Nt&&!!m.sheenRoughnessMap,$=!!m.specularMap,gt=!!m.specularColorMap,Et=!!m.specularIntensityMap,I=mt&&!!m.transmissionMap,X=mt&&!!m.thicknessMap,st=!!m.gradientMap,xt=!!m.alphaMap,St=m.alphaTest>0,bt=!!m.alphaHash,kt=!!m.extensions,ut=Zi;m.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(ut=n.toneMapping);let Kt=nt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ft={shaderID:W,shaderType:m.type,shaderName:m.name,vertexShader:Ct,fragmentShader:G,defines:m.defines,customVertexShaderID:lt,customFragmentShaderID:ot,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:k,batching:Zt,batchingColor:Zt&&L._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&L.instanceColor!==null,instancingMorph:Rt&&L.morphTexture!==null,outputColorSpace:vt===null?n.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ot,matcap:ht,envMap:Pt,envMapMode:Pt&&O.mapping,envMapPMREM:nt,envMapMaxLod:nt?Kt.length-1:null,envMapSize:nt?Kt[0].width:null,aoMap:qt,lightMap:zt,bumpMap:he,normalMap:Ut,displacementMap:Jt,emissiveMap:j,normalMapObjectSpace:Ut&&m.normalMapType===ru,normalMapTangentSpace:Ut&&m.normalMapType===yo,packedNormalMap:Ut&&m.normalMapType===yo&&zg(m.normalMap.format),metalnessMap:Te,roughnessMap:xe,anisotropy:Yt,anisotropyMap:_t,clearcoat:F,clearcoatMap:T,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:de,diffuseRoughnessMap:tt,dispersion:et,retroreflection:rt,iridescence:it,iridescenceMap:Q,iridescenceThicknessMap:dt,sheen:Nt,sheenColorMap:ft,sheenRoughnessMap:J,specularMap:$,specularColorMap:gt,specularIntensityMap:Et,transmission:mt,transmissionMap:I,thicknessMap:X,gradientMap:st,opaque:m.transparent===!1&&m.blending===ys&&m.alphaToCoverage===!1,alphaMap:xt,alphaTest:St,alphaHash:bt,combine:m.combine,mapUv:Ot&&p(m.map.channel),aoMapUv:qt&&p(m.aoMap.channel),lightMapUv:zt&&p(m.lightMap.channel),bumpMapUv:he&&p(m.bumpMap.channel),normalMapUv:Ut&&p(m.normalMap.channel),displacementMapUv:Jt&&p(m.displacementMap.channel),emissiveMapUv:j&&p(m.emissiveMap.channel),metalnessMapUv:Te&&p(m.metalnessMap.channel),roughnessMapUv:xe&&p(m.roughnessMap.channel),anisotropyMapUv:_t&&p(m.anisotropyMap.channel),clearcoatMapUv:T&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(m.sheenRoughnessMap.channel),specularMapUv:$&&p(m.specularMap.channel),specularColorMapUv:gt&&p(m.specularColorMap.channel),specularIntensityMapUv:Et&&p(m.specularIntensityMap.channel),transmissionMapUv:I&&p(m.transmissionMap.channel),thicknessMapUv:X&&p(m.thicknessMap.channel),alphaMapUv:xt&&p(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ut||Yt),vertexNormals:!!U.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Ot||xt),fog:!!C,useFog:m.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||U.attributes.normal===void 0&&Ut===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ct,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:pt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:Ot&&m.map.isVideoTexture===!0&&re.getTransfer(m.map.colorSpace)===ge,decodeVideoTextureEmissive:j&&m.emissiveMap.isVideoTexture===!0&&re.getTransfer(m.emissiveMap.colorSpace)===ge,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ve,flipSided:m.side===Ie,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:kt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&m.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function x(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)M.push(P),M.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(g(M,m),h(M,m)),M.push(m.customProgramCacheKey),M.join()}function g(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function h(m,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function _(m){let M=f[m.type],P;if(M){let R=$i[M];P=vu.clone(R.uniforms)}else P=m.uniforms;return P}function A(m,M){let P=u.get(M);return P!==void 0?++P.usedTimes:(P=new Og(n,M,m,s),l.push(P),u.set(M,P)),P}function w(m){if(--m.usedTimes===0){let M=l.indexOf(m);l[M]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function E(m){o.remove(m)}function S(){o.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:_,acquireProgram:A,releaseProgram:w,releaseShaderCache:E,programs:l,dispose:S}}function Hg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Vg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Bu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function zu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,v,x,g,h){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:p,material:v,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:h},n[t]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=v,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=g,_.group=h),t++,_}function c(f,p,v,x,g,h,_){_.reversedDepth===!0&&(g=-g);let A=o(f,p,v,x,g,h);v.transmission>0?i.push(A):v.transparent===!0?s.push(A):e.push(A)}function l(f,p,v,x,g,h){let _=o(f,p,v,x,g,h);v.transmission>0?i.unshift(_):v.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,p){e.length>1&&e.sort(f||Vg),i.length>1&&i.sort(p||Bu),s.length>1&&s.sort(p||Bu)}function d(){for(let f=t,p=n.length;f<p;f++){let v=n[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function Gg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new zu,n.set(i,[a])):s>=r.length?(a=new zu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Wg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new jt};break;case"SpotLight":e={position:new D,direction:new D,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function qg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Xg=0;function Yg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Zg(n){let t=new Wg,e=qg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new fe,a=new fe;function o(l){let u=0,d=0,f=0,p=0,v=0,x=0,g=0,h=0,_=0,A=0,w=0,E=0,S=0,m=0,M=0,P=0;l.sort(Yg);for(let L=0,V=l.length;L<V;L++){let C=l[L],U=C.color,N=C.intensity,z=C.distance,O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===En?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=U.r*N,d+=U.g*N,f+=U.b*N;else if(C.isSunLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,Z=e.get(C);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[v]=Z,i.sunShadowMap[v]=O;let at=k.getViewportCount();for(let pt=0;pt<at;pt++)i.sunShadowMatrix[x+pt]=k.getMatrix(pt),i.sunShadowCascade[x+pt]=k._cascadeData[pt];x+=at,v++}i.sun[p]=W,p++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,Z=e.get(C);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,i.directionalShadow[g]=Z,i.directionalShadowMap[g]=O,i.directionalShadowMatrix[g]=C.shadow.matrix,E++}i.directional[g]=W,g++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(U).multiplyScalar(N),W.distance=z,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[_]=W;let k=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,k.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[_]=k.matrix,C.castShadow){let Z=e.get(C);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,i.spotShadow[_]=Z,i.spotShadowMap[_]=O,m++}_++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(U).multiplyScalar(N),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[A]=W,A++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let k=C.shadow,Z=e.get(C);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,Z.shadowCameraNear=k.camera.near,Z.shadowCameraFar=k.camera.far,i.pointShadow[h]=Z,i.pointShadowMap[h]=O,i.pointShadowMatrix[h]=C.shadow.matrix,S++}i.point[h]=W,h++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(N),W.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[w]=W,w++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let R=i.hash;(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==h||R.spotLength!==_||R.rectAreaLength!==A||R.hemiLength!==w||R.numSunShadows!==v||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==m||R.numSpotMaps!==M)&&(i.sun.length=p,i.directional.length=g,i.spot.length=_,i.rectArea.length=A,i.point.length=h,i.hemi.length=w,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,R.sunLength=p,R.directionalLength=g,R.pointLength=h,R.spotLength=_,R.rectAreaLength=A,R.hemiLength=w,R.numSunShadows=v,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=m,R.numSpotMaps=M,i.version=Xg++)}function c(l,u){let d=0,f=0,p=0,v=0,x=0,g=0,h=u.matrixWorldInverse;for(let _=0,A=l.length;_<A;_++){let w=l[_];if(w.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(h),d++}else if(w.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),f++}else if(w.isSpotLight){let E=i.spot[v];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),v++}else if(w.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(h),a.identity(),r.copy(w.matrixWorld),r.premultiply(h),a.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(h),p++}else if(w.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(h),g++}}}return{setup:o,setupView:c,state:i}}function ku(n){let t=new Zg(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function c(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Jg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ku(n),t.set(s,[o])):r>=a.length?(o=new ku(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$g=`uniform sampler2D shadow_pass;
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
}`,Qg=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],jg=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Hu=new fe,_r=new D,_c=new D;function tx(n,t,e){let i=new yn,s=new Wt,r=new Wt,a=new $t,o=new Ma,c=new Sa,l={},u=e.maxTextureSize,d={[yi]:Ie,[Ie]:yi,[ve]:ve},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Kg,fragmentShader:$g}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new Pe;v.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ve(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let h=this.type;this.render=function(S,m,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Bh&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Vn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let C=h!==this.type;C&&m.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(N=>N.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,N=S.length;U<N;U++){let z=S[U],O=z.shadow;if(O===void 0){Vt("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let W=O.getFrameExtents();s.multiply(W),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,O.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=k,O.map===null||C===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===_s){if(z.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ei(s.x,s.y,{format:En,type:Di,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new on(s.x,s.y,Mi),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=qi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Re,O.map.depthTexture.magFilter=Re}else z.isPointLight?(O.map=new Mr(s.x),O.map.depthTexture=new Ks(s.x,Ni)):(O.map=new ei(s.x,s.y),O.map.depthTexture=new on(s.x,s.y,Ni)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=qi,this.type===lr?(O.map.depthTexture.compareFunction=k?nc:ic,O.map.depthTexture.minFilter=Oe,O.map.depthTexture.magFilter=Oe):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Re,O.map.depthTexture.magFilter=Re);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Z=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,M);let at=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let pt=0;pt<Z;pt++){let Ct=O.getCamera(pt);if(z.isPointLight){let G=O.camera,lt=O.matrix,ot=z.distance||G.far;ot!==G.far&&(G.far=ot,G.updateProjectionMatrix()),_r.setFromMatrixPosition(z.matrixWorld),G.position.copy(_r),_c.copy(G.position),_c.add(Qg[pt]),G.up.copy(jg[pt]),G.lookAt(_c),G.updateMatrixWorld(),lt.makeTranslation(-_r.x,-_r.y,-_r.z),Hu.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Hu,G.coordinateSystem,G.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,pt),n.clear();else{pt===0&&(n.setRenderTarget(O.map),n.clear());let G=O.getViewport(pt);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),V.viewport(a)}i=O.getFrustum(pt),w(m,M,Ct,z,at,this.type)}O.isPointLightShadow!==!0&&this.type===_s&&_(O,M),O.needsUpdate=!1}h=this.type,g.needsUpdate=!1,n.setRenderTarget(P,R,L)};function _(S,m){let M=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new ei(s.x,s.y,{format:En,type:Di}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(m,null,M,f,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(m,null,M,p,x,null)}function A(S,m,M,P){let R=null,L=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)R=L;else if(R=M.isPointLight===!0?c:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let V=R.uuid,C=m.uuid,U=l[V];U===void 0&&(U={},l[V]=U);let N=U[C];N===void 0&&(N=R.clone(),U[C]=N,m.addEventListener("dispose",E)),R=N}if(R.visible=m.visible,R.wireframe=m.wireframe,P===_s?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let V=n.properties.get(R);V.light=M}return R}function w(S,m,M,P,R,L){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===_s)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let U=t.update(S),N=S.material;if(Array.isArray(N)){let z=U.groups;for(let O=0,W=z.length;O<W;O++){let k=z[O],Z=N[k.materialIndex];if(Z&&Z.visible){let at=A(S,Z,P,L);S.onBeforeShadow(n,S,m,M,U,at,k),n.renderBufferDirect(M,null,U,at,S,k),S.onAfterShadow(n,S,m,M,U,at,k)}}}else if(N.visible){let z=A(S,N,P,L);S.onBeforeShadow(n,S,m,M,U,z,null),n.renderBufferDirect(M,null,U,z,S,null),S.onAfterShadow(n,S,m,M,U,z,null)}}let C=S.children;for(let U=0,N=C.length;U<N;U++)w(C[U],m,M,P,R,L)}function E(S){S.target.removeEventListener("dispose",E);for(let M in l){let P=l[M],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function ex(n,t){function e(){let I=!1,X=new $t,st=null,xt=new $t(0,0,0,0);return{setMask:function(St){st!==St&&!I&&(n.colorMask(St,St,St,St),st=St)},setLocked:function(St){I=St},setClear:function(St,bt,kt,ut,Kt){Kt===!0&&(St*=ut,bt*=ut,kt*=ut),X.set(St,bt,kt,ut),xt.equals(X)===!1&&(n.clearColor(St,bt,kt,ut),xt.copy(X))},reset:function(){I=!1,st=null,xt.set(-1,0,0,0)}}}function i(){let I=!1,X=!1,st=null,xt=null,St=null;return{setReversed:function(bt){if(X!==bt){let kt=t.get("EXT_clip_control");bt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),X=bt;let ut=St;St=null,this.setClear(ut)}},getReversed:function(){return X},setTest:function(bt){bt?ct(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(bt){st!==bt&&!I&&(n.depthMask(bt),st=bt)},setFunc:function(bt){if(X&&(bt=gu[bt]),xt!==bt){switch(bt){case na:n.depthFunc(n.NEVER);break;case sa:n.depthFunc(n.ALWAYS);break;case ra:n.depthFunc(n.LESS);break;case cs:n.depthFunc(n.LEQUAL);break;case aa:n.depthFunc(n.EQUAL);break;case oa:n.depthFunc(n.GEQUAL);break;case la:n.depthFunc(n.GREATER);break;case ca:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=bt}},setLocked:function(bt){I=bt},setClear:function(bt){St!==bt&&(St=bt,X&&(bt=1-bt),n.clearDepth(bt))},reset:function(){I=!1,st=null,xt=null,St=null,X=!1}}}function s(){let I=!1,X=null,st=null,xt=null,St=null,bt=null,kt=null,ut=null,Kt=null;return{setTest:function(Ft){I||(Ft?ct(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(Ft){X!==Ft&&!I&&(n.stencilMask(Ft),X=Ft)},setFunc:function(Ft,wt,Qt){(st!==Ft||xt!==wt||St!==Qt)&&(n.stencilFunc(Ft,wt,Qt),st=Ft,xt=wt,St=Qt)},setOp:function(Ft,wt,Qt){(bt!==Ft||kt!==wt||ut!==Qt)&&(n.stencilOp(Ft,wt,Qt),bt=Ft,kt=wt,ut=Qt)},setLocked:function(Ft){I=Ft},setClear:function(Ft){Kt!==Ft&&(n.clearStencil(Ft),Kt=Ft)},reset:function(){I=!1,X=null,st=null,xt=null,St=null,bt=null,kt=null,ut=null,Kt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,v=[],x=null,g=!1,h=null,_=null,A=null,w=null,E=null,S=null,m=null,M=new jt(0,0,0),P=0,R=!1,L=null,V=null,C=null,U=null,N=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,W=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=W>=2);let Z=null,at={},pt=n.getParameter(n.SCISSOR_BOX),Ct=n.getParameter(n.VIEWPORT),G=new $t().fromArray(pt),lt=new $t().fromArray(Ct);function ot(I,X,st,xt){let St=new Uint8Array(4),bt=n.createTexture();n.bindTexture(I,bt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<st;kt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(X+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return bt}let vt={};vt[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),vt[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),vt[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(n.DEPTH_TEST),a.setFunc(cs),Ut(!1),Jt(Dl),ct(n.CULL_FACE),zt(Vn);function ct(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function Rt(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Zt(I,X){return I===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===X&&f[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),f[n.DRAW_FRAMEBUFFER]=X,f[n.READ_FRAMEBUFFER]=X,!0):f[I]===X?!1:(n.bindFramebuffer(I,X),f[I]=X,!0)}function Ot(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),f[I]||null}function ht(I,X){let st=v,xt=!1;if(I){st=p.get(X),st===void 0&&(st=[],p.set(X,st));let St=I.textures;if(st.length!==St.length||st[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,kt=St.length;bt<kt;bt++)st[bt]=n.COLOR_ATTACHMENT0+bt;st.length=St.length,xt=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,xt=!0);xt&&n.drawBuffers(st)}function Pt(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let nt={[cn]:n.FUNC_ADD,[zh]:n.FUNC_SUBTRACT,[kh]:n.FUNC_REVERSE_SUBTRACT};nt[Hh]=n.MIN,nt[Vh]=n.MAX;let qt={[Gh]:n.ZERO,[cr]:n.ONE,[Wh]:n.SRC_COLOR,[Bl]:n.SRC_ALPHA,[Kh]:n.SRC_ALPHA_SATURATE,[Zh]:n.DST_COLOR,[Xh]:n.DST_ALPHA,[qh]:n.ONE_MINUS_SRC_COLOR,[Ms]:n.ONE_MINUS_SRC_ALPHA,[Jh]:n.ONE_MINUS_DST_COLOR,[Yh]:n.ONE_MINUS_DST_ALPHA,[$h]:n.CONSTANT_COLOR,[Qh]:n.ONE_MINUS_CONSTANT_COLOR,[jh]:n.CONSTANT_ALPHA,[tu]:n.ONE_MINUS_CONSTANT_ALPHA};function zt(I,X,st,xt,St,bt,kt,ut,Kt,Ft){if(I===Vn){g===!0&&(Rt(n.BLEND),g=!1);return}if(g===!1&&(ct(n.BLEND),g=!0),I!==Ua){if(I!==h||Ft!==R){if((_!==cn||E!==cn)&&(n.blendEquation(n.FUNC_ADD),_=cn,E=cn),Ft)switch(I){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ul:n.blendFunc(n.ONE,n.ONE);break;case Fl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ol:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ht("WebGLState: Invalid blending: ",I);break}else switch(I){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ul:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fl:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",I);break}A=null,w=null,S=null,m=null,M.set(0,0,0),P=0,h=I,R=Ft}return}St=St||X,bt=bt||st,kt=kt||xt,(X!==_||St!==E)&&(n.blendEquationSeparate(nt[X],nt[St]),_=X,E=St),(st!==A||xt!==w||bt!==S||kt!==m)&&(n.blendFuncSeparate(qt[st],qt[xt],qt[bt],qt[kt]),A=st,w=xt,S=bt,m=kt),(ut.equals(M)===!1||Kt!==P)&&(n.blendColor(ut.r,ut.g,ut.b,Kt),M.copy(ut),P=Kt),h=I,R=!1}function he(I,X){I.side===ve?Rt(n.CULL_FACE):ct(n.CULL_FACE);let st=I.side===Ie;X&&(st=!st),Ut(st),I.blending===ys&&I.transparent===!1?zt(Vn):zt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let xt=I.stencilWrite;o.setTest(xt),xt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Te(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(I){L!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),L=I)}function Jt(I){I!==Fh?(ct(n.CULL_FACE),I!==V&&(I===Dl?n.cullFace(n.BACK):I===Oh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),V=I}function j(I){I!==C&&(O&&n.lineWidth(I),C=I)}function Te(I,X,st){I?(ct(n.POLYGON_OFFSET_FILL),(U!==X||N!==st)&&(U=X,N=st,a.getReversed()&&(X=-X,st=-st),n.polygonOffset(X,st))):Rt(n.POLYGON_OFFSET_FILL)}function xe(I){I?ct(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function Yt(I){I===void 0&&(I=n.TEXTURE0+z-1),Z!==I&&(n.activeTexture(I),Z=I)}function F(I,X,st){st===void 0&&(Z===null?st=n.TEXTURE0+z-1:st=Z);let xt=at[st];xt===void 0&&(xt={type:void 0,texture:void 0},at[st]=xt),(xt.type!==I||xt.texture!==X)&&(Z!==st&&(n.activeTexture(st),Z=st),n.bindTexture(I,X||vt[I]),xt.type=I,xt.texture=X)}function de(){let I=at[Z];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function et(){try{n.compressedTexImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function rt(){try{n.compressedTexImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function it(){try{n.texSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Nt(){try{n.texSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function mt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function _t(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function T(){try{n.texStorage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function y(){try{n.texStorage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function H(){try{n.texImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function tt(){try{n.texImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Q(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function dt(I,X){d[I]!==X&&(n.pixelStorei(I,X),d[I]=X)}function ft(I){G.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),G.copy(I))}function J(I){lt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),lt.copy(I))}function $(I,X){let st=l.get(X);st===void 0&&(st=new WeakMap,l.set(X,st));let xt=st.get(I);xt===void 0&&(xt=n.getUniformBlockIndex(X,I.name),n.uniformBlockBinding(X,xt,xt),st.set(I,xt))}function gt(I,X,st){let St=l.get(X).get(I);c[St]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,st),c[St]=st)}function Et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},Z=null,at={},f={},c={},p=new WeakMap,v=[],x=null,g=!1,h=null,_=null,A=null,w=null,E=null,S=null,m=null,M=new jt(0,0,0),P=0,R=!1,L=null,V=null,C=null,U=null,N=null,G.set(0,0,n.canvas.width,n.canvas.height),lt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Rt,bindFramebuffer:Zt,getBoundFramebuffer:Ot,drawBuffers:ht,useProgram:Pt,setBlending:zt,setMaterial:he,setFlipSided:Ut,setCullFace:Jt,setLineWidth:j,setPolygonOffset:Te,setScissorTest:xe,activeTexture:Yt,bindTexture:F,unbindTexture:de,compressedTexImage2D:et,compressedTexImage3D:rt,texImage2D:H,texImage3D:tt,pixelStorei:dt,getParameter:Q,updateUBOMapping:$,uniformBlockBinding:gt,texStorage2D:T,texStorage3D:y,texSubImage2D:it,texSubImage3D:Nt,compressedTexSubImage2D:mt,compressedTexSubImage3D:_t,scissor:ft,viewport:J,reset:Et}}function ix(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Wt,u=new WeakMap,d=new Set,f,p=new WeakMap,v=new Set,x=new FinalizationRegistry(T=>v.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(T,y){return g?new OffscreenCanvas(T,y):ks("canvas")}function _(T,y,H){let tt=1,Q=_t(T);if((Q.width>H||Q.height>H)&&(tt=H/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let dt=Math.floor(tt*Q.width),ft=Math.floor(tt*Q.height);f===void 0&&(f=h(dt,ft));let J=y?h(dt,ft):f;return J.width=dt,J.height=ft,J.getContext("2d").drawImage(T,0,0,dt,ft),Vt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+dt+"x"+ft+")."),J}else return"data"in T&&Vt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function A(T){return T.type===Mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function w(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(T,y,H,tt,Q,dt=!1){if(T!==null){if(n[T]!==void 0)return n[T];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ft;tt&&(ft=t.get("EXT_texture_norm16"),ft||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8),H===n.UNSIGNED_SHORT&&ft&&(J=ft.R16_EXT),H===n.SHORT&&ft&&(J=ft.R16_SNORM_EXT)),y===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),y===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8),H===n.UNSIGNED_SHORT&&ft&&(J=ft.RG16_EXT),H===n.SHORT&&ft&&(J=ft.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),y===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),y===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),y===n.RGB&&(H===n.UNSIGNED_SHORT&&ft&&(J=ft.RGB16_EXT),H===n.SHORT&&ft&&(J=ft.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),y===n.RGBA){let $=dt?zs:re.getTransfer(Q);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=$===ge?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ft&&(J=ft.RGBA16_EXT),H===n.SHORT&&ft&&(J=ft.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function m(T,y){let H;return T?y===null||y===Ni||y===Gn?H=n.DEPTH24_STENCIL8:y===Mi?H=n.DEPTH32F_STENCIL8:y===Ss&&(H=n.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ni||y===Gn?H=n.DEPTH_COMPONENT24:y===Mi?H=n.DEPTH_COMPONENT32F:y===Ss&&(H=n.DEPTH_COMPONENT16),H}function M(T,y){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==Re&&T.minFilter!==Oe?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function P(T){let y=new WeakRef(T);i.get(T).__ref=y,v.add(y),x.register(T,y,y)}function R(T){let y=i.get(T).__ref;y!==void 0&&(v.delete(y),x.unregister(y))}function L(T){C(T.target)}function V(T){U(T.target)}function C(T){T.removeEventListener("dispose",L),R(T),z(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&d.delete(T)}function U(T){T.removeEventListener("dispose",V),R(T),W(T)}function N(){for(let T of v){let y=T.deref();y!==void 0&&(y.isRenderTarget===!0?U(y):C(y))}v.clear(),d.clear()}function z(T){let y=i.get(T);if(y.__webglInit===void 0)return;let H=T.source,tt=p.get(H);if(tt){let Q=tt[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&O(T),Object.keys(tt).length===0&&p.delete(H)}i.remove(T)}function O(T){let y=i.get(T);n.deleteTexture(y.__webglTexture);let H=T.source,tt=p.get(H);delete tt[y.__cacheKey],a.memory.textures--}function W(T){let y=i.get(T);y.__depthDisposeCallback&&y.__depthDisposeCallback();let H=T.depthTexture;if(H&&H.renderTarget===T&&C(H),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let dt=0;dt<y.__webglFramebuffer[Q].length;dt++)n.deleteFramebuffer(y.__webglFramebuffer[Q][dt]);else n.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)n.deleteFramebuffer(y.__webglFramebuffer[Q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let tt=T.textures;for(let Q=0,dt=tt.length;Q<dt;Q++){let ft=i.get(tt[Q]);ft.__webglTexture&&(n.deleteTexture(ft.__webglTexture),a.memory.textures--),i.remove(tt[Q])}i.remove(T)}let k=0;function Z(){k=0}function at(){return k}function pt(T){k=T}function Ct(){let T=k;return T>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,T}function G(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.mipmapsAutoUpdate),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function lt(T,y){let H=i.get(T);if(T.isVideoTexture&&Nt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){let tt=T.image;if(tt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(H,T,y);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+y)}function ot(T,y){let H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){zt(H,T,y);return}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+y)}function vt(T,y){let H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){zt(H,T,y);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+y)}function ct(T,y){let H=i.get(T);if(T.version>0&&H.__version!==T.version){he(H,T,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+y)}let Rt={[_n]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[ha]:n.MIRRORED_REPEAT},Zt={[Re]:n.NEAREST,[Fa]:n.NEAREST_MIPMAP_NEAREST,[Zl]:n.NEAREST_MIPMAP_LINEAR,[Oe]:n.LINEAR,[nu]:n.LINEAR_MIPMAP_NEAREST,[fi]:n.LINEAR_MIPMAP_LINEAR},Ot={[ou]:n.NEVER,[sc]:n.ALWAYS,[lu]:n.LESS,[ic]:n.LEQUAL,[cu]:n.EQUAL,[nc]:n.GEQUAL,[hu]:n.GREATER,[uu]:n.NOTEQUAL};function ht(T,y){let H=y.magFilter,tt=y.minFilter;if(y.type===Mi&&y.format!==qi&&y.format!==Ji&&t.has("OES_texture_float_linear")===!1&&((H!==Re||tt!==Re&&tt!==Fa)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Re,tt=tt!==Re&&tt!==Oe&&y.mipmaps.length>0?Fa:Re),n.texParameteri(T,n.TEXTURE_WRAP_S,Rt[y.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Rt[y.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Rt[y.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Zt[H]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Zt[tt]),y.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ot[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Re||y.minFilter!==Zl&&y.minFilter!==fi||y.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Pt(T,y){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",L),P(y));let tt=y.source,Q=p.get(tt);Q===void 0&&(Q={},p.set(tt,Q));let dt=G(y);if(dt!==T.__cacheKey){Q[dt]===void 0&&(Q[dt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[dt].usedTimes++;let ft=Q[T.__cacheKey];ft!==void 0&&(Q[T.__cacheKey].usedTimes--,ft.usedTimes===0&&O(y)),T.__cacheKey=dt,T.__webglTexture=Q[dt].texture}return H}function nt(T,y,H){return Math.floor(Math.floor(T/H)/y)}function qt(T,y,H,tt){let dt=T.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,H,tt,y.data);else{dt.sort((Et,I)=>Et.start-I.start);let ft=0;for(let Et=1;Et<dt.length;Et++){let I=dt[ft],X=dt[Et],st=I.start+I.count,xt=nt(X.start,y.width,4),St=nt(I.start,y.width,4);X.start<=st+1&&xt===St&&nt(X.start+X.count-1,y.width,4)===xt?I.count=Math.max(I.count,X.start+X.count-I.start):(++ft,dt[ft]=X)}dt.length=ft+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Et=0,I=dt.length;Et<I;Et++){let X=dt[Et],st=Math.floor(X.start/4),xt=Math.ceil(X.count/4),St=st%y.width,bt=Math.floor(st/y.width),kt=xt,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(n.TEXTURE_2D,0,St,bt,kt,ut,H,tt,y.data)}T.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt)}}function zt(T,y,H){let tt=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(tt=n.TEXTURE_3D);let Q=Pt(T,y),dt=y.source;e.bindTexture(tt,T.__webglTexture,n.TEXTURE0+H);let ft=i.get(dt);if(dt.version!==ft.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ut=re.getPrimaries(re.workingColorSpace),Kt=y.colorSpace===un?null:re.getPrimaries(y.colorSpace),Ft=y.colorSpace===un||ut===Kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let $=_(y.image,!1,s.maxTextureSize);$=mt(y,$);let gt=r.convert(y.format,y.colorSpace),Et=r.convert(y.type),I=S(y.internalFormat,gt,Et,y.normalized,y.colorSpace,y.isVideoTexture);ht(tt,y);let X,st=y.mipmaps,xt=y.isVideoTexture!==!0,St=ft.__version===void 0||Q===!0,bt=dt.dataReady,kt=M(y,$);if(y.isDepthTexture)I=m(y.format===Ji,y.type),St&&(xt?e.texStorage2D(n.TEXTURE_2D,1,I,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,I,$.width,$.height,0,gt,Et,null));else if(y.isDataTexture)if(st.length>0){xt&&St&&e.texStorage2D(n.TEXTURE_2D,kt,I,st[0].width,st[0].height);for(let ut=0,Kt=st.length;ut<Kt;ut++)X=st[ut],xt?bt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,X.width,X.height,gt,Et,X.data):e.texImage2D(n.TEXTURE_2D,ut,I,X.width,X.height,0,gt,Et,X.data);y.generateMipmaps=!1}else xt?(St&&e.texStorage2D(n.TEXTURE_2D,kt,I,$.width,$.height),bt&&qt(y,$,gt,Et)):e.texImage2D(n.TEXTURE_2D,0,I,$.width,$.height,0,gt,Et,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){xt&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,I,st[0].width,st[0].height,$.depth);for(let ut=0,Kt=st.length;ut<Kt;ut++)if(X=st[ut],y.format!==pi)if(gt!==null)if(xt){if(bt)if(y.layerUpdates.size>0){let Ft=dc(X.width,X.height,y.format,y.type);for(let wt of y.layerUpdates){let Qt=X.data.subarray(wt*Ft/X.data.BYTES_PER_ELEMENT,(wt+1)*Ft/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,wt,X.width,X.height,1,gt,Qt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,X.width,X.height,$.depth,gt,X.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,I,X.width,X.height,$.depth,0,X.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,X.width,X.height,$.depth,gt,Et,X.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,I,X.width,X.height,$.depth,0,gt,Et,X.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{xt&&St&&e.texStorage2D(n.TEXTURE_2D,kt,I,st[0].width,st[0].height);for(let ut=0,Kt=st.length;ut<Kt;ut++)X=st[ut],y.format!==pi?gt!==null?xt?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,X.width,X.height,gt,X.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,I,X.width,X.height,0,X.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?bt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,X.width,X.height,gt,Et,X.data):e.texImage2D(n.TEXTURE_2D,ut,I,X.width,X.height,0,gt,Et,X.data)}else if(y.isDataArrayTexture)if(xt){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,I,$.width,$.height,$.depth),bt)if(y.layerUpdates.size>0){let ut=dc($.width,$.height,y.format,y.type);for(let Kt of y.layerUpdates){let Ft=$.data.subarray(Kt*ut/$.data.BYTES_PER_ELEMENT,(Kt+1)*ut/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Kt,$.width,$.height,1,gt,Et,Ft)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,gt,Et,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,$.width,$.height,$.depth,0,gt,Et,$.data);else if(y.isData3DTexture)xt?(St&&e.texStorage3D(n.TEXTURE_3D,kt,I,$.width,$.height,$.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,gt,Et,$.data)):e.texImage3D(n.TEXTURE_3D,0,I,$.width,$.height,$.depth,0,gt,Et,$.data);else if(y.isFramebufferTexture){if(St)if(xt)e.texStorage2D(n.TEXTURE_2D,kt,I,$.width,$.height);else{let ut=$.width,Kt=$.height;for(let Ft=0;Ft<kt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,I,ut,Kt,0,gt,Et,null),ut>>=1,Kt>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ut=n.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ut){ut.appendChild($),d.add(y),ut.onpaint=Qt=>{let Ne=Qt.changedElements;for(let Ei of d)Ne.includes(Ei.image)&&(Ei.needsUpdate=!0)},ut.requestPaint();return}let Kt;try{Kt=ut.getElementImageDefaultSize($)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;ut.requestPaint();return}let Ft=Math.ceil(Kt.width),wt=Math.ceil(Kt.height);if(Ft===0||wt===0)return;(St||T.__width!==Ft||T.__height!==wt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ft,wt,0,n.RGBA,n.UNSIGNED_BYTE,null),T.__width=Ft,T.__height=wt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Ft,height:wt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(xt&&St){let ut=_t(st[0]);e.texStorage2D(n.TEXTURE_2D,kt,I,ut.width,ut.height)}for(let ut=0,Kt=st.length;ut<Kt;ut++)X=st[ut],xt?bt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,gt,Et,X):e.texImage2D(n.TEXTURE_2D,ut,I,gt,Et,X);y.generateMipmaps=!1}else if(xt){if(St){let ut=_t($);e.texStorage2D(n.TEXTURE_2D,kt,I,ut.width,ut.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Et,$)}else e.texImage2D(n.TEXTURE_2D,0,I,gt,Et,$);A(y)&&y.mipmapsAutoUpdate===!0&&w(tt),ft.__version=dt.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function he(T,y,H){if(y.image.length!==6)return;let tt=Pt(T,y),Q=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+H);let dt=i.get(Q);if(Q.version!==dt.__version||tt===!0){e.activeTexture(n.TEXTURE0+H);let ft=re.getPrimaries(re.workingColorSpace),J=y.colorSpace===un?null:re.getPrimaries(y.colorSpace),$=y.colorSpace===un||ft===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let gt=y.isCompressedTexture||y.image[0].isCompressedTexture,Et=y.image[0]&&y.image[0].isDataTexture,I=[];for(let wt=0;wt<6;wt++)!gt&&!Et?I[wt]=_(y.image[wt],!0,s.maxCubemapSize):I[wt]=Et?y.image[wt].image:y.image[wt],I[wt]=mt(y,I[wt]);let X=I[0],st=r.convert(y.format,y.colorSpace),xt=r.convert(y.type),St=S(y.internalFormat,st,xt,y.normalized,y.colorSpace),bt=y.isVideoTexture!==!0,kt=dt.__version===void 0||tt===!0,ut=Q.dataReady,Kt=M(y,X);ht(n.TEXTURE_CUBE_MAP,y);let Ft;if(y.isDepthTexture){if(St=m(y.format===Ji,y.type),kt)if(bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,X.width,X.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,X.width,X.height,0,st,xt,null)}else if(gt){bt&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,St,X.width,X.height);for(let wt=0;wt<6;wt++){Ft=I[wt].mipmaps;for(let Qt=0;Qt<Ft.length;Qt++){let Ne=Ft[Qt];y.format!==pi?st!==null?bt?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt,0,0,Ne.width,Ne.height,st,Ne.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt,St,Ne.width,Ne.height,0,Ne.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt,0,0,Ne.width,Ne.height,st,xt,Ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt,St,Ne.width,Ne.height,0,st,xt,Ne.data)}}}else{if(Ft=y.mipmaps,bt&&kt){Ft.length>0&&Kt++;let wt=_t(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,St,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Et){bt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,I[wt].width,I[wt].height,st,xt,I[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,I[wt].width,I[wt].height,0,st,xt,I[wt].data);for(let Qt=0;Qt<Ft.length;Qt++){let Ei=Ft[Qt].image[wt].image;bt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt+1,0,0,Ei.width,Ei.height,st,xt,Ei.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt+1,St,Ei.width,Ei.height,0,st,xt,Ei.data)}}else{bt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,st,xt,I[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,st,xt,I[wt]);for(let Qt=0;Qt<Ft.length;Qt++){let Ne=Ft[Qt];bt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt+1,0,0,st,xt,Ne.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt+1,St,st,xt,Ne.image[wt])}}}A(y)&&y.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),dt.__version=Q.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Ut(T,y,H,tt,Q,dt){let ft=r.convert(H.format,H.colorSpace),J=r.convert(H.type),$=S(H.internalFormat,ft,J,H.normalized,H.colorSpace),gt=i.get(y),Et=i.get(H);if(Et.__renderTarget=y,!gt.__hasExternalTextures){let I=Math.max(1,y.width>>dt),X=Math.max(1,y.height>>dt);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,dt,$,I,X,y.depth,0,ft,J,null):e.texImage2D(Q,dt,$,I,X,0,ft,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),it(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,Q,Et.__webglTexture,0,rt(y)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,Q,Et.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(T,y,H){if(n.bindRenderbuffer(n.RENDERBUFFER,T),y.depthBuffer){let tt=y.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,dt=m(y.stencilBuffer,Q),ft=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;it(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(y),dt,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(y),dt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,dt,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,T)}else{let tt=y.textures;for(let Q=0;Q<tt.length;Q++){let dt=tt[Q],ft=r.convert(dt.format,dt.colorSpace),J=r.convert(dt.type),$=S(dt.internalFormat,ft,J,dt.normalized,dt.colorSpace);it(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(y),$,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(y),$,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,$,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function j(T,y,H){let tt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(y.depthTexture);Q.__renderTarget=y;let dt=tt?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||dt.width!==y.width||dt.height!==y.height)&&(dt.width=y.width,dt.height=y.height,y.depthTexture.needsUpdate=!0),tt?ct(y.depthTexture,0):lt(y.depthTexture,0);let ft=Q.__webglTexture,J=rt(y),$=tt?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,gt=y.depthTexture.format===Ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===qi)it(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,$,ft,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,gt,$,ft,0);else if(y.depthTexture.format===Ji)it(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,$,ft,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,gt,$,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(T){let y=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let tt=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),tt){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=tt}if(T.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let tt=0;tt<6;tt++)j(y.__webglFramebuffer[tt],T,tt);else T.texture.mipmaps.length>0?j(y.__webglFramebuffer[0],T,0):j(y.__webglFramebuffer,T,0);else if(H){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=n.createRenderbuffer(),Jt(y.__webglDepthbuffer[tt],T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=y.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,dt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Jt(y.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(T,y,H){let tt=i.get(T);y!==void 0&&Ut(tt.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Te(T)}function Yt(T){let y=T.texture,H=i.get(T),tt=i.get(y);T.addEventListener("dispose",V),P(T);let Q=T.textures,dt=T.isWebGLCubeRenderTarget===!0,ft=Q.length>1;if(ft||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=y.version,a.memory.textures++),dt){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let $=0;$<y.mipmaps.length;$++)H.__webglFramebuffer[J][$]=n.createFramebuffer()}else H.__webglFramebuffer[J]=n.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)H.__webglFramebuffer[J]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ft)for(let J=0,$=Q.length;J<$;J++){let gt=i.get(Q[J]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&it(T)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let $=Q[J];H.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let gt=r.convert($.format,$.colorSpace),Et=r.convert($.type),I=S($.internalFormat,gt,Et,$.normalized,$.colorSpace,T.isXRRenderTarget===!0),X=rt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,I,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,H.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Jt(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),ht(n.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Ut(H.__webglFramebuffer[J][$],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else Ut(H.__webglFramebuffer[J],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);A(y)?w(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let J=0,$=Q.length;J<$;J++){let gt=Q[J],Et=i.get(gt),I=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Et.__webglTexture),ht(I,gt),Ut(H.__webglFramebuffer,T,gt,n.COLOR_ATTACHMENT0+J,I,0),A(gt)&&w(I)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,tt.__webglTexture),ht(J,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Ut(H.__webglFramebuffer[$],T,y,n.COLOR_ATTACHMENT0,J,$);else Ut(H.__webglFramebuffer,T,y,n.COLOR_ATTACHMENT0,J,0);A(y)?w(J):y.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Te(T)}function F(T){let y=T.textures;for(let H=0,tt=y.length;H<tt;H++){let Q=y[H];if(A(Q)&&Q.mipmapsAutoUpdate===!0){let dt=E(T),ft=i.get(Q).__webglTexture;e.bindTexture(dt,ft),w(dt),e.unbindTexture()}}}let de=[];function et(T){if(T.samples>0){if(it(T)===!1){let y=T.textures,H=T.width,tt=T.height,Q=n.COLOR_BUFFER_BIT,dt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=i.get(T),J=y.length>1;if(J)for(let gt=0;gt<y.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let gt=0;gt<y.length;gt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ft.__webglColorRenderbuffer[gt]);let Et=i.get(y[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Et,0)}n.blitFramebuffer(0,0,H,tt,0,0,H,tt,Q,n.NEAREST),c===!0&&(de.length=0,de.push(n.COLOR_ATTACHMENT0+gt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&de.push(dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let gt=0;gt<y.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,ft.__webglColorRenderbuffer[gt]);let Et=i.get(y[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,Et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function rt(T){return Math.min(s.maxSamples,T.samples)}function it(T){let y=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Nt(T){let y=a.render.frame;u.get(T)!==y&&(u.set(T,y),T.update())}function mt(T,y){let H=T.colorSpace,tt=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==Bs&&H!==un&&(re.getTransfer(H)===ge?(tt!==pi||Q!==oi)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",H)),y}function _t(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Ct,this.resetTextureUnits=Z,this.getTextureUnits=at,this.setTextureUnits=pt,this.setTexture2D=lt,this.setTexture2DArray=ot,this.setTexture3D=vt,this.setTextureCube=ct,this.rebindTextures=xe,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=it,this.dispose=N}function nx(n,t){function e(i,s=un){let r,a=re.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===Ba)return n.UNSIGNED_SHORT_4_4_4_4;if(i===za)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$l)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ql)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jl)return n.BYTE;if(i===Kl)return n.SHORT;if(i===Ss)return n.UNSIGNED_SHORT;if(i===Oa)return n.INT;if(i===Ni)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===Di)return n.HALF_FLOAT;if(i===jl)return n.ALPHA;if(i===tc)return n.RGB;if(i===pi)return n.RGBA;if(i===qi)return n.DEPTH_COMPONENT;if(i===Ji)return n.DEPTH_STENCIL;if(i===ec)return n.RED;if(i===ka)return n.RED_INTEGER;if(i===En)return n.RG;if(i===Ha)return n.RG_INTEGER;if(i===Va)return n.RGBA_INTEGER;if(i===dr||i===fr||i===pr||i===mr)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ga||i===Wa||i===qa||i===Xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ya||i===Za||i===Ja||i===Ka||i===$a||i===gr||i===Qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ya||i===Za)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ja)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ka)return r.COMPRESSED_R11_EAC;if(i===$a)return r.COMPRESSED_SIGNED_R11_EAC;if(i===gr)return r.COMPRESSED_RG11_EAC;if(i===Qa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ja||i===to||i===eo||i===io||i===no||i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===ho||i===uo||i===fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ja)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===to)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===io)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===no)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===so)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ro)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ao)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===co)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ho)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===po||i===mo||i===go)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===po)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xo||i===vo||i===xr||i===_o)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===xo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rx=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new $s(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ai({vertexShader:sx,fragmentShader:rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rc=class extends Xi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,v=null,x=typeof XRWebGLBinding<"u",g=new Tc,h={},_=e.getContextAttributes(),A=null,w=null,E=[],S=[],m=new Wt,M=null,P=null,R=new Je;R.viewport=new $t;let L=new Je;L.viewport=new $t;let V=[R,L],C=new Na,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let lt=E[G];return lt===void 0&&(lt=new fs,E[G]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(G){let lt=E[G];return lt===void 0&&(lt=new fs,E[G]=lt),lt.getGripSpace()},this.getHand=function(G){let lt=E[G];return lt===void 0&&(lt=new fs,E[G]=lt),lt.getHandSpace()};function z(G){let lt=S.indexOf(G.inputSource);if(lt===-1)return;let ot=E[lt];ot!==void 0&&(ot.update(G.inputSource,G.frame,l||a),ot.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let G=0;G<E.length;G++){let lt=S[G];lt!==null&&(S[G]=null,E[G].disconnect(lt))}U=null,N=null,g.reset();for(let G in h)delete h[G];if(t.setRenderTarget(A),p=null,f=null,d=null,s=null,w=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(m.width,m.height,!1),P!==null){let G=P.camera;G.fov=P.fov,G.zoom=P.zoom,G.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,vt=null,ct=null;_.depth&&(ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=_.stencil?Ji:qi,vt=_.stencil?Gn:Ni);let Rt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new ei(f.textureWidth,f.textureHeight,{format:pi,type:oi,depthTexture:new on(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ot={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new ei(p.framebufferWidth,p.framebufferHeight,{format:pi,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(G){for(let lt=0;lt<G.removed.length;lt++){let ot=G.removed[lt],vt=S.indexOf(ot);vt>=0&&(S[vt]=null,E[vt].disconnect(ot))}for(let lt=0;lt<G.added.length;lt++){let ot=G.added[lt],vt=S.indexOf(ot);if(vt===-1){for(let Rt=0;Rt<E.length;Rt++)if(Rt>=S.length){S.push(ot),vt=Rt;break}else if(S[Rt]===null){S[Rt]=ot,vt=Rt;break}if(vt===-1)break}let ct=E[vt];ct&&ct.connect(ot)}}function k(G,lt){lt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(lt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let lt=G.near,ot=G.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),C.near=L.near=R.near=lt,C.far=L.far=R.far=ot,(U!==C.near||N!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),U=C.near,N=C.far),C.layers.mask=G.layers.mask|6,R.layers.mask=C.layers.mask&-5,L.layers.mask=C.layers.mask&-3;let vt=G.parent,ct=C.cameras;k(C,vt);for(let Rt=0;Rt<ct.length;Rt++)k(ct[Rt],vt);C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&G.isPerspectiveCamera&&(P={camera:G,fov:G.fov,zoom:G.zoom}),Z(G,C,vt)};function Z(G,lt,ot){ot===null?G.matrix.copy(lt.matrixWorld):(G.matrix.copy(ot.matrixWorld),G.matrix.invert(),G.matrix.multiply(lt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(lt.projectionMatrix),G.projectionMatrixInverse.copy(lt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=da*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(G){return h[G]};let at=null;function pt(G,lt){if(u=lt.getViewerPose(l||a),v=lt,u!==null){let ot=u.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let vt=!1;ot.length!==C.cameras.length&&(C.cameras.length=0,vt=!0);for(let Ot=0;Ot<ot.length;Ot++){let ht=ot[Ot],Pt=null;if(p!==null)Pt=p.getViewport(ht);else{let qt=d.getViewSubImage(f,ht);Pt=qt.viewport,Ot===0&&(t.setRenderTargetTextures(w,qt.colorTexture,qt.depthStencilTexture),t.setRenderTarget(w))}let nt=V[Ot];nt===void 0&&(nt=new Je,nt.layers.enable(Ot),nt.viewport=new $t,V[Ot]=nt),nt.matrix.fromArray(ht.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ht.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),Ot===0&&(C.matrix.copy(nt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),vt===!0&&C.cameras.push(nt)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Ot=d.getDepthInformation(ot[0]);Ot&&Ot.isValid&&Ot.texture&&g.init(Ot,s.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Ot=0;Ot<ot.length;Ot++){let ht=ot[Ot].camera;if(ht){let Pt=h[ht];Pt||(Pt=new $s,h[ht]=Pt);let nt=d.getCameraImage(ht);Pt.sourceTexture=nt}}}}for(let ot=0;ot<E.length;ot++){let vt=S[ot],ct=E[ot];vt!==null&&ct!==void 0&&ct.update(vt,lt,l||a)}at&&at(G,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),v=null}let Ct=new Vu;Ct.setAnimationLoop(pt),this.setAnimationLoop=function(G){at=G},this.dispose=function(){}}},ax=new fe,Qu=new Xt;Qu.set(-1,0,0,0,1,0,0,0,1);function ox(n,t){function e(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,cc(n)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,_,A,w){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(g,h):h.isMeshLambertMaterial?(r(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(g,h),d(g,h)):h.isMeshPhongMaterial?(r(g,h),u(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(g,h),f(g,h),h.isMeshPhysicalMaterial&&p(g,h,w)):h.isMeshMatcapMaterial?(r(g,h),v(g,h)):h.isMeshDepthMaterial?r(g,h):h.isMeshDistanceMaterial?(r(g,h),x(g,h)):h.isMeshNormalMaterial?r(g,h):h.isLineBasicMaterial?(a(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?c(g,h,_,A):h.isSpriteMaterial?l(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,e(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,e(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,e(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Ie&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,e(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Ie&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,e(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,e(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let _=t.get(h),A=_.envMap,w=_.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(ax.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qu),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,g.aoMapTransform))}function a(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,e(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function c(g,h,_,A){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*_,g.scale.value=A*.5,h.map&&(g.map.value=h.map,e(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,e(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function l(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,e(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,e(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function d(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function f(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,_){g.ior.value=h.ior,h.diffuseRoughness>0&&(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ie&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,h){h.matcap&&(g.matcap.value=h.matcap)}function x(g,h){let _=t.get(h).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lx(n,t,e,i){let s={},r={};function a(_,A){let w=A.program;i.uniformBlockBinding(_,w,s[_.id])}function o(_,A){let w=s[_.id];w===void 0&&(v(_),w=c(_),s[_.id]=w,_.addEventListener("dispose",g));let E=A.program;i.updateUBOMapping(_,E);let S=t.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function c(_){let A=n.createBuffer(),w=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function l(_){let A=s[_.id],w=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let S=0,m=w.length;S<m;S++){let M=w[S];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)u(M[P],S,P,E);else u(M,S,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,A,w,E){if(f(_,A,w,E)===!0){let S=_.__offset,m=_.value;if(Array.isArray(m)){let M=0;for(let P=0;P<m.length;P++){let R=m[P],L=x(R,!0);d(R,_.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function d(_,A,w){typeof _=="number"||typeof _=="boolean"?A[w]=_:_.isMatrix3?(A[w]=_.elements[0],A[w+1]=_.elements[1],A[w+2]=_.elements[2],A[w+3]=0,A[w+4]=_.elements[3],A[w+5]=_.elements[4],A[w+6]=_.elements[5],A[w+7]=0,A[w+8]=_.elements[6],A[w+9]=_.elements[7],A[w+10]=_.elements[8],A[w+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-w),w):_.toArray(A,w)}function f(_,A,w,E){let S=_.value,m=A+"_"+w;if(Array.isArray(S)){E[m]===void 0&&(E[m]=[]);let M=E[m],P=!1;for(let R=0;R<S.length;R++)p(S[R],M,R)===!0&&(P=!0);return P}return p(S,E,m)}function p(_,A,w){if(A[w]===void 0)return typeof _=="number"||typeof _=="boolean"?A[w]=_:ArrayBuffer.isView(_)?A[w]=_.slice():A[w]=_.clone(),!0;{let E=A[w];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return A[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function v(_){let A=_.uniforms,w=0,E=16;for(let m=0,M=A.length;m<M;m++){let P=Array.isArray(A[m])?A[m]:[A[m]];for(let R=0,L=P.length;R<L;R++){let V=P[R],C=Array.isArray(V.value)?V.value:[V.value],U=Array.isArray(A[m])||Array.isArray(V.value),N=w;for(let O=0,W=C.length;O<W;O++){let k=C[O],Z=x(k,U),at=w%E,pt=at%Z.boundary,Ct=at+pt;w+=pt,Ct!==0&&E-Ct<Z.storage&&(w+=E-Ct),O===0&&(N=w),w+=Z.storage}let z=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new z((w-N)/Float32Array.BYTES_PER_ELEMENT),V.__offset=N}}let S=w%E;return S>0&&(w+=E-S),_.__size=w,_.__cache={},this}function x(_,A){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(_){let A=_.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function h(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:h}}var cx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function hx(){return Ki===null&&(Ki=new ms(cx,16,16,En,Di),Ki.name="DFG_LUT",Ki.minFilter=Oe,Ki.magFilter=Oe,Ki.wrapS=Gi,Ki.wrapT=Gi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var To=class{constructor(t={}){let{canvas:e=fu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=oi}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let x=p,g=new Set([Va,Ha,ka]),h=new Set([oi,Ni,Ss,Gn,Ba,za]),_=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,m=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,V=null,C=null,U=null,N=null;this._outputColorSpace=ui;let z=0,O=0,W=null,k=-1,Z=null,at=new $t,pt=new $t,Ct=null,G=new jt(0),lt=0,ot=e.width,vt=e.height,ct=1,Rt=null,Zt=null,Ot=new $t(0,0,ot,vt),ht=new $t(0,0,ot,vt),Pt=!1,nt=new yn,qt=new ga,zt=!1,he=!1,Ut=new fe,Jt=new D,j=new $t,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Yt(){return W===null?ct:1}let F=i;function de(b,B){return e.getContext(b,B)}let et,rt,it,Nt,mt,_t,T,y,H,tt,Q,dt,ft,J,$,gt,Et,I,X,st,xt,St,bt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",wt,!1),F===null){let B="webgl2";if(F=de(B,b),F===null)throw de(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(b){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Ht("WebGLRenderer: "+b.message),b}function kt(){et=new M0(F),et.init(),xt=new nx(F,et),rt=new h0(F,et,t,xt),it=new ex(F,et),rt.reversedDepthBuffer&&f&&it.buffers.depth.setReversed(!0),C=F.createFramebuffer(),U=F.createFramebuffer(),N=F.createFramebuffer(),Nt=new w0(F),mt=new Hg,_t=new ix(F,et,it,mt,rt,xt,Nt),T=new y0(R),y=new bf(F),St=new l0(F,y),H=new S0(F,y,Nt,St),tt=new E0(F,H,y,St,Nt),I=new A0(F,rt,_t),$=new u0(mt),Q=new kg(R,T,et,rt,St,$),dt=new ox(R,mt),ft=new Gg,J=new Jg(et),Et=new o0(R,T,it,tt,v,c),gt=new tx(R,tt,rt),bt=new lx(F,Nt,rt,it),X=new c0(F,et,Nt),st=new b0(F,et,Nt),Nt.programs=Q.programs,R.capabilities=rt,R.extensions=et,R.properties=mt,R.renderLists=ft,R.shadowMap=gt,R.state=it,R.info=Nt}x!==oi&&(P=new R0(x,e.width,e.height,o,s,r));let ut=new Rc(R,F);this.xr=ut,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=et.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=et.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(b){b===void 0||b===ct||(ct=b,this.setSize(ot,vt,!1))},this.getSize=function(b){return b.set(ot,vt)},this.setSize=function(b,B,K=!0){if(ut.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=b,vt=B,e.width=Math.floor(b*ct),e.height=Math.floor(B*ct),K===!0&&(e.style.width=b+"px",e.style.height=B+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(ot*ct,vt*ct).floor()},this.setDrawingBufferSize=function(b,B,K){ot=b,vt=B,ct=K,e.width=Math.floor(b*K),e.height=Math.floor(B*K),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,B)},this.setEffects=function(b){if(x===oi){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let B=0;B<b.length;B++)if(b[B].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(at)},this.getViewport=function(b){return b.copy(Ot)},this.setViewport=function(b,B,K,q){b.isVector4?Ot.set(b.x,b.y,b.z,b.w):Ot.set(b,B,K,q),it.viewport(at.copy(Ot).multiplyScalar(Yt()).round())},this.getScissor=function(b){return b.copy(ht)},this.setScissor=function(b,B,K,q){b.isVector4?ht.set(b.x,b.y,b.z,b.w):ht.set(b,B,K,q),it.scissor(pt.copy(ht).multiplyScalar(Yt()).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(b){it.setScissorTest(Pt=b)},this.setOpaqueSort=function(b){Rt=b},this.setTransparentSort=function(b){Zt=b},this.getClearColor=function(b){return b.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,K=!0){let q=0;if(b){let Y=!1;if(W!==null){let yt=W.texture.format;Y=g.has(yt)}if(Y){let yt=W.texture.type,It=h.has(yt),Mt=Et.getClearColor(),Tt=Et.getClearAlpha(),Bt=Mt.r,Gt=Mt.g,se=Mt.b;It?(_[0]=Bt,_[1]=Gt,_[2]=se,_[3]=Tt,F.clearBufferuiv(F.COLOR,0,_)):(A[0]=Bt,A[1]=Gt,A[2]=se,A[3]=Tt,F.clearBufferiv(F.COLOR,0,A))}else q|=F.COLOR_BUFFER_BIT}B&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),V=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),P!==null&&P.dispose(),Et.dispose(),ft.dispose(),J.dispose(),_t.dispose(),mt.dispose(),T.dispose(),tt.dispose(),H.dispose(),St.dispose(),bt.dispose(),Q.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Kc),ut.removeEventListener("sessionend",$c),Rn.stop()};function Kt(b){b.preventDefault(),ac("WebGLRenderer: Context Lost."),L=!0}function Ft(){ac("WebGLRenderer: Context Restored."),L=!1;let b=Nt.autoReset,B=gt.enabled,K=gt.autoUpdate,q=gt.needsUpdate,Y=gt.type;kt(),Nt.autoReset=b,gt.enabled=B,gt.autoUpdate=K,gt.needsUpdate=q,gt.type=Y}function wt(b){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Qt(b){let B=b.target;B.removeEventListener("dispose",Qt),Ne(B)}function Ne(b){Ei(b),mt.remove(b)}function Ei(b){let B=mt.get(b).programs;B!==void 0&&(B.forEach(function(K){Q.releaseProgram(K)}),(b.isShaderMaterial||b.isNodeMaterial)&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,K,q,Y,yt){B===null&&(B=Te);let It=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Mt=Nd(b,B,K,q,Y);it.setMaterial(q,It);let Tt=K.index,Bt=1;if(q.wireframe===!0){if(Tt=H.getWireframeAttribute(K),Tt===void 0)return;Bt=2}let Gt=K.drawRange,se=K.attributes.position,Dt=Gt.start*Bt,ee=(Gt.start+Gt.count)*Bt;yt!==null&&(Dt=Math.max(Dt,yt.start*Bt),ee=Math.min(ee,(yt.start+yt.count)*Bt)),Tt!==null?(Dt=Math.max(Dt,0),ee=Math.min(ee,Tt.count)):se!=null&&(Dt=Math.max(Dt,0),ee=Math.min(ee,se.count));let Ce=ee-Dt;if(Ce<0||Ce===1/0)return;St.setup(Y,q,Mt,K,Tt);let Me,_e=X;if(Tt!==null&&(Me=y.get(Tt),_e=st,_e.setIndex(Me)),Y.isMesh)q.wireframe===!0?(it.setLineWidth(q.wireframeLinewidth*Yt()),_e.setMode(F.LINES)):_e.setMode(F.TRIANGLES);else if(Y.isLine){let qe=q.linewidth;qe===void 0&&(qe=1),it.setLineWidth(qe*Yt()),Y.isLineSegments?_e.setMode(F.LINES):Y.isLineLoop?_e.setMode(F.LINE_LOOP):_e.setMode(F.LINE_STRIP)}else Y.isPoints?_e.setMode(F.POINTS):Y.isSprite&&_e.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(et.get("WEBGL_multi_draw"))_e.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let qe=Y._multiDrawStarts,Lt=Y._multiDrawCounts,je=Y._multiDrawCount,pe=Tt?y.get(Tt).bytesPerElement:1,Cn=mt.get(q).currentProgram.getUniforms();for(let Xe=0;Xe<je;Xe++)Cn.setValue(F,"_gl_DrawID",Xe),_e.render(qe[Xe]/pe,Lt[Xe])}else if(Y.isInstancedMesh)_e.renderInstances(Dt,Ce,Y.count);else if(K.isInstancedBufferGeometry){let qe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Lt=Math.min(K.instanceCount,qe);_e.renderInstances(Dt,Ce,Lt)}else _e.render(Dt,Ce)};function Jc(b,B,K,q){V!==null&&b.isNodeMaterial&&V.setObject(q,b),zt===!0&&$.setState(b,K,!1),b.transparent===!0&&b.side===ve&&b.forceSinglePass===!1?(b.side=Ie,b.needsUpdate=!0,Ls(b,B,q),b.side=yi,b.needsUpdate=!0,Ls(b,B,q),b.side=ve):Ls(b,B,q)}this.compile=function(b,B,K=null){K===null&&(K=b),V!==null&&V.renderStart(b,B,K),S=J.get(K),S.init(B),M.push(S),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),b!==K&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),he=this.localClippingEnabled,zt=$.init(this.clippingPlanes,he),zt===!0&&$.setGlobalState(this.clippingPlanes,B),V!==null&&gt.render(S.state.shadowsArray,K,B);let q=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let yt=Y.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){let Mt=yt[It];Jc(Mt,K,B,Y),q.add(Mt)}else Jc(yt,K,B,Y),q.add(yt)}),S=M.pop(),V!==null&&V.renderEnd(),q},this.compileAsync=function(b,B,K=null){let q=this.compile(b,B,K);return new Promise(Y=>{function yt(){if(q.forEach(function(It){let Tt=mt.get(It).currentProgram;(Tt===void 0||Tt.isReady())&&q.delete(It)}),q.size===0){Y(b);return}setTimeout(yt,10)}et.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Ko=null;function Id(b){Ko&&Ko(b)}function Kc(){Rn.stop()}function $c(){Rn.start()}let Rn=new Vu;Rn.setAnimationLoop(Id),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(b){Ko=b,ut.setAnimationLoop(b),b===null?Rn.stop():Rn.start()},ut.addEventListener("sessionstart",Kc),ut.addEventListener("sessionend",$c),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;V!==null&&V.renderStart(b,B);let K=ut.enabled===!0&&ut.isPresenting===!0,q=P!==null&&(W===null||K)&&P.begin(R,W);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(B),B=ut.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,B,W),S=J.get(b,M.length),S.init(B),S.state.textureUnits=_t.getTextureUnits(),M.push(S),Ut.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?qt.setFromArrayCamera(B):nt.setFromProjectionMatrix(Ut,vi,B.reversedDepth),he=this.localClippingEnabled,zt=$.init(this.clippingPlanes,he),E=ft.get(b,m.length),E.init(),m.push(E),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let It=R.xr.getDepthSensingMesh();It!==null&&$o(It,B,-1/0,R.sortObjects)}$o(b,B,0,R.sortObjects),E.finish(),V!==null&&V.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(Rt,Zt),xe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,xe&&Et.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),zt===!0&&$.beginShadows();let Y=S.state.shadowsArray;if(gt.render(Y,b,B),zt===!0&&$.endShadows(),(q&&P.hasRenderPass())===!1){let It=E.opaque,Mt=E.transmissive;if(S.setupLights(),B.isArrayCamera){let Tt=B.cameras;if(Mt.length>0)for(let Bt=0,Gt=Tt.length;Bt<Gt;Bt++){let se=Tt[Bt];jc(It,Mt,b,se)}xe&&Et.render(b);for(let Bt=0,Gt=Tt.length;Bt<Gt;Bt++){let se=Tt[Bt];Qc(E,b,se,se.viewport)}}else Mt.length>0&&jc(It,Mt,b,B),xe&&Et.render(b),Qc(E,b,B)}W!==null&&O===0&&(_t.updateMultisampleRenderTarget(W),_t.updateRenderTargetMipmap(W)),q&&P.end(R),b.isScene===!0&&b.onAfterRender(R,b,B),St.resetDefaultState(),k=-1,Z=null,M.pop(),M.length>0?(S=M[M.length-1],_t.setTextureUnits(S.state.textureUnits),zt===!0&&$.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,V!==null&&V.renderEnd()};function $o(b,B,K,q){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){let It=B.isArrayCamera?qt:nt;if(!b.frustumCulled||b.intersectsFrustum(It)){q&&j.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ut);let Mt=tt.update(b),Tt=b.material;Tt.visible&&E.push(b,Mt,Tt,K,j.z,null,B)}}else if(b.isMesh||b.isLine||b.isPoints){let It=B.isArrayCamera?qt:nt;if(!b.frustumCulled||b.intersectsFrustum(It)){let Mt=tt.update(b),Tt=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),j.copy(b.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),j.copy(Mt.boundingSphere.center)),j.applyMatrix4(b.matrixWorld).applyMatrix4(Ut)),Array.isArray(Tt)){let Bt=Mt.groups;for(let Gt=0,se=Bt.length;Gt<se;Gt++){let Dt=Bt[Gt],ee=Tt[Dt.materialIndex];ee&&ee.visible&&E.push(b,Mt,ee,K,j.z,Dt,B)}}else Tt.visible&&E.push(b,Mt,Tt,K,j.z,null,B)}}}let yt=b.children;for(let It=0,Mt=yt.length;It<Mt;It++)$o(yt[It],B,K,q)}function Qc(b,B,K,q){let{opaque:Y,transmissive:yt,transparent:It}=b;S.setupLightsView(K),zt===!0&&$.setGlobalState(R.clippingPlanes,K),q&&it.viewport(at.copy(q)),Y.length>0&&Er(Y,B,K),yt.length>0&&Er(yt,B,K),It.length>0&&Er(It,B,K),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function jc(b,B,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Dt=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new ei(1,1,{generateMipmaps:!0,type:Dt?Di:oi,minFilter:fi,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let yt=S.state.transmissionRenderTarget[q.id],It=q.viewport||at;yt.setSize(It.z*R.transmissionResolutionScale,It.w*R.transmissionResolutionScale);let Mt=R.getRenderTarget(),Tt=R.getActiveCubeFace(),Bt=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(G),lt=R.getClearAlpha(),lt<1&&R.setClearColor(16777215,.5),R.clear(),xe&&Et.render(K);let Gt=R.toneMapping;R.toneMapping=Zi;let se=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),zt===!0&&$.setGlobalState(R.clippingPlanes,q),Er(b,K,q),_t.updateMultisampleRenderTarget(yt),_t.updateRenderTargetMipmap(yt),et.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ee=0,Ce=B.length;ee<Ce;ee++){let Me=B[ee],{object:_e,geometry:qe,material:Lt,group:je}=Me;if(Lt.side===ve&&_e.layers.test(q.layers)){let pe=Lt.side;Lt.side=Ie,Lt.needsUpdate=!0,th(_e,K,q,qe,Lt,je),Lt.side=pe,Lt.needsUpdate=!0,Dt=!0}}Dt===!0&&(_t.updateMultisampleRenderTarget(yt),_t.updateRenderTargetMipmap(yt))}R.setRenderTarget(Mt,Tt,Bt),R.setClearColor(G,lt),se!==void 0&&(q.viewport=se),R.toneMapping=Gt}function Er(b,B,K){let q=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,yt=b.length;Y<yt;Y++){let It=b[Y],{object:Mt,geometry:Tt,group:Bt}=It,Gt=It.material;Gt.allowOverride===!0&&q!==null&&(Gt=q),Mt.layers.test(K.layers)&&th(Mt,B,K,Tt,Gt,Bt)}}function th(b,B,K,q,Y,yt){V!==null&&Y.isNodeMaterial&&V.setObject(b,Y),b.onBeforeRender(R,B,K,q,Y,yt),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(R,B,K,q,b,yt),Y.transparent===!0&&Y.side===ve&&Y.forceSinglePass===!1?(Y.side=Ie,Y.needsUpdate=!0,R.renderBufferDirect(K,B,q,Y,b,yt),Y.side=yi,Y.needsUpdate=!0,R.renderBufferDirect(K,B,q,Y,b,yt),Y.side=ve):R.renderBufferDirect(K,B,q,Y,b,yt),b.onAfterRender(R,B,K,q,Y,yt)}function eh(b){let B=0;for(let K of b)K.texture!==null&&B++;return B}function Ls(b,B,K){B.isScene!==!0&&(B=Te);let q=mt.get(b),Y=S.state.lights,yt=S.state.shadowsArray,It=Y.state.version,Mt=Q.getParameters(b,Y.state,yt,B,K,S.state.lightProbeGridArray),Tt=Q.getProgramCacheKey(Mt),Bt=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let Gt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=T.get(b.envMap||q.environment,Gt),q.envMapRotation=q.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Bt===void 0&&(b.addEventListener("dispose",Qt),Bt=new Map,q.programs=Bt,q.programVariants=new Map);let se=Bt.get(Tt);if(se!==void 0){if(q.currentProgram===se&&q.lightsStateVersion===It)return nh(b,Mt),se}else Mt.uniforms=Q.getUniforms(b),V!==null&&b.isNodeMaterial&&V.build(b,K,Mt),b.onBeforeCompile(Mt,R),se=Q.acquireProgram(Mt,Tt),Bt.set(Tt,se),q.uniforms=Mt.uniforms;let Dt=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Dt.clippingPlanes=$.uniform),nh(b,Mt),q.needsLights=Ud(b),q.lightsStateVersion=It,q.needsLights&&(Dt.ambientLightColor.value=Y.state.ambient,Dt.sunLights.value=Y.state.sun,Dt.sunLightShadows.value=Y.state.sunShadow,Dt.directionalLights.value=Y.state.directional,Dt.directionalLightShadows.value=Y.state.directionalShadow,Dt.spotLights.value=Y.state.spot,Dt.spotLightShadows.value=Y.state.spotShadow,Dt.rectAreaLights.value=Y.state.rectArea,Dt.ltc_1.value=Y.state.rectAreaLTC1,Dt.ltc_2.value=Y.state.rectAreaLTC2,Dt.pointLights.value=Y.state.point,Dt.pointLightShadows.value=Y.state.pointShadow,Dt.hemisphereLights.value=Y.state.hemi,Dt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Dt.sunShadowCascade.value=Y.state.sunShadowCascade,Dt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Dt.spotLightMatrix.value=Y.state.spotLightMatrix,Dt.spotLightMap.value=Y.state.spotLightMap,Dt.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=eh(S.state.lightProbeGridArray),q.currentProgram=se,q.uniformsList=null,se}function Ld(b,B,K,q,Y){let yt=mt.get(b),It=yt.currentProgram.id+","+q+","+Y,Mt=yt.programVariants.get(It);return Mt===void 0?(Mt=Ls(b,B,K),yt.programVariants.set(It,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=q,yt.toneMapping=Y),Mt}function ih(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=ws.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function nh(b,B){let K=mt.get(b);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function Nd(b,B,K,q,Y){B.isScene!==!0&&(B=Te),_t.resetTextureUnits();let yt=B.fog,It=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,Mt=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:re.workingColorSpace,Tt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Bt=T.get(q.envMap||It,Tt),Gt=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,se=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Dt=!!K.morphAttributes.position,ee=!!K.morphAttributes.normal,Ce=!!K.morphAttributes.color,Me=Zi;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Me=R.toneMapping);let _e=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,qe=_e!==void 0?_e.length:0,Lt=mt.get(q),je=S.state.lights;if(zt===!0&&(he===!0||b!==Z)){let Se=b===Z&&q.id===k;$.setState(q,b,Se)}let pe=!1,Cn=!1;q.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==je.state.version||Y.isBatchedMesh&&Lt.batching===!1||!Y.isBatchedMesh&&Lt.batching===!0||Y.isBatchedMesh&&Lt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Lt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Lt.instancing===!1||!Y.isInstancedMesh&&Lt.instancing===!0||Y.isSkinnedMesh&&Lt.skinning===!1||!Y.isSkinnedMesh&&Lt.skinning===!0||Y.isInstancedMesh&&Lt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Lt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Lt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Lt.instancingMorph===!1&&Y.morphTexture!==null||Lt.envMap!==Bt||q.fog===!0&&Lt.fog!==yt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==$.numPlanes||Lt.numIntersection!==$.numIntersection)||Lt.vertexAlphas!==Gt||Lt.vertexTangents!==se||Lt.morphTargets!==Dt||Lt.morphNormals!==ee||Lt.morphColors!==Ce||Lt.morphTargetsCount!==qe||Lt.numLightProbeGrids!==eh(S.state.lightProbeGridArray)?pe=!0:(Lt.outputColorSpace!==Mt||Lt.toneMapping!==Me)&&(Cn=!0):(pe=!0,Lt.__version=q.version);let Xe=Lt.currentProgram;(pe===!0||Cn===!0)&&(Xe=Cn===!0?Ld(q,B,Y,Mt,Me):Ls(q,B,Y),V&&q.isNodeMaterial&&V.onUpdateProgram(q,Xe,Lt));let Tr=!1,pn=!1,Pn=!1,ue=Xe.getUniforms(),He=Lt.uniforms;if(it.useProgram(Xe.program)&&(Tr=!0,pn=!0,Pn=!0),q.id!==k&&(k=q.id,pn=!0),Tr||Z!==b){it.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ue.setValue(F,"projectionMatrix",b.projectionMatrix),ue.setValue(F,"viewMatrix",b.matrixWorldInverse);let Ue=ue.map.cameraPosition;Ue!==void 0&&Ue.setValue(F,Jt.setFromMatrixPosition(b.matrixWorld)),rt.logarithmicDepthBuffer&&ue.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ue.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),Z!==b&&(Z=b,pn=!0,Pn=!0)}if(Lt.needsLights&&(je.state.sunShadowMap.length>0&&ue.setValue(F,"sunShadowMap",je.state.sunShadowMap,_t),je.state.directionalShadowMap.length>0&&ue.setValue(F,"directionalShadowMap",je.state.directionalShadowMap,_t),je.state.spotShadowMap.length>0&&ue.setValue(F,"spotShadowMap",je.state.spotShadowMap,_t),je.state.pointShadowMap.length>0&&ue.setValue(F,"pointShadowMap",je.state.pointShadowMap,_t)),Y.isSkinnedMesh){ue.setOptional(F,Y,"bindMatrix"),ue.setOptional(F,Y,"bindMatrixInverse");let Se=Y.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),ue.setValue(F,"boneTexture",Se.boneTexture,_t))}Y.isBatchedMesh&&(ue.setOptional(F,Y,"batchingTexture"),ue.setValue(F,"batchingTexture",Y._matricesTexture,_t),ue.setOptional(F,Y,"batchingIdTexture"),ue.setValue(F,"batchingIdTexture",Y._indirectTexture,_t),ue.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ue.setValue(F,"batchingColorTexture",Y._colorsTexture,_t));let Ti=K.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&I.update(Y,K,Xe),(pn||Lt.receiveShadow!==Y.receiveShadow)&&(Lt.receiveShadow=Y.receiveShadow,ue.setValue(F,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(He.envMapIntensity.value=B.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=hx()),pn){if(ue.setValue(F,"toneMappingExposure",R.toneMappingExposure),Lt.needsLights&&Dd(He,Pn),yt&&q.fog===!0&&dt.refreshFogUniforms(He,yt),dt.refreshMaterialUniforms(He,q,ct,vt,S.state.transmissionRenderTarget[b.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Se=w,Ue=0;for(let ki of S.state.lightProbeGridArray)ki.texture!==null&&(Se.textures[Ue]=ki.texture,Se.min[Ue]=ki.boundingBox.min,Se.max[Ue]=ki.boundingBox.max,Se.resolution[Ue]=ki.resolution,Se.intensity[Ue]=ki.intensity,Ue++);for(let ki in Se)Se[ki].length=Ue;He.probesSH.value=Se.textures,He.probesMin.value=Se.min,He.probesMax.value=Se.max,He.probesResolution.value=Se.resolution,He.probesIntensity.value=Se.intensity}ws.upload(F,ih(Lt),He,_t)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ws.upload(F,ih(Lt),He,_t),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ue.setValue(F,"center",Y.center),ue.setValue(F,"modelViewMatrix",Y.modelViewMatrix),ue.setValue(F,"normalMatrix",Y.normalMatrix),ue.setValue(F,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Se=q.uniformsGroups;for(let Ue=0,ki=Se.length;Ue<ki;Ue++){let rh=Se[Ue];bt.update(rh,Xe),bt.bind(rh,Xe)}}return Xe}function Dd(b,B){b.ambientLightColor.needsUpdate=B,b.sunLights.needsUpdate=B,b.sunLightShadows.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function Ud(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(b,B,K){let q=mt.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),mt.get(b.texture).__webglTexture=B,mt.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){let K=mt.get(b);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,K=0){W=b,z=B,O=K;let q=null,Y=!1,yt=!1;if(b){let Mt=mt.get(b);if(Mt.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(F.FRAMEBUFFER,Mt.__webglFramebuffer),at.copy(b.viewport),pt.copy(b.scissor),Ct=b.scissorTest,it.viewport(at),it.scissor(pt),it.setScissorTest(Ct),k=-1;return}else if(Mt.__webglFramebuffer===void 0)_t.setupRenderTarget(b);else if(Mt.__hasExternalTextures)_t.rebindTextures(b,mt.get(b.texture).__webglTexture,mt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Gt=b.depthTexture;if(Mt.__boundDepthTexture!==Gt){if(Gt!==null&&mt.has(Gt)&&(b.width!==Gt.image.width||b.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(b)}}let Tt=b.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(yt=!0);let Bt=mt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?q=Bt[B][K]:q=Bt[B],Y=!0):b.samples>0&&_t.useMultisampledRTT(b)===!1?q=mt.get(b).__webglMultisampledFramebuffer:Array.isArray(Bt)?q=Bt[K]:q=Bt,at.copy(b.viewport),pt.copy(b.scissor),Ct=b.scissorTest}else at.copy(Ot).multiplyScalar(ct).round(),pt.copy(ht).multiplyScalar(ct).round(),Ct=Pt;if(K!==0&&(q=C),it.bindFramebuffer(F.FRAMEBUFFER,q)&&it.drawBuffers(b,q),it.viewport(at),it.scissor(pt),it.setScissorTest(Ct),Y){let Mt=mt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,Mt.__webglTexture,K)}else if(yt){let Mt=B;for(let Tt=0;Tt<b.textures.length;Tt++){let Bt=mt.get(b.textures[Tt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Tt,Bt.__webglTexture,K,Mt)}}else if(b!==null&&K!==0){let Mt=mt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mt.__webglTexture,K)}k=-1};function sh(b){let B=mt.get(b);return(B.__readFormat!==b.format||B.__readType!==b.type)&&(B.__readFormat=b.format,B.__readType=b.type,B.__formatReadable=rt.textureFormatReadable(b.format),B.__typeReadable=rt.textureTypeReadable(b.type)),B}this.readRenderTargetPixels=function(b,B,K,q,Y,yt,It,Mt=0){if(!(b&&b.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Bt=it.getBoundFramebuffer(F.READ_FRAMEBUFFER);it.bindFramebuffer(F.READ_FRAMEBUFFER,Tt);try{let Gt=b.textures[Mt],se=Gt.format,Dt=Gt.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let ee=sh(Gt);if(ee.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-q&&K>=0&&K<=b.height-Y&&F.readPixels(B,K,q,Y,xt.convert(se),xt.convert(Dt),yt)}finally{it.bindFramebuffer(F.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(b,B,K,q,Y,yt,It,Mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(B>=0&&B<=b.width-q&&K>=0&&K<=b.height-Y){let Bt=it.getBoundFramebuffer(F.READ_FRAMEBUFFER);it.bindFramebuffer(F.READ_FRAMEBUFFER,Tt);let Gt=b.textures[Mt],se=Gt.format,Dt=Gt.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let ee=sh(Gt);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ce),F.bufferData(F.PIXEL_PACK_BUFFER,yt.byteLength,F.STREAM_READ),F.readPixels(B,K,q,Y,xt.convert(se),xt.convert(Dt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),it.bindFramebuffer(F.READ_FRAMEBUFFER,Bt);let Me=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await mu(F,Me,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ce),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,yt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ce),F.deleteSync(Me),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,K=0){let q=Math.pow(2,-K),Y=Math.floor(b.image.width*q),yt=Math.floor(b.image.height*q),It=B!==null?B.x:0,Mt=B!==null?B.y:0;_t.setTexture2D(b,0),it.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,It,Mt,Y,yt),it.unbindTexture()},this.copyTextureToTexture=function(b,B,K=null,q=null,Y=0,yt=0){let It,Mt,Tt,Bt,Gt,se,Dt,ee,Ce,Me=b.isCompressedTexture?b.mipmaps[yt]:b.image;if(K!==null)It=K.max.x-K.min.x,Mt=K.max.y-K.min.y,Tt=K.isBox3?K.max.z-K.min.z:1,Bt=K.min.x,Gt=K.min.y,se=K.isBox3?K.min.z:0;else{let ue=Math.pow(2,-Y);It=Math.floor(b.width*ue),Mt=Math.floor(b.height*ue),b.isDataArrayTexture?Tt=Me.depth:b.isData3DTexture?Tt=Math.floor(Me.depth*ue):Tt=1,Bt=0,Gt=0,se=0}q!==null?(Dt=q.x,ee=q.y,Ce=q.z):(Dt=0,ee=0,Ce=0);let _e=xt.convert(B.format),qe=xt.convert(B.type),Lt;B.isData3DTexture?(_t.setTexture3D(B,0),Lt=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(_t.setTexture2DArray(B,0),Lt=F.TEXTURE_2D_ARRAY):(_t.setTexture2D(B,0),Lt=F.TEXTURE_2D),it.activeTexture(F.TEXTURE0),it.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),it.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),it.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let je=it.getParameter(F.UNPACK_ROW_LENGTH),pe=it.getParameter(F.UNPACK_IMAGE_HEIGHT),Cn=it.getParameter(F.UNPACK_SKIP_PIXELS),Xe=it.getParameter(F.UNPACK_SKIP_ROWS),Tr=it.getParameter(F.UNPACK_SKIP_IMAGES);it.pixelStorei(F.UNPACK_ROW_LENGTH,Me.width),it.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Me.height),it.pixelStorei(F.UNPACK_SKIP_PIXELS,Bt),it.pixelStorei(F.UNPACK_SKIP_ROWS,Gt),it.pixelStorei(F.UNPACK_SKIP_IMAGES,se);let pn=b.isDataArrayTexture||b.isData3DTexture,Pn=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let ue=mt.get(b),He=mt.get(B),Ti=mt.get(ue.__renderTarget),Se=mt.get(He.__renderTarget);it.bindFramebuffer(F.READ_FRAMEBUFFER,Ti.__webglFramebuffer),it.bindFramebuffer(F.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ue=0;Ue<Tt;Ue++)pn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mt.get(b).__webglTexture,Y,se+Ue),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mt.get(B).__webglTexture,yt,Ce+Ue)),F.blitFramebuffer(Bt,Gt,Bt+It,Gt+Mt,Dt,ee,Dt+It,ee+Mt,F.DEPTH_BUFFER_BIT,F.NEAREST);it.bindFramebuffer(F.READ_FRAMEBUFFER,null),it.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||mt.has(b)){let ue=mt.get(b),He=mt.get(B);it.bindFramebuffer(F.READ_FRAMEBUFFER,U),it.bindFramebuffer(F.DRAW_FRAMEBUFFER,N);for(let Ti=0;Ti<Tt;Ti++)pn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ue.__webglTexture,Y,se+Ti):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ue.__webglTexture,Y),Pn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.__webglTexture,yt,Ce+Ti):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,He.__webglTexture,yt),Y!==0?F.blitFramebuffer(Bt,Gt,Bt+It,Gt+Mt,Dt,ee,Dt+It,ee+Mt,F.COLOR_BUFFER_BIT,F.NEAREST):Pn?F.copyTexSubImage3D(Lt,yt,Dt,ee,Ce+Ti,Bt,Gt,It,Mt):F.copyTexSubImage2D(Lt,yt,Dt,ee,Bt,Gt,It,Mt);it.bindFramebuffer(F.READ_FRAMEBUFFER,null),it.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Pn?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Lt,yt,Dt,ee,Ce,It,Mt,Tt,_e,qe,Me.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Lt,yt,Dt,ee,Ce,Me.width,Me.height,Tt,_e,Me.data):F.texSubImage3D(Lt,yt,Dt,ee,Ce,It,Mt,Tt,_e,qe,Me):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,yt,Dt,ee,It,Mt,_e,qe,Me.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,yt,Dt,ee,Me.width,Me.height,_e,Me.data):F.texSubImage2D(F.TEXTURE_2D,yt,Dt,ee,It,Mt,_e,qe,Me);it.pixelStorei(F.UNPACK_ROW_LENGTH,je),it.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pe),it.pixelStorei(F.UNPACK_SKIP_PIXELS,Cn),it.pixelStorei(F.UNPACK_SKIP_ROWS,Xe),it.pixelStorei(F.UNPACK_SKIP_IMAGES,Tr),yt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&F.generateMipmap(Lt),it.unbindTexture()},this.initRenderTarget=function(b){mt.get(b).__webglFramebuffer===void 0&&_t.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?_t.setTextureCube(b,0):b.isData3DTexture?_t.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?_t.setTexture2DArray(b,0):_t.setTexture2D(b,0),it.unbindTexture()},this.resetState=function(){z=0,O=0,W=null,it.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var Si=(n,t=0,e=1)=>n<t?t:n>e?e:n,bi=(n,t,e)=>n+(t-n)*e,$e=(n,t,e)=>(e=Si((e-n)/(t-n)),e*e*(3-2*e)),mi=(n,t,e,i)=>bi(n,t,1-Math.exp(-e*i));var ju=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Cc(n,t,e,i,s=.04,r=3){let a=r*2+1,o=new n.BoxGeometry(1,1,1,a,a,a),c=o.attributes.position,l=o.attributes.normal,u=[t/2-s,e/2-s,i/2-s],d=[0,0,0],f=[0,0,0];for(let p=0;p<c.count;p++){let v=0;for(let x=0;x<3;x++){let g=c.getComponent(p,x),h=Math.round((g+.5)*a),_=h<=r?-1:1,A=_<0?h/r-1:(h-r-1)/r;d[x]=Math.tan(A*Math.PI/4),f[x]=_*u[x],v+=d[x]*d[x]}v=Math.sqrt(v)||1,l.setXYZ(p,d[0]/v,d[1]/v,d[2]/v),c.setXYZ(p,f[0]+d[0]/v*s,f[1]+d[1]/v*s,f[2]+d[2]/v*s)}return o}function Po(n,t){let e=0,i=0;for(let f of t)e+=f.g.attributes.position.count,i+=(f.g.index||f.g.attributes.position).count;let s=new Float32Array(e*3),r=new Float32Array(e*3),a=new Float32Array(e*3),o=new(e>65535?Uint32Array:Uint16Array)(i),c=new n.Color,l=0,u=0;for(let{g:f,c:p,m:v}of t){v&&f.applyMatrix4(v);let x=f.attributes.position.count,g=f.attributes.color;if(s.set(f.attributes.position.array,l*3),r.set(f.attributes.normal.array,l*3),g&&p==null)a.set(g.array,l*3);else{c.set(p??16777215);for(let h=0;h<x;h++)c.toArray(a,(l+h)*3)}if(f.index)for(let h=0;h<f.index.count;h++)o[u++]=f.index.array[h]+l;else for(let h=0;h<x;h++)o[u++]=h+l;l+=x,f.dispose()}let d=new n.BufferGeometry;return d.setAttribute("position",new n.BufferAttribute(s,3)),d.setAttribute("normal",new n.BufferAttribute(r,3)),d.setAttribute("color",new n.BufferAttribute(a,3)),d.setIndex(new n.BufferAttribute(o,1)),d}var Ts=(n,t=0,e=0,i=0,s=0,r=0,a=0,o=1,c=o,l=o)=>new n.Matrix4().compose(new n.Vector3(t,e,i),new n.Quaternion().setFromEuler(new n.Euler(s,r,a)),new n.Vector3(o,c,l));var Fi={lime:12123963,limeHi:13959034,limeLo:8376858,green:2077783,greenHi:3530874,deep:752183,ink:463629,pink:16727450,pinkHi:16747716},Lo=.5,Pc=[[.36,1.24,.08,.12],[.6,1.24,.1,.13],[.77,1.15,.13,.14],[.83,1,.15,.14],[.85,.87,.17,.134],[.93,.755,.19,.122],[1.09,.69,.2,.108],[.93,.625,.23,.122],[.85,.51,.29,.134],[.83,.36,.37,.142],[.77,.21,.46,.145],[.62,.135,.55,.14],[.4,.12,.62,.132]],ux=[[.44,.11,.62,.25,.065,.66,.085],[.46,.11,.62,.31,.065,.8,.085],[.52,.1,.62,.47,.065,.86,.082]],Ic=[];for(let n=0;n<Pc.length-1;n++){let t=Pc[n],e=Pc[n+1];Ic.push([t[0],t[1],t[2],e[0]-t[0],e[1]-t[1],e[2]-t[2],t[3],e[3]])}var dx=ux.map(n=>[n[0],n[1],n[2],n[3]-n[0],n[4]-n[1],n[5]-n[2],.07,n[6]]),Rs=(n,t,e)=>{let i=Math.max(e-Math.abs(n-t),0)/e;return Math.min(n,t)-i*i*e*.25};function td(n,t,e,i){t-=n[0],e-=n[1],i-=n[2];let s=Si((t*n[3]+e*n[4]+i*n[5])/(n[3]*n[3]+n[4]*n[4]+n[5]*n[5]));return Math.hypot(t-n[3]*s,e-n[4]*s,i-n[5]*s)-bi(n[6],n[7],s)}function Nc(n,t,e){let s=Math.abs(n)-.8+.46,r=Math.abs(t-.64)-.585+.46,a=Math.abs(e+.04)-.6+.46,o=Math.hypot(Math.max(s,0),Math.max(r,0),Math.max(a,0))+Math.min(Math.max(s,r,a),0)-.46;return Rs(o,Math.hypot(n*.82,t-.42,e-.13)-.53,.25)}var ed=(n,t,e)=>Math.hypot(n-.45,t-1.35,e-.16)-.335;function id(n,t,e){let i=9;for(let s=0;s<Ic.length;s++)i=Rs(i,td(Ic[s],n,t,e),.06);for(let s=0;s<3;s++)i=Rs(i,td(dx[s],n,t,e),.035);return i}var nd=(n,t,e)=>Math.hypot((n-.72)*1.05,t-.37,(e+.3)*.9)-.36;function dn(n,t,e){n=Math.abs(n);let i=Rs(Nc(n,t,e),ed(n,t,e),.1);return i=Rs(i,nd(n,t,e),.07),Rs(i,id(n,t,e),.045)}var Lc=(n,t)=>{let e=1.1;for(let i=0;i<14;i++)e-=Nc(n,t,e)*.95;return e},fx=[[0,.92,.055],[-.24,.78,.036],[.24,.76,.04],[.6,.84,.026],[-.52,.86,.026],[.62,.36,.034],[-.56,.32,.03]];function*px(n,t=.036){let e=Math.ceil(1.28/t),i=e*2+1,s=Math.ceil(1.86/t)+1,r=Math.ceil(1.86/t)+1,a=-.08,o=-.84,c=new Float32Array(i*s*r),l=(C,U,N)=>C+i*(U+s*N);for(let C=0;C<r;C++){let U=o+C*t;for(let N=0;N<s;N++){let z=a+N*t;for(let O=0;O<=e;){let W=dn(O*t,z,U);c[l(e+O,N,C)]=c[l(e-O,N,C)]=W;let k=Math.min(e-O,Math.max(0,Math.floor(Math.abs(W)/t*.8)-2));for(;k>0;k--)O++,c[l(e+O,N,C)]=c[l(e-O,N,C)]=W;O++}}yield}let u=new Int32Array(i*s*r).fill(-1),d=[],f=[];for(let C=0;C<r-1;C++){for(let U=0;U<s-1;U++)for(let N=0;N<i-1;N++){let z=0,O=0,W=0,k=0,Z=0,at=[];for(let vt=0;vt<8;vt++)at[vt]=c[l(N+(vt&1),U+(vt>>1&1),C+(vt>>2))],at[vt]<0&&(z|=1<<vt);if(z===0||z===255)continue;for(let vt=0;vt<8;vt++)for(let ct=1;ct<8;ct<<=1)if(!(vt&ct)){let Rt=vt|ct;if(at[vt]<0==at[Rt]<0)continue;let Zt=at[vt]/(at[vt]-at[Rt]);O++,W+=(vt&1)+(ct===1?Zt:0),k+=(vt>>1&1)+(ct===2?Zt:0),Z+=(vt>>2)+(ct===4?Zt:0)}u[l(N,U,C)]=d.length/3,d.push((N+W/O-e)*t,a+(U+k/O)*t,o+(C+Z/O)*t);let pt=c[l(N,U,C)]<0,Ct=(vt,ct,Rt,Zt)=>{pt?f.push(vt,ct,Rt,vt,Rt,Zt):f.push(vt,Rt,ct,vt,Zt,Rt)},G=i,lt=i*s,ot=l(N,U,C);U&&C&&pt!==c[ot+1]<0&&Ct(u[ot],u[ot-G],u[ot-G-lt],u[ot-lt]),N&&C&&pt!==c[ot+G]<0&&Ct(u[ot],u[ot-lt],u[ot-lt-1],u[ot-1]),N&&U&&pt!==c[ot+lt]<0&&Ct(u[ot],u[ot-1],u[ot-1-G],u[ot-G])}C%3===2&&(yield)}let p=d.length/3,v=new Float32Array(d.length),x=new Float32Array(d.length),g=.012,h=new n.Color(Fi.lime),_=new n.Color(Fi.limeLo),A=new n.Color(Fi.limeHi),w=new n.Color(Fi.green),E=new n.Color(Fi.greenHi),S=new n.Color(Fi.deep),m=new n.Color,M=new n.Color;for(let C=0;C<p;C++){let U=d[C*3],N=d[C*3+1],z=d[C*3+2],O,W,k;for(let G=0;G<2;G++){let lt=dn(U,N,z);O=dn(U+g,N,z)-dn(U-g,N,z),W=dn(U,N+g,z)-dn(U,N-g,z),k=dn(U,N,z+g)-dn(U,N,z-g);let ot=Math.hypot(O,W,k)||1;O/=ot,W/=ot,k/=ot,G||(U-=O*lt,N-=W*lt,z-=k*lt)}d[C*3]=U,d[C*3+1]=N,d[C*3+2]=z,v[C*3]=O,v[C*3+1]=W,v[C*3+2]=k;let Z=Math.abs(U),at=Nc(Z,N,z),pt=Math.min(id(Z,N,z),ed(Z,N,z),nd(Z,N,z)),Ct=Math.max($e(-.012,.016,at-pt),$e(.3,.16,z+Math.max(0,N-1.1)*-.4));m.copy(h).lerp(A,$e(.75,1.15,N)*.7).lerp(_,$e(.45,.06,N)*.8),m.lerp(S,(1-$e(0,.05,Math.abs(pt-at)))*.35),M.copy(w).lerp(E,$e(.7,1.6,N)*.75).lerp(S,$e(.6,0,N)*.45+$e(0,-.6,z)*.3),m.lerp(M,Ct).toArray(x,C*3),C%300===299&&(yield)}let P=new n.BufferGeometry;P.setAttribute("position",new n.BufferAttribute(new Float32Array(d),3)),P.setAttribute("normal",new n.BufferAttribute(v,3)),P.setAttribute("color",new n.BufferAttribute(x,3)),P.setIndex(f);let R=[{g:P,c:null}],L=ju(7),V=t>.05?8:12;for(let[C,U,N]of fx)R.push({g:new n.SphereGeometry(N,V,V-4),c:1483594,m:Ts(n,C,U,Lc(C,U)-N*.25,-.1,C*.6,0,1,1,.6)});for(let C=0;C<26;C++){let U=L()*6.283,N=.25+L()*.75,z=Math.cos(U)*N,O=-.1-Math.abs(Math.sin(U))*N*.8,W=1.9;for(let k=0;k<24;k++)W-=dn(z,W,O)*.8;W>.3&&R.push({g:new n.SphereGeometry(.025+L()*.035,8,6),c:C%3?1347903:4975238,m:Ts(n,z,W-.008,O,0,0,0,1,.6,1)})}return Po(n,R)}function mx(n,t){let e=px(n,t),i=e.next();for(;!i.done;)i=e.next();return i.value}var gx=`
uniform vec3 uHead; uniform vec3 uBody; varying vec3 vObj;
mat3 tcRot(vec3 a){vec3 c=cos(a),s=sin(a);
 return mat3(c.x,0.,-s.x,0.,1.,0.,s.x,0.,c.x)*mat3(1.,0.,0.,0.,c.y,s.y,0.,-s.y,c.y)*mat3(c.z,s.z,0.,-s.z,c.z,0.,0.,0.,1.);}
float tcW(float y){return smoothstep(.15,1.15,y);}`,xx=`varying vec3 vObj; uniform vec3 uRim; uniform float uGrain;
float tcH(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float tcN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(tcH(i),tcH(i+vec3(1,0,0)),f.x),mix(tcH(i+vec3(0,1,0)),tcH(i+vec3(1,1,0)),f.x),f.y),mix(mix(tcH(i+vec3(0,0,1)),tcH(i+vec3(1,0,1)),f.x),mix(tcH(i+vec3(0,1,1)),tcH(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function Io(n,t,{deform:e=!0,grain:i=1,rough:s=.42}={}){let r=new n.MeshStandardMaterial({vertexColors:!0,roughness:s,metalness:0}),a={value:i};return r.onBeforeCompile=o=>{o.uniforms.uHead=t.head,o.uniforms.uBody=t.body,o.uniforms.uRim=t.rim,o.uniforms.uGrain=a,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
`+gx).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vObj=position;`+(e?"mat3 tcM=tcRot(uHead*tcW(position.y));objectNormal=tcM*objectNormal;":"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(e?`
        float belly=smoothstep(1.2,.5,position.y)*smoothstep(.0,.35,position.y);
        transformed.xz*=1.+uBody.x*belly*vec2(.025,.04);
        float th=exp(-dot((position-vec3(0.,.33,.62))*vec3(1.5,3.1,1.8),(position-vec3(0.,.33,.62))*vec3(1.5,3.1,1.8))*2.2);
        transformed+=vec3(0.,-.03,.2)*th*uBody.y;
        transformed=tcM*(transformed-vec3(0.,${Lo},0.))+vec3(0.,${Lo},0.);`:"")),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
`+xx).replace("#include <color_fragment>",`#include <color_fragment>
        float tn=tcN(vObj*7.)*.6+tcN(vObj*19.)*.4;
        diffuseColor.rgb*=mix(1.,.82+tn*.36,uGrain);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if(uGrain>0.){float bh=(tcN(vObj*38.)*.0032+tcN(vObj*15.)*.004)*uGrain;vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition);
        vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);
        vec3 gr=sign(dt)*(dFdx(bh)*r1+dFdy(bh)*r2);normal=normalize(abs(dt)*normal+gr);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float fr=1.-max(dot(normal,normalize(vViewPosition)),0.);
        totalEmissiveRadiance+=uRim*(pow(fr,2.6)*(.35+.65*smoothstep(-.4,.7,normal.y))+pow(fr,7.)*.6)+diffuseColor.rgb*(.05+.12*smoothstep(.9,.0,fr))*(1.+2.2*step(uGrain,.01)*smoothstep(.2,.5,diffuseColor.r));`)},r.emissiveIntensity=1,r.customProgramCacheKey=()=>"tc-skin"+(e?1:0),r}function vx(n,t){let e=new n.MeshStandardMaterial({color:16777215,roughness:.12});return e.onBeforeCompile=i=>{i.uniforms.uDil=t.dil,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vE;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vE=normalize(position);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vE;uniform float uDil;`).replace("#include <color_fragment>",`
        vec2 q=vE.xy; float rr=length(q); float aa=fwidth(q.x)*1.2+.004;
        vec3 iris=mix(vec3(.98,1.,.42),vec3(.42,.95,.05),smoothstep(.1,.95,rr));
        float ang=atan(q.y,q.x); iris*=.9+.16*sin(ang*31.+sin(ang*9.)*2.)*smoothstep(.2,.6,rr);
        iris*=mix(1.,.45,smoothstep(.86,1.,rr));
        vec2 hs=vec2(.50,.205)*uDil; float d=length(max(abs(q-vec2(0.,-.17))-hs+.2*uDil,0.))-.2*uDil;
        float pupil=smoothstep(aa,-aa,d)*step(0.,vE.z);
        iris=mix(iris,vec3(.95,1.,.3),smoothstep(.07,.0,abs(d))*.5);
        diffuseColor.rgb=mix(iris,vec3(.004,.012,.008),pupil);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*.42;`)},e}function sd(n,t={}){let e={head:{value:new n.Vector3},body:{value:new n.Vector3},dil:{value:1},rim:{value:new n.Color(t.rim??8255952).multiplyScalar(t.rimPower??.9)}},i=new n.Group,s=new n.Group;i.add(s),i.name="toad";let r=t.cell||.036,a=r>.05,o=[],c=et=>(o.push(et),et),l=c(Io(n,e)),u=c(Io(n,e,{deform:!1,grain:.5})),d=!t.skin,f=new n.Mesh(t.skin||mx(n,r),l);s.add(f);let p=new n.Group;p.position.y=Lo,p.rotation.order="YXZ",s.add(p);let v=c(vx(n,e)),x=c(new n.MeshBasicMaterial({color:16777215})),g=.262,h=[-1,1].map(et=>{let rt=new n.Group;rt.position.set(et*.45,1.345-Lo,.16+.125),rt.rotation.set(0,et*.1,-et*.1),p.add(rt);let it=new n.Mesh(new n.SphereGeometry(g,a?20:32,a?14:24),v);rt.add(it);let Nt=new n.Mesh(Po(n,[{g:new n.SphereGeometry(g+.022,a?18:28,a?8:12,0,6.2832,0,Math.PI/2),c:2672742},{g:new n.TorusGeometry(g+.012,.021,8,a?16:28,Math.PI),c:Fi.deep,m:Ts(n,0,0,0,Math.PI/2)}]),u);rt.add(Nt);let mt=new n.Mesh(new n.SphereGeometry(.026,10,8),x);return mt.position.set(-.085,-.02,g*.955),rt.add(mt),{e:rt,ball:it,lid:Nt,glint:mt,s:et}}),_=36,A=8,w=new Float32Array((_+1)*(A+1)*3),E=new Float32Array(w.length),S=new Float32Array(w.length),m=[];for(let et=0;et<_;et++)for(let rt=0;rt<A;rt++){let it=et*(A+1)+rt,Nt=it+A+1;m.push(it,it+1,Nt,Nt,it+1,Nt+1)}let M=new n.BufferGeometry;M.setAttribute("position",new n.BufferAttribute(w,3)),M.setAttribute("normal",new n.BufferAttribute(E,3)),M.setAttribute("color",new n.BufferAttribute(S,3)),M.setIndex(m);let P=c(Io(n,e,{grain:0,rough:.5})),R=new n.Mesh(M,P);R.frustumCulled=!1,s.add(R);let L=-1,V=-1,C=(et,rt)=>.5+.125*(Math.max(0,Math.abs(et)-.3)/.32)**2*rt-.02*(1-(et/.62)**2)+et*.022;function U(et,rt){if(Math.abs(et-L)<.002&&Math.abs(rt-V)<.002)return;L=et,V=rt;let it=bi(.635,.5,et*.7);for(let Nt=0;Nt<=_;Nt++){let mt=Nt/_*2-1,_t=Math.sin(mt*Math.PI/2)*it,T=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(_t/it),9))),y=C(_t*.62/it,rt),H=Math.sqrt(Math.max(0,1-(_t/it)**2)),tt=y+.062*T+et*.17*H,Q=y-.062*T-et*.26*H;for(let dt=0;dt<=A;dt++){let ft=dt/A,J=(Nt*(A+1)+dt)*3,$=bi(tt,Q,ft),gt=Math.sin(ft*Math.PI),Et=et*H*gt;w[J]=_t,w[J+1]=$,w[J+2]=Lc(_t,$)-.012+Math.sqrt(gt)*.055*T*(1-et*.6)+.008;let I=(.5-ft)*1.6,X=Math.hypot(_t*.5,I,1);E[J]=_t*.5/X,E[J+1]=I/X,E[J+2]=1/X,S[J]=bi(.004,.16,Et),S[J+1]=bi(.014,.004,Et),S[J+2]=bi(.008,.035,Et)}}for(let Nt of["position","normal","color"])M.attributes[Nt].needsUpdate=!0}U(0,1);let N=c(Io(n,e,{deform:!1,grain:0,rough:.25})),z=new n.Mesh(Po(n,[{g:Cc(n,.215,.32,.085,.04,3),c:Fi.pink,m:Ts(n,0,-.15,0)},{g:Cc(n,.035,.18,.02,.01,2),c:Fi.pinkHi,m:Ts(n,-.055,-.18,.04)}]),N),O=Lc(.2,.38)+.035,W=new n.Group;W.position.set(.2,.49,O),W.rotation.x=.02,W.add(z),s.add(W);let k=30,Z=12,at=new Float32Array((k+1)*(Z+1)*3),pt=new Float32Array(at.length),Ct=new Float32Array(at.length),G=[];for(let et=0;et<k;et++)for(let rt=0;rt<Z;rt++){let it=et*(Z+1)+rt,Nt=it+Z+1;G.push(it,it+1,Nt,Nt,it+1,Nt+1)}let lt=new n.Color(Fi.pink),ot=new n.Color(Fi.pinkHi),vt=new n.Color;for(let et=0;et<=k;et++)for(let rt=0;rt<=Z;rt++)vt.copy(lt).lerp(ot,et>k-12?.15:Math.max(0,Math.sin(rt/Z*6.283))*.6).toArray(Ct,(et*(Z+1)+rt)*3);let ct=new n.BufferGeometry;ct.setAttribute("position",new n.BufferAttribute(at,3)),ct.setAttribute("normal",new n.BufferAttribute(pt,3)),ct.setAttribute("color",new n.BufferAttribute(Ct,3)),ct.setIndex(G);let Rt=new n.Mesh(ct,N);Rt.frustumCulled=!1,Rt.visible=!1,s.add(Rt);let Zt=new n.Vector3(0,.5,.52),Ot=new n.Vector3,ht=new n.Vector3,Pt=new n.Vector3,nt=new n.Vector3,qt=new n.Vector3,zt=new n.Vector3,he=new n.Vector3(0,1,0),Ut=(et,rt)=>et.set(0,0,0).addScaledVector(Zt,(1-rt)**2).addScaledVector(Ot,2*rt*(1-rt)).addScaledVector(ht,rt*rt);function Jt(et,rt,it){ht.copy(Zt).lerp(Pt,et),Ot.copy(Zt).lerp(ht,.5),Ot.y+=(1-Math.min(et,1))*.25+rt*.3+.12;let Nt=Zt.distanceTo(ht),mt=Si(1.15-Nt*.13,.5,1.1);for(let _t=0;_t<=k;_t++){let T=_t<18?_t/18*.8:.8+Math.sin((_t-18)/12*Math.PI/2)*.2,y=T;Ut(nt,y),Ut(qt,Math.min(1,y+.02)),Ut(zt,Math.max(0,y-.02)),qt.sub(zt).normalize(),nt.y+=Math.sin(T*16-it*46)*.05*rt*Math.sin(T*Math.PI),zt.crossVectors(qt,he).normalize();let H=zt.x,tt=zt.y,Q=zt.z;zt.cross(qt).normalize();let dt=Math.sqrt(Math.max(0,1-((T-.9)/.1)**2*.9999)),ft=T<.8?bi(.085,.055,T/.8)*mt:T<.9?bi(.055*mt,.15,$e(.8,.9,T)):.15*dt;for(let J=0;J<=Z;J++){let $=J/Z*6.28318,gt=Math.sin($),Et=Math.cos($),I=(_t*(Z+1)+J)*3,X=H*Et-zt.x*gt,st=tt*Et-zt.y*gt,xt=Q*Et-zt.z*gt;at[I]=nt.x+X*ft*1.25,at[I+1]=nt.y+st*ft,at[I+2]=nt.z+xt*ft*1.25,pt[I]=X,pt[I+1]=st,pt[I+2]=xt}}ct.attributes.position.needsUpdate=ct.attributes.normal.needsUpdate=!0}let j={yaw:0,pitch:0,roll:0,ex:0,ey:0,lid:.5,blink:0,nextBlink:2,sq:0,sqv:0,open:0,throat:0,puff:0,smile:1,happy:0,snap:-1,spit:0,dil:1,gulp:0,wide:0},Te=new n.Vector3,xe=!1,Yt=null,F=!1,de={group:i,head:p,state:j,uniforms:e,lookAt(et){xe=!!et,et&&Te.copy(et)},blink(){j.blink=.001},spit(et=1){j.spit=et},tipWorld(et){return s.localToWorld(et.copy(Rt.visible?ht:Zt))},puff(et=1){j.puff=et},happy(){j.happy=1.5,j.sqv+=5},get busy(){return j.snap>=0},snapTongue(et,rt){return j.snap>=0?!1:(s.updateWorldMatrix(!0,!1),Pt.copy(s.worldToLocal(nt.copy(et))),j.snap=0,F=!1,Yt=rt,!0)},mouthWorld(et){return s.localToWorld(et.set(0,.5,.8))},dispose(){i.traverse(et=>{et.geometry&&(et!==f||d)&&et.geometry.dispose()}),o.forEach(et=>et.dispose())},update(et,rt){rt=Math.min(rt,.05);let it=Math.sin(et*.37)*.18,Nt=Math.sin(et*.29)*.05,mt=it,_t=0;if(xe){i.updateWorldMatrix(!0,!1),nt.copy(Te),i.worldToLocal(nt),nt.y-=1.3;let X=Math.max(.6,nt.z);it=Si(Math.atan2(nt.x,X),-1.1,1.1),Nt=Si(-Math.atan2(nt.y,Math.hypot(nt.x,X)),-.6,.5),mt=it,_t=Nt}let T=0,y=0,H=0,tt=0,Q=0;if(j.snap>=0){let X=j.snap+=rt;if(X<.22)j.sqv-=26*rt,H=$e(.05,.2,X),tt=1;else if(X<.78)if(H=1,tt=1,X<.32)T=1.1*(1-(1-(X-.22)/.1)**3);else{let st=(X-.32)/.46;F||(F=!0,j.sqv+=7,Yt&&Yt("hit")),T=st<.4?1.1-.1*$e(0,.25,st)+Math.sin(st*40)*.03*(1-st):1-$e(.4,1,st)**1.4,y=(1-st)*.9}else if(X<1.25)H=1-$e(.78,.9,X),Q=$e(.8,.9,X)*.9,j.puff=1.5*Math.sin(Si((X-.8)/.45)*Math.PI),j.gulp=1,X-rt<.78&&(j.sqv-=6);else{j.snap=-1;let st=Yt;Yt=null,st&&st("done")}}j.spit>0&&(j.spit-=rt,H=Math.max(H,.5+Math.sin(et*34)*.05),tt=.6),j.open=mi(j.open,H,30,rt),Rt.visible=T>.02,Rt.visible&&Jt(T,y,et),j.sqv+=(-j.sq*190-j.sqv*11)*rt,j.sq=Si(j.sq+j.sqv*rt,-.3,.3);let dt=Math.sin(et*1.7),ft=j.happy>0?Math.abs(Math.sin((1.5-j.happy)*6.3))*.22*Math.min(1,j.happy):0;j.happy=Math.max(0,j.happy-rt),s.scale.set(1-j.sq*.5-dt*.004,1+j.sq+dt*.009+ft*.25,1-j.sq*.5),s.position.y=ft;let J=j.snap>=0?16:4.5;j.yaw=mi(j.yaw,it*.5,J,rt),j.pitch=mi(j.pitch,Nt*.5-j.open*.12,J,rt),j.roll=mi(j.roll,Math.sin(et*.6)*.025-j.yaw*.12,3,rt),e.head.value.set(j.yaw,j.pitch,j.roll),p.rotation.set(j.pitch,j.yaw,j.roll),s.rotation.y=mi(s.rotation.y,it*.22,3,rt),j.ex=mi(j.ex,Si((mt-j.yaw)*.85,-.55,.55),14,rt),j.ey=mi(j.ey,Si((_t-j.pitch)*.8,-.32,.3),14,rt),j.nextBlink-=rt,j.nextBlink<0&&(j.nextBlink=2.2+et*7.13%1*3.4,j.blink=.001);let $=0;j.blink>0&&(j.blink+=rt,$=Math.sin(Si(j.blink/.2)*Math.PI),j.blink>.2&&(j.blink=0));let gt=j.happy>.15?.85:0;j.wide=mi(j.wide,tt,18,rt),j.lid=bi(bi(-.14,-.95,j.wide),1.25,Math.max($,Q,gt*$e(.15,.4,j.happy))),j.dil=mi(j.dil,1+j.wide*.35,10,rt),e.dil.value=j.dil;for(let X of h)X.ball.rotation.set(j.ey,j.ex,0),X.lid.rotation.x=j.lid+j.ey*.35+(X.s>0?-.05:.03),X.glint.visible=j.lid<.4;j.puff=Math.max(0,j.puff-rt*1.2);let Et=Math.max(0,Math.sin(et*.9))**10*(.6+.4*Math.sin(et*19));j.throat=mi(j.throat,Math.max(j.puff,Et*.8,dt*.07+.07),16,rt),e.body.value.set(dt*.6+j.puff*.8,j.throat,et),j.smile=mi(j.smile,j.happy>0?1.7:1,8,rt),U(Si(j.open,0,1),j.smile);let I=j.snap>=0?0:j.happy>0?1.15:1;z.scale.y=mi(z.scale.y,Math.max(I,.001),20,rt),z.visible=z.scale.y>.03,W.rotation.x=.02+Math.sin(et*1.7)*.03-j.throat*.35,W.position.z=O+j.throat*.03}};return de.update(0,.016),i.scale.setScalar(t.scale||1),de}var we=-.07,br=1.14,qn=Math.PI/180,Tn=[[.72,1,.23],[1,.68,.16],[1,.27,.62],[.42,.8,1]],ad=["lime","amber","pink","sky blue"];function li(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var ae=(n,t,e)=>n<t?t:n>e?e:n,Sr=(n,t,e)=>n+(t-n)*e,ni=(n,t,e)=>{let i=ae((e-n)/(t-n),0,1);return i*i*(3-2*i)},me=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Oi=(n,t,e=0)=>new D(Math.sin(n*qn)*t,e,-Math.cos(n*qn)*t),_x=(()=>{let n=13.2*qn,t=-7.5*qn;return new D(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n))})();function od(){let t=new Float32Array(65536),e=li(7),i=.5;for(let l=4;l<=128;l*=2){let u=new Float32Array(l*l);for(let d=0;d<u.length;d++)u[d]=e();for(let d=0;d<256;d++)for(let f=0;f<256;f++){let p=f/256*l,v=d/256*l,x=p|0,g=v|0,h=p-x,_=v-g;h=h*h*h*(h*(h*6-15)+10),_=_*_*_*(_*(_*6-15)+10);let A=(x+1)%l,w=(g+1)%l;t[d*256+f]+=i*Sr(Sr(u[g*l+x],u[g*l+A],h),Sr(u[w*l+x],u[w*l+A],h),_)}i*=.5}let s=7,r=[],a=[];for(let l=0;l<s*s;l++)r.push((l%s+.1+.8*e())/s),a.push(((l/s|0)+.1+.8*e())/s);let o=new Uint8Array(256*256*4);for(let l=0;l<256;l++)for(let u=0;u<256;u++){let d=l*256+u,f=u/256+(t[d]-.5)*.05,p=l/256+(t[(d+9e3)%(256*256)]-.5)*.05,v=9,x=9;for(let A=0;A<s*s;A++){let w=Math.abs(f-r[A])%1,E=Math.abs(p-a[A])%1;w>.5&&(w=1-w),E>.5&&(E=1-E);let S=Math.sqrt(w*w+E*E);S<v?(x=v,v=S):S<x&&(x=S)}let g=Math.pow(ae(1-(x-v)*s*1.5,0,1),3.2),h=t[l*256+(u+1)%256]-t[l*256+(u+256-1)%256],_=t[(l+1)%256*256+u]-t[(l+256-1)%256*256+u];o[d*4]=ae((t[d]-.5)*1.7+.5,0,1)*255,o[d*4+1]=ae(h*7+.5,0,1)*255,o[d*4+2]=ae(_*7+.5,0,1)*255,o[d*4+3]=g*255}let c=new ms(o,256,256,pi);return c.wrapS=c.wrapT=_n,c.magFilter=Oe,c.minFilter=fi,c.generateMipmaps=!0,c.anisotropy=2,c.needsUpdate=!0,c}var ye={uTime:{value:0},uNoise:{value:null},uSky:{value:null},uMoon:{value:_x},uHaze:{value:new D(.075,.17,.25)},uVeins:{value:0},uBloom:{value:0},uFall:{value:0},uKoi:{value:0},uAurora:{value:0},uMist:{value:0},uMirror:{value:0},uWind:{value:new $t(0,0,0,0)},uGalaxy:{value:0},uDim:{value:1},uGlowA:{value:new $t(0,-9,0,0)},uGlowB:{value:new $t(0,-9,0,0)},uRoom:{value:0}},No=`
precision highp float;
uniform float uTime, uVeins, uBloom, uFall, uKoi, uAurora, uMist, uMirror, uGalaxy, uDim, uRoom;
uniform sampler2D uNoise, uSky;
uniform vec3 uMoon, uHaze;
uniform vec4 uWind, uGlowA, uGlowB;
#define WATER ${we.toFixed(3)}
const vec3 LIME=vec3(.72,1.,.23), AMBER=vec3(1.,.68,.16), PINK=vec3(1.,.27,.62), SKYB=vec3(.42,.80,1.);
vec2 dirUv(vec3 d){ return vec2(atan(d.x,-d.z)*.15915494+.5, asin(clamp(d.y,0.,1.))*.63661977); }
vec3 skyAt(vec3 d,float lod){ return textureLod(uSky,dirUv(d),lod).rgb; }
float hash(float n){ return fract(sin(n*12.9898)*43758.5453); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))))-.5; }
float fogAmt(float d){ return 1.-exp(-d*.034); }
`;function oe(n){let t={};for(let i in ye)t[i]=ye[i];Object.assign(t,n.uniforms);let e=new ai({uniforms:t,vertexShader:No+n.vs,fragmentShader:No+n.fs,side:n.side??yi,transparent:!!n.blend,depthWrite:n.depthWrite??!n.blend,depthTest:n.depthTest??!0});return n.blend&&(e.blending=Ua,e.blendEquation=cn,e.blendSrc=cr,e.blendDst=Ms,e.blendSrcAlpha=cr,e.blendDstAlpha=Ms),e}function ne(n,t,e=0){let i=new Ve(n,t);return i.frustumCulled=!1,i.renderOrder=e,i.matrixAutoUpdate=!1,i}function Ee(n,t,e){let i=e!==void 0?new or:new Pe;for(let s in n)i.setAttribute(s,new Fe(new Float32Array(n[s][0]),n[s][1]));return t&&i.setIndex(t),e!==void 0&&(i.instanceCount=e),i}function le(n,t,e,i,s){let r=new Xs(e instanceof Float32Array?e:new Float32Array(e),i);return s&&r.setUsage(bs),n.setAttribute(t,r),r}var ld=[];function wi(n,t,e,i,s){return ld.push({g:n,nFront:t,nAll:e,range:i,sky:s}),n}var rd=null;function Dc(n,t){let e=(Math.abs(n)<.8?1:0)+(t?2:0);if(e!==rd){rd=e;for(let i of ld){let s=e&1&&!(i.sky&&t)?i.nFront:i.nAll;i.range?i.g.setDrawRange(0,s):i.g.instanceCount=s}}}var Xn=(n,t)=>Math.abs(Math.atan2(n,-t))/qn;function Yn(n,t,e,i=100){let s=Array.from({length:n},(o,c)=>c).sort((o,c)=>t(o)-t(c)),r=e.map(([o,c])=>{let l=new Float32Array(n*c);return s.forEach((u,d)=>{for(let f=0;f<c;f++)l[d*c+f]=o[u*c+f]}),l}),a=0;for(;a<n&&t(s[a])<i;)a++;return[r,a]}var Bi=n=>Ee({position:[[-1,-1,0,1,-1,0,1,1,0,-1,1,0],3]},[0,1,2,0,2,3],n);var yx=`
varying vec2 vUv;
float n2(vec2 p){ return textureLod(uNoise,p,0.).r; }
float ridge(float x,float s){ return n2(vec2(x*s,.13))*.6+n2(vec2(x*s*3.1,.57))*.28+n2(vec2(x*s*9.,.83))*.12; }
// one row of soft far trees; returns its height in degrees at azimuth a (turns)
float trees(float a,float cells,float hMin,float hMax,float seed){
  float h=0.;
  for(int k=-1;k<=1;k++){
    float c=floor(a*cells)+float(k); float id=mod(c,cells);
    float cx=(c+.5+.35*(hash(id+seed)-.5))/cells; float w=(.55+.55*hash(id*1.7+seed));
    float x=(a-cx)*cells/w; float H=mix(hMin,hMax,hash(id*2.3+seed+4.));
    float kind=hash(id*3.1+seed);
    float ax=abs(x); float cone=max(0.,1.-ax*2.1); cone=max(0.,cone-.16*fract(cone*5.+.5*n2(vec2(a*cells*.31,id*.13)))*step(.02,cone)*smoothstep(1.,.5,cone));
    float dome=sqrt(max(0.,1.-x*x*1.5))*(.48+.34*n2(vec2(a*cells*.33,id*.21))+.16*n2(vec2(a*cells*1.3,id*.37)));
    h=max(h,H*(kind<.70?cone:dome));
  }
  return h;
}
void main(){
  float az=(vUv.x-.5)*6.2831853, el=vUv.y*1.5707963; float a=vUv.x, deg=vUv.y*90.;
  vec3 d=vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el));
  float md=acos(clamp(dot(d,uMoon),-1.,1.))*57.29578;
  float nearMoon=exp(-md*.028);
  vec3 col=mix(vec3(.13,.31,.40),vec3(.060,.125,.29),smoothstep(0.,26.,deg));
  col=mix(col,vec3(.026,.038,.125),smoothstep(16.,80.,deg));
  col+=vec3(.24,.16,.27)*nearMoon*.62+vec3(.03,.10,.10)*exp(-deg*.10);
  // milky way
  vec3 mwN=normalize(vec3(.62,.42,-.55)); float mw=dot(d,mwN);
  float f=n2(d.xz*.42+d.y*.31)*.6+n2(d.zy*.9+.3)*.4;
  float band=exp(-mw*mw*26.); float dust=smoothstep(.42,.66,n2(d.xy*.8+.17)*.6+n2(d.zx*1.7)*.4);
  col+=band*1.9*(f*f*vec3(.20,.22,.40)+vec3(.12,.05,.13)*f)*(1.-.65*dust*exp(-mw*mw*120.))*smoothstep(5.,34.,deg);
  // thin clouds, silver near the moon
  float cl=n2(vec2(a*3.+n2(vec2(a*2.,deg*.011))*.12,deg*.035)); cl=smoothstep(.5,.86,cl)*smoothstep(3.,13.,deg)*smoothstep(58.,26.,deg);
  col=mix(col,mix(vec3(.08,.13,.25),vec3(.62,.66,.78),nearMoon*nearMoon),cl*.38);
  // moon
  float R=3.7; vec3 mx=normalize(cross(vec3(0.,1.,0.),uMoon)); vec3 my=cross(uMoon,mx);
  vec2 mp=vec2(dot(d,mx),dot(d,my))*57.29578/R;
  float cr=n2(mp*.11+.31)*.65+n2(mp*.3+.7)*.35;
  float disc=smoothstep(1.02,.965,length(mp));
  vec3 mc=mix(vec3(.80,.80,.76),vec3(1.,.985,.93),smoothstep(.36,.64,cr))*(1.-.16*dot(mp,mp));
  col+=vec3(.70,.74,.86)*exp(-max(0.,md-R)*.36)*.46+vec3(.44,.46,.66)*exp(-md*.085)*.32;
  col=mix(col,mc,disc*(1.-cl*.32));
  // mountains, then three rows of misty trees
  vec3 haze=vec3(.115,.25,.335)+vec3(.13,.09,.15)*nearMoon;
  float edge=.10;
  float m1=4.+9.*ridge(a,2.); col=mix(col,mix(haze*1.02,vec3(.085,.16,.27),smoothstep(0.,11.,deg)),smoothstep(edge,-edge,deg-m1)*.86);
  float t1=1.4+trees(a,300.,1.1,3.0,3.); col=mix(col,mix(haze*1.05,vec3(.062,.145,.20),smoothstep(0.,4.,deg)),smoothstep(edge,-edge,deg-t1));
  float t2=.8+trees(a,190.,1.8,5.6,17.)*(.55+.9*n2(vec2(a*4.,.4))); col=mix(col,mix(haze*.95,vec3(.036,.095,.135),smoothstep(0.,3.6,deg)),smoothstep(edge,-edge,deg-t2));
  float t3=trees(a,120.,2.6,8.6,41.)*smoothstep(.40,.62,n2(vec2(a*5.,.77))); col=mix(col,mix(haze*.8,vec3(.018,.052,.080),smoothstep(0.,3.,deg)),smoothstep(edge,-edge,deg-t3));
  col+=haze*.55*exp(-deg*.85);
  col+=ign(gl_FragCoord.xy)/170.;
  gl_FragColor=vec4(col,1.);
}`;function cd(n,t){let e=t?2048:4096,i=e/4,s=new ei(e,i,{depthBuffer:!1,generateMipmaps:!0,minFilter:fi,magFilter:Oe});s.texture.wrapS=_n;let r=new Hn(-1,1,1,-1,0,1),a=new ai({uniforms:{uNoise:ye.uNoise,uMoon:ye.uMoon},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:No+yx}),o=new Ve(new ln(2,2),a);o.frustumCulled=!1;let c=new Fn;c.add(o);let l=()=>{let g=n.xr.enabled;n.xr.enabled=!1;let h=n.getRenderTarget();n.setRenderTarget(s),n.render(c,r),n.setRenderTarget(h),n.xr.enabled=g};l(),ye.uSky.value=s.texture;let u=ne(new kn(70,24,14),oe({side:Ie,depthWrite:!1,vs:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fs:`
    varying vec3 vD;
    void main(){
      vec3 d=normalize(vD); vec3 c=skyAt(d,0.); float el=asin(clamp(d.y,-1.,1.));
      if(uAurora>.001 && el>.02){
        float az=atan(d.x,-d.z); vec3 A=vec3(0.);
        for(int i=0;i<2;i++){
          float fi=float(i); float t=uTime*(.006+.003*fi);
          float w=texture2D(uNoise,vec2(az*.11+t+fi*.37,t*1.3+fi*.21)).r-.5;
          float base=.26+fi*.17+w*.52; float h=el-base;
          float rays=.45+.75*texture2D(uNoise,vec2(az*1.25+w*1.6+t*2.,.31+fi*.4)).r;
          float cur=smoothstep(-.015,.05,h)*exp(-max(h,0.)*(5.2-1.2*fi))*rays;
          vec3 hue=mix(vec3(.30,1.,.62),vec3(.55,.30,1.),smoothstep(.0,.42,h)); hue=mix(hue,vec3(1.,.32,.70),smoothstep(.22,.6,h)*.6);
          A+=hue*cur*(.62-.18*fi);
        }
        c+=A*uAurora*.72*smoothstep(.02,.16,el);
      }
      if(uGalaxy>.001&&el>.2){ // the glow the spiral hangs in
        vec3 g=normalize(vec3(2.,31.,-22.)); vec3 gx=vec3(1.,0.,0.), gy=normalize(cross(g,gx)); vec2 q=vec2(dot(d,gx),dot(d,gy)*1.9)/max(dot(d,g),.1); float r=length(q), a=atan(q.y,q.x);
        float n=texture2D(uNoise,q*.55+.2).r; float arm=.5+.5*cos(2.*a-r*9.+n*2.4-uTime*.02); float f=exp(-r*3.4)*step(0.,dot(d,g));
        c+=uGalaxy*(vec3(1.,.78,.52)*exp(-r*11.)*.62+mix(vec3(.30,.26,.75),vec3(.62,.24,.55),n)*f*(.25+.75*arm)*.62); }
      c*=uDim*(1.-.30*uMist);
      gl_FragColor=vec4(c+ign(gl_FragCoord.xy)/255.,1.);
    }`}),10),d=li(99),f=1500,p=[],v=[];for(let g=0;g<f;g++){let h=.1+.9*d(),_=d()*Math.PI*2,A=Math.sqrt(1-h*h);p.push(Math.sin(_)*A*60,h*60,-Math.cos(_)*A*60),v.push(Math.pow(d(),5),d()*6.28,d())}let x=new Ys(Ee({position:[p,3],aS:[v,3]}),oe({blend:!0,vs:`attribute vec3 aS; varying vec3 vC; varying float vK;
      void main(){ vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww;
      float hz=smoothstep(.10,.34,position.y/60.); float tw=.78+.22*sin(uTime*(.5+aS.z)+aS.y);
      vK=(.50+aS.x*.9)*tw*hz*uDim*(1.-.7*uMist); vC=mix(vec3(.72,.84,1.),vec3(1.,.86,.72),aS.z*aS.z); gl_PointSize=(1.7+aS.x*3.6); }`,fs:"varying vec3 vC; varying float vK; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); gl_FragColor=vec4(vC*vK*exp(-r*2.6)*smoothstep(1.,.6,r),0.); }"}));return x.frustumCulled=!1,x.renderOrder=1,{dome:u,stars:x,bake:l}}var hd=[new $t(0,0,-99,0),new $t(0,0,-99,0),new $t(0,0,-99,0),new $t(0,0,-99,0)],Uc=0;function Oc(n,t,e=1){hd[Uc].set(n,t,ye.uTime.value,e),Uc=(Uc+1)%4}function ud(){let n=new Qs(66,48);return n.rotateX(-Math.PI/2),n.translate(0,we,0),ne(n,oe({depthWrite:!1,uniforms:{uRip:{value:hd}},vs:"varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fs:`
    varying vec3 vP; uniform vec4 uRip[4];
    void main(){
      vec3 E=vP-cameraPosition; float dist=length(E); vec3 V=E/dist; vec2 p=vP.xz;
      float calm=1.-.82*uMirror; vec2 w=uWind.xz;
      vec2 n=(texture2D(uNoise,p*.21+uTime*vec2(.011,.007)+w*.02).gb-.5)+(texture2D(uNoise,p*.57-uTime*vec2(.013,-.010)).gb-.5)*.6;
      n*=.105*calm*(1.+1.8*uWind.w)/(1.+dist*.07);
      for(int i=0;i<4;i++){ float age=uTime-uRip[i].z; if(age<7.){ vec2 q=p-uRip[i].xy; float r=length(q); float x=(r-age*.55)*11.;
        n+=q/max(r,.05)*sin(x)*exp(-x*x*.055)*exp(-age*.55)*.22*uRip[i].w; } }
      vec3 N=normalize(vec3(n.x,1.,n.y));
      vec3 R=reflect(V,N); R.y=abs(R.y);
      float F=.035+.965*pow(1.-max(dot(-V,N),0.),4.2);
      vec3 sky=skyAt(R,1.2+2.2*(1.-uMirror)*smoothstep(3.,26.,dist));
      // what lies under clear water: pebbles, silt and moving light
      vec2 bed=p+V.xz/max(-V.y,.12)*.55+n*1.2;
      float peb=texture2D(uNoise,bed*.9).r, web=texture2D(uNoise,bed*.42+uTime*vec2(.006,.009)).a*texture2D(uNoise,bed*.36-uTime*vec2(.008,.005)+.3).r;
      float clear=exp(-dist*.16);
      vec3 deep=mix(vec3(.016,.055,.090),vec3(.030,.105,.130),clear);
      deep*=.72+.62*peb;
      deep+=web*clear*mix(vec3(.05,.17,.20),vec3(.14,.42,.38),uKoi)*(.8+.9*uKoi);
      vec3 c=mix(deep,sky,clamp(F+.10+.30*uMirror,0.,1.));
      // moon glitter
      float g=pow(max(dot(R,uMoon),0.),420.)*1.3+pow(max(dot(R,uMoon),0.),46.)*.20;
      float sp=smoothstep(.30,.66,texture2D(uNoise,p*vec2(1.9,.8)+uTime*vec2(.02,.035)).r);
      c+=vec3(.95,.92,.82)*g*mix(.35+.9*sp,.16,uMirror);
      c=mix(c,uHaze*1.02,fogAmt(dist)*.62);
      c*=mix(uDim,1.,.15);
      gl_FragColor=vec4(c+ign(gl_FragCoord.xy)/255.,1.);
    }`}),11)}function Fc(n,t,e,i){let s=[],r=[],a=[];for(let c=0;c<=t;c++)for(let l=0;l<=n;l++){let u=Math.pow(c/t,.72),d=e/2+(Math.PI*2-e)*l/n;s.push(Math.sin(d)*u,0,-Math.cos(d)*u),r.push(u,d,0)}let o=n+1;for(let c=0;c<t;c++)for(let l=0;l<n;l++){let u=c*o+l,d=u+o;a.push(u,u+1,d,u+1,d+1,d)}if(i){let c=s.length/3,l=5,u=5;for(let d=0;d<=u;d++)for(let f=0;f<=l;f++){let p=d/u,v=f/l*6.2832,x=.055+.05*p*p,g=Math.sin(p*2.6)*.55;s.push(Math.cos(v)*x+g,-p,Math.sin(v)*x),r.push(p,v,1)}for(let d=0;d<u;d++)for(let f=0;f<l;f++){let p=c+d*(l+1)+f,v=p+l+1;a.push(p,v,p+1,p+1,v,v+1)}}return{P:s,A:r,I:a}}var Mx=`
attribute vec3 aA; attribute vec4 iPos; attribute vec4 iR; // iPos xyz+radius, iR rot, curl, hue, drop
varying vec3 vP,vA,vN; varying vec2 vL; varying float vH,vS;
void main(){
  vec3 q=position; float r=aA.x; vec3 n=vec3(0.,1.,0.); float S=iPos.w;
  if(aA.z<.5){
    float lip=smoothstep(.80,1.,r); float wav=sin(aA.y*5.+iR.x*9.)*.018+sin(aA.y*9.-iR.x*4.)*.010;
    q.y=lip*lip*iR.y+wav*r*r-.03*(1.-r*r)*iR.y*4.; q.xz*=1.-lip*iR.y*.28;
    n=normalize(vec3(-position.x*lip*iR.y*6.,1.,-position.z*lip*iR.y*6.));
  } else { q.y*=iR.w/S; n=normalize(vec3(cos(aA.y),.0,sin(aA.y))); }
  float c=cos(iR.x),s=sin(iR.x); q.xz=mat2(c,s,-s,c)*q.xz; n.xz=mat2(c,s,-s,c)*n.xz;
  vec3 w=iPos.xyz+q*S;
  w.y+=sin(uTime*.55+iPos.x*2.1+iPos.z*1.7)*.006*(1.+3.*uWind.w)*(aA.z<.5?1.:0.);
  vP=w; vA=aA; vN=n; vL=position.xz; vH=iR.z; vS=S; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,Sx=`
varying vec3 vP,vA,vN; varying vec2 vL; varying float vH,vS;
void main(){
  vec3 E=vP-cameraPosition; float dist=length(E); vec3 V=-E/dist; vec3 N=normalize(vN);
  float r=vA.x, th=vA.y; vec3 base; float glow=0.;
  float grain=texture2D(uNoise,vL*1.7+vH).r;
  if(vA.z<.5){
    // forked veins: spokes that split in two on the way out
    float big=step(1.,vS); float k=th/6.2831853*(13.+8.*big); float a=abs(fract(k)-.5)*2.;              // 0 on spoke
    float split=smoothstep(.42,.95,r)*.52; float v1=abs(1.-a-split*1.)*r;
    float wd=(.055*(1.25-r)+.006)*(1.-.68*big); float vein=smoothstep(wd*1.9,wd*.4,v1*.5);
    float web=smoothstep(.62,1.,texture2D(uNoise,vL*(1.15+1.5*big)+vH*.7).a)*(.55-.25*big)*smoothstep(.15,.5,r);
    vein=max(vein,web*.8);
    base=mix(vec3(.030,.135,.090),vec3(.075,.27,.13),grain*.8+.35*r); base=mix(base,vec3(.10,.30,.24),.22*vH);
    base=mix(base,vec3(.16,.42,.22),vein*.42);
    float rim=smoothstep(.90,1.,r); base=mix(base,vec3(.13,.34,.21),rim*.60);
    glow=vein*(.22+.78*uVeins)*smoothstep(1.05,.2,abs(r-fract(uTime*.045+vH)*1.6+.2))*.7+vein*.16*uVeins;
    float sheen=pow(max(dot(normalize(N+vec3(grain-.5,0.,.5-grain)*.35),normalize(V+uMoon)),0.),22.); base+=sheen*vec3(.20,.27,.30)*(.6+.8*vein);
  } else { base=mix(vec3(.05,.20,.12),vec3(.20,.10,.16),vA.x*.7); }
  float moon=max(dot(N,uMoon),0.); float rimL=pow(1.-max(dot(N,V),0.),3.);
  vec3 c=base*(.62+.95*moon*vec3(.86,.93,1.1))+vec3(.16,.30,.40)*rimL*.22;
  c+=glow*vec3(.42,1.,.52)*.55;
  // light carried by the player's hands falls on the leaf
  vec3 da=vP-uGlowA.xyz, db=vP-uGlowB.xyz;
  c+=(uGlowA.w*exp(-dot(da,da)*5.)+uGlowB.w*exp(-dot(db,db)*5.))*vec3(.62,.86,.40)*(.10+base*2.2);
  if(vP.y<WATER) discard;
  c=mix(c,uHaze,fogAmt(dist)*.8); c*=mix(uDim,1.,.15);
  gl_FragColor=vec4(c+ign(gl_FragCoord.xy)/255.,1.);
}`;function dd(n){let t=oe({side:ve,vs:Mx,fs:Sx}),e=new Le,i=li(21),s=Fc(84,9,.42,!1),r=Ee({position:[s.P,3],aA:[s.A,3]},s.I,1);le(r,"iPos",[0,0,.12,1.28],4),le(r,"iR",[.62,.075,.2,0],4),e.add(ne(r,t,0));let a=[],o=[],c=0,l=0,u=[[0,.12,1.45],[.12,-2.25,.62]];for(;c<84&&l++<4e3;){let x=i()*360,g=1.9+Math.pow(i(),.75)*11,h=.13+.42*Math.pow(i(),1.6),_=Oi(x,g),A=!0;if(!(Math.abs((x+180)%360-180)<13&&g>3&&i()<.8)){for(let E of u)if(Math.hypot(_.x-E[0],_.z-E[1])<h+E[2]*.97){A=!1;break}A&&(u.push([_.x,_.z,h]),a.push(_.x,we+.012+i()*.006,_.z,h),o.push(i()*6.28,.03+i()*.09,i(),0),c++)}}a.push(.12,we+.02,-2.25,.6),o.push(2.2,.08,.3,0),c++,s=Fc(20,3,.4,!1),r=Ee({position:[s.P,3],aA:[s.A,3]},s.I,c);let[d,f]=Yn(c,x=>Xn(a[x*4],a[x*4+2]),[[a,4],[o,4]]);wi(r,f,c),le(r,"iPos",d[0],4),le(r,"iR",d[1],4),e.add(ne(r,t,0)),s=Fc(22,3,.34,!0),r=Ee({position:[s.P,3],aA:[s.A,3]},s.I,n);let p=le(r,"iPos",new Float32Array(n*4),4,!0),v=le(r,"iR",new Float32Array(n*4),4,!0);return e.add(ne(r,t,0)),{group:e,spots:u,standPos:p,standRot:v,standGeo:r}}function fd(n){let t=[],e=[],i=[],s=[[10,1,0],[8,.86,1],[6,.66,2]],r=0;for(let[v,x,g]of s)for(let h=0;h<v;h++){let _=(h+g*.5)/v*6.2832;for(let A=0;A<=3;A++)for(let w=0;w<=2;w++)t.push(w-1,A/3,0),e.push(_,x,g);for(let A=0;A<3;A++)for(let w=0;w<2;w++){let E=r+A*3+w;i.push(E,E+1,E+3,E+1,E+4,E+3)}r+=12}let a=li(5),o=[],c=[],l=0,u=(v,x,g,h)=>{o.push(v,h,x,g),c.push(a()*6.28,Math.min(.68,Math.hypot(v,x)/15)+a()*.1,a(),0),l++};u(-1.62,-1.38,.3,we+.06),u(1.78,-1.55,.26,we+.05),u(-.92,-2.75,.24,we+.05),u(1.18,-3.1,.22,we+.05);for(let v=3;v<n.length&&l<34;v++)if(a()<.62){let x=n[v];u(x[0]+(a()-.5)*x[2],x[1]+(a()-.5)*x[2],.13+a()*.15,we+.05+a()*.05)}let d=Ee({position:[t,3],aA:[e,3]},i,l),[f,p]=Yn(l,v=>Xn(o[v*4],o[v*4+2]),[[o,4],[c,4]]);return wi(d,p,l),le(d,"iPos",f[0],4),le(d,"iR",f[1],4),ne(d,oe({side:ve,vs:`attribute vec3 aA; attribute vec4 iPos,iR; varying vec3 vP,vN; varying vec3 vA; varying float vO,vHu;
    void main(){
      float o=smoothstep(iR.y,iR.y+.30,uBloom); o=o*o*(3.-2.*o); float ring=aA.z;
      float breathe=sin(uTime*.4+iR.x)*.03*o;
      float lean=mix(.10+.05*ring,mix(1.30,mix(.86,.42,ring-1.),step(.5,ring)),o)+breathe;
      if(ring>.5&&ring<1.5) lean=mix(.13,.88,o)+breathe; if(ring>1.5) lean=mix(.16,.44,o)+breathe;
      float h=position.y, L=aA.y; float curl=mix(.10,-.55,o);
      float th=lean+curl*h*h; float wide=sin(3.14159*pow(h,.62))*(1.-h*.18)*.30*L;
      float cup=position.x*position.x*.10*(1.-.3*o);
      vec3 q=vec3(position.x*wide, cos(th)*h*L+cup*.5, sin(th)*h*L+.05-cup*.4);
      vec3 nn=normalize(vec3(-position.x*.55,sin(th),-cos(th)));
      float a=aA.x+iR.x; float c=cos(a),s=sin(a); mat2 M=mat2(c,s,-s,c); q.xz=M*q.xz; nn.xz=M*nn.xz;
      vec3 w=iPos.xyz+q*iPos.w; w.xz+=uWind.xz*q.y*.12*iPos.w; vP=w; vN=nn; vA=vec3(position.x,h,ring); vO=o; vHu=iR.z;
      gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fs:`varying vec3 vP,vN,vA; varying float vO,vHu;
    void main(){ vec3 E=vP-cameraPosition; float dist=length(E); vec3 V=-E/dist; vec3 N=normalize(vN); if(dot(N,V)<0.) N=-N;
      float h=vA.y; vec3 tip=mix(vec3(1.,.30,.62),vec3(.86,.42,1.),vHu*.8); vec3 col=mix(vec3(1.,.90,.80),tip,smoothstep(.10,.95,h));
      float line=.90+.10*sin(vA.x*14.); float moon=.5+.5*dot(N,uMoon);
      vec3 c=col*line*(.24+.40*moon*vec3(.8,.9,1.1));
      float heart=exp(-h*3.2)*(.35+.65*step(.5,vA.z));
      c+=vO*(heart*vec3(1.,.72,.30)*.95+col*(.17+.20*h)*(.85+.15*sin(uTime*.7+vHu*6.)));
      c+=pow(1.-max(dot(N,V),0.),2.5)*tip*.26;
      c=mix(c,uHaze,fogAmt(dist)*.7); c*=mix(uDim,1.,.2); gl_FragColor=vec4(c,1.); }`}),0)}function pd(){let n=[],t=[],e=[];for(let p=0;p<=12;p++)for(let v=0;v<=7;v++){let x=p/12,g=v/7*6.2832,h=Math.pow(Math.sin(Math.PI*Math.pow(x,.62)),.8)*.13*(1-.35*x)+.004;n.push(Math.cos(g)*h*.82,Math.sin(g)*h,x),t.push(x,g,0)}for(let p=0;p<12;p++)for(let v=0;v<7;v++){let x=p*8+v,g=x+7+1;e.push(x,g,x+1,x+1,g,g+1)}let r=(p,v,x,g,h)=>{let _=n.length/3,A=6;for(let w=0;w<=A;w++){let E=w/A;n.push(v,0,p,v+Math.sin(g*(E-.5)+h)*x,0,p+Math.cos(g*(E-.5)+h)*x*(.72+.28*Math.abs(E-.5)*2)),t.push(p,0,1,p+x,E,2)}for(let w=0;w<A;w++){let E=_+w*2;e.push(E,E+1,E+3,E,E+3,E+2)}};r(.95,0,.46,1.5,0),r(.3,.09,.28,.9,1),r(.3,-.09,.28,.9,-1),r(.62,.05,.15,.7,.8),r(.62,-.05,.15,.7,-.8);let a=7,o=Ee({position:[n,3],aA:[t,3]},e,a),c=[],l=[],u=[],d=li(12),f=[1,2,3,1,0,2,3];for(let p=0;p<a;p++)c.push(1.72+.34*p+d()*.3,d()*6.28,(p%2?1:-1)*(.17+.07*d()),.42+.2*d()),l.push(d(),we-.1-.13*d(),.3+.3*d(),d()*6.28),u.push(...Tn[f[p]]);return le(o,"iA",c,4),le(o,"iB",l,4),le(o,"iC",u,3),ne(o,oe({blend:!0,side:ve,vs:`attribute vec3 aA,iC; attribute vec4 iA,iB; varying vec3 vA,vC,vN,vP; varying float vS;
    vec3 path(float u){ float r=iA.x+sin(u*2.+iB.w)*iB.z+sin(u*3.+iB.w*2.)*.16; return vec3(sin(u)*r,iB.y+sin(u*4.+iB.w)*.03,-cos(u)*r); }
    void main(){ float dir=sign(iA.z); float L=iA.w; float u0=iA.y+uTime*iA.z*.62; float R=iA.x;
      float along=position.z; float u=u0-dir*along*L/R; vec3 c=path(u); vec3 f=normalize(path(u+dir*.01)-c); vec3 sd=normalize(cross(vec3(0.,1.,0.),f));
      float sw=sin(uTime*2.6*(.8+iB.x*.4)-along*4.6+iB.w)*.12*along*along;
      float flap=aA.z>.5?sin(uTime*1.4+iB.w+aA.y*3.)*.05*(aA.z-1.):0.;
      vec3 w=c+(sd*(position.x+sw)+vec3(0.,position.y+flap,0.))*L; vP=w; vN=normalize(sd*cos(aA.y)+vec3(0.,sin(aA.y),0.)); vA=aA; vC=iC; vS=iB.x;
      gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fs:`varying vec3 vA,vC,vN,vP; varying float vS;
    void main(){ vec3 V=normalize(cameraPosition-vP); float dist=length(cameraPosition-vP); vec3 c; float a;
      if(vA.z<.5){ float f=pow(1.-abs(dot(normalize(vN),V)),1.4); vec2 q=vec2(vA.x*3.2,vA.y/6.2832*2.);
        float patch_=smoothstep(.46,.56,texture2D(uNoise,vec2(vA.x*.55+vS,abs(vA.y-3.14)*.07+vS)).r);
        float sc=.75+.25*sin(vA.x*62.+sin(vA.y*8.)*1.2); vec3 body=mix(vec3(.80,.97,1.),vC,patch_);
        c=body*(f*.70+.46*sc)*(1.-.45*vA.x); a=.10; c+=vC*.12; }
      else { float e=vA.z-1.; float ray=.6+.4*sin(vA.y*32.); c=mix(vec3(.8,.95,1.),vC,.7)*(1.-e)*(1.-e*.2)*.7*ray+vC*.10*(1.-e); a=0.; }
      float k=uKoi*exp(-dist*.055)*(.95+.25*smoothstep(.8,.2,abs(V.y)));
      gl_FragColor=vec4(c*k,a*uKoi*.5); }`}),5)}function md(){let n=li(3),t=16,e=Bi(t),i=[],s=[];for(let r=0;r<t;r++){let a=r<6,o=a?-62+r*25:(r-6)*36+n()*14,c=a?3+n()*1.6:8.5+n()*6,l=Oi(o,c);i.push(l.x,a?.62:.7,l.z,a?2.6:6.5),s.push(.95,n()*9,a?1:0,n())}return le(e,"iA",i,4),le(e,"iB",s,4),ne(e,oe({blend:!0,uniforms:{uClear:{value:[new $t(0,-9,0,0),new $t(0,-9,0,0)]}},vs:`attribute vec4 iA,iB; varying vec2 vQ; varying vec4 vB; varying vec3 vP;
    void main(){ vec3 c=iA.xyz; vec3 f=c-cameraPosition; f.y=0.; f=normalize(f); vec3 s=vec3(-f.z,0.,f.x);
      vec3 w=c+s*position.x*iA.w+vec3(0.,position.y*iB.x,0.); vQ=position.xy; vB=iB; vP=w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fs:`varying vec2 vQ; varying vec4 vB; varying vec3 vP; uniform vec4 uClear[2];
    void main(){ float n=texture2D(uNoise,vec2(vQ.x*.16+vB.y+uTime*(.006+.004*vB.w)+uWind.x*.05,vQ.y*.10+vB.w)).r;
      float m=texture2D(uNoise,vec2(vQ.x*.42-uTime*.008+vB.y,vQ.y*.24+vB.w*.5)).r;
      float e=(1.-vQ.x*vQ.x)*smoothstep(1.,-.35,abs(vQ.y+.15)); float d=mix(smoothstep(.34,.86,n*.7+m*.4),smoothstep(.20,.80,n*.7+m*.4),vB.z)*e;
      float amt=mix(.34+.50*uMist,uMist*.92,vB.z);
      if(vB.z>.5) for(int i=0;i<2;i++){ vec3 ab=vP-cameraPosition; vec3 g=uClear[i].xyz-cameraPosition; float cs=dot(normalize(ab),normalize(g)); amt*=1.-uClear[i].w*smoothstep(.90,.985,cs); }
      float a=d*amt; vec3 c=mix(uHaze*1.35,vec3(.40,.50,.64),.30*uMist+.10)*mix(uDim,1.,.2); gl_FragColor=vec4(c*a,a); }`}),10)}function gd(n){let t=Bi(n),e=le(t,"iP",new Float32Array(n*4),4,!0),i=le(t,"iC",new Float32Array(n*4),4,!0);return{mesh:ne(t,oe({blend:!0,vs:"attribute vec4 iP,iC; varying vec2 vQ; varying vec4 vC; void main(){ vQ=position.xy; vC=iC; vec3 w=iP.xyz+vec3(position.x,0.,position.y)*iP.w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fs:`varying vec2 vQ; varying vec4 vC;
    void main(){ float r=length(vQ); if(r>1.) discard; vec2 q=vQ*(.30+.10*r);
      float w=texture2D(uNoise,q+uTime*vec2(.012,.009)+vC.a).a, w2=texture2D(uNoise,q*1.35-uTime*vec2(.010,.013)+.4).a;
      float web=pow(min(w,w2)*1.2+.25*w*w2,1.)*1.6; float fall=pow(1.-r,1.7); gl_FragColor=vec4(vC.rgb*fall*(.30+1.25*web),0.); }`}),6),pos:e,col:i}}var Qi=(n,t,e)=>new D(n,t,e);function xd(){let n=[],t=[],e=[],i=[],s=[],r=new Le;function a(ht,Pt,nt,qt,zt,he){let Ut=new zn(ht),Jt=(ht.length-1)*3,j=Ut.computeFrenetFrames(Jt),Te=n.length/3,xe=Ut.getLength();for(let Yt=0;Yt<=Jt;Yt++){let F=Yt/Jt,de=Ut.getPoint(F),et=F*(Pt.length-1),rt=Math.min(Pt.length-2,et|0),it=Pt[rt]+(Pt[rt+1]-Pt[rt])*(et-rt);for(let Nt=0;Nt<=nt;Nt++){let mt=Nt/nt*6.2832,_t=1+.16*Math.sin(mt*3+he+F*5),T=Math.cos(mt),y=Math.sin(mt),H=j.normals[Yt].x*T+j.binormals[Yt].x*y,tt=j.normals[Yt].y*T+j.binormals[Yt].y*y,Q=j.normals[Yt].z*T+j.binormals[Yt].z*y;n.push(de.x+H*it*_t,de.y+tt*it*_t,de.z+Q*it*_t),t.push(H,tt,Q),e.push(0,(qt+xe*F)/zt,Nt/nt+he)}}for(let Yt=0;Yt<Jt;Yt++)for(let F=0;F<nt;F++){let de=Te+Yt*(nt+1)+F,et=de+nt+1;i.push(de,de+1,et,de+1,et+1,et)}return Ut}function o(ht,Pt,nt,qt,zt,he,Ut,Jt,j=3){let Te=new js(1,j),xe=bx(Te),Yt=n.length/3,F=xe.p,de=new Float32Array(F.length);for(let mt=0;mt<F.length;mt+=3){let _t=F[mt],T=F[mt+1],y=F[mt+2],H=Ut===2?1+.17*Math.sin(_t*4.1+Jt)*Math.sin(T*5.3+Jt*2)+.1*Math.sin(y*7+Jt*3)-.16*Math.abs(Math.sin(_t*6.3+T*2+Jt*4))+.07*Math.sin(T*13+_t*5+Jt):1+.1*Math.sin(_t*5+Jt)+.08*Math.sin(y*6+Jt);n.push(ht+_t*H*qt,Pt+T*H*zt,nt+y*H*he);let tt=Qi(_t/qt,T/zt,y/he).normalize();t.push(tt.x,tt.y,tt.z),e.push(Ut,T,Jt)}for(let mt of xe.i)i.push(Yt+mt);let et=Qi(),rt=Qi(),it=Qi(),Nt=Qi();for(let mt=0;mt<xe.i.length;mt+=3){let _t=Yt+xe.i[mt],T=Yt+xe.i[mt+1],y=Yt+xe.i[mt+2];it.fromArray(n,_t*3),et.fromArray(n,T*3).sub(it),rt.fromArray(n,y*3).sub(it),Nt.crossVectors(et,rt);for(let H of[xe.i[mt],xe.i[mt+1],xe.i[mt+2]])de[H*3]+=Nt.x,de[H*3+1]+=Nt.y,de[H*3+2]+=Nt.z}for(let mt=0;mt<F.length/3;mt++)Nt.fromArray(de,mt*3).normalize(),t[(Yt+mt)*3]=Nt.x,t[(Yt+mt)*3+1]=Nt.y,t[(Yt+mt)*3+2]=Nt.z}function c(ht,Pt,nt,qt,zt,he=!1){let Ut=li(qt),Jt=Oi(ht,Pt,we),j=(et,rt,it)=>Qi(Jt.x+et*nt,Jt.y+rt*nt,Jt.z+it*nt);o(Jt.x,we-.05,Jt.z,1.5*nt,.34*nt,1.2*nt,1,qt,he?1:3);let Te=Ut()*6,xe=a([j(0,0,0),j(.1*Math.sin(Te),.7,.1),j(.2*Math.cos(Te),1.4,0),j(.04,2.1,.06)],[.3*nt,.19*nt,.17*nt,.17*nt,.14*nt],he?6:9,0,5.2*nt,qt);for(let et=0;et<5;et++){let rt=et/5*6.28+Ut();a([j(Math.cos(rt)*.12,.42,Math.sin(rt)*.12),j(Math.cos(rt)*.32,.17,Math.sin(rt)*.32),j(Math.cos(rt)*.72,.02,Math.sin(rt)*.72)],[.1*nt,.075*nt,.02*nt],he?3:5,0,5.2*nt,qt+et)}let Yt=xe.getPoint(1),F=he?5:8;for(let et=0;et<F;et++){let rt=et/F*6.2832+Ut()*.5,it=.75+Ut()*.7,Nt=1.25+Ut()*.75,mt=Qi(Math.cos(rt),0,Math.sin(rt)),_t=(y,H)=>Qi(Yt.x+mt.x*y*nt,Yt.y+H*nt,Yt.z+mt.z*y*nt),T=a([_t(-.02,-.25),_t(Nt*.32,it*.62),_t(Nt*.72,it),_t(Nt*1.12,it*.72)],[.095*nt,.06*nt,.035*nt,.01*nt],he?3:5,2.1*nt,5.2*nt,qt+et);for(let y=0;y<2;y++){let H=.45+.25*y,tt=T.getPoint(H),Q=rt+(y?-.7:.75),dt=.7+Ut()*.4,ft=a([tt,Qi(tt.x+Math.cos(Q)*dt*.5*nt,tt.y+.26*nt,tt.z+Math.sin(Q)*dt*.5*nt),Qi(tt.x+Math.cos(Q)*dt*nt,tt.y+.12*nt,tt.z+Math.sin(Q)*dt*nt)],[.035*nt,.02*nt,.006*nt],he?3:4,3.4*nt,5.2*nt,qt+3*et+y);for(let J=0;J<zt/F*.27;J++)de(ft.getPoint(.15+.85*Ut()))}for(let y=0;y<zt/F*.46;y++)de(T.getPoint(.36+.64*Ut()))}function de(et){let rt=Math.min((et.y-we)*(.55+.42*Ut()),2.5*nt);s.push(et.x+(Ut()-.5)*.14*nt,et.y,et.z+(Ut()-.5)*.14*nt,rt,Ut()*6.28,(.046+Ut()*.034)*nt,Ut(),Math.hypot(et.x-Jt.x,et.z-Jt.z)/(2*nt))}}c(-43,7.6,1.6,11,205),c(52,7.3,1.5,23,195);let l=Oi(21,14.5,we),u=Math.cos(21*Math.PI/180),d=Math.sin(21*Math.PI/180),f=(ht,Pt,nt,qt,zt,he,Ut)=>o(l.x+u*ht+d*nt,we+Pt,l.z+d*ht-u*nt,qt,zt,he,2,Ut,2);f(0,1.3,1.35,1.9,3.2,1.1,1),f(-1.9,1,.9,1.35,2.5,1.1,2),f(1.95,.9,.9,1.3,2.2,1.1,3),f(-3.1,.35,.7,1.3,1.3,1,4),f(3.1,.3,.7,1.25,1.1,1,5),f(-1.25,.05,-.25,.55,.45,.5,6),f(1.3,.05,-.2,.6,.42,.5,7),f(.5,4.25,1.5,1.6,.7,.9,8);let p=i.length,v=s.length/8;c(-20,19,1.7,31,70,!0);let x=i.length,g=s.length/8;c(112,9,1.4,47,66,!0),c(-118,9.5,1.5,53,66,!0),c(178,10.5,1.5,61,50,!0);let h=Ee({position:[n,3],normal:[t,3],aA:[e,3]},i),_=new Pe;for(let ht in h.attributes)_.setAttribute(ht,h.attributes[ht]);_.setIndex(h.index),wi(h,x,i.length,!0),wi(_,p,p,!0);let A=ht=>`attribute vec3 aA; varying vec3 vP,vN,vA; void main(){ vec3 w=position; ${ht?"w.y=2.*WATER-w.y; w.x+=sin(w.y*9.+uTime*.9)*.05*(1.-.9*uMirror);":""} vP=position; vN=normal; vA=aA; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,w=ht=>`varying vec3 vP,vN,vA;
  void main(){ if(vP.y<WATER-.02) discard; vec3 E=vP-cameraPosition; float dist=length(E); vec3 V=-E/dist; vec3 N=normalize(vN);
    float g=texture2D(uNoise,vP.xy*.6+vP.zz*.3).r; float moon=max(dot(N,uMoon),0.); float back=pow(1.-max(dot(N,V),0.),2.2);
    vec3 c; float glow=0.;
    if(vA.x<.5){ float bark=texture2D(uNoise,vec2(vA.z*1.6,vA.y*2.6)).r; c=mix(vec3(.030,.050,.070),vec3(.085,.105,.12),bark);
      float n=texture2D(uNoise,vec2(vA.z*.9+vA.y*.35,vA.y*1.15)).r; float v=smoothstep(.085,.0,abs(n-.5)); float n2=texture2D(uNoise,vec2(vA.z*2.1,vA.y*3.1)).r; v=max(v,smoothstep(.05,0.,abs(n2-.52))*.55);
      float front=smoothstep(vA.y,vA.y+.10,uVeins*1.15); float run=.55+.45*sin(vA.y*16.-uTime*.8); glow=v*front*run; c+=glow*mix(vec3(.45,1.,.38),vec3(.25,.92,1.),vA.y)*.95;
    } else if(vA.x<1.5){ c=mix(vec3(.030,.085,.072),vec3(.10,.24,.12),smoothstep(.25,.8,g+.35*texture2D(uNoise,vP.xz*3.1).r-.1)*smoothstep(-.2,.9,N.y)); float sp=smoothstep(.60,.95,texture2D(uNoise,vP.xz*1.7).a)*texture2D(uNoise,vP.xz*5.3).r; c+=sp*uVeins*vec3(.22,.85,.62)*.42*smoothstep(.1,.7,N.y); }
    else { c=mix(vec3(.055,.085,.120),vec3(.150,.185,.225),g); c=mix(c,vec3(.05,.13,.085),smoothstep(.35,.9,N.y)*.8); float cr=smoothstep(.055,0.,abs(texture2D(uNoise,vP.xy*.33+vP.z*.2).r-.5)); c+=cr*uFall*vec3(.35,.8,1.)*.32; }
    c=c*(.70+1.25*moon)+back*vec3(.19,.32,.44)*(.38+.9*max(dot(N,normalize(uMoon+vec3(0.,.3,0.))),0.));
    c=mix(c,uHaze,fogAmt(dist)); c*=mix(uDim,1.,.15);
    ${ht?"float k=.62*exp((WATER-vP.y)*.16); gl_FragColor=vec4(c*k,k);":"gl_FragColor=vec4(c+ign(gl_FragCoord.xy)/255.,1.);"} }`;r.add(ne(h,oe({vs:A(!1),fs:w(!1)}),0)),r.add(ne(_,oe({blend:!0,side:Ie,vs:A(!0),fs:w(!0)}),2));let E=[],S=[];for(let ht=0;ht<=6;ht++)E.push(-1,ht/6,0,1,ht/6,0);for(let ht=0;ht<6;ht++){let Pt=ht*2;S.push(Pt,Pt+1,Pt+2,Pt+1,Pt+3,Pt+2)}let m=s.length/8,M=Ee({position:[E,3]},S,m),P=[],R=[];for(let ht=0;ht<m;ht++)P.push(...s.slice(ht*8,ht*8+4)),R.push(...s.slice(ht*8+4,ht*8+8));le(M,"iA",P,4),le(M,"iB",R,4),wi(M,g,m);let L=Ee({position:[E,3]},S,v);L.setAttribute("iA",M.attributes.iA),L.setAttribute("iB",M.attributes.iB),wi(L,v>>0,v);let V=ht=>`attribute vec4 iA,iB; varying vec2 vQ; varying vec4 vB; varying float vD,vL;
  void main(){ float h=position.y; vec3 c=iA.xyz; float k=h*h; float sw=sin(uTime*.55+iB.x+c.x*.6)*.05+sin(uTime*.31+iB.x*2.)*.04;
    c.y-=h*iA.w; c.xz+=vec2(sw,sw*.6)*k*(1.+2.*uWind.w)+uWind.xz*k*.75*(.75+.25*sin(uTime*1.3+iB.x+h*3.));
    c.y+=dot(uWind.xz,uWind.xz)*k*.10; ${ht?"c.y=2.*WATER-c.y; c.x+=sin(c.y*8.+uTime*.9)*.05*(1.-.9*uMirror);":""}
    vec3 f=c-cameraPosition; vD=length(f); vec3 s=normalize(vec3(-f.z,0.,f.x)); vec3 w=c+s*position.x*iB.y; vQ=vec2(position.x,h*iA.w); vL=h; vB=iB; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,C=ht=>`varying vec2 vQ; varying vec4 vB; varying float vD,vL;
  void main(){ float x=abs(vQ.x), sd=vQ.x>0.?.5:0.; float y=vQ.y/(vB.y*3.1)+vB.z*7.+sd-x*.42; float cell=fract(y);
    float d=abs(cell-.5)*2.; float leaf=smoothstep(.62-.42*x,.30-.30*x,d)*smoothstep(1.,.80,x)*(.55+.45*hash(floor(y)+vB.x)); float a=max(leaf*.95,smoothstep(.11,.03,x)*.8); a*=smoothstep(1.,.80,vL)*smoothstep(0.,.05,vL);
    vec3 c=mix(vec3(.030,.090,.090),vec3(.070,.185,.140),leaf*(.5+.5*vB.z)); c+=vec3(.05,.085,.11)*(1.-vL);
    float on=smoothstep(vB.w*.45+vL*.45,vB.w*.45+vL*.45+.12,uVeins); float bead=fract(vL*1.5-uTime*.07+vB.z*3.); bead=pow(bead,7.)*(1.-smoothstep(.96,1.,bead));
    vec3 hue=mix(vec3(.30,.95,.42),vec3(.16,.62,.95),smoothstep(.15,.85,vB.z)); hue=mix(hue,vec3(.95,.38,.80),step(.86,vB.z)*.8);
    float wave=.5+.5*sin(uTime*.35+vB.x*.35+vL*2.5); float ga=a*on*(.05+.17*vL*vL+.10*wave*vL); vec3 l=hue*ga+mix(hue,vec3(1.),.35)*bead*on*a*(.55+.7*vB.z);
    float fo=fogAmt(vD); c=mix(c,uHaze,fo)*mix(uDim,1.,.15); a*=.93; float k=${ht?".34*smoothstep(3.,7.5,vD)":"1."}; gl_FragColor=vec4((c*a+l*(1.-fo*.5))*k,a*k*(1.-.35*on)); }`;r.add(ne(M,oe({blend:!0,side:ve,vs:V(!1),fs:C(!1)}),8)),r.add(ne(L,oe({blend:!0,side:ve,vs:V(!0),fs:C(!0)}),3));let U=[],N=[],z=14,O=16;for(let ht=0;ht<=O;ht++)for(let Pt=0;Pt<=z;Pt++){let nt=Pt/z*2-1,qt=ht/O,zt=.86+.34*qt,he=4.35-4.35*Math.pow(qt,1.25),Ut=.55-1.15*Math.sqrt(qt)+nt*nt*.35,Jt=nt*.95*zt;U.push(l.x+u*Jt+d*Ut,we+he,l.z+d*Jt-u*Ut),N.push(nt,qt)}let W=[];for(let ht=0;ht<O;ht++)for(let Pt=0;Pt<z;Pt++){let nt=ht*(z+1)+Pt,qt=nt+z+1;W.push(nt,qt,nt+1,nt+1,qt,qt+1)}let k=Ee({position:[U,3],aQ:[N,2]},W),Z=ht=>oe({blend:!0,side:ve,vs:`attribute vec2 aQ; varying vec2 vQ; void main(){ vQ=aQ; vec3 w=position; ${ht?"w.y=2.*WATER-w.y; w.x+=sin(w.y*7.+uTime)*.06*(1.-.9*uMirror);":""} gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fs:`varying vec2 vQ; void main(){ float t=vQ.y, x=vQ.x; float f=smoothstep(t-.02,t+.16,uFall*1.2);
      float a=texture2D(uNoise,vec2(x*.85,t*.33-uTime*.085)).r, b=texture2D(uNoise,vec2(x*2.3+.4,t*.55-uTime*.13)).r, s=texture2D(uNoise,vec2(x*5.1,t*.22-uTime*.10)).r;
      float e=smoothstep(1.,.62,abs(x)+(.5-a)*.5); float body=(.20+.95*smoothstep(.35,.85,a*.55+b*.5))*e; float sp=pow(smoothstep(.60,.92,s*.6+b*.45),2.)*e;
      vec3 c=mix(vec3(.20,.62,1.),vec3(.62,.95,1.),a)*body; c=mix(c,vec3(.72,.46,1.)*body,smoothstep(.45,1.,abs(x))*.55); c+=sp*vec3(1.,.96,.82)*1.0; c+=vec3(.6,.9,1.)*smoothstep(.80,1.,t)*(.35+.6*b)*e;
      float k=f*${ht?".40*(1.-.55*t*0.)*smoothstep(0.,.5,t)":"1."}*mix(uDim,1.,.3); gl_FragColor=vec4(c*k*.86,.45*e*f*${ht?".3":"1."}); }`});r.add(ne(k,Z(!1),7)),r.add(ne(k,Z(!0),3));let at=[],pt=[],Ct=3;for(let ht=0;ht<=Ct;ht++)at.push(-1,ht/Ct,0,1,ht/Ct,0);for(let ht=0;ht<Ct;ht++){let Pt=ht*2;pt.push(Pt,Pt+1,Pt+2,Pt+1,Pt+3,Pt+2)}let G=li(8),lt=520,ot=Ee({position:[at,3]},pt,lt),vt=[],ct=[],Rt=[[-68,3.4],[66,3.2],[-52,5.6],[60,5.5],[-24,9.5],[30,8.6],[95,4.5],[-100,4.4],[150,5],[-150,5]];for(let ht=0;ht<lt;ht++){let Pt=Rt[ht%Rt.length];if(ht>=300){let zt=[[-43,7.6,1.6],[52,7.3,1.5],[-43,7.6,1.6],[52,7.3,1.5],[21,13.6,1.9]][ht%5],he=Oi(zt[0],zt[1]),Ut=G()*6.28,Jt=.62+G()*.42;vt.push(he.x+Math.cos(Ut)*1.42*zt[2]*Jt,he.z+Math.sin(Ut)*1.12*zt[2]*Jt,.3+G()*.62,G()<.14?1:0),ct.push(G()*6.28,(G()-.5)*.8,(G()-.5)*.6,.022+G()*.02);continue}let nt=Oi(Pt[0]+(G()-.5)*60/Pt[1],Pt[1]+(G()-.5)*.9),qt=G()<.2;vt.push(nt.x,nt.z,.75+G()*.95,qt?1:0),ct.push(G()*6.28,(G()-.5)*.7,(G()-.5)*.5,.01+G()*.012)}let[Zt,Ot]=Yn(lt,ht=>Xn(vt[ht*4],vt[ht*4+1]),[[vt,4],[ct,4]]);return wi(ot,Ot,lt),le(ot,"iA",Zt[0],4),le(ot,"iB",Zt[1],4),r.add(ne(ot,oe({side:ve,vs:`attribute vec4 iA,iB; varying float vH,vC,vD,vX; void main(){ float h=position.y; vec3 c=vec3(iA.x,WATER+h*iA.z,iA.y); float k=h*h; c.xz+=iB.yz*k*(1.-iA.w*.7)+uWind.xz*k*.4+vec2(sin(uTime*.7+iB.x),cos(uTime*.5+iB.x))*.02*k*(1.+2.*uWind.w); c.y-=k*.12*(1.-iA.w);
      float head=iA.w*smoothstep(.70,.72,h)*smoothstep(1.01,.99,h); float wd=mix(iB.w*(1.-h*.88),mix(.006,.030,step(.74,h)*step(h,.98)),iA.w);
      vec3 f=c-cameraPosition; vD=length(f); vec3 s=normalize(vec3(-f.z,0.,f.x)); vec3 w=c+s*position.x*wd; vH=h; vC=head; vX=position.x; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fs:"varying float vH,vC,vD,vX; void main(){ vec3 c=mix(vec3(.022,.075,.070),vec3(.12,.30,.18),vH); c=mix(c,vec3(.15,.085,.07),vC); c+=smoothstep(.3,1.,-vX)*vec3(.09,.14,.17)*(.4+vH); c+=uVeins*vec3(.2,.7,.5)*smoothstep(.75,1.,vH)*.4*(1.-vC); c=mix(c,uHaze,fogAmt(vD)); gl_FragColor=vec4(c*mix(uDim,1.,.15),1.); }"}),0)),{group:r,fallAt:l}}function bx(n){let t=n.attributes.position.array,e=new Map,i=[],s=[];for(let r=0;r<t.length;r+=3){let a=t[r].toFixed(4)+t[r+1].toFixed(4)+t[r+2].toFixed(4),o=e.get(a);o===void 0&&(o=i.length/3,e.set(a,o),i.push(t[r],t[r+1],t[r+2])),s.push(o)}return{p:i,i:s}}var zi=16,Bc=.262,_d=[[[0,.004],[.05,.004],[.074,.014],[.086,.045],[.09,.085],[.086,.128],[.07,.168],[.05,.196],[.043,.214],[.042,.232],[.05,.25],[.057,.258],[.052,.262],[.043,.254]],[[0,.004],[.056,.004],[.072,.01],[.077,.032],[.077,.08],[.077,.13],[.075,.172],[.066,.198],[.056,.212],[.054,.232],[.06,.248],[.064,.256],[.06,.262],[.05,.254]],[[0,.004],[.044,.004],[.07,.016],[.092,.05],[.093,.078],[.076,.11],[.054,.138],[.042,.168],[.037,.196],[.036,.224],[.046,.25],[.056,.259],[.051,.262],[.038,.252]]];function yd(n,t){let e=_d[n];for(let i=1;i<12;i++)if(t<=e[i][1]){let s=e[i-1],r=e[i],a=(t-s[1])/Math.max(1e-5,r[1]-s[1]);return s[0]+(r[0]-s[0])*a}return .04}function vd(n){let t=n?10:18,e=n?8:13,i=_d.map(l=>{let u=new zn(l.map(f=>new D(f[0],f[1],0)),!1,"centripetal"),d=[];for(let f=0;f<=e;f++){let p=u.getPoint(f/e),v=u.getTangent(f/e);d.push([Math.max(0,p.x),p.y,v.y,-v.x])}return d}),s=[],r=[],a=[],o=[],c=[];for(let l=0;l<=e;l++)for(let u=0;u<=t;u++){let d=u/t*6.283185;o.push(Math.cos(d),Math.sin(d),d,0),s.push(...i[0][l]),r.push(...i[1][l]),a.push(...i[2][l])}for(let l=0;l<e;l++)for(let u=0;u<t;u++){let d=l*(t+1)+u,f=d+t+1;c.push(d,f,d+1,d+1,f,f+1)}return Ee({position:[new Array(o.length/4*3).fill(0),3],pA:[s,4],pB:[r,4],pC:[a,4],aT:[o,4]},c,zi)}var Do=class{constructor(){this.group=new Le;let t=this.geo=vd();this.pos=le(t,"iPos",new Float32Array(zi*4),4,!0),this.col=le(t,"iCol",new Float32Array(zi*4),4,!0),this.col2=le(t,"iCo2",new Float32Array(zi*3),3,!0),this.par=le(t,"iPar",new Float32Array(zi*4),4,!0);let e=f=>`attribute vec4 pA,pB,pC,aT,iPos,iCol,iPar; attribute vec3 iCo2; varying vec3 vP,vN,vL,vC2; varying vec4 vC,vR; varying float vAng;
    void main(){ float s=iPar.x; vec4 p=s<.5?pA:(s<1.5?pB:pC); float wob=1.+.022*sin(aT.z*2.+iPar.y*5.+p.y*22.)+.014*sin(aT.z*3.-iPar.y*3.);
      vec3 q=vec3(aT.x*p.x*wob,p.y,aT.y*p.x*wob); vec3 n=normalize(vec3(aT.x*p.z,p.w,aT.y*p.z)); vL=q; vec3 w=iPos.xyz+q*iPos.w;
      ${f?"w.y=2.*WATER-w.y; n.y=-n.y; w.x+=sin(w.y*30.+uTime*1.1)*.006*(1.-.9*uMirror);":""}
      vP=w; vN=n; vC=iCol; vC2=iCo2; vR=iPar; vAng=aT.z; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,i=(f,p)=>`varying vec3 vP,vN,vL,vC2; varying vec4 vC,vR; varying float vAng;
    void main(){ vec3 V=normalize(cameraPosition-vP); vec3 N=normalize(vN); ${f?"N=-N;":""} float nv=clamp(dot(N,V),0.,1.); float F=pow(1.-nv,2.6);
      float h=vL.y; float sw=.5+.5*sin(vAng*1.+h*34.+uTime*.22+vR.y*3.); vec3 G=mix(vC.rgb,vC2,smoothstep(.04,.17,h+(sw-.5)*.07)); float fill=vC.a; float breath=vR.z;
      float tw=vAng+h*26.+vR.y*4.; float thread=smoothstep(.93,.995,sin(tw*3.)) ; float thread2=smoothstep(.95,1.,sin(tw*3.+1.7));
      float bub=smoothstep(.79,.84,texture2D(uNoise,vec2(vAng*.45+vR.y,h*4.6)).r)*smoothstep(.23,.18,h);
      vec3 R=reflect(-V,N); vec3 env=skyAt(vec3(R.x,abs(R.y),R.z),2.);
      vec3 T=refract(-V,N,.72); vec3 ref=skyAt(vec3(-T.x,abs(T.y)*.7+.02,T.z),1.5);
      float band=smoothstep(.0,.05,h)*smoothstep(.27,.12,h);
      vec3 c=vec3(0.); float a;
      ${f?`
      a=.12+.34*F; c=ref*(.18+.35*F)+env*F*.4; float gl=exp(-pow((h-.070)/.080,2.)); c+=G*(.05+.34*gl)*(.5+.5*fill); c+=G*F*.34; c+=thread*mix(vec3(.4,.7,.7),G,.5)*.10;
      `:`
      a=.05+.40*F*F; c=ref*(.10+.22*F)+env*(.06+1.15*F);
      c+=(vec3(.30,.50,.60)+G*.55)*pow(1.-nv,4.)*.62;                                  // bright silhouette edge
      c+=G*(.04+.07*fill)*band+G*exp(-h*40.)*(.55+.45*fill)*(.35+.65*F);                 // light pooled in the thick base
      c+=(thread*vec3(.75,1.,.95)+thread2*vec3(1.,.72,.86))*(.06+.13*length(G))*band;  // blown-in threads
      c+=bub*(vec3(.18,.25,.28)+G*.5)*.45;
      vec3 rt=normalize(vec3(-V.z,0.,V.x)); float sx=dot(N,rt);                        // two tall studio-style highlights
      float hi=smoothstep(.055,.0,abs(sx+.62))*smoothstep(.02,.07,h)*smoothstep(.20,.13,h)+.55*smoothstep(.03,.0,abs(sx-.74))*smoothstep(.03,.06,h)*smoothstep(.19,.10,h);
      c+=hi*vec3(.80,.90,1.)*.42; c+=vec3(1.,.97,.88)*pow(max(dot(R,uMoon),0.),160.)*1.3;
      float lip=smoothstep(.243,.258,h); c+=lip*(vec3(.24,.34,.40)+G*.75+env*.6)*(.45+.8*F); a+=lip*.12;
      c+=G*breath*(.20+.9*F);`}
      ${p?"c=G*(.10+.55*nv)*(.3+.7*fill)*smoothstep(.27,.05,h)*.42+env*F*.12; a=0.;":"float mx=max(c.r,max(c.g,c.b)); c*=1./(1.+max(0.,mx-.55)*.75);"} c*=mix(uDim,1.,.45);
      gl_FragColor=vec4(c,a); }`;this.group.add(ne(t,oe({blend:!0,side:Ie,vs:e(!1),fs:i(!0,!1)}),12)),this.group.add(ne(t,oe({blend:!0,side:yi,vs:e(!1),fs:i(!1,!1)}),14));let s=this.geo2=vd(!0);for(let f of["iPos","iCol","iPar","iCo2"])s.setAttribute(f,t.attributes[f]);this.group.add(ne(s,oe({blend:!0,side:Ie,vs:e(!0),fs:i(!1,!0)}),4));let r=[],a=[],o=[],c=[],l=(f,p)=>{let x=r.length/3;for(let g=0;g<f.length;g++)for(let h=0;h<=10;h++){let _=h/10*6.283185,A=f[g],w=f[Math.max(0,g-1)],E=f[Math.min(f.length-1,g+1)],S=E[0]-w[0],m=E[1]-w[1],M=Math.hypot(S,m)||1;r.push(Math.cos(_)*A[0],A[1],Math.sin(_)*A[0]),a.push(Math.cos(_)*m/M,-S/M,Math.sin(_)*m/M),o.push(p,_,g/f.length)}for(let g=0;g<f.length-1;g++)for(let h=0;h<10;h++){let _=x+g*11+h,A=_+10+1;c.push(_,A,_+1,_+1,A,A+1)}};l([[.0405,.236],[.0425,.262],[.0455,.285],[.0445,.292],[.03,.296],[0,.297]],0),l([[.0445,.199],[.049,.201],[.05,.205],[.049,.209],[.05,.213],[.049,.217],[.0445,.219]],1);let u=this.geo3=Ee({position:[r,3],normal:[a,3],aK:[o,3]},c,zi);u.setAttribute("iPos",this.pos),u.setAttribute("iCol",this.col),this.cap=le(u,"iCap",new Float32Array(zi*2),2,!0),this.group.add(ne(u,oe({side:ve,vs:`attribute vec3 aK; attribute vec4 iPos,iCol; attribute vec2 iCap; varying vec3 vN,vP,vK; varying vec4 vC;
      void main(){ vec3 q=position; float nk=iCap.y<.5?.96:(iCap.y<1.5?1.22:.82); q.xz*=nk; if(aK.x<.5){ q.y+=(1.-iCap.x)*(1.-iCap.x)*.16; q*=step(.01,iCap.x); }
        vec3 w=iPos.xyz+q*iPos.w; vP=w; vN=normal; vK=aK; vC=iCol; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fs:`varying vec3 vN,vP,vK; varying vec4 vC; void main(){ vec3 V=normalize(cameraPosition-vP); vec3 N=normalize(vN); if(dot(N,V)<0.) N=-N; float g=texture2D(uNoise,vec2(vK.y*.9,vP.y*7.)).r;
        vec3 c=vK.x<.5?mix(vec3(.24,.145,.085),vec3(.52,.35,.22),g):mix(vec3(.30,.23,.15),vec3(.62,.51,.36),.5+.5*sin(vK.y*46.+vK.z*20.)); c*=.42+.8*max(dot(N,uMoon),0.); c+=vC.rgb*(vK.x<.5?.24*max(0.,.6-N.y):.20)*(.4+vC.a); c+=pow(1.-max(dot(N,V),0.),3.)*vec3(.16,.22,.28); gl_FragColor=vec4(c*mix(uDim,1.,.3),1.); }`}),0));let d=Bi(40);this.bPos=le(d,"iP",new Float32Array(160),4,!0),this.bCol=le(d,"iC",new Float32Array(160),4,!0),this.beads=0,this.beadGeo=d,this.group.add(ne(d,oe({blend:!0,vs:"attribute vec4 iP,iC; varying vec2 vQ; varying vec4 vC; void main(){ vQ=position.xy*1.9; vC=iC; vec4 v=viewMatrix*vec4(iP.xyz,1.); v.xy+=position.xy*iP.w*1.9; gl_Position=projectionMatrix*v; }",fs:`varying vec2 vQ; varying vec4 vC; // iC.a = hue index + filled amount * .9
      float shape(vec2 q,float k){ if(k<.5) return length(q); if(k<1.5) return abs(q.x)+abs(q.y)*.86; if(k<2.5){ q.y=-q.y; return max(abs(q.x)*.92+q.y*.55,-q.y*1.05)*1.12; } vec2 p=abs(q); return min(max(p.x*2.0,p.y*.94),max(p.y*2.0,p.x*.94)); }
      void main(){ float k=floor(vC.a+.001), f=(vC.a-k)/.9; float d=shape(vQ,k); float w=.05; float ring=smoothstep(w+.09,w,abs(d-.80)); float in_=smoothstep(.86,.70,d); float r=length(vQ);
        float halo=exp(-r*r*1.35)*smoothstep(1.9,1.2,r);
        vec3 c=vC.rgb*ring*mix(.80,1.,f)+vC.rgb*in_*(.10+.75*f)+vec3(1.)*in_*exp(-r*r*3.)*f*.75+vC.rgb*halo*(.10+.42*f); gl_FragColor=vec4(c,in_*.30*(1.-f)); }`}),15))}flush(){this.pos.needsUpdate=this.col.needsUpdate=this.col2.needsUpdate=this.par.needsUpdate=this.cap.needsUpdate=this.bPos.needsUpdate=this.bCol.needsUpdate=!0}bead(t,e,i,s,r,a){let o=this.beads++;if(o>=40)return;let c=this.bPos.array,l=this.bCol.array,u=Tn[r];c[o*4]=t,c[o*4+1]=e,c[o*4+2]=i,c[o*4+3]=s,l[o*4]=u[0],l[o*4+1]=u[1],l[o*4+2]=u[2],l[o*4+3]=r+a*.9}};var Hc=`varying vec2 vQ; varying vec4 vC; varying vec2 vK; // vK.x hue sign, vK.y nearness
void main(){ float r=length(vQ); if(r>1.) discard; float hal=exp(-r*r*7.)*.55+exp(-r*2.7)*.16; hal*=smoothstep(1.,.55,r);
  float core=smoothstep(.17,.03,r); float star=0.; vec2 q=vQ;
  if(vK.x>.5&&vK.x<1.5) star=exp(-abs(q.x*q.y)*240.)*exp(-r*5.5)*.6;                 // amber: four soft rays
  else if(vK.x>1.5&&vK.x<2.5) star=smoothstep(.055,.0,abs(r-.32))*.28;                 // pink: a ring
  else if(vK.x>2.5) star=exp(-abs((q.x-q.y*.577)*(q.x+q.y*.577)*q.x)*2600.)*exp(-r*6.)*.42; // sky: six rays
  vec2 wq=vec2(abs(q.x)-.15,q.y-.10); float wing=smoothstep(1.,.2,length(wq*vec2(7.,13.)))*vK.y*.30;
  vec3 c=vC.rgb*(hal*1.05+star+wing)+mix(vC.rgb,vec3(1.),.80)*core; gl_FragColor=vec4(c*vC.a,0.); }`,Qe={value:0},Vc={value:0},Gc={value:0},wx=[[0,[[92,98],[72,98],[55,105],[48,122],[44,141],[21,155],[44,169],[48,188],[55,205],[72,212],[92,212]]],[0,[[164,98],[184,98],[201,105],[208,122],[212,141],[235,155],[212,169],[208,188],[201,205],[184,212],[164,212]]],[0,Md(83,88,33,14)],[0,Md(173,88,33,14)],[1,[[61,87],[104,91]]],[1,[[195,87],[152,91]]],[1,Sd(83,90,21,10)],[1,Sd(173,90,21,10)],[3,[[72,97],[94,97]]],[3,[[162,97],[184,97]]],[3,[[67,160],[73,171],[85,174],[128,175],[171,174],[183,171],[189,160]]],[2,[[138,176],[138,201],[160,201],[160,176]]],[0,[[113,78],[143,78]]],[0,[[92,212],[164,212]]]];function Md(n,t,e,i){let s=[];for(let r=0;r<=i;r++)s.push([n+Math.cos(r/i*6.2832)*e,t+Math.sin(r/i*6.2832)*e]);return s}function Sd(n,t,e,i){let s=[];for(let r=0;r<=i;r++)s.push([n+Math.cos(r/i*3.1416)*e,t+Math.sin(r/i*3.1416)*e]);return s}var zc=34,Ax=-2,bd=28,wd=29;function kc(n,t,e){let i=(Ax+(n-128)/214*wd)*Math.PI/180,s=(bd-(t-134)/214*wd)*Math.PI/180,r=Math.cos(bd*Math.PI/180);return e.set(Math.sin(i/r)*Math.cos(s)*zc,Math.sin(s)*zc,-Math.cos(i/r)*Math.cos(s)*zc),e}function Ad(n,t){let e=li(77),i=Bi(n),s=new Float32Array(n*4),r=new Float32Array(n*4),a=new Float32Array(n*4),o=new D,c=0,l=[];for(let[L,V]of wx)for(let C=1;C<V.length;C++){let U=V[C-1],N=V[C],z=Math.hypot(U[0]-N[0],U[1]-N[1]);l.push([L,U,N,z]),c+=z}let u=Math.floor(n*.36),d=0,f=0;for(let L=0;L<n;L++){let V=e(),C,U,N;if(V<.5){let k=t[2+(e()*(t.length-2)|0)],Z=k[0]+(e()-.5)*2.4,at=k[1]+(e()-.5)*2.4;C=Math.atan2(Z,-at)*57.3,U=Math.max(2,Math.hypot(Z,at)),N=.12+Math.pow(e(),2)*1.6}else if(V<.8){let k=[[-37,7.4],[46,7.2],[112,9],[-118,9.5]][e()*4|0],Z=Oi(k[0],k[1]),at=Z.x+(e()-.5)*6,pt=Z.z+(e()-.5)*6;C=Math.atan2(at,-pt)*57.3,U=Math.max(2.6,Math.hypot(at,pt)),N=.2+e()*4.2}else C=e()*360,U=5+e()*17,N=.15+e()*e()*4.5;let z=Oi(C,U,N);s[L*4]=z.x,s[L*4+1]=z.y,s[L*4+2]=z.z,s[L*4+3]=e();let O=Math.abs((C+540)%360-180),W=[0,0,0,1,1,3,2][e()*7|0];if(L<u){for(f+=c/u;f>l[d][3]&&d<l.length-1;)f-=l[d][3],d++;let k=l[d],Z=Math.min(1,f/k[3]);kc(k[1][0]+(k[2][0]-k[1][0])*Z+(e()-.5)*1.3,k[1][1]+(k[2][1]-k[1][1])*Z+(e()-.5)*1.3,o),W=k[0],a[L*4+3]=.02+.45*L/u}else{let k=Math.pow(e(),.62),Z=e()<.5?0:Math.PI,at=k*6.2+Z+(e()+e()+e()-1.5)*(.85-.45*k),pt=1.2+k*21;o.set(Math.cos(at)*pt,(e()-.5)*1.6*(1-k),Math.sin(at)*pt),e()<.18&&o.multiplyScalar(.24),W=k<.25?1:[3,3,2,0][e()*4|0],a[L*4+3]=-(.42+.35*e())}a[L*4]=o.x,a[L*4+1]=o.y,a[L*4+2]=o.z,r[L*4]=W,r[L*4+1]=e()*6.28,r[L*4+2]=.3+e()*.5,r[L*4+3]=O}let[p,v]=Yn(n,L=>Xn(s[L*4],s[L*4+2]),[[s,4],[r,4],[a,4]],95);le(i,"iA",p[0],4),le(i,"iB",p[1],4),le(i,"iT",p[2],4),wi(i,v,n,!1,!0);let x=Bi(n>>1);for(let L of["iA","iB","iT"])x.setAttribute(L,i.attributes[L]);wi(x,v>>1,v>>1);let g=L=>`attribute vec4 iA,iB,iT; varying vec2 vQ; varying vec4 vC; varying vec2 vK; uniform float uRise,uAmb,uSpin;
  void main(){ float s=iA.w, ph=iB.y; vec3 p=iA.xyz; float t=uTime*iB.z;
    p+=vec3(sin(t*.62+ph)+.6*sin(t*.37+p.z),.55*sin(t*.53+ph*2.)+.3*sin(t*.9+p.x),cos(t*.51+ph*1.3)+.6*cos(t*.33+p.x))*.38; p.y=max(p.y,WATER+.05);
    p+=uWind.xyz*(.8+.6*sin(uTime*.5+ph))*min(p.y,1.6);
    float on=smoothstep(s,s+.06,uAmb*1.06); float pulse=.5+.5*sin(uTime*(.42+.22*s)+ph+p.x*.25); pulse=.26+.94*pulse*pulse;
    float size=.060+.050*s*s; float up=0.;
    if(uRise>0.){ float dl=abs(iT.w); up=smoothstep(dl,dl+.42,uRise); vec3 q=iT.xyz;
      if(iT.w<0.){ float a=uSpin; float c=cos(a),n=sin(a); q.xz=mat2(c,n,-n,c)*q.xz; float ti=.62; q.yz=mat2(cos(ti),sin(ti),-sin(ti),cos(ti))*q.yz; q+=vec3(2.,31.,-22.); }
      float mid=4.*up*(1.-up); float a=up*4.+ph; p=mix(p,q,up*up*(3.-2.*up))+vec3(cos(a),.8,sin(a))*mid*2.2; pulse=mix(pulse,(iT.w<0.?.72:.82)+.16*sin(uTime*.7+ph),up); on=max(on,smoothstep(0.,.05,uRise)); size=mix(size,iT.w<0.?.26+.20*s*s:.20+.26*s*s*s,up); }
    ${L?"p.y=2.*WATER-p.y; p.x+=sin(uTime*.8+p.z*3.)*.04*(1.-uMirror);":""}
    vec4 v=viewMatrix*vec4(p,1.); float d=-v.z; size=max(size,d*.0085*(1.-.4*up)); v.xy+=position.xy*size*step(.001,on); gl_Position=projectionMatrix*v;
    vec3 hue=iB.x<.5?LIME:(iB.x<1.5?AMBER:(iB.x<2.5?PINK:SKYB)); float fo=mix(exp(-d*.052),1.,up);
    vQ=position.xy; vK=vec2(iB.x>.5?-1.:0.,0.); vC=vec4(hue,pulse*on*fo*(1.-.62*uMist*(1.-up))*${L?".40*(1.+uMirror)*(1.-.75*up)":"1."}); }`,h=L=>oe({blend:!0,uniforms:{uRise:Qe,uAmb:Vc,uSpin:Gc},vs:g(L),fs:Hc}),_=new Le;_.add(ne(i,h(!1),9)),_.add(ne(x,h(!0),4));let A=[],w=[],E=[],S=new D,m=new D,M=new D,P=0;for(let L of l){kc(L[1][0],L[1][1],S),kc(L[2][0],L[2][1],m),M.copy(m).sub(S).cross(S).normalize().multiplyScalar(.045);let V=A.length/3;A.push(S.x-M.x,S.y-M.y,S.z-M.z,S.x+M.x,S.y+M.y,S.z+M.z,m.x-M.x,m.y-M.y,m.z-M.z,m.x+M.x,m.y+M.y,m.z+M.z);let C=P/c;P+=L[3];let U=P/c;w.push(C,-1,L[0],C,1,L[0],U,-1,L[0],U,1,L[0]),E.push(V,V+1,V+2,V+1,V+3,V+2)}let R=ne(Ee({position:[A,3],aA:[w,3]},E),oe({blend:!0,depthTest:!1,side:ve,uniforms:{uRise:Qe},vs:"attribute vec3 aA; varying vec3 vA; void main(){ vA=aA; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fs:"varying vec3 vA; uniform float uRise; void main(){ float t=smoothstep(.52+vA.x*.40,.60+vA.x*.40,uRise); vec3 c=vA.z<.5?LIME:(vA.z<1.5?AMBER:(vA.z<2.5?PINK:SKYB)); gl_FragColor=vec4(c*t*(1.-vA.y*vA.y)*.55,0.); }"}),1);return _.add(R),R.visible=!1,{group:_,lines:R}}var ce=236,Oo=0,gi=1,ri=2,Wc=3,Zn=4,Bo=5,wr=6,zo=7,Uo=class{constructor(){this.total=ce+6;let e=Bi(this.total);this.p=new Float32Array(ce*3),this.v=new Float32Array(ce*3),this.hue=new Uint8Array(ce),this.state=new Uint8Array(ce),this.own=new Int16Array(ce),this.slot=new Int16Array(ce),this.t=new Float32Array(ce),this.cur=new Float32Array(ce),this.b=new Float32Array(ce),this.seed=new Float32Array(ce),this.under=new Uint8Array(ce),this.o=new Float32Array(ce*3);let i=li(1234);for(let r=0;r<ce;r++)this.seed[r]=i();this.iP=le(e,"iP",new Float32Array(this.total*4),4,!0),this.iC=le(e,"iC",new Float32Array(this.total*4),4,!0),this.group=new Le;let s=r=>`attribute vec4 iP,iC; varying vec2 vQ; varying vec4 vC; varying vec2 vK;
    void main(){ vec3 p=iP.xyz; ${r?"p.y=2.*WATER-p.y; p.x+=sin(uTime*.9+p.z*6.)*.012*(1.-uMirror);":""} vec4 v=viewMatrix*vec4(p,1.); float d=-v.z; v.xy+=position.xy*max(iP.w,d*.007)*step(.0001,iC.a); gl_Position=projectionMatrix*v;
      float k=floor(iC.a/2.); float br=iC.a-k*2.; vec3 hue=k<.5?LIME:(k<1.5?AMBER:(k<2.5?PINK:SKYB)); vQ=position.xy; vK=vec2(k,smoothstep(1.3,.4,d)*step(iP.w,.12)); vC=vec4(hue,br*${r?".42*step(WATER,iP.y)":"1."}); }`;this.group.add(ne(e,oe({blend:!0,vs:s(!1),fs:Hc}),13)),this.group.add(ne(e,oe({blend:!0,vs:s(!0),fs:Hc}),4))}put(t,e,i,s,r,a,o){let c=this.iP.array,l=this.iC.array,u=t*4;c[u]=e,c[u+1]=i,c[u+2]=s,c[u+3]=r,l[u+3]=o<.004?0:a*2+Math.min(1.95,o)}flush(){this.iP.needsUpdate=this.iC.needsUpdate=!0}},si=46,Fo=class{constructor(){let t=new Pe,e=si*2*2;this.pos=new Float32Array(e*3),this.tan=new Float32Array(e*3);let i=new Float32Array(e*2),s=[];for(let r=0;r<2;r++)for(let a=0;a<si;a++)for(let o=0;o<2;o++){let c=(r*si+a)*2+o;i[c*2]=a/(si-1),i[c*2+1]=o*2-1}for(let r=0;r<2;r++)for(let a=0;a<si-1;a++){let o=(r*si+a)*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}this.aP=new Fe(this.pos,3),this.aT=new Fe(this.tan,3),this.aP.setUsage(bs),this.aT.setUsage(bs),t.setAttribute("position",this.aP),t.setAttribute("aT",this.aT),t.setAttribute("aA",new Fe(i,2)),t.setIndex(s),this.u={uK:{value:new Wt},uHA:{value:new D(.7,1,.4)},uHB:{value:new D(.7,1,.4)}},this.hist=[new Float32Array(si*3),new Float32Array(si*3)],this.acc=[0,0],this.init=[!1,!1],this.mesh=ne(t,oe({blend:!0,side:ve,uniforms:this.u,vs:`attribute vec3 aT; attribute vec2 aA; varying vec2 vA; varying float vS; uniform vec2 uK; void main(){ vec3 E=normalize(position-cameraPosition); vec3 s=cross(E,aT); s/=max(length(s),.0001); vS=float(gl_VertexID<${si*2}); float k=vS>.5?uK.x:uK.y; float w=.082*sin(3.1416*pow(aA.x,.42))*(1.-aA.x*.35)*(.35+.65*k); vA=aA; gl_Position=projectionMatrix*viewMatrix*vec4(position+s*aA.y*w,1.); }`,fs:"varying vec2 vA; varying float vS; uniform vec2 uK; uniform vec3 uHA,uHB; void main(){ float k=vS>.5?uK.x:uK.y; vec3 h=vS>.5?uHA:uHB; float n=texture2D(uNoise,vec2(vA.x*1.6-uTime*.35,vA.y*.22+vS*.4)).r; float e=1.-vA.y*vA.y; float th=smoothstep(.10,.0,abs(vA.y*.5-(n-.5)*1.5)); float c=smoothstep(.10,.0,abs(vA.y)); float th2=smoothstep(.07,.0,abs(vA.y*.5+(n-.5)*1.9-.10)); vec3 col=h*e*e*(.16+.62*n)+mix(h,vec3(1.),.5)*(th*.80*e+th2*.55*e+c*.30); float sp=smoothstep(.72,.90,texture2D(uNoise,vec2(vA.x*4.-uTime*.5,vA.y*.6+vS)).r)*e; col+=sp*vec3(1.,.97,.9)*.9; gl_FragColor=vec4(col*k*smoothstep(0.,.03,vA.x)*pow(1.-vA.x,1.1)*1.15,0.); }"}),16)}update(t,e,i,s,r,a){let o=this.hist[t];if(!this.init[t]){for(let u=0;u<si;u++)o[u*3]=e,o[u*3+1]=i,o[u*3+2]=s;this.init[t]=!0}for(this.acc[t]+=a;this.acc[t]>.026;)this.acc[t]-=.026,o.copyWithin(3,0,(si-1)*3),o[0]=e,o[1]=i,o[2]=s;o[0]=e,o[1]=i,o[2]=s;let c=this.pos,l=this.tan;for(let u=0;u<si;u++){let d=Math.max(0,u-1)*3,f=Math.min(si-1,u+1)*3,p=u*3,v=(t*si+u)*6,x=o[d]-o[f],g=o[d+1]-o[f+1],h=o[d+2]-o[f+2];c[v]=c[v+3]=o[p],c[v+1]=c[v+4]=o[p+1],c[v+2]=c[v+5]=o[p+2],l[v]=l[v+3]=x,l[v+1]=l[v+4]=g,l[v+2]=l[v+5]=h}this.aP.needsUpdate=this.aT.needsUpdate=!0,t===0?this.u.uK.value.x=r:this.u.uK.value.y=r}at(t,e,i){let s=this.hist[t],r=Math.min(si-1.01,e/.026),a=r|0,o=r-a,c=a*3,l=c+3;return i.x=s[c]+(s[l]-s[c])*o,i.y=s[c+1]+(s[l+1]-s[c+1])*o,i.z=s[c+2]+(s[l+2]-s[c+2])*o,i}};var Ex=[[0,1,2,3,4,4],[0,5,6,7,8,9],[0,10,11,12,13,14],[0,15,16,17,18,19],[0,20,21,22,23,24],[0,10,11,11,11,11]],Tx=[[.021,.0165,.0135,.0115,.0095,.008],[.02,.0155,.0125,.0102,.0088,.0072],[.02,.0155,.0128,.0104,.009,.0074],[.02,.0155,.0122,.0098,.0085,.007],[.02,.015,.0112,.0088,.0076,.0062],[.019,.0165,.011,.004,.002,.001]],ko=class{constructor(){let i=[],s=[],r=[],a=0;for(let o=0;o<2;o++)for(let c=0;c<6;c++){for(let l=0;l<=19;l++)for(let u=0;u<=7;u++)i.push(o*36+c*6,l/19,u/7*6.283185),s.push(o,c);for(let l=0;l<19;l++)for(let u=0;u<7;u++){let d=a+l*8+u,f=d+7+1;r.push(d,f,d+1,d+1,f,f+1)}a+=160}this.c=[];for(let o=0;o<72;o++)this.c.push(new $t);this.n=[new D(0,1,0),new D(0,1,0)],this.u={uC:{value:this.c},uPN:{value:this.n},uHOn:{value:new Wt},uTip:{value:new Wt}},this.mesh=ne(Ee({position:[i,3],aB:[s,2]},r),oe({side:ve,uniforms:this.u,vs:`attribute vec2 aB; uniform vec4 uC[72]; uniform vec3 uPN[2]; uniform vec2 uHOn,uTip; varying vec3 vP,vN; varying float vT,vG,vF;
      vec4 cr(vec4 a,vec4 b,vec4 c,vec4 d,float t){ return .5*((2.*b)+(-a+c)*t+(2.*a-5.*b+4.*c-d)*t*t+(-a+3.*b-3.*c+d)*t*t*t); }
      void main(){ int b=int(position.x+.5); float last=aB.y>4.5?2.35:(aB.y<.5?4.35:5.); float t=position.y*last; int i=min(int(t),4); float f=t-float(i);
        vec4 p0=uC[b+max(i-1,0)],p1=uC[b+i],p2=uC[b+min(i+1,5)],p3=uC[b+min(i+2,5)];
        vec4 c=cr(p0,p1,p2,p3,f), c2=cr(p0,p1,p2,p3,f+.02); vec3 d=c2.xyz-c.xyz; d=length(d)>1e-6?normalize(d):vec3(0.,0.,-1.);
        vec3 pn=aB.x<.5?uPN[0]:uPN[1]; vec3 b1=normalize(cross(d,pn)+vec3(1e-5)); vec3 b2=cross(b1,d);
        float cap=(last-t)/.42; float rad=c.w*(cap<1.?sqrt(max(0.,1.-(1.-cap)*(1.-cap))):1.); float fl=aB.y>4.5?2.05:1.;
        vec3 n=normalize(b1*cos(position.z)/fl+b2*sin(position.z)); vec3 w=c.xyz+(b1*cos(position.z)*fl+b2*sin(position.z))*rad; float on=aB.x<.5?uHOn.x:uHOn.y;
        vP=w; vN=n; vT=t; vF=aB.y; vG=aB.x<.5?uTip.x:uTip.y; gl_Position=on>.5?projectionMatrix*viewMatrix*vec4(w,1.):vec4(2.,2.,2.,1.); }`,fs:`varying vec3 vP,vN; varying float vT,vG,vF;
      void main(){ if(vT<.75&&ign(gl_FragCoord.xy)+.5>smoothstep(.0,.75,vT)) discard; vec3 V=normalize(cameraPosition-vP); vec3 N=normalize(vN); if(dot(N,V)<0.) N=-N; float nv=max(dot(N,V),0.);
        vec3 c=mix(vec3(.045,.105,.160),vec3(.120,.250,.300),.5+.5*N.y); c+=max(dot(N,uMoon),0.)*vec3(.10,.13,.17);
        float tip=vF<4.5?smoothstep(2.6,4.8,vT):0.; float rim=pow(1.-nv,2.4); c+=rim*mix(vec3(.20,.52,.56),vec3(.62,1.,.45),vG)*(.55+.40*tip+.25*vG);
        float v=smoothstep(.05,0.,abs(texture2D(uNoise,vP.xz*2.6+vP.y*1.7).r-.5)); c+=v*vec3(.35,.95,.55)*(.12+.30*vG)*smoothstep(.6,1.6,vT); c+=tip*vG*vec3(.60,.85,.28)*.42;
        gl_FragColor=vec4(c,1.); }`}),0)}set(t,e,i,s,r){for(let o=0;o<6;o++)for(let c=0;c<6;c++){let l=Ex[o][c]*3;this.c[t*36+o*6+c].set(e[l],e[l+1],e[l+2],Tx[o][c])}let a=t*36;for(let o of[1,2]){let c=this.c[a+30+o],l=this.c[a+6+o],u=this.c[a+24+o];c.x=(l.x+u.x)/2,c.y=(l.y+u.y)/2,c.z=(l.z+u.z)/2}this.n[t].set(i,s,r)}},Rx=[[.028,-.04,.04,.024,.02],[.008,-.043,.044,.028,.021],[-.012,-.037,.04,.026,.02],[-.03,-.028,.032,.019,.018]],Cs=new Float32Array(75);function Ed(n,t,e,i,s){let r=t?1:-1,a=0,o=(c,l,u)=>{Cs[a++]=c*r,Cs[a++]=l,Cs[a++]=u};o(0,-.004,.085),o(.022,.002,.055),o(.046,.012,.026),o(.06-i*.012,.022+i*.01,-.004),o(.066-i*.024,.028+i*.016,-.026);for(let c=0;c<4;c++){let l=Rx[c];o(l[0]*.72,0,.045);let u=l[0],d=.001,f=l[1],p=.1+.05*c;o(u,d,f);for(let v=2;v<5;v++)p+=.13+.04*c+e*(v===2?1.25:1.35),u+=l[0]*.1,d+=Math.sin(p)*l[v],f-=Math.cos(p)*l[v],o(u,d,f)}for(let c=0;c<75;c+=3){let l=Cs[c],u=Cs[c+1],d=Cs[c+2];n[c]=s[0]*l+s[4]*u+s[8]*d+s[12],n[c+1]=s[1]*l+s[5]*u+s[9]*d+s[13],n[c+2]=s[2]*l+s[6]*u+s[10]*d+s[14]}}var Cx=[0,2,4,7,9],Ai=n=>146.83*Math.pow(2,Math.floor(n/5)+Cx[(n%5+5)%5]/12),Ho=class{constructor(){this.ctx=null,this.muted=!1,this.quiet=!1,this.next=0}start(){if(this.ctx){this.ctx.state==="suspended"&&!this.muted&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t,i=e.currentTime;this.out=e.createGain(),this.out.gain.setValueAtTime(0,i),this.out.gain.linearRampToValueAtTime(this.muted?0:.8,i+2.5);let s=e.createDynamicsCompressor();s.threshold.value=-14,s.ratio.value=6,this.out.connect(s),s.connect(e.destination);let r=e.sampleRate*3.2|0,a=e.createBuffer(2,r,e.sampleRate);for(let x=0;x<2;x++){let g=a.getChannelData(x),h=0;for(let _=0;_<r;_++){let A=_/r;h+=(Math.random()*2-1-h)*(.75-.6*A),g[_]=h*Math.pow(1-A,2.6)}}this.verb=e.createConvolver(),this.verb.buffer=a;let o=e.createGain();o.gain.value=.55,this.verb.connect(o),o.connect(this.out);let c=e.createBuffer(1,e.sampleRate*4,e.sampleRate),l=c.getChannelData(0),u=0;for(let x=0;x<l.length;x++)u=u*.985+(Math.random()*2-1)*.09,l[x]=u;for(let x=0;x<4e3;x++)l[x]=l[x]*(x/4e3)+l[l.length-4e3+x]*(1-x/4e3);this.noise=c;let d=this.loop(c,.6);this.air=this.filt("lowpass",420,.4),this.airG=this.gain(.1),d.connect(this.air),this.air.connect(this.airG),this.airG.connect(this.out);let f=this.loop(c,1.7),p=this.filt("bandpass",900,.7);this.fallG=this.gain(0),f.connect(p),p.connect(this.fallG),this.fallG.connect(this.out),this.padG=this.gain(.05),this.padG.connect(this.verb),this.padG.connect(this.out);for(let[x,g]of[[Ai(0)/2,.5],[Ai(3)/2,.32],[Ai(5)/2*1.003,.28],[Ai(7)/2,.12]]){let h=e.createOscillator();h.type="sine",h.frequency.value=x;let _=this.gain(g*.6),A=e.createOscillator(),w=this.gain(g*.35);A.frequency.value=.03+Math.random()*.05,A.connect(w),w.connect(_.gain),h.connect(_),_.connect(this.padG),h.start(),A.start()}this.rib=e.createOscillator(),this.rib.type="triangle",this.rib.frequency.value=Ai(10),this.ribG=this.gain(0);let v=this.filt("lowpass",1500,.5);this.rib.connect(v),v.connect(this.ribG),this.ribG.connect(this.verb),this.rib.start()}gain(t){let e=this.ctx.createGain();return e.gain.value=t,e}filt(t,e,i){let s=this.ctx.createBiquadFilter();return s.type=t,s.frequency.value=e,s.Q.value=i,s}loop(t,e){let i=this.ctx.createBufferSource();return i.buffer=t,i.loop=!0,i.playbackRate.value=e,i.start(),i}mute(t){this.muted=t,this.ctx&&(this.out.gain.setTargetAtTime(t?0:.8,this.ctx.currentTime,.12),t||this.ctx.resume())}sleep(t){this.ctx&&(t?this.ctx.suspend():this.muted||this.ctx.resume())}get ok(){return this.ctx&&!this.muted&&this.ctx.state==="running"}tone(t,e,i,s=0,r="sine",a=0,o=.7){if(!this.ok)return;let c=this.ctx,l=c.currentTime+a,u=c.createOscillator(),d=this.gain(0),f=c.createStereoPanner();u.type=r,u.frequency.value=t,f.pan.value=Math.max(-1,Math.min(1,s)),d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(i,l+.008),d.gain.exponentialRampToValueAtTime(1e-4,l+e),u.connect(d),d.connect(f),f.connect(this.out);let p=this.gain(o);f.connect(p),p.connect(this.verb),u.start(l),u.stop(l+e+.05),u.onended=()=>{u.disconnect(),d.disconnect(),f.disconnect(),p.disconnect()}}land(t,e){let i=Ai(10+t);this.tone(i,1.3,.055,e),this.tone(i*2.76,.5,.012,e)}glass(t,e){let i=Ai(12+t%11);this.tone(i,2.4,.1,e),this.tone(i*2.32,1.3,.03,e),this.tone(i*4.25,.7,.014,e),this.tone(i*6.63,.35,.007,e)}done(t,e){[0,2,3,5,7,10].forEach((i,s)=>{this.tone(Ai(10+i+t%3),3.2,.075,e*.6,"sine",s*.13,1),this.tone(Ai(15+i+t%3)*1.002,2,.018,-e*.6,"triangle",s*.13+.06,1)})}cork(t){this.tone(190,.12,.16,t,"triangle",0,.2),this.tone(410,.06,.06,t,"sine",.01,.2)}drop(t){if(!this.ok)return;let e=this.ctx,i=e.currentTime,s=e.createOscillator(),r=this.gain(0),a=e.createStereoPanner();a.pan.value=t,s.frequency.setValueAtTime(420,i),s.frequency.exponentialRampToValueAtTime(1250,i+.09),r.gain.setValueAtTime(.07,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.16),s.connect(r),r.connect(a),a.connect(this.out),a.connect(this.verb),s.start(i),s.stop(i+.2)}shy(){this.tone(Ai(13),.5,.03,0,"sine"),this.tone(Ai(11),.7,.03,0,"sine",.09)}toad(t){if(!this.ok)return;let e=this.ctx,i=e.currentTime,s=e.createOscillator(),r=this.gain(0),a=e.createOscillator(),o=this.gain(0),c=this.filt("lowpass",t===3?520:760,3);s.type="sawtooth",a.type="square";let l=[.42,.22,.12,.85][t],u=[105,210,300,88][t],d=[82,70,520,58][t];s.frequency.setValueAtTime(u,i),s.frequency.exponentialRampToValueAtTime(d,i+l),a.frequency.value=[28,9,3,21][t],o.gain.value=t===0||t===3?.1:0,a.connect(o),o.connect(r.gain),r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(.13,i+.03),r.gain.linearRampToValueAtTime(1e-4,i+l),o.gain.setValueAtTime(o.gain.value,i+l*.7),o.gain.linearRampToValueAtTime(0,i+l),s.connect(c),c.connect(r),r.connect(this.out);let f=this.gain(.35);r.connect(f),f.connect(this.verb),s.start(i),a.start(i),s.stop(i+l+.05),a.stop(i+l+.05)}frame(t,e,i,s,r){if(!this.ok)return;let a=this.ctx.currentTime;this.ribG.gain.setTargetAtTime(e*(this.quiet?.015:.032),a,.12);let o=Math.round(9+Math.max(0,Math.min(1,(i-.45)/1.1))*9);if(this.rib.frequency.setTargetAtTime(Ai(o),a,.07),this.air.frequency.setTargetAtTime(380+s*900,a,.6),this.airG.gain.setTargetAtTime((this.quiet?.05:.1)+s*.16,a,.6),this.fallG.gain.setTargetAtTime(r*.045,a,1),(this.next-=t)<0){this.next=.9+Math.random()*3.2;let c=3300+Math.random()*900,l=Math.random()*1.6-.8,u=3+(Math.random()*3|0);for(let d=0;d<u;d++)this.tone(c,.045,.0045,l,"triangle",d*.062,.5);Math.random()<.13&&!this.quiet&&this.toad(0)}}};var Vo="Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";function Td(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t;let s=new Js(i);s.generateMipmaps=!0,s.minFilter=fi,s.anisotropy=4;let r={uMap:{value:s},uA:{value:0}},a=new Ve(new ln(1,t/n),oe({blend:!0,depthTest:!1,side:ve,uniforms:r,vs:"varying vec2 vQ; void main(){ vQ=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fs:"varying vec2 vQ; uniform sampler2D uMap; uniform float uA; void main(){ gl_FragColor=texture2D(uMap,vQ)*uA; }"}));return a.renderOrder=e,a.frustumCulled=!1,a.visible=!1,{c:i,x:i.getContext("2d"),t:s,u:r,m:a}}function qc(n,t,e,i,s,r){n.beginPath(),n.moveTo(t+r,e),n.arcTo(t+i,e,t+i,e+s,r),n.arcTo(t+i,e+s,t,e+s,r),n.arcTo(t,e+s,t,e,r),n.arcTo(t,e,t+i,e,r),n.closePath()}function Px(n,t,e,i,s){n.save(),n.translate(t,e),n.lineWidth=i*.05,n.strokeStyle=s?"#ffd6ea":"rgba(190,215,220,.45)";for(let[r,a]of[[-1.15,.82],[1.15,.82],[-.62,.95],[.62,.95],[0,1]]){if(n.save(),n.rotate(r),n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-i*.4,-i*.36,-i*.24,-i*.78*a,0,-i*a),n.bezierCurveTo(i*.24,-i*.78*a,i*.4,-i*.36,0,0),s){let o=n.createLinearGradient(0,0,0,-i);o.addColorStop(0,"#ffd27a"),o.addColorStop(.45,"#ff6bb3"),o.addColorStop(1,"#ff3d9a"),n.fillStyle=o,n.fill()}n.stroke(),n.restore()}n.restore()}var Go=class{constructor(){this.group=new Le,this.sub=Td(1024,176,31),this.pan=Td(1024,768,32),this.group.add(this.sub.m,this.pan.m),this.sub.m.scale.setScalar(1.02),this.pan.m.scale.setScalar(.74),this.subYaw=0,this.subText="",this.subOn=0,this.panOn=!1,this.buttons=[],this.hover=-1,this.dwell=0,this.bar=ne(Ee({position:[[0,0,0,1,0,0,1,1,0,0,1,0],3]},[0,1,2,0,2,3]),oe({blend:!0,depthTest:!1,side:ve,uniforms:{uK:{value:0}},vs:"void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fs:"void main(){ gl_FragColor=vec4(.72,1.,.23,1.)*.95; }"}),33),this.bar.matrixAutoUpdate=!0,this.bar.visible=!1,this.pan.m.add(this.bar),this.ray=new Bn,this.inv=new fe,this.v=new D}subtitle(t){if(this.subOn=t?1:0,!t||t===this.subText)return;this.subText=t;let{c:e,x:i,t:s}=this.sub;i.clearRect(0,0,e.width,e.height),i.font=`600 40px ${Vo}`,i.textAlign="center",i.textBaseline="middle";let r=t.split(" "),a=[""];for(let l of r){let u=a.length-1;i.measureText(a[u]+" "+l).width>900?a.push(l):a[u]+=(a[u]?" ":"")+l}let o=Math.max(...a.map(l=>i.measureText(l).width))+72,c=a.length*52+34;qc(i,(1024-o)/2,88-c/2,o,c,20),i.fillStyle="rgba(6,18,28,.72)",i.fill(),i.fillStyle="#f3fbf2",a.forEach((l,u)=>i.fillText(l,512,88+(u-(a.length-1)/2)*52)),s.needsUpdate=!0}panel(t,e,i,s=-1){let{c:r,x:a,t:o}=this.pan;a.clearRect(0,0,1024,768),qc(a,6,6,1012,756,34),a.fillStyle="rgba(7,20,31,.86)",a.fill(),a.lineWidth=3,a.strokeStyle="rgba(184,255,59,.45)",a.stroke(),a.textAlign="center",a.textBaseline="middle",a.fillStyle="#ffffff",a.font=`800 58px ${Vo}`,a.fillText(t,512,82);let c=150;if(s>=0){for(let g=0;g<3;g++)Px(a,512+(g-1)*170,262,92,g<s);c=312}e&&(a.font=`500 34px ${Vo}`,a.fillStyle="#cfe3df",a.fillText(e,512,c),c+=26);let l=i.length,u=l>3?2:1,d=Math.ceil(l/u),f=c+30,p=20,v=Math.min(104,(728-f-p*(d-1))/d),x=u===2?450:620;this.buttons=[],i.forEach(([g,h],_)=>{let A=_%u,w=_/u|0,E=u===2?52+A*(x+20):(1024-x)/2,S=f+w*(v+p);qc(a,E,S,x,v,12),a.fillStyle=_===0?"#b8ff3b":"rgba(125,211,252,.13)",a.fill(),_&&(a.lineWidth=2,a.strokeStyle="rgba(125,211,252,.55)",a.stroke()),a.fillStyle=_===0?"#0f1f17":"#eaf7ff",a.font=`700 38px ${Vo}`,a.fillText(h,E+x/2,S+v/2-3),this.buttons.push({id:g,X:E,Y:S,W:x,H:v})}),o.needsUpdate=!0,this.panOn=!0,this.hover=-1,this.dwell=-.4}hide(){this.panOn=!1,this.hover=-1}place(t,e){let i=this.pan.m;i.position.set(t.x-Math.sin(e)*.98,t.y-.1,t.z-Math.cos(e)*.98),i.lookAt(t.x,t.y,t.z),i.updateMatrixWorld(!0)}hit(t,e){let i=this.pan.m;if(!this.panOn)return-1;this.inv.copy(i.matrixWorld).invert(),this.ray.origin.copy(t),this.ray.direction.copy(e),this.ray.applyMatrix4(this.inv);let s=this.ray;if(Math.abs(s.direction.z)<1e-5)return-1;let r=-s.origin.z/s.direction.z;if(r<0)return-1;let a=(s.origin.x+s.direction.x*r+.5)*1024,o=(.375-(s.origin.y+s.direction.y*r))*1024;for(let c=0;c<this.buttons.length;c++){let l=this.buttons[c];if(a>l.X&&a<l.X+l.W&&o>l.Y&&o<l.Y+l.H)return c}return-1}update(t,e,i,s){let r=this.sub,a=s-this.subYaw;a=Math.atan2(Math.sin(a),Math.cos(a)),(Math.abs(a)>.3||this.follow)&&(this.follow=Math.abs(a)>.03,this.subYaw+=a*(1-Math.exp(-2.2*t))),r.u.uA.value=me(r.u.uA.value,this.subOn,5,t),r.m.visible=r.u.uA.value>.01,r.m.position.set(e.x-Math.sin(this.subYaw)*1.45,e.y-.16,e.z-Math.cos(this.subYaw)*1.45),r.m.rotation.set(-.06,this.subYaw,0,"YXZ"),this.panOn&&(r.m.position.y-=.5);let o=this.pan;o.u.uA.value=me(o.u.uA.value,this.panOn?1:0,7,t),o.m.visible=o.u.uA.value>.01;let c=null;if(this.bar.visible=!1,this.panOn){let l=this.hit(e,i);if(l!==this.hover?(this.hover=l,this.dwell=0):l>=0&&(this.dwell+=t),l>=0){let u=this.buttons[l],d=ae(this.dwell/1.5,0,1);this.bar.visible=!0,this.bar.position.set(u.X/1024-.5+.012,.375-(u.Y+u.H-8)/1024,.002),this.bar.scale.set(Math.max(.001,d*(u.W/1024-.024)),.006,1),l===0&&(this.bar.position.y-=.014),d>=1&&(c=u.id,this.dwell=-1)}}return c}};var Ar=class{constructor(t){this.i=t,this.on=!1,this.kind="none",this.pos=new D(0,.9,-.5),this.vel=new D,this.dir=new D(0,0,-1),this.org=new D,this.speed=0,this.calm=0,this.open=1,this.tips=new Float32Array(15),this.hasTips=!1,this.nrm=new D(0,1,0),this.fast=0,this.age=0,this.last=new D,this.nf=0,this.aim=new D(0,0,-1),this.aimO=new D,this.haptic=null}step(t,e,i,s,r){this.on||(this.on=!0,this.last.set(e,i,s),this.pos.set(e,i,s),this.age=0,this.vel.set(0,0,0),this.calm=0,this.fast=0),this.age+=t;let a=t>0?1/t:0,o=1-Math.exp(-12*t);this.vel.x+=((e-this.last.x)*a-this.vel.x)*o,this.vel.y+=((i-this.last.y)*a-this.vel.y)*o,this.vel.z+=((s-this.last.z)*a-this.vel.z)*o,this.last.set(e,i,s),this.pos.set(e,i,s),this.speed=this.vel.length(),this.calm=me(this.calm,1-ni(this.kind==="hand"||this.kind==="controller"?.12:.3,this.kind==="hand"||this.kind==="controller"?.42:1,this.speed),this.speed>.6?6:2.2,t),this.fast=this.speed>r&&this.age>.4?this.fast+t:Math.max(0,this.fast-t*3)}off(){this.on=!1,this.calm=0,this.speed=0,this.fast=0,this.hasTips=!1}},Ix=new We,Xc=new fe,N1=new D,D1=new D(1,1,1),Ps=new D,Yc=new D,Wo=new D,Lx=new D(0,1,0),qo=class{constructor(t){this.hands=t,this.J=[new Float32Array(75),new Float32Array(75)],this.M=new Float32Array(400),this.spaces=new Map,this.trig=[0,0],this.lost=0,this.selects=[],this.seen=!1,this.curl=[0,0]}reset(){this.spaces.clear(),this.lost=0,this.selects.length=0}joints(t){let e=this.spaces.get(t);return e||(e=Array.from(t.values()),this.spaces.set(t,e)),e}update(t,e,i,s,r,a){let o=!1,c=this.hands.u.uHOn.value,l=!1,u=!1;for(let d of s.inputSources){let f=d.handedness==="left"?0:d.handedness==="right"?1:-1;if(f<0)continue;let p=r[f],v=d.targetRaySpace&&e.getPose(d.targetRaySpace,i);if(v){let E=v.transform,S=E.orientation;p.aimO.set(E.position.x,E.position.y,E.position.z),p.aim.set(0,0,-1).applyQuaternion(Ix.set(S.x,S.y,S.z,S.w))}let x=this.J[f],g=this.M,h=!1;if(d.hand){let E=this.joints(d.hand);if(e.fillPoses)h=e.fillPoses(E,i,g);else{h=!0;for(let S=0;S<25;S++){let m=e.getJointPose(E[S],i);if(!m){h=!1;break}g.set(m.transform.matrix,S*16)}}if(h){for(let P=0;P<25;P++)x[P*3]=g[P*16+12],x[P*3+1]=g[P*16+13],x[P*3+2]=g[P*16+14];let S=160;p.nrm.set(-g[S+4],-g[S+5],-g[S+6]),p.kind="hand";let m=0;for(let P=1;P<5;P++){let R=(P*5+4)*3;m+=Math.hypot(x[R]-x[0],x[R+1]-x[1],x[R+2]-x[2])*.25}let M=Math.hypot(x[33]-x[0],x[34]-x[1],x[35]-x[2])||.09;p.open=ni(1.12,1.5,m/M),p.dir.set(x[33]-x[0],x[34]-x[1],x[35]-x[2]).normalize()}}else if(d.gripSpace){let E=e.getPose(d.gripSpace,i);if(E&&v){h=!0;let S=E.transform.position,m=d.gamepad?d.gamepad.buttons:null,M=m?Math.max(m[0]?m[0].value:0,m[1]?m[1].value:0):0;this.curl[f]=me(this.curl[f],M,14,t),Wo.copy(p.aim).negate(),Ps.crossVectors(Lx,Wo),Ps.lengthSq()<1e-4&&Ps.set(1,0,0),Ps.normalize(),Yc.crossVectors(Wo,Ps).normalize(),Xc.makeBasis(Ps,Yc,Wo),Xc.setPosition(S.x,S.y,S.z),Ed(x,f,this.curl[f],this.curl[f],Xc.elements),p.nrm.copy(Yc),p.dir.copy(p.aim),p.open=1-ni(.35,.8,this.curl[f]),p.kind="controller",p.haptic=d.gamepad&&d.gamepad.hapticActuators?d.gamepad.hapticActuators[0]:null}}if(!h||(o=!0,f?u=!0:l=!0,a))continue;this.hands.set(f,x,p.nrm.x,p.nrm.y,p.nrm.z);let _=(x[30]+x[33])/2+p.nrm.x*.055+p.dir.x*.035,A=(x[31]+x[34])/2+p.nrm.y*.055+p.dir.y*.035,w=(x[32]+x[35])/2+p.nrm.z*.055+p.dir.z*.035;p.step(t,_,A,w,1.35),p.org.copy(p.pos),p.hasTips=!0;for(let E=0;E<5;E++){let S=(E===0?4:E*5+4)*3;p.tips[E*3]=x[S]+p.nrm.x*.012,p.tips[E*3+1]=x[S+1]+p.nrm.y*.012+.006,p.tips[E*3+2]=x[S+2]+p.nrm.z*.012}}a&&(l=u=!1),!l&&r[0].kind!=="gaze"&&r[0].off(),u||r[1].off(),c.set(l?1:0,u?1:0),this.lost=o?0:this.lost+t,this.gaze=a||this.lost>1.5,o&&!a&&r[0].kind==="gaze"&&(r[0].off(),r[0].kind="none")}};function Zc(n,t,e,i){let s=n.x,r=n.y-.92,a=n.z+.05,o=s*t.x+r*t.y+a*t.z,c=s*s+r*r+a*a-e*e,l=o*o-c,u=l>0?Math.max(.35,-o+Math.sqrt(l)):1;return i.copy(n).addScaledVector(t,ae(u,.35,2.2))}var Xo=class{constructor(t){this.el=t,this.x=0,this.y=-.1,this.tx=0,this.ty=-.1,this.yaw=0,this.pitch=0,this.ly=0,this.lp=0,this.vy=0,this.vp=0,this.keys={},this.enabled=!1,this.present=!1,this.drag=null,this.ptr=new Map,this.space=!1,this.touch=!1,this.press=0;let e=i=>{let s=t.getBoundingClientRect();return[(i.clientX-s.left)/s.width*2-1,1-(i.clientY-s.top)/s.height*2]};this.h={pointermove:i=>{if(!this.enabled)return;let s=this.ptr.get(i.pointerId);if(s){let a=i.clientX-s.x,o=i.clientY-s.y;if(s.x=i.clientX,s.y=i.clientY,this.look(i)){this.yaw+=a*.0032,this.pitch+=o*.0026;return}}let r=e(i);this.tx=r[0],this.ty=r[1],this.present=!0},pointerdown:i=>{if(this.enabled){this.touch=i.pointerType==="touch",this.ptr.set(i.pointerId,{x:i.clientX,y:i.clientY,b:i.button});try{t.setPointerCapture(i.pointerId)}catch{}if(!this.look(i)){let s=e(i);this.tx=s[0],this.ty=s[1],this.touch&&!this.present&&(this.x=s[0],this.y=s[1]),this.present=!0}}},pointerup:i=>{this.ptr.delete(i.pointerId)},pointercancel:i=>{this.ptr.delete(i.pointerId)},contextmenu:i=>{this.enabled&&i.preventDefault()}};for(let i in this.h)t.addEventListener(i,this.h[i]);this.kd=i=>{!this.enabled||i.ctrlKey||i.metaKey||i.altKey||i.target.closest&&i.target.closest("button,a,input,select,summary")&&i.code==="Space"||/^Arrow|^Space$/.test(i.code)&&(i.preventDefault(),this.keys[i.code]=!0,this.present=!0)},this.ku=i=>{this.keys[i.code]=!1},this.blur=()=>{this.keys={},this.ptr.clear()},addEventListener("keydown",this.kd),addEventListener("keyup",this.ku),addEventListener("blur",this.blur)}look(t){return t.pointerType==="touch"?this.ptr.size>1:this.ptr.size>0}update(t){let e=this.keys,i=.95*t;if(e.ArrowLeft&&(this.tx-=i),e.ArrowRight&&(this.tx+=i),e.ArrowUp&&(this.ty+=i),e.ArrowDown&&(this.ty-=i),this.space=!!e.Space,(e.ArrowLeft||e.ArrowRight||e.ArrowUp||e.ArrowDown)&&(this.tx=ae(this.tx,-1.15,1.15),this.ty=ae(this.ty,-1.1,1.1)),this.present){let s=Math.abs(this.tx)>.86?Math.sign(this.tx)*(Math.abs(this.tx)-.86)*3:0,r=Math.abs(this.ty)>.88?Math.sign(this.ty)*(Math.abs(this.ty)-.88)*2.4:0;this.ly=ae(this.ly-s*t*1.1,-.5,.5),this.lp=ae(this.lp+r*t*.7,-.3,.3),Math.abs(this.tx)<.7&&(this.ly=me(this.ly,0,.5,t)),Math.abs(this.ty)<.7&&(this.lp=me(this.lp,0,.5,t))}this.yaw=ae(this.yaw,-1.25,1.25),this.pitch=ae(this.pitch,-.55,.95),this.x=me(this.x,ae(this.tx,-1,1),7,t),this.y=me(this.y,ae(this.ty,-1,1),7,t)}center(){this.yaw=this.pitch=this.ly=this.lp=0}};var Is=[{name:"First light",jars:[{s:0,az:-21,need:[4,0,0,0]},{s:2,az:23,need:[2,3,0,0]}],open:"Hold still near the lights. They come to calm hands."},{name:"The wind",wind:1,jars:[{s:1,az:-46,need:[3,0,0,2]},{s:0,az:-19,need:[0,2,0,3]},{s:2,az:31,need:[2,2,0,2]}],open:"A breeze tonight. Go with it, not against it."},{name:"Toad tax",toad:1,jars:[{s:2,az:-45,need:[0,0,5,0]},{s:1,az:-18,need:[3,0,3,0]},{s:0,az:32,need:[0,3,2,1]}],open:"The toad is awake, and he likes snacks."},{name:"Sleepy mist",mist:1,toad:1,jars:[{s:0,az:-46,need:[4,0,2,0],breath:1},{s:2,az:-19,need:[0,3,0,3],breath:1},{s:1,az:31,need:[2,2,2,0],breath:1}],open:"Mist. Your hand is a lamp. Move it slowly."},{name:"Mirror pond",mirror:1,toad:1,under:[0,0,1,1],jars:[{s:1,az:-51,need:[2,0,3,0]},{s:0,az:-23,need:[0,0,2,4]},{s:2,az:24,need:[0,3,0,3]},{s:0,az:51,need:[2,2,2,2],breath:1}],open:"Some lights live only in the reflection. Point down at the water and wait."}],Rd=[{veins:.1,bloom:.1,fall:0,koi:0,aurora:0,amb:.3},{veins:1,bloom:.5,fall:0,koi:0,aurora:0,amb:.5},{veins:1,bloom:1,fall:1,koi:0,aurora:0,amb:.62},{veins:1,bloom:1,fall:1,koi:1,aurora:.15,amb:.75},{veins:1,bloom:1,fall:1,koi:1,aurora:.55,amb:.9}],Nx=[[{bloom:.5,amb:.42,say:"The lotus heard that."},{veins:1,amb:.5,say:"Now the willows are awake."}],[{amb:.56,bloom:.75,say:"One jar. The rest of the pond is watching."},{fall:1,say:"Listen. Something started falling, and it is not water."},{bloom:1,amb:.62,say:"Every lotus on the pond is open."}],[{koi:.5,say:"Look down. The koi are up late."},{koi:1,say:"They brought friends."},{amb:.75,aurora:.15,say:"There is color in the sky."}],[{aurora:.3,say:"The mist is thinning."},{aurora:.42,say:"Breathe out. So did the jar."},{aurora:.55,amb:.9,say:"There it is."}],[{aurora:.7,say:"As above."},{aurora:.8,say:"So below."},{amb:1,say:"One more. Take your time."},{aurora:1,say:"All of them. Every jar you filled."}]],Yo=new D(.12,.52,-2.2),ke=new D,Ge=new D,Zo=new D,Cd=new D,fn=n=>ae(n/1.4,-1,1),Jo=class{constructor(t){Object.assign(this,t),this.state="idle",this.night=0,this.t=0,this.spread=1,this.quiet=!1,this.best=[0,0,0,0,0],this.lv={veins:0,bloom:0,fall:0,koi:0,aurora:0,amb:0,mist:0,mirror:0},this.go={...this.lv},this.jars_=[];for(let e=0;e<zi;e++)this.jars_.push({i:e,on:!1,s:0,need:[0,0,0,0],got:[0,0,0,0],pend:[0,0,0,0],x:0,y:-1,z:-1,tx:0,ty:0,tz:0,done:!1,cap:0,capTo:0,heat:0,gap:0,r:0,g:0,b:0,r2:0,g2:0,b2:0,fill:0,breath:0,br:1,live:!1,wake:0,k:0,flash:0,wrong:0,sc:1,total:0});this.count=[0,0],this.free=new Int16Array(ce),this.nfree=0,this.pop=[0,0,0,0],this.under=[0,0,0,0],this.sayT=0,this.hintT=0,this.hints={},this.windT=0,this.wind=new D,this.gust=0,this.tq={mode:"idle",t:14,fly:-1,charm:0},this.bub={on:!1,p:new D,t:0,fly:-1},this.boid=0,this.lantern=this.jars_[0],this.lampOn=!1,this.lampHeat=0,this.stats={startles:0,stolen:0,charmed:0,jars:0}}say(t,e=5.5){this.sayT=e,this.onSay(t)}levels(t){Object.assign(this.go,t)}reset(){this.near.state.fill(0);for(let e of this.jars_)e.on=e.live=e.done=!1,e.fill=e.cap=e.capTo=0,e.y=-1;this.archived=0,Qe.value=0,this.ambient.lines.visible=!1,this.bub.on=!1,this.tq.mode="idle",this.tq.t=14}place(t,e,i,s){let r=e*this.spread*qn;t.tx=Math.sin(r)*i,t.tz=-Math.cos(r)*i,t.ty=s}setup(t,e,i){t.on=t.live=!0,t.done=!1,t.s=e.s;for(let s=0;s<4;s++)t.need[s]=e.need[s],t.got[s]=t.pend[s]=0;t.total=e.need[0]+e.need[1]+e.need[2]+e.need[3],t.cap=t.capTo=0,t.fill=t.r=t.g=t.b=t.r2=t.g2=t.b2=0,t.heat=t.gap=t.wrong=0,t.breath=e.breath||0,t.k=i,t.az=e.az,t.sc=1,this.place(t,e.az,.66+Math.abs(e.az)*8e-4,.62),t.x=t.tx*1.05,t.z=t.tz*1.05,t.y=-.42-i*.12}begin(t){(t===0||this.state==="idle"||this.state==="glow")&&this.reset(),this.archive(),this.state="night",this.night=t;let e=Is[t];this.stats={startles:0,stolen:0,charmed:0,jars:0},this.hintT=0,this.hints={};let i=0;for(let r of this.jars_)r.on&&r!==this.lantern&&i++;let s=0;for(let r=0;r<t;r++)s+=Is[r].jars.length;if(i<s){let r=0;for(let a=0;a<t;a++)for(let o of Is[a].jars){if(r++<i)continue;let c=this.freeJar();this.setup(c,o,0),c.live=!1,c.done=!0,c.cap=c.capTo=1,this.ringSpot(c),c.x=c.tx,c.y=c.ty,c.z=c.tz;for(let l=0;l<4;l++)for(let u=0;u<o.need[l];u++){let d=this.spawn(l);d>=0&&(this.near.state[d]=Zn,this.near.own[d]=c.i,this.near.b[d]=1),c.got[l]++}this.tint(c),c.fill=1}}e.jars.forEach((r,a)=>this.setup(this.freeJar(),r,a)),this.levels(Rd[t]),this.go.mist=e.mist?1:0,this.go.mirror=e.mirror?1:0,this.under=e.under||[0,0,0,0],this.pop=[0,1,2,3].map(r=>{let a=0;for(let o of e.jars)a+=o.need[r];return a?Math.max(7,Math.min(13,a+3)):t>0?3:0}),this.tq.mode="idle",this.tq.t=15,this.windT=6,this.say(e.open,7),this.audio.drop(0)}glow(){this.reset(),this.state="glow",this.night=5,[[0,-48],[2,-20],[1,24],[0,48]].forEach(([t,e],i)=>{let s=this.freeJar();this.setup(s,{s:t,az:e,need:[0,0,0,0]},i),s.total=12}),this.levels({...Rd[4],aurora:.8,amb:1,mist:0,mirror:.35}),this.under=[0,0,0,0],this.pop=[15,13,12,12],this.say("No jars to finish. Nothing to win. Just glow.",7)}finale(){this.state="finale",this.ft=0;for(let t of this.jars_)t.live&&(t.live=!1);this.go.mist=0,this.go.mirror=1,this.go.aurora=.75,this.go.amb=1,this.pop=[0,0,0,0],this.ambient.lines.visible=!0,this.say("You kept them safe. Now let them go.",6),this.archive()}freeJar(){for(let t of this.jars_)if(!t.on&&t!==this.lantern)return t;return this.jars_[1]}ringSpot(t){let e=this.archived++,s=[-30,27,-62,61,-43,42,-82,80,-17,15,-53,52,-72,70][e%14],r=1.95+.42*(e*7%4)+(Math.abs(s)<20?1.4:0);this.place(t,s,r,.02+.11*(e*5%4)),t.sc=1.12}archive(){this.archived===void 0&&(this.archived=0);for(let t of this.jars_)t.on&&t!==this.lantern&&!t.arch&&t.ty>.5&&(t.live=!1,this.ringSpot(t))}spawn(t){let e=this.near;for(let i=0;i<ce;i++)if(e.state[i]===Oo){let s=e.seed[i],r=(s*2-1)*1.1*this.spread+.1,a=2.6+s,o=i*3;return e.p[o]=Math.sin(r)*a,e.p[o+1]=this.under[t]?we-.2:.7+s*7.7%1*1.2,e.p[o+2]=-Math.cos(r)*a,e.v[o]=e.v[o+1]=e.v[o+2]=0,e.hue[i]=t,e.state[i]=gi,e.b[i]=0,e.cur[i]=0,e.t[i]=0,e.under[i]=this.under[t],i}return-1}tint(t){let e=t.got[0]+t.got[1]+t.got[2]+t.got[3];if(e){let i=0;for(let o=1;o<4;o++)t.got[o]>t.got[i]&&(i=o);let s=-1;for(let o=0;o<4;o++)o!==i&&t.got[o]&&(s<0||t.got[o]>t.got[s])&&(s=o);s<0&&(s=i);let r=Tn[i],a=Tn[s];t.r=r[0],t.g=r[1],t.b=r[2],t.r2=a[0],t.g2=a[1],t.b2=a[2]}t.fillTo=e?.25+.75*e/Math.max(1,t.total):0}wants(t){if(this.state==="glow")return!0;if(this.state!=="night")return!1;let e=0;for(let s of this.jars_)s.live&&!s.done&&(e+=s.need[t]-s.got[t]-s.pend[t]);let i=this.near;for(let s=0;s<ce;s++)i.state[s]===ri&&i.hue[s]===t&&e--;return e>0}scatter(t,e){let i=this.near,s=0;for(let r=0;r<ce;r++)if(i.state[r]===ri&&i.own[r]===t.i){i.state[r]=gi,i.cur[r]=-1.4;let a=r*3,o=i.seed[r]*6.28;i.v[a]+=Math.cos(o)*.9+t.vel.x*.2,i.v[a+1]+=.35+.3*Math.sin(o*3),i.v[a+2]+=Math.sin(o)*.9,s++}for(let r=0;r<this.nfree;r++){let a=this.free[r],o=a*3;ke.set(i.p[o]-t.pos.x,i.p[o+1]-t.pos.y,i.p[o+2]-t.pos.z);let c=ke.length();c<.35&&(i.cur[a]=-1.2,i.v[o]+=ke.x/c*.7,i.v[o+1]+=ke.y/c*.5,i.v[o+2]+=ke.z/c*.7)}s&&(this.stats.startles+=s,this.audio.shy(),this.hints.fast||(this.hints.fast=1,this.say("Slower. They startle, but they forgive quickly."))),t.fast=-.7}update(t,e,i){this.t=e;let s=this.near,r=this.lv,a=this.go,o=this.quiet;for(let x in r)r[x]=me(r[x],a[x],x==="mist"?.35:.42,t);ye.uVeins.value=r.veins,ye.uBloom.value=r.bloom,ye.uFall.value=r.fall,ye.uKoi.value=r.koi,ye.uAurora.value=r.aurora*(o?.7:1),ye.uMist.value=r.mist,ye.uMirror.value=r.mirror,Vc.value=r.amb*(o?.6:1),this.sayT>0&&(this.sayT-=t)<=0&&this.onSay("");let c=this.state==="night"&&Is[this.night].wind&&!o?1:0;this.windT+=t;let l=this.windT%15/15,u=c*ni(.1,.28,l)*(1-ni(.52,.72,l));this.gust=me(this.gust,u,1.2,t);let d=Math.floor(this.windT/15)%2?-1:1;Cd.set(d*.62,0,.18).multiplyScalar(this.gust),this.wind.lerp(Cd,1-Math.exp(-1.5*t));let f=.05*Math.sin(e*.21);ye.uWind.value.set(this.wind.x+f,0,this.wind.z,this.gust);for(let x=0;x<2;x++){let g=i[x];this.count[x]=0;for(let m=0;m<ce;m++)s.state[m]===ri&&s.own[m]===x&&this.count[x]++;let h=x?ye.uGlowB.value:ye.uGlowA.value,_=g.on?.12+Math.min(1,this.count[x]*.13):0;if(h.w=me(h.w,_,3,t),g.on&&(h.x=g.pos.x,h.y=g.pos.y,h.z=g.pos.z),g.on){let m=this.count[x],M=ae(g.speed*2.2,0,1)*(.4+Math.min(.6,m*.15));if(this.rk=this.rk||[0,0],this.rk[x]=me(this.rk[x],M,4,t),this.ribbon.update(x,g.pos.x,g.pos.y,g.pos.z,this.rk[x],t),g.fast>.11&&g.kind!=="gaze"&&this.scatter(g),g.hasTips&&g.open<.25&&m)for(let P=0;P<ce;P++)s.state[P]===ri&&s.own[P]===x&&(s.state[P]=gi,s.cur[P]=-.6,s.v[P*3+1]+=.25)}else this.rk=this.rk||[0,0],this.rk[x]=me(this.rk[x],0,4,t),this.ribbon.init[x]=!1,this.ribbon.update(x,this.ribbon.hist[x][0],this.ribbon.hist[x][1],this.ribbon.hist[x][2],this.rk[x],0);let A=x?this.ribbon.u.uHB.value:this.ribbon.u.uHA.value,w=-1;for(let m=0;m<ce;m++)if(s.state[m]===ri&&s.own[m]===x){w=s.hue[m];break}let E=Tn[w<0?3:w];A.x=me(A.x,E[0],2,t),A.y=me(A.y,E[1],2,t),A.z=me(A.z,E[2],2,t),this.mistClear[x].set(g.pos.x,g.pos.y,g.pos.z,g.on?.55+.45*g.calm:0)}this.flies(t,e,i),this.jarsUpdate(t,e,i),this.toadUpdate(t,e,i),this.state==="finale"?this.finaleUpdate(t,e):(Qe.value=this.state==="glow"||this.state==="night"?me(Qe.value,0,.5,t):Qe.value,Qe.value<.01&&(Qe.value=0)),ye.uGalaxy.value=ni(.35,1,Qe.value),this.hintUpdate(t,i);let p=Math.max(this.rk[0],this.rk[1]),v=(this.rk[0]>=this.rk[1]?i[0]:i[1]).pos.y;this.audio.frame(t,p,v,this.gust,r.fall)}flies(t,e,i){let s=this.near,r=s.p,a=s.v,o=0,c=this._have||(this._have=new Int16Array(4));c.fill(0);for(let x=0;x<ce;x++){let g=s.state[x];g===gi&&(this.free[o++]=x),(g===gi||g===ri||g===Bo||g===wr)&&c[s.hue[x]]++}if(this.nfree=o,this.sp=(this.sp||0)-t,this.sp<0&&(this.state==="night"||this.state==="glow")){this.sp=.16;for(let x=0;x<4;x++)if(c[x]<this.pop[x]){this.spawn(x);break}}let l=this._w||(this._w=[0,0,0,0]);for(let x=0;x<4;x++)l[x]=this.wants(x);let u=.5+.5*Math.sin(e*1.5),d=this.lv.mist,f=this.spread;this.boid^=1;let p=Math.min(t,.033);for(let x=0;x<ce;x++){let g=s.state[x];if(g===Oo){s.put(x,0,-5,0,0,0,0);continue}let h=x*3,_=s.hue[x],A=s.seed[x],w=.05,E=1;s.t[x]+=t;let S=.5+.5*Math.sin(e*(.8+A*.5)+A*40);if(g===gi){let m=s.under[x],M=[-.36,.34,.03,-.6][_]*f+.16*Math.sin(e*.1+_*2.1),P=m?1.52:1.12+.12*Math.sin(e*.13+_),R=m?we-.13:[1.02,1,1.3,1.18][_]+.12*Math.sin(e*.17+_*1.7),L=(Math.sin(M)*P-r[h])*.9,V=(R-r[h+1])*(m?4:1.1),C=(-Math.cos(M)*P-r[h+2])*.9,U=e*.6+A*20,N=.55;if(L+=N*(Math.sin(r[h+1]*5+U)+Math.cos(r[h+2]*4-U*.7)),V+=(m?.1:N)*(Math.sin(r[h+2]*5+U*1.1)+Math.cos(r[h]*4-U*.6)),C+=N*(Math.sin(r[h]*5+U*.9)+Math.cos(r[h+1]*4-U*.8)),(x&1)===this.boid)for(let Ct=0;Ct<o;Ct++){let G=this.free[Ct];if(G===x)continue;let lt=G*3,ot=r[h]-r[lt],vt=r[h+1]-r[lt+1],ct=r[h+2]-r[lt+2],Rt=ot*ot+vt*vt+ct*ct;if(Rt<.0225){let Zt=(.0225-Rt)*190;L+=ot*Zt,V+=vt*Zt,C+=ct*Zt}else Rt<.12&&s.hue[G]===_&&(L+=(a[lt]-a[h])*.1,V+=(a[lt+1]-a[h+1])*.1,C+=(a[lt+2]-a[h+2])*.1)}L+=this.wind.x*1.5,C+=this.wind.z*.8;let z=0,O=null;for(let Ct=0;Ct<2;Ct++){let G=i[Ct];if(!G.on||G.open<.5||this.count[Ct]>=10)continue;ke.set(r[h]-G.pos.x,r[h+1]-G.pos.y,r[h+2]-G.pos.z);let lt=ke.length(),ot=m?0:ae(1-lt/.62,0,1);Ge.set(r[h]-G.org.x,r[h+1]-G.org.y,r[h+2]-G.org.z);let vt=Ge.length(),ct=Ge.dot(G.dir)/vt,Rt=G.kind==="pointer"?.2:G.kind==="gaze"?.22:.3;if(ct>.9&&vt<3.2){let Zt=Math.acos(Math.min(1,ct));ot=Math.max(ot,ae(1.25-Zt/Rt,0,1))}ot*=G.calm*(G.boost?1.9:1),ot>z&&(z=ot,O=G)}if(s.cur[x]<0)s.cur[x]=Math.min(0,s.cur[x]+t*.55);else if(O&&l[_]&&z>.05){s.cur[x]+=z*t*(.75+.5*A)*(1-.45*d);let Ct=s.cur[x]*1.6;if(L+=(O.pos.x-r[h])*Ct,V+=(O.pos.y-r[h+1])*Ct*(m?.05:1),C+=(O.pos.z-r[h+2])*Ct,s.cur[x]>1){let G=0,lt=!0;for(;lt;){lt=!1;for(let ot=0;ot<ce;ot++)if(s.state[ot]===ri&&s.own[ot]===O.i&&s.slot[ot]===G){G++,lt=!0;break}}s.state[x]=ri,s.own[x]=O.i,s.slot[x]=G,s.t[x]=0,this.count[O.i]++,this.audio.land(G,fn(r[h])),O.haptic&&O.haptic.pulse&&O.haptic.pulse(.12,18),this.hintT=0,m&&(s.under[x]=0,Oc(r[h],r[h+2],.8),this.audio.drop(fn(r[h]))),l[_]=this.wants(_)}}else s.cur[x]=Math.max(0,s.cur[x]-t*.3);let W=Math.exp(-1.7*t);a[h]=(a[h]+L*p)*W,a[h+1]=(a[h+1]+V*p)*W,a[h+2]=(a[h+2]+C*p)*W;let k=r[h]-this.head.x,Z=r[h+2]-this.head.z,at=Math.hypot(k,Z);at<.5&&this.xr&&(a[h]+=k/at*t*1.4,a[h+2]+=Z/at*t*1.4),r[h]+=a[h]*t,r[h+1]+=a[h+1]*t,r[h+2]+=a[h+2]*t,m?r[h+1]=Math.min(r[h+1],we-.05):r[h+1]<.12&&(r[h+1]=.12);let pt=ae(s.cur[x],0,1);E=Sr(.3+.7*S*S,.55+.6*u,pt)*(1-d*.66*(1-pt))*(m?1.15:1),w=m?.075:.05+.014*pt}else if(g===ri){let m=i[s.own[x]],M=s.slot[x];if(!m.on)s.state[x]=gi,s.cur[x]=.3;else{let P=ni(.14,.42,m.speed),R=e*(.7+.1*(M%3))+M*2.399,L=m.kind==="pointer"||m.kind==="gaze"?.065+.011*M:.045+.01*M;if(Ge.set(m.pos.x+Math.cos(R)*L,m.pos.y+Math.sin(R*.7+M)*L*.55+.02,m.pos.z+Math.sin(R)*L),m.hasTips&&M<5){let U=[1,2,0,3,4][M]*3;Ge.set(m.tips[U],m.tips[U+1],m.tips[U+2])}if(P>.001){this.ribbon.at(s.own[x],.1+M*.07,Zo);let U=.018+.004*M;Zo.x+=Math.cos(e*3+M*2)*U,Zo.y+=Math.sin(e*3+M*2)*U,Ge.lerp(Zo,P)}Ge.x+=this.wind.x*.07*Math.sin(e*2+M);let V=46,C=Math.exp(-10.5*t);a[h]=(a[h]+(Ge.x-r[h])*V*p)*C,a[h+1]=(a[h+1]+(Ge.y-r[h+1])*V*p)*C,a[h+2]=(a[h+2]+(Ge.z-r[h+2])*V*p)*C,r[h]+=a[h]*t,r[h+1]+=a[h+1]*t,r[h+2]+=a[h+2]*t,E=.8+.3*u,w=.06}}else if(g===Wc){let m=this.jars_[s.own[x]],M=ae(s.t[x]/.85,0,1),P=M*M*(3-2*M),R=m.y+Bc*m.sc,L=m.x,V=R+.14,C=m.z,U=(1-P)*(1-P),N=2*P*(1-P),z=P*P,O=m.y+.1;if(r[h]=s.o[h]*U+L*N+m.x*z,r[h+1]=s.o[h+1]*U+V*1*N+O*z+.1*N,r[h+2]=s.o[h+2]*U+C*N+m.z*z,E=1.2,w=.058,M>=1){s.state[x]=Zn,s.t[x]=0,m.got[_]++,m.pend[_]--,m.flash=1,this.tint(m);let W=0;for(let k=0;k<4;k++)W+=m.got[k];this.audio.glass(W+m.k*2,fn(m.x)),this.hintT=0,this.state==="night"?this.check(m):W>=m.total&&(m.done=!0,m.wake=12,this.audio.done(m.k,fn(m.x)))}}else if(g===Zn){let m=this.jars_[s.own[x]],M=e*(.35+.35*A)*(A>.5?1:-1)+A*50,P=.045+.115*(.5+.5*Math.sin(e*(.23+.2*A)+A*30)),R=yd(m.s,P)*(.3+.42*(.5+.5*Math.sin(e*.31+A*70))),L=1-Math.exp(-5*t),V=m.x+Math.cos(M)*R*m.sc,C=m.y+P*m.sc,U=m.z+Math.sin(M)*R*m.sc,z=Math.abs(r[h]-V)+Math.abs(r[h+1]-C)+Math.abs(r[h+2]-U)>.4?1:L;r[h]+=(V-r[h])*z,r[h+1]+=(C-r[h+1])*z,r[h+2]+=(U-r[h+2])*z,E=.6+.35*S,w=m.live?.047:.05}else if(g===Bo){this.belly(Ge),s.t[x]<.55?this.toad.tipWorld(Ge):Ge.y+=.012*Math.sin(e*2),r[h]=Ge.x,r[h+1]=Ge.y,r[h+2]=Ge.z;let m=ae((s.t[x]-.8)*1.5,0,1);E=s.t[x]<.55?1:(.55+.45*Math.sin(e*3.4))*m+.15,w=s.t[x]<.55?.06:.27}else if(g===wr){let m=this.bub.p;r[h]=m.x+Math.cos(e*1.3)*.02,r[h+1]=m.y+Math.sin(e*1.7)*.02,r[h+2]=m.z,E=1.1,w=.07}else if(g===zo){let m=e*1.1+A*40,M=s.t[x];a[h+1]=Math.min(1.5,.25+M*.16),r[h]+=Math.cos(m)*.3*t,r[h+2]+=Math.sin(m)*.3*t-t*.12*M,r[h+1]+=a[h+1]*t,E=1.1*(1-ni(6,11,r[h+1])),w=.075,r[h+1]>11&&(s.state[x]=Oo)}s.b[x]=me(s.b[x],E,5,t),s.put(x,r[h],r[h+1],r[h+2],w,_,s.b[x])}for(let x=0;x<2;x++){let g=i[x],h=g.on&&(g.kind==="pointer"||g.kind==="gaze");s.put(ce+x,g.pos.x,g.pos.y,g.pos.z,.075+.05*g.calm,3,h&&(this.state!=="finale"||this.ft<6)&&this.state!=="done"?.3+.35*g.calm:0)}let v=this.lantern;s.put(ce+2,v.x,v.y+.075,v.z,.075,1,this.lampOn?.75+.2*Math.sin(e):0);for(let x=3;x<6;x++)s.put(ce+x,0,-5,0,0,0,0);s.flush()}check(t){if(!t.done){for(let e=0;e<4;e++)if(t.got[e]<t.need[e])return;t.done=!0,t.wake=.9,this.stats.jars++}}jarsUpdate(t,e,i){let s=this.jars,r=s.pos.array,a=s.col.array,o=s.par.array,c=s.cap.array,l=this.pads.standPos.array,u=this.pads.standRot.array,d=this.pools.pos.array,f=this.pools.col.array;s.beads=0,s.bCol.array.fill(0),s.bPos.array.fill(0);let p=0;for(let h of this.jars_){let _=h.i*4,A=h===this.lantern;if(A&&(h.on=this.lampOn,h.s=2,h.sc=.62,h.tx=0,h.ty=.3,h.tz=-.6,h.on||(h.y=-.6),h.r=h.r2=1,h.g=.68,h.g2=.5,h.b=h.b2=.2,h.fillTo=.45,h.capTo=1),!h.on){r[_+3]=0,r[_+1]=-9,l[_+3]=0,c[h.i*2]=0,d[_+3]=0,d[64+_+3]=0;continue}let w=h.live?1.5:.75;h.x=me(h.x,h.tx,w,t),h.y=me(h.y,h.ty,w,t),h.z=me(h.z,h.tz,w,t);let E=Math.sin(e*.7+h.i*1.3)*.004;if(h.fill=me(h.fill,h.fillTo||0,2.5,t),h.flash=me(h.flash,0,1.6,t),h.cap=me(h.cap,h.capTo,7,t),h.br=h.breath&&!h.done?.5-.5*Math.cos(e*6.2832/5.2+h.k):0,h.live&&!h.done){p++;let R=h.x,L=h.y+Bc+.05,V=h.z,C=!1,U=null;for(let N=0;N<2;N++){let z=i[N];if(!z.on)continue;let W=Math.hypot(z.pos.x-R,z.pos.y-L,z.pos.z-V)<.17;W||(ke.set(R-z.org.x,h.y+.16-z.org.y,V-z.org.z).normalize(),W=Math.acos(ae(ke.dot(z.dir),-1,1))<(z.kind==="pointer"?.085:z.kind==="gaze"?.11:.17)),W&&z.calm>.5&&(C=!0,this.count[0]+this.count[1]&&(U=z))}if(h.heat=C?Math.min(1.2,h.heat+t):Math.max(0,h.heat-t*2),h.gap-=t,U&&h.heat>.3&&h.gap<0&&(!h.breath||h.br>.5)){let N=this.near,z=-1;for(let O=0;O<ce*2&&z<0;O++){let W=O%ce;if(N.state[W]!==ri||O<ce&&N.own[W]!==U.i)continue;let k=N.hue[W];if(this.state==="glow"?h.got[0]+h.got[1]+h.got[2]+h.got[3]+h.pend[0]+h.pend[1]+h.pend[2]+h.pend[3]<h.total:h.got[k]+h.pend[k]<h.need[k]){z=W;break}}if(z>=0){let O=N.hue[z];N.state[z]=Wc,N.own[z]=h.i,N.t[z]=0,N.o[z*3]=N.p[z*3],N.o[z*3+1]=N.p[z*3+1],N.o[z*3+2]=N.p[z*3+2],h.pend[O]++,h.gap=.24,h.wrong=0}else if(h.wrong+=t,h.wrong>1.2&&!this.hints.want){this.hints.want=1;let O=0;for(;O<3&&h.got[O]+h.pend[O]>=h.need[O];)O++;this.say(`This jar is still hoping for ${ad[O]}.`)}}if(U&&h.breath&&h.heat>.6&&h.br<.5&&!this.hints.breath&&(this.hints.breath=1,this.say("This jar breathes. Pour when it glows.")),this.state==="night"&&h.y>.2){let N=0,z=h.total,O=Math.atan2(h.x-this.head.x,-(h.z-this.head.z));for(let W=0;W<4;W++)for(let k=0;k<h.need[W];k++){let Z=z>1?N/(z-1)-.5:0,at=.03*(z-1),pt=Z*at,Ct=-Z*Z*4*.022,G=k<h.got[W]?1:0;s.bead(h.x+Math.cos(O)*pt,h.y+.335+Ct+E+(G?.003*Math.sin(e*2+N):0),h.z+Math.sin(O)*pt,.0118*ni(.2,.55,h.y),W,G),N++}}}h.done&&h.wake>0&&(h.wake-=t,this.state==="glow"?h.wake<=0&&this.release(h):(h.wake<.45&&!h.capTo&&(h.capTo=1,this.audio.cork(fn(h.x))),h.wake<=0&&this.wake(h)));let S=.9+.1*Math.sin(e*.9+h.i);r[_]=h.x,r[_+1]=h.y+.006+E,r[_+2]=h.z,r[_+3]=h.sc;let m=h.fill*S+h.flash*.25;a[_]=h.r*(m+h.br*.1)+h.br*.16,a[_+1]=h.g*(m+h.br*.1)+h.br*.24,a[_+2]=h.b*(m+h.br*.1)+h.br*.26,a[_+3]=h.fill;{let R=h.i*3,L=s.col2.array;L[R]=h.r2*m+h.br*.12,L[R+1]=h.g2*m+h.br*.2,L[R+2]=h.b2*m+h.br*.24}o[_]=h.s,o[_+1]=h.i*.73,o[_+2]=h.br*.8+h.flash*.35+(h.heat>0&&!h.done?h.heat*.18:0),c[h.i*2]=h.cap,c[h.i*2+1]=h.s;let M=Math.max(0,h.y-we);l[_]=h.x,l[_+1]=h.y+E,l[_+2]=h.z,l[_+3]=.165*(A?.6:1),u[_]=h.i*2.1,u[_+1]=.14,u[_+2]=h.i*.37%1,u[_+3]=M+.12;let P=h.fill*(.9+h.flash);d[_]=h.x,d[_+1]=h.y+E+.012,d[_+2]=h.z,d[_+3]=.21*h.sc,f[_]=h.r*P*.62,f[_+1]=h.g*P*.62,f[_+2]=h.b*P*.62,f[_+3]=h.i*.17,d[64+_]=h.x,d[65+_]=Math.hypot(h.x,h.z)<1.3?.03:we+.004,d[66+_]=h.z,d[67+_]=.34+.5*M,f[64+_]=h.r*P*.42,f[65+_]=h.g*P*.42,f[66+_]=h.b*P*.42,f[67+_]=h.i*.31}for(let h=0;h<2;h++){let _=i[h],A=128+h*4,w=(h?ye.uGlowB:ye.uGlowA).value.w,E=h?this.ribbon.u.uHB.value:this.ribbon.u.uHA.value;d[A]=_.pos.x,d[A+1]=Math.hypot(_.pos.x,_.pos.z)<1.25?.032:we+.005,d[A+2]=_.pos.z,d[A+3]=.55,f[A]=E.x*w*.34,f[A+1]=E.y*w*.34,f[A+2]=E.z*w*.34,f[A+3]=.5+h}let x=this.tq.mode==="full"?.5+.3*Math.sin(e*3.4):0;d[136]=.12,d[137]=.03,d[138]=-1.85,d[139]=.7,f[136]=x*.7,f[137]=x*.5,f[138]=x*.3,f[139]=.2,s.beadGeo.instanceCount=Math.max(1,s.beads);let g=1;for(let h of this.jars_)h.on&&(g=h.i+1);if(s.geo.instanceCount=s.geo2.instanceCount=s.geo3.instanceCount=this.pads.standGeo.instanceCount=g,s.flush(),this.pads.standPos.needsUpdate=this.pads.standRot.needsUpdate=this.pools.pos.needsUpdate=this.pools.col.needsUpdate=!0,this.state==="night"&&p===0){let h=!1;for(let _ of this.jars_)_.live&&_.done&&_.wake>0&&(h=!0);h||(this.state="after",this.after=5)}this.state==="after"&&(this.after-=t)<=0&&(this.state="results",this.result())}wake(t){let e=Nx[this.night][this.stats.jars-1]||{},{say:i,...s}=e;this.levels(s),i&&this.say(i),this.audio.done(this.stats.jars,fn(t.x)),Oc(t.x*2.2,t.z*2.2,1.6),this.toad.happy()}release(t){this.audio.cork(fn(t.x));let e=this.near;for(let i=0;i<ce;i++)e.state[i]===Zn&&e.own[i]===t.i&&(e.state[i]=gi,e.cur[i]=-1.5,e.v[i*3+1]=.6,e.under[i]=0);t.done=!1;for(let i=0;i<4;i++)t.got[i]=0;this.tint(t)}lotus(){let t=this.stats;return this.skipped?1:3-(t.startles>8||t.stolen>1?1:0)-(t.startles>26?1:0)}result(){let t=this.lotus();this.skipped=!1,this.best[this.night]=Math.max(this.best[this.night],t);let e=this.stats,i=e.startles===0&&e.stolen===0?"Not one light startled.":`${e.startles} startled${e.stolen?`, ${e.stolen} swallowed and returned`:""}.`;this.onResult({night:this.night,name:Is[this.night].name,lotus:t,note:i})}next(){this.night>=4?this.finale():this.begin(this.night+1)}skip(){if(this.state!=="night")return;this.skipped=!0;let t=this.near;for(let e of this.jars_)if(e.live&&!e.done){for(let i=0;i<4;i++){for(;e.got[i]<e.need[i];){let s=this.spawn(i);s>=0&&(t.state[s]=Zn,t.own[s]=e.i,t.p[s*3]=e.x,t.p[s*3+1]=e.y+.1,t.p[s*3+2]=e.z),e.got[i]++}e.pend[i]=0}this.tint(e),this.check(e)}}belly(t){return t.set(.14,.3,-1.86)}toadUpdate(t,e,i){let s=this.tq,r=this.toad,a=this.near,o=this.bub;if(this.state==="finale")ke.set(-1,9,-14),r.lookAt(ke);else if(s.mode==="eye"||s.mode==="snap"){let u=s.fly*3;ke.set(a.p[u],a.p[u+1],a.p[u+2]),r.lookAt(ke)}else{let u=i[0].on?i[0]:i[1].on?i[1]:null;u&&(this.eyeT=this.eyeT||new D(0,1,0),ke.lerpVectors(this.head,u.pos,ae(u.speed*3,.15,.85)),this.eyeT.lerp(ke,1-Math.exp(-3*t)),r.lookAt(this.eyeT))}r.update(e,t);let c=this.state==="night"&&Is[this.night].toad&&!this.quiet;if(s.mode==="idle"){if(c&&(s.t-=t)<0){let u=-1,d=9;for(let f=0;f<ce;f++)if(a.state[f]===ri||a.state[f]===gi&&!a.under[f]){let p=f*3,v=Math.hypot(a.p[p]-Yo.x,a.p[p+1]-Yo.y,a.p[p+2]-Yo.z)-(a.state[f]===ri?.6:0);v<d&&(d=v,u=f)}u>=0?(s.mode="eye",s.fly=u,s.t=6.5,s.charm=0,this.audio.toad(0),this.say(this.hints.toad?"He has picked one again.":"He has picked one. Sweep your light past him, slowly.",6),this.hints.toad=1):s.t=4}}else if(s.mode==="eye"){if(s.t-=t,a.state[s.fly]!==gi&&a.state[s.fly]!==ri){s.mode="idle",s.t=9;return}for(let u=0;u<2;u++){let d=i[u];if(!d.on)continue;ke.copy(Yo).sub(d.org).normalize(),Math.acos(ae(ke.dot(d.dir),-1,1))<.34&&d.speed>.05&&d.speed<1.4&&(s.charm+=t)}if(s.charm>.7)s.mode="idle",s.t=21,this.stats.charmed++,r.happy(),r.blink(),this.audio.tone(330,.3,.05),this.say("He forgot what he was doing.");else if(s.t<0){s.mode="snap";let u=s.fly*3,d=s.fly;Ge.set(a.p[u],a.p[u+1],a.p[u+2]);let f=!1;r.snapTongue(Ge,()=>{f||(f=!0,s.mode==="snap"&&(a.state[d]=Bo,a.t[d]=0,s.mode="full",s.t=0,s.hic=0,this.stats.stolen++,this.audio.toad(1)))})===!1?(s.mode="eye",s.t=1):s.t=0}}else s.mode==="snap"?(s.t+=t,s.t>3&&(s.mode="idle",s.t=15)):s.mode==="full"&&(s.t+=t,s.hic<1&&s.t>1.7&&(s.hic=1,this.say("Now he glows. He is trying to look innocent."),this.audio.toad(2),r.happy()),s.hic<2&&s.t>3.1&&(s.hic=2,this.audio.toad(2),r.happy()),s.t>4.6&&(this.audio.toad(3),r.spit&&r.spit(.8),r.puff&&r.puff(1),s.mode="idle",s.t=24,o.on=!0,o.t=0,o.fly=s.fly,a.state[s.fly]=wr,r.mouthWorld(o.p),this.say("Excuse him.")));let l=this.bubble;if(o.on){o.t+=t;let u=Math.min(1,o.t/5);if(ke.set(.1+.12*Math.sin(e*.8),1+.05*Math.sin(e*1.3),-1),o.p.lerp(ke,1-Math.exp(-.75*t)),l.visible=!0,l.material.uniforms.uB.value.set(o.p.x,o.p.y,o.p.z,.085*ni(0,.5,o.t)*(1+.04*Math.sin(e*2.2))),u>=1){o.on=!1;let d=o.fly;a.state[d]===wr&&(a.state[d]=gi,a.cur[d]=.6,a.t[d]=0),this.audio.drop(0),this.audio.land(6,0)}}else l.visible=!1}finaleUpdate(t,e){let i=this.near;this.ft+=t;let s=this.ft,r=0;for(let o of this.jars_){if(!o.on||o===this.lantern)continue;let c=5+r*.42;if(r++,s>c&&o.done){o.done=!1,o.capTo=0,o.fillTo=.1,this.audio.cork(fn(o.x)),this.audio.glass(r,fn(o.x));for(let l=0;l<ce;l++)i.state[l]===Zn&&i.own[l]===o.i&&(i.state[l]=zo,i.t[l]=-i.seed[l]*2)}}for(let o=0;o<ce;o++)(i.state[o]===gi||i.state[o]===ri)&&(i.state[o]=zo,i.t[o]=0);Qe.value=ae((s-9)/25,0,1),Gc.value+=t*.022*Qe.value,this.go.aurora=s>30?.35:.8;let a=Math.floor((s-9)/1.15);a!==this.fc&&a>=0&&a<24&&(this.fc=a,this.audio.glass(a%11,Math.sin(a)),a%6===0&&this.audio.done(a/6,0)),s>16&&!this.f1&&(this.f1=1,this.say("Look up.",6)),s>33&&!this.f2&&(this.f2=1,this.toad.happy(),this.say("He always wanted to be a constellation.",7)),s>44&&(this.state="done",this.f1=this.f2=0,this.fc=-1,this.onResult({finale:!0,total:this.best.reduce((o,c)=>o+c,0)}))}hintUpdate(t,e){if(this.state!=="night")return;this.hintT+=t;let i=this.count[0]+this.count[1];this.hintT>14&&this.sayT<=0&&(this.hintT=0,i===0?this.say(this.night===4?"Pink and blue are under the water. Point down at them and hold still.":"Rest your hand among the lights and hold still."):this.say("Take them to a jar that shows their shape, and wait.")),i>2&&!this.hints.jar&&this.night===0&&(this.hints.jar=1,this.say("Good. Now drift over to a jar, slowly."))}};var Dx={Group:Le,Mesh:Ve,BufferGeometry:Pe,BufferAttribute:Fe,BoxGeometry:Mn,SphereGeometry:kn,TorusGeometry:tr,MeshStandardMaterial:er,MeshBasicMaterial:ps,Color:jt,Vector3:D,Quaternion:We,Euler:_i,Matrix4:fe},Pd=class{constructor({canvas:t,on:e,opts:i}){this.on=e,this.opts=i,this.canvas=t;let s=matchMedia("(pointer: coarse)").matches&&Math.min(innerWidth,innerHeight)<820,r=this.renderer=new To({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});r.setClearColor(396568,1),r.xr.enabled=!0,r.xr.setFoveation(.8),r.info.autoReset=!1,this.cap=Math.min(devicePixelRatio||1,s?1.6:1.75),this.dpr=this.cap,r.setPixelRatio(this.dpr),ye.uNoise.value=od(),this.sky=cd(r,s);let a=this.scene=new Fn;a.matrixWorldAutoUpdate=!0,this.camera=new Je(50,1,.05,120),this.camera.position.set(0,br,.62);let o=dd(zi),c=new Do,l=new Uo,u=new Fo,d=this.hands=new ko,f=gd(35),p=md(),v=Ad(s?1900:2800,o.spots),x=ne(Bi(),oe({blend:!0,uniforms:{uB:{value:new $t}},vs:"uniform vec4 uB; varying vec2 vQ; void main(){ vQ=position.xy; vec4 v=viewMatrix*vec4(uB.xyz,1.); v.xy+=position.xy*uB.w; gl_Position=projectionMatrix*v; }",fs:"varying vec2 vQ; void main(){ float r=length(vQ); if(r>1.) discard; float z=sqrt(1.-r*r); float f=pow(1.-z,2.2); vec3 film=.5+.5*cos(vec3(0.,2.1,4.2)+f*7.+vQ.y*3.+uTime*.5); float hi=smoothstep(.16,.0,length(vQ-vec2(-.42,.46)))+.5*smoothstep(.10,.0,length(vQ-vec2(.45,-.5))); gl_FragColor=vec4(film*f*.75+vec3(.6,.85,1.)*f*.35+hi*.8,f*.12); }"}),17);x.visible=!1,this.shore=xd(),a.add(this.sky.dome,this.sky.stars,this.water=ud(),o.group,fd(o.spots),pd(),p,f.mesh,this.shore.group,c.group,l.group,v.group,u.mesh,x,d.mesh),a.add(new nr(8369384,1456172,.72));let g=new xs(12901631,1.45);g.position.set(-2.2,3.2,2),a.add(g,g.target);let h=new xs(10471679,2.2);h.position.set(-3,4,-9),a.add(h,h.target),this.lamp=new ar(16767392,0,5,1.6),this.lamp.position.set(0,.8,-.7),a.add(this.lamp);let _;try{_=sd(Dx,{cell:.072,rim:8837631,rimPower:.55})}catch(S){console.warn("toad",S),_={group:new Le,update(){},lookAt(){},blink(){},happy(){},snapTongue(m,M){setTimeout(M,300)}}}let A=new Yi().setFromObject(_.group),E=.68/(A.max.y-A.min.y||1);_.group.scale.multiplyScalar(E),_.group.position.set(.12,-.045-Math.max(0,A.min.y)*E,-2.22),_.group.rotation.set(-.16,-.05,0),a.add(_.group),_.tipWorld=_.tipWorld||(S=>S.set(.12,.4,-1.9)),_.mouthWorld=_.mouthWorld||(S=>S.set(.12,.4,-1.85)),this.audio=new Ho,this.ui=new Go,a.add(this.ui.group),this.head=new D(0,br,.6),this.gaze=new D(0,0,-1),this.yaw=0,this.guides=[new Ar(0),new Ar(1)],this.xrin=new qo(d),this.input=new Xo(t),this.o=new D,this.d=new D,this.p=new D,this.gp=new D,this.gs=!1,this.game=new Jo({near:l,jars:c,ribbon:u,pads:o,pools:f,ambient:v,bubble:x,toad:_,audio:this.audio,mistClear:p.material.uniforms.uClear.value,head:this.head,xr:!1,onSay:S=>{this.ui.subtitle(this.session?S:""),this.on.say(S),this.lastSay=S},onResult:S=>this.showResult(S)}),this.time=0,this.prev=0,this.playing=!1,this.paused=!1,this.fade=0,this.session=null,this.menu=!1,this.slow=0,this.frames=0,this.acc=0,this.tilt=0,this.heightAdj=0,this.resize=()=>{if(this.session)return;let S=t.clientWidth||1,m=t.clientHeight||1;r.setPixelRatio(this.dpr),r.setSize(S,m,!1),this.camera.aspect=S/m;let M=ae((1.25-this.camera.aspect)/.75,0,1);this.port=M,this.camera.fov=53+15*M,this.game.spread=1-.2*M,this.camera.updateProjectionMatrix();for(let P of this.game.jars_)P.live&&this.game.place(P,P.az,.66+.1*M,.62)},this.ro=new ResizeObserver(this.resize),this.ro.observe(t),this.resize(),this.vis=()=>{document.hidden&&!this.session?(this.audio.sleep(!0),r.setAnimationLoop(null)):(this.paused||this.audio.sleep(!1),this.prev=0,this.playing&&r.setAnimationLoop(this.loop))},document.addEventListener("visibilitychange",this.vis),t.addEventListener("webglcontextlost",S=>{S.preventDefault(),this.lost=!0}),t.addEventListener("webglcontextrestored",()=>{this.lost=!1,this.prev=0,setTimeout(()=>{this.sky.bake(),this.sky.dome.material.needsUpdate=!0},0)}),this.loop=(S,m)=>this.tick(S,m),this.applyOpts()}applyOpts(){let t=this.opts;this.game.quiet=!!t.quiet,this.audio.quiet=!!t.quiet,this.audio.mute(!!t.muted)}play(t){this.playing=!0,this.setPaused(!1),this.input.enabled=!0,this.audio.start(),t==="glow"?this.game.glow():this.game.begin(t|0),this.prev=0,this.renderer.setAnimationLoop(this.loop)}setPaused(t){this.paused=t,this.audio.sleep(t),this.prev=0,this.session||(this.input.enabled=!t&&this.playing)}stop(){this.playing=!1,this.input.enabled=!1,this.audio.sleep(!0),this.session||this.renderer.setAnimationLoop(null),this.game.state="idle"}tick(t,e){if(this.lost)return;let i=this.prev?(t-this.prev)/1e3:1/72;this.prev=t;let s=ae(i,.001,.05);this.renderer.info.reset(),Dc(this.session?this.yaw:this.input.yaw+this.input.ly,Qe.value>0),this.session&&e?this.xrFrame(s,e):this.session||this.screenFrame(s);{let r=this.hands.u.uHOn.value;this.hands.mesh.visible=r.x+r.y>0}if(this.renderer.render(this.scene,this.camera),!this.session&&!this.debug&&(this.acc+=i,++this.frames===50)){let r=this.acc/50;this.frames=0,this.acc=0,r>.024&&this.dpr>.8?++this.slow>1&&(this.dpr=Math.max(.8,this.dpr*.82),this.slow=0,this.resize()):this.slow=0}}sim(t){if(this.paused||this.menu){this.time+=t*.25,ye.uTime.value=this.time;for(let a of this.guides)a.fast=0;return}this.time+=t,ye.uTime.value=this.time,this.fade=Math.min(1,this.fade+t/2.4),ye.uDim.value=.12+.88*ni(0,1,this.fade)*(this.opts.quiet?.8:1),this.game.update(t,this.time,this.guides);let e=0,i=0,s=0;for(let a of this.game.jars_)a.on&&(e+=a.r*a.fill,i+=a.g*a.fill,s+=a.b*a.fill);let r=Math.max(e,i,s,.001);this.lamp.color.setRGB(e/r,i/r,s/r),this.lamp.intensity=Math.min(2.4,r*.7)}screenFrame(t){let e=this.camera,i=this.input,s=this.game;i.update(t);let r=s.state==="finale"||s.state==="done"?ni(12,22,s.ft||0):0;this.tilt=me(this.tilt,r*.74,.9,t);let a=i.present?i.x:0,o=i.present?i.y:0,c=this.port||0;e.rotation.set(-.105+0*c+this.tilt+i.pitch+i.lp+o*.025,i.yaw+i.ly-a*.05,0,"YXZ"),e.position.set(a*.05,br+.06+.015*Math.sin(this.time*.25),.72+.55*c),e.updateMatrixWorld(),this.head.copy(e.position);let l=this.guides[0];this.playing&&i.present&&!this.paused?(this.d.set(i.x,i.y,.5).unproject(e).sub(e.position).normalize(),l.kind="pointer",l.open=1,l.boost=i.space,Zc(e.position,this.d,.98,this.p),l.org.copy(e.position),l.dir.copy(this.d),l.step(t,this.p.x,this.p.y,this.p.z,this.opts.quiet?9:3.4),i.space&&(l.calm=Math.max(l.calm,.85)),this.canvas.style.cursor="none"):(l.off(),this.canvas.style.cursor=""),this.guides[1].off(),this.sim(t),this.ui.sub.m.visible=this.ui.pan.m.visible=!1}async enter(t,e){let i=this.renderer;this.input.enabled=!1,this.guides[0].off(),this.guides[1].off(),i.setAnimationLoop(null),t.addEventListener("end",()=>this.ended()),i.xr.setReferenceSpaceType("local-floor");try{await i.xr.setSession(t)}catch{i.xr.setReferenceSpaceType("local"),await i.xr.setSession(t)}this.session=t,this.game.xr=!0,this.base=i.xr.getReferenceSpace(),this.need=4,this.heightAdj=0,this.xrin.reset(),this.fade=0,this.menu=!1,this.paused=!1,this.lostPose=0,this.base.addEventListener&&this.base.addEventListener("reset",()=>{this.need=2}),t.updateTargetFrameRate&&t.supportedFrameRates&&Array.from(t.supportedFrameRates).includes(72)&&t.updateTargetFrameRate(72).catch(()=>{}),t.addEventListener("visibilitychange",()=>{let r=t.visibilityState;this.blurred=r!=="visible",this.audio.sleep(this.blurred),this.prev=0}),t.addEventListener("select",r=>{this.sel=r.inputSource});let s=this.game;s.lampOn=!0,s.spread=1;for(let r of s.jars_)r.live&&s.place(r,r.az,.66,.62);this.audio.start(),this.audio.sleep(!1),!this.playing||s.state==="idle"||e!==void 0?(this.playing=!0,e==="glow"?s.glow():s.begin(e|0)):this.pending&&this.showResult(this.pending),this.prev=0,i.setAnimationLoop(this.loop),this.on.xr(!0)}ended(){this.session=null,this.game.xr=!1,this.game.lampOn=!1,this.menu=!1,this.ui.hide(),this.ui.subtitle(""),this.hands.u.uHOn.value.set(0,0),this.guides[0].off(),this.guides[1].off(),this.guides[0].kind="none",this.renderer.setAnimationLoop(null),this.prev=0,this.camera.rotation.set(0,0,0),this.resize(),this.on.xr(!1),this.pending&&this.on.result(this.pending),this.setPaused(!0),document.hidden||this.renderer.setAnimationLoop(this.loop)}recenter(t){let e=t.transform,i=e.orientation,s=this.q||(this.q=new We);s.set(i.x,i.y,i.z,i.w);let r=this.d.set(0,0,-1).applyQuaternion(s),a,o=Math.asin(ae(r.y,-1,1));if(Math.abs(r.y)<.92)a=Math.atan2(-r.x,-r.z);else{let d=this.p.set(0,1,0).applyQuaternion(s).multiplyScalar(r.y>0?-1:1);a=Math.atan2(-d.x,-d.z)}let c=o>.42?Math.min(1.3,o):0,l=new We().setFromEuler(new _i(c,a,0,"YXZ")),u=new D(0,br-this.heightAdj,0).applyQuaternion(l);this.ref=this.base.getOffsetReferenceSpace(new XRRigidTransform({x:e.position.x-u.x,y:e.position.y-u.y,z:e.position.z-u.z,w:1},{x:l.x,y:l.y,z:l.z,w:l.w})),this.renderer.xr.setReferenceSpace(this.ref),this.leaned=c}xrFrame(t,e){let i=e.getViewerPose(this.base);if(!i)return;this.need>0&&--this.need===0&&(this.recenter(i),this.ui.subYaw=0);let s=this.ref||this.base,r=e.getViewerPose(s);if(!r)return;let a=r.transform.position,o=r.transform.orientation;if(this.head.set(a.x,a.y,a.z),this.q2=this.q2||new We,this.q2.set(o.x,o.y,o.z,o.w),this.gaze.set(0,0,-1).applyQuaternion(this.q2),Math.abs(this.gaze.y)<.95&&(this.yaw=Math.atan2(-this.gaze.x,-this.gaze.z)),this.blurred){this.hands.u.uHOn.value.set(0,0);return}this.xrin.update(t,e,s,this.session,this.guides,this.opts.gaze);let c=this.game,l=c.lantern;if(this.xrin.gaze){let d=this.guides[0];this.gs||(this.gp.copy(this.gaze),this.gs=!0),this.gp.lerp(this.gaze,1-Math.exp(-6*t)).normalize(),d.kind="gaze",d.open=1,Zc(this.head,this.gp,.98,this.p),d.org.copy(this.head),d.dir.copy(this.gp),d.step(t,this.p.x,this.p.y,this.p.z,99),d.calm=Math.max(d.calm,.35*(d.speed<.6?1:0))}else this.gs=!1;if(!this.ui.panOn){this.o.set(l.x,l.y+.08,l.z).sub(this.head).normalize();let d=Math.acos(ae(this.o.dot(this.gaze),-1,1));c.lampHeat=d<.13?c.lampHeat+t:0,l.flash=ae(c.lampHeat,0,1),c.lampHeat>.35&&!this.lampSaid&&(this.lampSaid=!0,this.ui.subtitle("Menu: keep looking")),c.lampHeat===0&&this.lampSaid&&(this.lampSaid=!1,this.ui.subtitle(this.lastSay||"")),c.lampHeat>1.3&&this.openMenu()}this.sim(t);for(let d=0;d<2;d++){let f=this.hands.u.uTip.value,p=Math.min(1,c.count[d]*.22);d?f.y=me(f.y,p,3,t):f.x=me(f.x,p,3,t)}let u=this.ui.update(t,this.head,this.gaze,this.yaw);if(this.sel){let d=this.sel;this.sel=null;let f=this.guides[d.handedness==="right"?1:0];if(this.ui.panOn){let p=this.ui.hit(f.aimO,f.aim);p<0&&(p=this.ui.hit(this.head,this.gaze)),p>=0&&(u=this.ui.buttons[p].id)}else this.o.set(l.x,l.y+.08,l.z).sub(f.aimO).normalize(),this.o.dot(f.aim)>.985&&this.openMenu()}u&&this.act(u,i)}openMenu(){this.menu=!0,this.game.lampHeat=0,this.lampSaid=!1,this.ui.subtitle(""),this.ui.panel("Hushpond","",[["resume","Resume"],["recenter","Recenter"],["up","Seat me higher"],["down","Seat me lower"],["sound",this.audio.muted?"Sound on":"Sound off"],["quiet",this.opts.quiet?"Quiet mode off":"Quiet mode on"],["gaze",this.opts.gaze?"Use my hands":"Use head only"],["skip","Skip this night"],["exit","Exit VR"]]),this.ui.place(this.head,this.yaw),this.audio.drop(0)}act(t,e){this.audio.land(4,0);let i=this.opts;if(t==="resume"){this.menu=!1,this.ui.hide(),this.pending&&this.showResult(this.pending);return}t==="recenter"?(this.recenter(e),this.menu=!1,this.ui.hide(),this.pending&&(this.replace=2)):t==="up"||t==="down"?(this.heightAdj=ae(this.heightAdj+(t==="up"?-.05:.05),-.4,.4),this.recenter(e),this.ui.dwell=-.6):t==="sound"?(i.muted=!this.audio.muted,this.audio.mute(i.muted),this.on.opt(i),this.openMenu()):t==="quiet"?(i.quiet=!i.quiet,this.applyOpts(),this.on.opt(i),this.openMenu()):t==="gaze"?(i.gaze=!i.gaze,this.openMenu()):t==="skip"?(this.menu=!1,this.ui.hide(),this.game.skip()):t==="exit"?(this.ui.hide(),this.menu=!1,this.session.end()):this.choose(t)}choose(t){let e=this.pending;this.pending=null,this.ui.hide(),t==="next"?this.game.next():t==="again"?this.game.begin(e&&!e.finale?e.night:0):t==="glow"?this.game.glow():t==="first"&&this.game.begin(0)}showResult(t){if(this.pending=t,this.on.best(this.game.best,t),!this.session){this.on.result(t);return}t.finale?this.ui.panel("Good night, pond",`${t.total} of 15 lotuses this time.`,[["glow","Just glow"],["first","Play again"],["exit","Exit VR"]]):this.ui.panel(`Night ${t.night+1}: ${t.name}`,t.note,[["next",t.night<4?"Next night":"Open every jar"],["again","Play this night again"],["exit","Exit VR"]],t.lotus),this.ui.place(this.head,this.yaw)}};function tM(n){return n.debug=!0,{world:n,step(t){n.renderer.setAnimationLoop(null);let e=Math.max(1,Math.round(t/16.667));for(;e--;)n.screenFrame(1/60);n.renderer.info.reset(),Dc(n.input.yaw+n.input.ly,Qe.value>0),n.renderer.render(n.scene,n.camera)},halt(){n.renderer.setAnimationLoop(null)},night(t){n.play(t>5?"glow":t-1)},state(){let t=n.game,e=[0,0,0,0,0,0,0,0];for(let i of t.near.state)e[i]++;return{state:t.state,night:t.night+1,flies:e,following:t.count.slice(),stats:{...t.stats},best:t.best.slice(),rise:Qe.value,toad:t.tq.mode,jars:t.jars_.filter(i=>i.live).map(i=>({x:i.x,y:i.y,z:i.z,need:i.need.slice(),got:i.got.slice(),done:i.done})),kinds:n.guides.map(i=>i.on?i.kind:"-"),xr:!!n.session,menu:n.menu,say:n.lastSay}},info(){let t=n.renderer.info;return{calls:t.render.calls,tris:t.render.triangles,geos:t.memory.geometries,tex:t.memory.textures,programs:t.programs.length,dpr:n.dpr}}}}export{Pd as World,tM as hook};
