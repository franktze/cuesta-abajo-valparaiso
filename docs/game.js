(()=>{var ac="170";var vd=0,Gc=1,yd=2;var Kh=1,Md=2,oi=3,Ni=0,Zt=1,at=2,Di=0,Ts=1,Wc=2,Xc=3,qc=4,bd=5,ji=100,Sd=101,Ed=102,wd=103,Td=104,Ad=200,Rd=201,Cd=202,Pd=203,Oo=204,Bo=205,Id=206,Ld=207,Dd=208,Ud=209,Nd=210,Fd=211,Od=212,Bd=213,kd=214,ko=0,zo=1,Ho=2,Ps=3,Vo=4,Go=5,Wo=6,Xo=7,oc=0,zd=1,Hd=2,Ui=0,Vd=1,Gd=2,Wd=3,Xd=4,qd=5,Yd=6,$d=7;var Qh=300,Is=301,Ls=302,qo=303,Yo=304,Ua=306,dr=1e3,ci=1001,$o=1002,Qt=1003,Zd=1004;var Pr=1005;var qn=1006,to=1007;var es=1008;var di=1009,eu=1010,tu=1011,fr=1012,lc=1013,ts=1014,Yn=1015,vr=1016,cc=1017,hc=1018,Ds=1020,nu=35902,iu=1021,su=1022,On=1023,ru=1024,au=1025,As=1026,Us=1027,uc=1028,dc=1029,ou=1030,fc=1031;var pc=1033,na=33776,ia=33777,sa=33778,ra=33779,Zo=35840,Jo=35841,jo=35842,Ko=35843,Qo=36196,el=37492,tl=37496,nl=37808,il=37809,sl=37810,rl=37811,al=37812,ol=37813,ll=37814,cl=37815,hl=37816,ul=37817,dl=37818,fl=37819,pl=37820,ml=37821,aa=36492,gl=36494,xl=36495,lu=36283,_l=36284,vl=36285,yl=36286;var oa=2300,Ml=2301,no=2302,Yc=2400,$c=2401,Zc=2402;var Jd=3200,jd=3201;var cu=0,Kd=1,Li="",Rt="srgb",Gs="srgb-linear",Na="linear",ft="srgb";var hs=7680;var Jc=519,Qd=512,ef=513,tf=514,hu=515,nf=516,sf=517,rf=518,af=519,jc=35044;var Kc="300 es",hi=2e3,la=2001,Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var io=Math.PI/180,bl=180/Math.PI;function yr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]).toLowerCase()}function Ht(n,e,t){return Math.max(e,Math.min(t,n))}function of(n,e){return(n%e+e)%e}function so(n,e,t){return(1-t)*n+t*e}function Qs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Re=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],u=i[5],g=i[8],x=s[0],m=s[3],d=s[6],b=s[1],w=s[4],S=s[7],D=s[2],L=s[5],U=s[8];return r[0]=a*x+o*b+l*D,r[3]=a*m+o*w+l*L,r[6]=a*d+o*S+l*U,r[1]=c*x+h*b+f*D,r[4]=c*m+h*w+f*L,r[7]=c*d+h*S+f*U,r[2]=p*x+u*b+g*D,r[5]=p*m+u*w+g*L,r[8]=p*d+u*S+g*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,p=o*l-h*r,u=c*r-a*l,g=t*f+i*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=p*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=u*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ro.makeScale(e,t)),this}rotate(e){return this.premultiply(ro.makeRotation(-e)),this}translate(e,t){return this.premultiply(ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ro=new Ye;function uu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lf(){let n=ca("canvas");return n.style.display="block",n}var Qc={};function or(n){n in Qc||(Qc[n]=!0,console.warn(n))}function cf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function hf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function uf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var nt={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ft&&(n.r=ui(n.r),n.g=ui(n.g),n.b=ui(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(n.r=Rs(n.r),n.g=Rs(n.g),n.b=Rs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Li?Na:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var eh=[.64,.33,.3,.6,.15,.06],th=[.2126,.7152,.0722],nh=[.3127,.329],ih=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[Gs]:{primaries:eh,whitePoint:nh,transfer:Na,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:th,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:eh,whitePoint:nh,transfer:ft,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:th,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}});var us,Sl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{us===void 0&&(us=ca("canvas")),us.width=e.width,us.height=e.height;let i=us.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=us}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ca("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ui(t[i]/255)*255):t[i]=ui(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},df=0,ha=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=yr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ao(s[a].image)):r.push(ao(s[a]))}else r=ao(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ao(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Sl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ff=0,an=class n extends Fi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ci,s=ci,r=qn,a=es,o=On,l=di,c=n.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=yr(),this.name="",this.source=new ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dr:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case $o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dr:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case $o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Qh;an.DEFAULT_ANISOTROPY=1;var Ct=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,S=(u+1)/2,D=(d+1)/2,L=(h+p)/4,U=(f+x)/4,H=(g+m)/4;return w>S&&w>D?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=L/i,r=U/i):S>D?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=L/s,r=H/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=U/r,s=H/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-x)/b,this.z=(p-h)/b,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},El=class extends Fi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new an(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ha(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends El{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ua=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wl=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],p=r[a+0],u=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=p,e[t+1]=u,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==p||c!==u||h!==g){let m=1-o,d=l*p+c*u+h*g+f*x,b=d>=0?1:-1,w=1-d*d;if(w>Number.EPSILON){let D=Math.sqrt(w),L=Math.atan2(D,d*b);m=Math.sin(m*L)/D,o=Math.sin(o*L)/D}let S=o*b;if(l=l*m+p*S,c=c*m+u*S,h=h*m+g*S,f=f*m+x*S,m===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=D,c*=D,h*=D,f*=D}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],p=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*u-c*p,e[t+1]=l*g+h*p+c*f-o*u,e[t+2]=c*g+h*u+o*p-l*f,e[t+3]=h*g-o*f-l*p-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),p=l(i/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"YXZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"ZXY":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"ZYX":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"YZX":this._x=p*h*f+c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f-p*u*g;break;case"XZY":this._x=p*h*f-c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],p=i+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oo.copy(this).projectOnVector(e),this.sub(oo)}reflect(e){return this.sub(oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oo=new z,rh=new gn,pi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ir.copy(i.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(er),Lr.subVectors(this.max,er),ds.subVectors(e.a,er),fs.subVectors(e.b,er),ps.subVectors(e.c,er),Ti.subVectors(fs,ds),Ai.subVectors(ps,fs),Wi.subVectors(ds,ps);let t=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Wi.z,Wi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Wi.z,0,-Wi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Wi.y,Wi.x,0];return!lo(t,ds,fs,ps,Lr)||(t=[1,0,0,0,1,0,0,0,1],!lo(t,ds,fs,ps,Lr))?!1:(Dr.crossVectors(Ti,Ai),t=[Dr.x,Dr.y,Dr.z],lo(t,ds,fs,ps,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ni=[new z,new z,new z,new z,new z,new z,new z,new z],Un=new z,Ir=new pi,ds=new z,fs=new z,ps=new z,Ti=new z,Ai=new z,Wi=new z,er=new z,Lr=new z,Dr=new z,Xi=new z;function lo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Xi.fromArray(n,r);let o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),h=i.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pf=new pi,tr=new z,co=new z,Oi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):pf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);let t=tr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(tr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(co)),this.expandByPoint(tr.copy(e.center).sub(co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new z,ho=new z,Ur=new z,Ri=new z,uo=new z,Nr=new z,fo=new z,da=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ho.copy(e).add(t).multiplyScalar(.5),Ur.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(ho);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ur),o=Ri.dot(this.direction),l=-Ri.dot(Ur),c=Ri.lengthSq(),h=Math.abs(1-a*a),f,p,u,g;if(h>0)if(f=a*l-o,p=a*o-l,g=r*h,f>=0)if(p>=-g)if(p<=g){let x=1/h;f*=x,p*=x,u=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ho).addScaledVector(Ur,p),u}intersectSphere(e,t){ii.subVectors(e.center,this.origin);let i=ii.dot(this.direction),s=ii.dot(ii)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,i,s,r){uo.subVectors(t,e),Nr.subVectors(i,e),fo.crossVectors(uo,Nr);let a=this.direction.dot(fo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,e);let l=o*this.direction.dot(Nr.crossVectors(Ri,Nr));if(l<0)return null;let c=o*this.direction.dot(uo.cross(Ri));if(c<0||l+c>a)return null;let h=-o*Ri.dot(fo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class n{constructor(e,t,i,s,r,a,o,l,c,h,f,p,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,p,u,g,x,m)}set(e,t,i,s,r,a,o,l,c,h,f,p,u,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=p,d[3]=u,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ms.setFromMatrixColumn(e,0).length(),r=1/ms.setFromMatrixColumn(e,1).length(),a=1/ms.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=a*h,u=a*f,g=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+g*c,t[5]=p-x*c,t[9]=-o*l,t[2]=x-p*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,u=l*f,g=c*h,x=c*f;t[0]=p+x*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=x+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,u=l*f,g=c*h,x=c*f;t[0]=p-x*o,t[4]=-a*f,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=x-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,u=a*f,g=o*h,x=o*f;t[0]=l*h,t[4]=g*c-u,t[8]=p*c+x,t[1]=l*f,t[5]=x*c+p,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,u=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-p*f,t[8]=g*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*f+g,t[10]=p-x*f}else if(e.order==="XZY"){let p=a*l,u=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=p*f+x,t[5]=a*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=o*h,t[10]=x*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mf,e,gf)}lookAt(e,t,i){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ci.crossVectors(i,pn),Ci.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ci.crossVectors(i,pn)),Ci.normalize(),Fr.crossVectors(pn,Ci),s[0]=Ci.x,s[4]=Fr.x,s[8]=pn.x,s[1]=Ci.y,s[5]=Fr.y,s[9]=pn.y,s[2]=Ci.z,s[6]=Fr.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],u=i[13],g=i[2],x=i[6],m=i[10],d=i[14],b=i[3],w=i[7],S=i[11],D=i[15],L=s[0],U=s[4],H=s[8],_=s[12],y=s[1],v=s[5],A=s[9],C=s[13],P=s[2],I=s[6],E=s[10],F=s[14],N=s[3],O=s[7],G=s[11],B=s[15];return r[0]=a*L+o*y+l*P+c*N,r[4]=a*U+o*v+l*I+c*O,r[8]=a*H+o*A+l*E+c*G,r[12]=a*_+o*C+l*F+c*B,r[1]=h*L+f*y+p*P+u*N,r[5]=h*U+f*v+p*I+u*O,r[9]=h*H+f*A+p*E+u*G,r[13]=h*_+f*C+p*F+u*B,r[2]=g*L+x*y+m*P+d*N,r[6]=g*U+x*v+m*I+d*O,r[10]=g*H+x*A+m*E+d*G,r[14]=g*_+x*C+m*F+d*B,r[3]=b*L+w*y+S*P+D*N,r[7]=b*U+w*v+S*I+D*O,r[11]=b*H+w*A+S*E+D*G,r[15]=b*_+w*C+S*F+D*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],p=e[10],u=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*f-s*c*f-r*o*p+i*c*p+s*o*u-i*l*u)+x*(+t*l*u-t*c*p+r*a*p-s*a*u+s*c*h-r*l*h)+m*(+t*c*f-t*o*u-r*a*f+i*a*u+r*o*h-i*c*h)+d*(-s*o*h-t*l*f+t*o*p+s*a*f-i*a*p+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],p=e[10],u=e[11],g=e[12],x=e[13],m=e[14],d=e[15],b=f*m*c-x*p*c+x*l*u-o*m*u-f*l*d+o*p*d,w=g*p*c-h*m*c-g*l*u+a*m*u+h*l*d-a*p*d,S=h*x*c-g*f*c+g*o*u-a*x*u-h*o*d+a*f*d,D=g*f*l-h*x*l-g*o*p+a*x*p+h*o*m-a*f*m,L=t*b+i*w+s*S+r*D;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return e[0]=b*U,e[1]=(x*p*r-f*m*r-x*s*u+i*m*u+f*s*d-i*p*d)*U,e[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*d+i*l*d)*U,e[3]=(f*l*r-o*p*r-f*s*c+i*p*c+o*s*u-i*l*u)*U,e[4]=w*U,e[5]=(h*m*r-g*p*r+g*s*u-t*m*u-h*s*d+t*p*d)*U,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*d-t*l*d)*U,e[7]=(a*p*r-h*l*r+h*s*c-t*p*c-a*s*u+t*l*u)*U,e[8]=S*U,e[9]=(g*f*r-h*x*r-g*i*u+t*x*u+h*i*d-t*f*d)*U,e[10]=(a*x*r-g*o*r+g*i*c-t*x*c-a*i*d+t*o*d)*U,e[11]=(h*o*r-a*f*r-h*i*c+t*f*c+a*i*u-t*o*u)*U,e[12]=D*U,e[13]=(h*x*s-g*f*s+g*i*p-t*x*p-h*i*m+t*f*m)*U,e[14]=(g*o*s-a*x*s-g*i*l+t*x*l+a*i*m-t*o*m)*U,e[15]=(a*f*s-h*o*s+h*i*l-t*f*l-a*i*p+t*o*p)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,p=r*c,u=r*h,g=r*f,x=a*h,m=a*f,d=o*f,b=l*c,w=l*h,S=l*f,D=i.x,L=i.y,U=i.z;return s[0]=(1-(x+d))*D,s[1]=(u+S)*D,s[2]=(g-w)*D,s[3]=0,s[4]=(u-S)*L,s[5]=(1-(p+d))*L,s[6]=(m+b)*L,s[7]=0,s[8]=(g+w)*U,s[9]=(m-b)*U,s[10]=(1-(p+x))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ms.set(s[0],s[1],s[2]).length(),a=ms.set(s[4],s[5],s[6]).length(),o=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);let c=1/r,h=1/a,f=1/o;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,t.setFromRotationMatrix(Nn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=hi){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),u,g;if(o===hi)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===la)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=hi){let l=this.elements,c=1/(t-e),h=1/(i-s),f=1/(a-r),p=(t+e)*c,u=(i+s)*h,g,x;if(o===hi)g=(a+r)*f,x=-2*f;else if(o===la)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ms=new z,Nn=new ht,mf=new z(0,0,0),gf=new z(1,1,1),Ci=new z,Fr=new z,pn=new z,ah=new ht,oh=new gn,on=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ah,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oh.setFromEuler(this),this.setFromQuaternion(oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xf=0,lh=new z,gs=new gn,si=new ht,Or=new z,nr=new z,_f=new z,vf=new gn,ch=new z(1,0,0),hh=new z(0,1,0),uh=new z(0,0,1),dh={type:"added"},yf={type:"removed"},xs={type:"childadded",child:null},po={type:"childremoved",child:null},Jt=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new on,i=new gn,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ye}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(ch,e)}rotateY(e){return this.rotateOnAxis(hh,e)}rotateZ(e){return this.rotateOnAxis(uh,e)}translateOnAxis(e,t){return lh.copy(e).applyQuaternion(this.quaternion),this.position.add(lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ch,e)}translateY(e){return this.translateOnAxis(hh,e)}translateZ(e){return this.translateOnAxis(uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Or.copy(e):Or.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(nr,Or,this.up):si.lookAt(Or,nr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(si),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dh),xs.child=e,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yf),po.child=e,this.dispatchEvent(po),po.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dh),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,e,_f),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),p=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Jt.DEFAULT_UP=new z(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new z,ri=new z,mo=new z,ai=new z,_s=new z,vs=new z,fh=new z,go=new z,xo=new z,_o=new z,vo=new Ct,yo=new Ct,Mo=new Ct,Ki=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fn.subVectors(s,t),ri.subVectors(i,t),mo.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(ri),l=Fn.dot(mo),c=ri.dot(ri),h=ri.dot(mo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-u-g,g,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return vo.setScalar(0),yo.setScalar(0),Mo.setScalar(0),vo.fromBufferAttribute(e,t),yo.fromBufferAttribute(e,i),Mo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vo,r.x),a.addScaledVector(yo,r.y),a.addScaledVector(Mo,r.z),a}static isFrontFacing(e,t,i,s){return Fn.subVectors(i,t),ri.subVectors(e,t),Fn.cross(ri).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Fn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;_s.subVectors(s,i),vs.subVectors(r,i),go.subVectors(e,i);let l=_s.dot(go),c=vs.dot(go);if(l<=0&&c<=0)return t.copy(i);xo.subVectors(e,s);let h=_s.dot(xo),f=vs.dot(xo);if(h>=0&&f<=h)return t.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(_s,a);_o.subVectors(e,r);let u=_s.dot(_o),g=vs.dot(_o);if(g>=0&&u<=g)return t.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(vs,o);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return fh.subVectors(r,s),o=(f-h)/(f-h+(u-g)),t.copy(s).addScaledVector(fh,o);let d=1/(m+x+p);return a=x*d,o=p*d,t.copy(i).addScaledVector(_s,a).addScaledVector(vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Br={h:0,s:0,l:0};function bo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=of(e,1),t=Ht(t,0,1),i=Ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=bo(a,r,e+1/3),this.g=bo(a,r,e),this.b=bo(a,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=Rt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let i=du[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return nt.fromWorkingColorSpace(Yt.copy(this),e),Math.round(Ht(Yt.r*255,0,255))*65536+Math.round(Ht(Yt.g*255,0,255))*256+Math.round(Ht(Yt.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Yt.copy(this),t);let i=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Rt){nt.fromWorkingColorSpace(Yt.copy(this),e);let t=Yt.r,i=Yt.g,s=Yt.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Br);let i=so(Pi.h,Br.h,t),s=so(Pi.s,Br.s,t),r=so(Pi.l,Br.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Ve;Ve.NAMES=du;var Mf=0,Bi=class extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=yr(),this.name="",this.blending=Ts,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oo,this.blendDst=Bo,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(i.blending=this.blending),this.side!==Ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oo&&(i.blendSrc=this.blendSrc),this.blendDst!==Bo&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ns=class extends Bi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new z,kr=new Re,wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jc,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix3(e),this.setXY(t,kr.x,kr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array),s=rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jc&&(e.usage=this.usage),e}};var pa=class extends wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ma=class extends wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var st=class extends wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},bf=0,Sn=new ht,So=new Jt,ys=new z,mn=new pi,ir=new pi,Ot=new z,Dt=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uu(e)?ma:pa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,i){return Sn.makeTranslation(e,t,i),this.applyMatrix4(Sn),this}scale(e,t,i){return Sn.makeScale(e,t,i),this.applyMatrix4(Sn),this}lookAt(e){return So.lookAt(e),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(mn.min,ir.min),mn.expandByPoint(Ot),Ot.addVectors(mn.max,ir.max),mn.expandByPoint(Ot)):(mn.expandByPoint(ir.min),mn.expandByPoint(ir.max))}mn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ot.fromBufferAttribute(o,c),l&&(ys.fromBufferAttribute(e,c),Ot.add(ys)),s=Math.max(s,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let H=0;H<i.count;H++)o[H]=new z,l[H]=new z;let c=new z,h=new z,f=new z,p=new Re,u=new Re,g=new Re,x=new z,m=new z;function d(H,_,y){c.fromBufferAttribute(i,H),h.fromBufferAttribute(i,_),f.fromBufferAttribute(i,y),p.fromBufferAttribute(r,H),u.fromBufferAttribute(r,_),g.fromBufferAttribute(r,y),h.sub(c),f.sub(c),u.sub(p),g.sub(p);let v=1/(u.x*g.y-g.x*u.y);isFinite(v)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(v),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(v),o[H].add(x),o[_].add(x),o[y].add(x),l[H].add(m),l[_].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let H=0,_=b.length;H<_;++H){let y=b[H],v=y.start,A=y.count;for(let C=v,P=v+A;C<P;C+=3)d(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let w=new z,S=new z,D=new z,L=new z;function U(H){D.fromBufferAttribute(s,H),L.copy(D);let _=o[H];w.copy(_),w.sub(D.multiplyScalar(D.dot(_))).normalize(),S.crossVectors(L,_);let v=S.dot(l[H])<0?-1:1;a.setXYZW(H,w.x,w.y,w.z,v)}for(let H=0,_=b.length;H<_;++H){let y=b[H],v=y.start,A=y.count;for(let C=v,P=v+A;C<P;C+=3)U(e.getX(C+0)),U(e.getX(C+1)),U(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,f=new z;if(e)for(let p=0,u=e.count;p<u;p+=3){let g=e.getX(p+0),x=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=t.count;p<u;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let d=0;d<h;d++)p[g++]=c[u++]}return new wt(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=e(p,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ph=new ht,qi=new da,zr=new Oi,mh=new z,Hr=new z,Vr=new z,Gr=new z,Eo=new z,Wr=new z,gh=new z,Xr=new z,fe=class extends Jt{constructor(e=new Dt,t=new Ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Wr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Eo.fromBufferAttribute(f,e),a?Wr.addScaledVector(Eo,h):Wr.addScaledVector(Eo.sub(t),h))}t.add(Wr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zr.copy(i.boundingSphere),zr.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(zr.containsPoint(qi.origin)===!1&&(qi.intersectSphere(zr,mh)===null||qi.origin.distanceToSquared(mh)>(e.far-e.near)**2))&&(ph.copy(r).invert(),qi.copy(e.ray).applyMatrix4(ph),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=a[m.materialIndex],b=Math.max(m.start,u.start),w=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let S=b,D=w;S<D;S+=3){let L=o.getX(S),U=o.getX(S+1),H=o.getX(S+2);s=qr(this,d,e,i,c,h,f,L,U,H),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let b=o.getX(m),w=o.getX(m+1),S=o.getX(m+2);s=qr(this,a,e,i,c,h,f,b,w,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=a[m.materialIndex],b=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=b,D=w;S<D;S+=3){let L=S,U=S+1,H=S+2;s=qr(this,d,e,i,c,h,f,L,U,H),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let b=m,w=m+1,S=m+2;s=qr(this,a,e,i,c,h,f,b,w,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Sf(n,e,t,i,s,r,a,o){let l;if(e.side===Zt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ni,o),l===null)return null;Xr.copy(o),Xr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xr);return c<t.near||c>t.far?null:{distance:c,point:Xr.clone(),object:n}}function qr(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Hr),n.getVertexPosition(l,Vr),n.getVertexPosition(c,Gr);let h=Sf(n,e,t,i,Hr,Vr,Gr,gh);if(h){let f=new z;Ki.getBarycoord(gh,Hr,Vr,Gr,f),s&&(h.uv=Ki.getInterpolatedAttribute(s,o,l,c,f,new Re)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,o,l,c,f,new Re)),a&&(h.normal=Ki.getInterpolatedAttribute(a,o,l,c,f,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new z,materialIndex:0};Ki.getNormal(Hr,Vr,Gr,p.normal),h.face=p,h.barycoord=f}return h}var Je=class n extends Dt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],p=0,u=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(f,2));function g(x,m,d,b,w,S,D,L,U,H,_){let y=S/U,v=D/H,A=S/2,C=D/2,P=L/2,I=U+1,E=H+1,F=0,N=0,O=new z;for(let G=0;G<E;G++){let B=G*v-C;for(let V=0;V<I;V++){let Z=V*y-A;O[x]=Z*b,O[m]=B*w,O[d]=P,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[d]=L>0?1:-1,h.push(O.x,O.y,O.z),f.push(V/U),f.push(1-G/H),F+=1}}for(let G=0;G<H;G++)for(let B=0;B<U;B++){let V=p+B+I*G,Z=p+B+I*(G+1),X=p+(B+1)+I*(G+1),ne=p+(B+1)+I*G;l.push(V,Z,ne),l.push(Z,X,ne),N+=6}o.addGroup(u,N,_),u+=N,p+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Kt(n){let e={};for(let t=0;t<n.length;t++){let i=Fs(n[t]);for(let s in i)e[s]=i[s]}return e}function Ef(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var wf={clone:Fs,merge:Kt},Tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Bi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tf,this.fragmentShader=Af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=Ef(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ga=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new z,xh=new Re,_h=new Re,$t=class extends ga{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bl*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,xh,_h),t.subVectors(_h,xh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(io*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ms=-90,bs=1,Tl=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(Ms,bs,e,t);s.layers=this.layers,this.add(s);let r=new $t(Ms,bs,e,t);r.layers=this.layers,this.add(r);let a=new $t(Ms,bs,e,t);a.layers=this.layers,this.add(a);let o=new $t(Ms,bs,e,t);o.layers=this.layers,this.add(o);let l=new $t(Ms,bs,e,t);l.layers=this.layers,this.add(l);let c=new $t(Ms,bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===la)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,p,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},xa=class extends an{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Is,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Al=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new xa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Je(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:Di});r.uniforms.tEquirect.value=t;let a=new fe(s,r),o=t.minFilter;return t.minFilter===es&&(t.minFilter=qn),new Tl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},wo=new z,Rf=new z,Cf=new Ye,li=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wo.subVectors(i,t).cross(Rf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Cf.getNormalMatrix(e),s=this.coplanarPoint(wo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new Oi,Yr=new z,pr=class{constructor(e=new li,t=new li,i=new li,s=new li,r=new li,a=new li){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],p=s[7],u=s[8],g=s[9],x=s[10],m=s[11],d=s[12],b=s[13],w=s[14],S=s[15];if(i[0].setComponents(l-r,p-c,m-u,S-d).normalize(),i[1].setComponents(l+r,p+c,m+u,S+d).normalize(),i[2].setComponents(l+a,p+h,m+g,S+b).normalize(),i[3].setComponents(l-a,p-h,m-g,S-b).normalize(),i[4].setComponents(l-o,p-f,m-x,S-w).normalize(),t===hi)i[5].setComponents(l+o,p+f,m+x,S+w).normalize();else if(t===la)i[5].setComponents(o,f,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Yr.x=s.normal.x>0?e.max.x:e.min.x,Yr.y=s.normal.y>0?e.max.y:e.min.y,Yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pu(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Pf(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<f.length;u++){let g=f[p],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,f[p]=x)}f.length=p+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var mt=class n extends Dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,p=t/l,u=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let b=d*p-a;for(let w=0;w<c;w++){let S=w*f-r;g.push(S,-b,0),x.push(0,0,1),m.push(w/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<o;b++){let w=b+c*d,S=b+c*(d+1),D=b+1+c*(d+1),L=b+1+c*d;u.push(w,S,L),u.push(S,D,L)}this.setIndex(u),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},If=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lf=`#ifdef USE_ALPHAHASH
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
#endif`,Df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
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
#endif`,Bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Xf=`#ifdef USE_BUMPMAP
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ep=`#define PI 3.141592653589793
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
} // validated`,tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Cp=`struct PhysicalMaterial {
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
}`,Pp=`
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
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
#endif`,em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mm=`float getShadowMask() {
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Im=`uniform sampler2D t2D;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,Bm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define LAMBERT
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
}`,$m=`#define MATCAP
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
}`,Zm=`#define MATCAP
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
}`,Jm=`#define NORMAL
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
}`,jm=`#define NORMAL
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
}`,Km=`#define PHONG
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
}`,Qm=`#define PHONG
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
}`,e0=`#define STANDARD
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
}`,t0=`#define STANDARD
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
}`,n0=`#define TOON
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
}`,i0=`#define TOON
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
}`,s0=`uniform float size;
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,o0=`uniform vec3 color;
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
}`,l0=`uniform float rotation;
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
}`,c0=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:If,alphahash_pars_fragment:Lf,alphamap_fragment:Df,alphamap_pars_fragment:Uf,alphatest_fragment:Nf,alphatest_pars_fragment:Ff,aomap_fragment:Of,aomap_pars_fragment:Bf,batching_pars_vertex:kf,batching_vertex:zf,begin_vertex:Hf,beginnormal_vertex:Vf,bsdfs:Gf,iridescence_fragment:Wf,bumpmap_pars_fragment:Xf,clipping_planes_fragment:qf,clipping_planes_pars_fragment:Yf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:Zf,color_fragment:Jf,color_pars_fragment:jf,color_pars_vertex:Kf,color_vertex:Qf,common:ep,cube_uv_reflection_fragment:tp,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:ap,colorspace_fragment:op,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:Sp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:xp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:vp,lights_lambert_fragment:yp,lights_lambert_pars_fragment:Mp,lights_pars_begin:bp,lights_toon_fragment:Ep,lights_toon_pars_fragment:wp,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ap,lights_physical_fragment:Rp,lights_physical_pars_fragment:Cp,lights_fragment_begin:Pp,lights_fragment_maps:Ip,lights_fragment_end:Lp,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Fp,map_fragment:Op,map_pars_fragment:Bp,map_particle_fragment:kp,map_particle_pars_fragment:zp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Gp,morphcolor_vertex:Wp,morphnormal_vertex:Xp,morphtarget_pars_vertex:qp,morphtarget_vertex:Yp,normal_fragment_begin:$p,normal_fragment_maps:Zp,normal_pars_fragment:Jp,normal_pars_vertex:jp,normal_vertex:Kp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:em,clearcoat_normal_fragment_maps:tm,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:am,project_vertex:om,dithering_fragment:lm,dithering_pars_fragment:cm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:fm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:xm,skinning_vertex:_m,skinnormal_vertex:vm,specularmap_fragment:ym,specularmap_pars_fragment:Mm,tonemapping_fragment:bm,tonemapping_pars_fragment:Sm,transmission_fragment:Em,transmission_pars_fragment:wm,uv_pars_fragment:Tm,uv_pars_vertex:Am,uv_vertex:Rm,worldpos_vertex:Cm,background_vert:Pm,background_frag:Im,backgroundCube_vert:Lm,backgroundCube_frag:Dm,cube_vert:Um,cube_frag:Nm,depth_vert:Fm,depth_frag:Om,distanceRGBA_vert:Bm,distanceRGBA_frag:km,equirect_vert:zm,equirect_frag:Hm,linedashed_vert:Vm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:qm,meshlambert_frag:Ym,meshmatcap_vert:$m,meshmatcap_frag:Zm,meshnormal_vert:Jm,meshnormal_frag:jm,meshphong_vert:Km,meshphong_frag:Qm,meshphysical_vert:e0,meshphysical_frag:t0,meshtoon_vert:n0,meshtoon_frag:i0,points_vert:s0,points_frag:r0,shadow_vert:a0,shadow_frag:o0,sprite_vert:l0,sprite_frag:c0},xe={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Xn={basic:{uniforms:Kt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Kt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Kt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Kt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Kt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Kt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Kt([xe.points,xe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Kt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Kt([xe.common,xe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Kt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Kt([xe.sprite,xe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Kt([xe.common,xe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Kt([xe.lights,xe.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Xn.physical={uniforms:Kt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var $r={r:0,b:0,g:0},$i=new on,h0=new ht;function u0(n,e,t,i,s,r,a){let o=new Ve(0),l=r===!0?0:1,c,h,f=null,p=0,u=null;function g(b){let w=b.isScene===!0?b.background:null;return w&&w.isTexture&&(w=(b.backgroundBlurriness>0?t:e).get(w)),w}function x(b){let w=!1,S=g(b);S===null?d(o,l):S&&S.isColor&&(d(S,1),w=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,w){let S=g(w);S&&(S.isCubeTexture||S.mapping===Ua)?(h===void 0&&(h=new fe(new Je(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Fs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$i.copy(w.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler($i)),h.material.toneMapped=nt.getTransfer(S.colorSpace)!==ft,(f!==S||p!==S.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=S,p=S.version,u=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new fe(new mt(2,2),new $n({name:"BackgroundMaterial",uniforms:Fs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=nt.getTransfer(S.colorSpace)!==ft,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||p!==S.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,p=S.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,w){b.getRGB($r,fu(n)),i.buffers.color.setClear($r.r,$r.g,$r.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),l=w,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(o,l)},render:x,addToRenderList:m}}function d0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(y,v,A,C,P){let I=!1,E=f(C,A,v);r!==E&&(r=E,c(r.object)),I=u(y,C,A,P),I&&g(y,C,A,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,S(y,v,A,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function f(y,v,A){let C=A.wireframe===!0,P=i[y.id];P===void 0&&(P={},i[y.id]=P);let I=P[v.id];I===void 0&&(I={},P[v.id]=I);let E=I[C];return E===void 0&&(E=p(l()),I[C]=E),E}function p(y){let v=[],A=[],C=[];for(let P=0;P<t;P++)v[P]=0,A[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:A,attributeDivisors:C,object:y,attributes:{},index:null}}function u(y,v,A,C){let P=r.attributes,I=v.attributes,E=0,F=A.getAttributes();for(let N in F)if(F[N].location>=0){let G=P[N],B=I[N];if(B===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(B=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(B=y.instanceColor)),G===void 0||G.attribute!==B||B&&G.data!==B.data)return!0;E++}return r.attributesNum!==E||r.index!==C}function g(y,v,A,C){let P={},I=v.attributes,E=0,F=A.getAttributes();for(let N in F)if(F[N].location>=0){let G=I[N];G===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(G=y.instanceColor));let B={};B.attribute=G,G&&G.data&&(B.data=G.data),P[N]=B,E++}r.attributes=P,r.attributesNum=E,r.index=C}function x(){let y=r.newAttributes;for(let v=0,A=y.length;v<A;v++)y[v]=0}function m(y){d(y,0)}function d(y,v){let A=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;A[y]=1,C[y]===0&&(n.enableVertexAttribArray(y),C[y]=1),P[y]!==v&&(n.vertexAttribDivisor(y,v),P[y]=v)}function b(){let y=r.newAttributes,v=r.enabledAttributes;for(let A=0,C=v.length;A<C;A++)v[A]!==y[A]&&(n.disableVertexAttribArray(A),v[A]=0)}function w(y,v,A,C,P,I,E){E===!0?n.vertexAttribIPointer(y,v,A,P,I):n.vertexAttribPointer(y,v,A,C,P,I)}function S(y,v,A,C){x();let P=C.attributes,I=A.getAttributes(),E=v.defaultAttributeValues;for(let F in I){let N=I[F];if(N.location>=0){let O=P[F];if(O===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(O=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(O=y.instanceColor)),O!==void 0){let G=O.normalized,B=O.itemSize,V=e.get(O);if(V===void 0)continue;let Z=V.buffer,X=V.type,ne=V.bytesPerElement,ce=X===n.INT||X===n.UNSIGNED_INT||O.gpuType===lc;if(O.isInterleavedBufferAttribute){let he=O.data,we=he.stride,Ce=O.offset;if(he.isInstancedInterleavedBuffer){for(let Be=0;Be<N.locationSize;Be++)d(N.location+Be,he.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Be=0;Be<N.locationSize;Be++)m(N.location+Be);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Be=0;Be<N.locationSize;Be++)w(N.location+Be,B/N.locationSize,X,G,we*ne,(Ce+B/N.locationSize*Be)*ne,ce)}else{if(O.isInstancedBufferAttribute){for(let he=0;he<N.locationSize;he++)d(N.location+he,O.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let he=0;he<N.locationSize;he++)m(N.location+he);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let he=0;he<N.locationSize;he++)w(N.location+he,B/N.locationSize,X,G,B*ne,B/N.locationSize*he*ne,ce)}}else if(E!==void 0){let G=E[F];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(N.location,G);break;case 3:n.vertexAttrib3fv(N.location,G);break;case 4:n.vertexAttrib4fv(N.location,G);break;default:n.vertexAttrib1fv(N.location,G)}}}}b()}function D(){H();for(let y in i){let v=i[y];for(let A in v){let C=v[A];for(let P in C)h(C[P].object),delete C[P];delete v[A]}delete i[y]}}function L(y){if(i[y.id]===void 0)return;let v=i[y.id];for(let A in v){let C=v[A];for(let P in C)h(C[P].object),delete C[P];delete v[A]}delete i[y.id]}function U(y){for(let v in i){let A=i[v];if(A[y.id]===void 0)continue;let C=A[y.id];for(let P in C)h(C[P].object),delete C[P];delete A[y.id]}}function H(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:_,dispose:D,releaseStatesOfGeometry:L,releaseStatesOfProgram:U,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function f0(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];t.update(u,i,1)}function l(c,h,f,p){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)a(c[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*p[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function p0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==On&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let H=U===vr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==di&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Yn&&!H)}function l(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,L=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:D,maxSamples:L}}function m0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new li,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,w=b*4,S=d.clippingState||null;l.value=S,S=h(g,p,w,u);for(let D=0;D!==w;++D)S[D]=t[D];d.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,p,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=u+x*4,b=p.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let w=0,S=u;w!==x;++w,S+=4)a.copy(f[w]).applyMatrix4(b,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function g0(n){let e=new WeakMap;function t(a,o){return o===qo?a.mapping=Is:o===Yo&&(a.mapping=Ls),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===qo||o===Yo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Al(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var _a=class extends ga{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ws=4,vh=[.125,.215,.35,.446,.526,.582],Qi=20,To=new _a,yh=new Ve,Ao=null,Ro=0,Co=0,Po=!1,Ji=(1+Math.sqrt(5))/2,Ss=1/Ji,Mh=[new z(-Ji,Ss,0),new z(Ji,Ss,0),new z(-Ss,0,Ji),new z(Ss,0,Ji),new z(0,Ji,-Ss),new z(0,Ji,Ss),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],va=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ao,Ro,Co),this._renderer.xr.enabled=Po,e.scissorTest=!1,Zr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:vr,format:On,colorSpace:Gs,depthBuffer:!1},s=bh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x0(r)),this._blurMaterial=_0(r,e,t)}return s}_compileMaterial(e){let t=new fe(this._lodPlanes[0],e);this._renderer.compile(t,To)}_sceneToCubeUV(e,t,i,s){let o=new $t(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(yh),h.toneMapping=Ui,h.autoClear=!1;let u=new Ns({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),g=new fe(new Je,u),x=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,x=!0):(u.color.copy(yh),x=!0);for(let d=0;d<6;d++){let b=d%3;b===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):b===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let w=this._cubeSize;Zr(s,b*w,d>2?w:0,w,w),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Is||e.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Zr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,To)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Mh[(s-r-1)%Mh.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new fe(this._lodPlanes[s],c),p=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Qi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Qi;m>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qi}`);let d=[],b=0;for(let U=0;U<Qi;++U){let H=U/x,_=Math.exp(-H*H/2);d.push(_),U===0?b+=_:U<m&&(b+=2*_)}for(let U=0;U<d.length;U++)d[U]=d[U]/b;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:w}=this;p.dTheta.value=g,p.mipInt.value=w-i;let S=this._sizeLods[s],D=3*S*(s>w-ws?s-w+ws:0),L=4*(this._cubeSize-S);Zr(t,D,L,3*S,2*S),l.setRenderTarget(t),l.render(f,To)}};function x0(n){let e=[],t=[],i=[],s=n,r=n-ws+1+vh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-ws?l=vh[a-n+ws-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,d=1,b=new Float32Array(x*g*u),w=new Float32Array(m*g*u),S=new Float32Array(d*g*u);for(let L=0;L<u;L++){let U=L%3*2/3-1,H=L>2?0:-1,_=[U,H,0,U+2/3,H,0,U+2/3,H+1,0,U,H,0,U+2/3,H+1,0,U,H+1,0];b.set(_,x*g*L),w.set(p,m*g*L);let y=[L,L,L,L,L,L];S.set(y,d*g*L)}let D=new Dt;D.setAttribute("position",new wt(b,x)),D.setAttribute("uv",new wt(w,m)),D.setAttribute("faceIndex",new wt(S,d)),e.push(D),s>ws&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function bh(n,e,t){let i=new fi(n,e,t);return i.texture.mapping=Ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function _0(n,e,t){let i=new Float32Array(Qi),s=new z(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Sh(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Eh(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function mc(){return`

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
	`}function v0(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===qo||l===Yo,h=l===Is||l===Ls;if(c||h){let f=e.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new va(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new va(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function y0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&or("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function M0(n,e,t,i){let s={},r=new WeakMap;function a(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);for(let g in p.morphAttributes){let x=p.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}p.removeEventListener("dispose",a),delete s[p.id];let u=r.get(p);u&&(e.remove(u),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(f){let p=f.attributes;for(let g in p)e.update(p[g],n.ARRAY_BUFFER);let u=f.morphAttributes;for(let g in u){let x=u[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],n.ARRAY_BUFFER)}}function c(f){let p=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let b=u.array;x=u.version;for(let w=0,S=b.length;w<S;w+=3){let D=b[w+0],L=b[w+1],U=b[w+2];p.push(D,L,L,U,U,D)}}else if(g!==void 0){let b=g.array;x=g.version;for(let w=0,S=b.length/3-1;w<S;w+=3){let D=w+0,L=w+1,U=w+2;p.push(D,L,L,U,U,D)}}else return;let m=new(uu(p)?ma:pa)(p,1);m.version=x;let d=r.get(f);d&&e.remove(d),r.set(f,m)}function h(f){let p=r.get(f);if(p){let u=f.index;u!==null&&p.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function b0(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){n.drawElements(i,u,r,p*a),t.update(u,i,1)}function c(p,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,p*a,g),t.update(u,i,g))}function h(p,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=u[d];t.update(m,i,1)}function f(p,u,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/a,u[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,p,0,x,0,g);let d=0;for(let b=0;b<g;b++)d+=u[b]*x[b];t.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function S0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function E0(n,e,t){let i=new WeakMap,s=new Ct;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==f){let _=function(){U.dispose(),i.delete(o),o.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],w=0;u===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let S=o.attributes.position.count*w,D=1;S>e.maxTextureSize&&(D=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let L=new Float32Array(S*D*4*f),U=new ua(L,S,D,f);U.type=Yn,U.needsUpdate=!0;let H=w*4;for(let y=0;y<f;y++){let v=m[y],A=d[y],C=b[y],P=S*D*4*y;for(let I=0;I<v.count;I++){let E=I*H;u===!0&&(s.fromBufferAttribute(v,I),L[P+E+0]=s.x,L[P+E+1]=s.y,L[P+E+2]=s.z,L[P+E+3]=0),g===!0&&(s.fromBufferAttribute(A,I),L[P+E+4]=s.x,L[P+E+5]=s.y,L[P+E+6]=s.z,L[P+E+7]=0),x===!0&&(s.fromBufferAttribute(C,I),L[P+E+8]=s.x,L[P+E+9]=s.y,L[P+E+10]=s.z,L[P+E+11]=C.itemSize===4?s.w:1)}}p={count:f,texture:U,size:new Re(S,D)},i.set(o,p),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function w0(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var ya=class extends an{constructor(e,t,i,s,r,a,o,l,c,h=As){if(h!==As&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===As&&(i=ts),i===void 0&&h===Us&&(i=Ds),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Qt,this.minFilter=l!==void 0?l:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mu=new an,wh=new ya(1,1),gu=new ua,xu=new wl,_u=new xa,Th=[],Ah=[],Rh=new Float32Array(16),Ch=new Float32Array(9),Ph=new Float32Array(4);function Ws(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Th[s];if(r===void 0&&(r=new Float32Array(s),Th[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ft(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fa(n,e){let t=Ah[e];t===void 0&&(t=new Int32Array(e),Ah[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function T0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function A0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Ft(t,e)}}function R0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Ft(t,e)}}function C0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Ft(t,e)}}function P0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Ph.set(i),n.uniformMatrix2fv(this.addr,!1,Ph),Ft(t,i)}}function I0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Ch.set(i),n.uniformMatrix3fv(this.addr,!1,Ch),Ft(t,i)}}function L0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Rh.set(i),n.uniformMatrix4fv(this.addr,!1,Rh),Ft(t,i)}}function D0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function U0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Ft(t,e)}}function N0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Ft(t,e)}}function F0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Ft(t,e)}}function O0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function B0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Ft(t,e)}}function k0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Ft(t,e)}}function z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Ft(t,e)}}function H0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(wh.compareFunction=hu,r=wh):r=mu,t.setTexture2D(e||r,s)}function V0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||xu,s)}function G0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||_u,s)}function W0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||gu,s)}function X0(n){switch(n){case 5126:return T0;case 35664:return A0;case 35665:return R0;case 35666:return C0;case 35674:return P0;case 35675:return I0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return U0;case 35668:case 35672:return N0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return B0;case 36295:return k0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return W0}}function q0(n,e){n.uniform1fv(this.addr,e)}function Y0(n,e){let t=Ws(e,this.size,2);n.uniform2fv(this.addr,t)}function $0(n,e){let t=Ws(e,this.size,3);n.uniform3fv(this.addr,t)}function Z0(n,e){let t=Ws(e,this.size,4);n.uniform4fv(this.addr,t)}function J0(n,e){let t=Ws(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function j0(n,e){let t=Ws(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function K0(n,e){let t=Ws(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Q0(n,e){n.uniform1iv(this.addr,e)}function eg(n,e){n.uniform2iv(this.addr,e)}function tg(n,e){n.uniform3iv(this.addr,e)}function ng(n,e){n.uniform4iv(this.addr,e)}function ig(n,e){n.uniform1uiv(this.addr,e)}function sg(n,e){n.uniform2uiv(this.addr,e)}function rg(n,e){n.uniform3uiv(this.addr,e)}function ag(n,e){n.uniform4uiv(this.addr,e)}function og(n,e,t){let i=this.cache,s=e.length,r=Fa(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||mu,r[a])}function lg(n,e,t){let i=this.cache,s=e.length,r=Fa(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||xu,r[a])}function cg(n,e,t){let i=this.cache,s=e.length,r=Fa(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||_u,r[a])}function hg(n,e,t){let i=this.cache,s=e.length,r=Fa(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gu,r[a])}function ug(n){switch(n){case 5126:return q0;case 35664:return Y0;case 35665:return $0;case 35666:return Z0;case 35674:return J0;case 35675:return j0;case 35676:return K0;case 5124:case 35670:return Q0;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}var Rl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=X0(t.type)}},Cl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ug(t.type)}},Pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Io=/(\w+)(\])?(\[|\.)?/g;function Ih(n,e){n.seq.push(e),n.map[e.id]=e}function dg(n,e,t){let i=n.name,s=i.length;for(Io.lastIndex=0;;){let r=Io.exec(i),a=Io.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ih(t,c===void 0?new Rl(o,n,e):new Cl(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Pl(o),Ih(t,f)),t=f}}}var Cs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);dg(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Lh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var fg=37297,pg=0;function mg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Dh=new Ye;function gg(n){nt._getMatrix(Dh,nt.workingColorSpace,n);let e=`mat3( ${Dh.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Na:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Uh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+mg(n.getShaderSource(e),a)}else return s}function xg(n,e){let t=gg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _g(n,e){let t;switch(e){case Vd:t="Linear";break;case Gd:t="Reinhard";break;case Wd:t="Cineon";break;case Xd:t="ACESFilmic";break;case Yd:t="AgX";break;case $d:t="Neutral";break;case qd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jr=new z;function vg(){nt.getLuminanceCoefficients(Jr);let n=Jr.x.toFixed(4),e=Jr.y.toFixed(4),t=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function Mg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function lr(n){return n!==""}function Nh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(n){return n.replace(Sg,wg)}var Eg=new Map;function wg(n,e){let t=Ze[e];if(t===void 0){let i=Eg.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Il(t)}var Tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oh(n){return n.replace(Tg,Ag)}function Ag(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bh(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Rg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Kh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Md?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function Cg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Is:case Ls:e="ENVMAP_TYPE_CUBE";break;case Ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Pg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ls:e="ENVMAP_MODE_REFRACTION";break}return e}function Ig(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case oc:e="ENVMAP_BLENDING_MULTIPLY";break;case zd:e="ENVMAP_BLENDING_MIX";break;case Hd:e="ENVMAP_BLENDING_ADD";break}return e}function Lg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Dg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Rg(t),c=Cg(t),h=Pg(t),f=Ig(t),p=Lg(t),u=yg(t),g=Mg(r),x=s.createProgram(),m,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(lr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(lr).join(`
`),d.length>0&&(d+=`
`)):(m=[Bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),d=[Bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ui?_g("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,xg("linearToOutputTexel",t.outputColorSpace),vg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lr).join(`
`)),a=Il(a),a=Nh(a,t),a=Fh(a,t),o=Il(o),o=Nh(o,t),o=Fh(o,t),a=Oh(a),o=Oh(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let w=b+m+a,S=b+d+o,D=Lh(s,s.VERTEX_SHADER,w),L=Lh(s,s.FRAGMENT_SHADER,S);s.attachShader(x,D),s.attachShader(x,L),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function U(v){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(x).trim(),C=s.getShaderInfoLog(D).trim(),P=s.getShaderInfoLog(L).trim(),I=!0,E=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,D,L);else{let F=Uh(s,D,"vertex"),N=Uh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+A+`
`+F+`
`+N)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(C===""||P==="")&&(E=!1);E&&(v.diagnostics={runnable:I,programLog:A,vertexShader:{log:C,prefix:m},fragmentShader:{log:P,prefix:d}})}s.deleteShader(D),s.deleteShader(L),H=new Cs(s,x),_=bg(s,x)}let H;this.getUniforms=function(){return H===void 0&&U(this),H};let _;this.getAttributes=function(){return _===void 0&&U(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,fg)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=L,this}var Ug=0,Ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dl(e),t.set(e,i)),i}},Dl=class{constructor(e){this.id=Ug++,this.code=e,this.usedTimes=0}};function Ng(n,e,t,i,s,r,a){let o=new fa,l=new Ll,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,y,v,A,C){let P=A.fog,I=C.geometry,E=_.isMeshStandardMaterial?A.environment:null,F=(_.isMeshStandardMaterial?t:e).get(_.envMap||E),N=F&&F.mapping===Ua?F.image.height:null,O=g[_.type];_.precision!==null&&(u=s.getMaxPrecision(_.precision),u!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let G=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,B=G!==void 0?G.length:0,V=0;I.morphAttributes.position!==void 0&&(V=1),I.morphAttributes.normal!==void 0&&(V=2),I.morphAttributes.color!==void 0&&(V=3);let Z,X,ne,ce;if(O){let ut=Xn[O];Z=ut.vertexShader,X=ut.fragmentShader}else Z=_.vertexShader,X=_.fragmentShader,l.update(_),ne=l.getVertexShaderID(_),ce=l.getFragmentShaderID(_);let he=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Ce=C.isInstancedMesh===!0,Be=C.isBatchedMesh===!0,dt=!!_.map,je=!!_.matcap,Et=!!F,$=!!_.aoMap,nn=!!_.lightMap,Qe=!!_.bumpMap,et=!!_.normalMap,ke=!!_.displacementMap,Q=!!_.emissiveMap,se=!!_.metalnessMap,R=!!_.roughnessMap,M=_.anisotropy>0,k=_.clearcoat>0,J=_.dispersion>0,te=_.iridescence>0,j=_.sheen>0,de=_.transmission>0,re=M&&!!_.anisotropyMap,ge=k&&!!_.clearcoatMap,Ue=k&&!!_.clearcoatNormalMap,pe=k&&!!_.clearcoatRoughnessMap,ye=te&&!!_.iridescenceMap,Ne=te&&!!_.iridescenceThicknessMap,He=j&&!!_.sheenColorMap,Ae=j&&!!_.sheenRoughnessMap,tt=!!_.specularMap,$e=!!_.specularColorMap,gt=!!_.specularIntensityMap,W=de&&!!_.transmissionMap,Me=de&&!!_.thicknessMap,ie=!!_.gradientMap,ae=!!_.alphaMap,Ee=_.alphaTest>0,be=!!_.alphaHash,Xe=!!_.extensions,At=Ui;_.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(At=n.toneMapping);let Xt={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:Z,fragmentShader:X,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:Be,batchingColor:Be&&C._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&C.instanceColor!==null,instancingMorph:Ce&&C.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Gs,alphaToCoverage:!!_.alphaToCoverage,map:dt,matcap:je,envMap:Et,envMapMode:Et&&F.mapping,envMapCubeUVHeight:N,aoMap:$,lightMap:nn,bumpMap:Qe,normalMap:et,displacementMap:p&&ke,emissiveMap:Q,normalMapObjectSpace:et&&_.normalMapType===Kd,normalMapTangentSpace:et&&_.normalMapType===cu,metalnessMap:se,roughnessMap:R,anisotropy:M,anisotropyMap:re,clearcoat:k,clearcoatMap:ge,clearcoatNormalMap:Ue,clearcoatRoughnessMap:pe,dispersion:J,iridescence:te,iridescenceMap:ye,iridescenceThicknessMap:Ne,sheen:j,sheenColorMap:He,sheenRoughnessMap:Ae,specularMap:tt,specularColorMap:$e,specularIntensityMap:gt,transmission:de,transmissionMap:W,thicknessMap:Me,gradientMap:ie,opaque:_.transparent===!1&&_.blending===Ts&&_.alphaToCoverage===!1,alphaMap:ae,alphaTest:Ee,alphaHash:be,combine:_.combine,mapUv:dt&&x(_.map.channel),aoMapUv:$&&x(_.aoMap.channel),lightMapUv:nn&&x(_.lightMap.channel),bumpMapUv:Qe&&x(_.bumpMap.channel),normalMapUv:et&&x(_.normalMap.channel),displacementMapUv:ke&&x(_.displacementMap.channel),emissiveMapUv:Q&&x(_.emissiveMap.channel),metalnessMapUv:se&&x(_.metalnessMap.channel),roughnessMapUv:R&&x(_.roughnessMap.channel),anisotropyMapUv:re&&x(_.anisotropyMap.channel),clearcoatMapUv:ge&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:He&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(_.sheenRoughnessMap.channel),specularMapUv:tt&&x(_.specularMap.channel),specularColorMapUv:$e&&x(_.specularColorMap.channel),specularIntensityMapUv:gt&&x(_.specularIntensityMap.channel),transmissionMapUv:W&&x(_.transmissionMap.channel),thicknessMapUv:Me&&x(_.thicknessMap.channel),alphaMapUv:ae&&x(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(et||M),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(dt||ae),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:we,skinning:C.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:V,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&v.length>0,shadowMapType:n.shadowMap.type,toneMapping:At,decodeVideoTexture:dt&&_.map.isVideoTexture===!0&&nt.getTransfer(_.map.colorSpace)===ft,decodeVideoTextureEmissive:Q&&_.emissiveMap.isVideoTexture===!0&&nt.getTransfer(_.emissiveMap.colorSpace)===ft,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===at,flipSided:_.side===Zt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xe&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&_.extensions.multiDraw===!0||Be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function d(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let v in _.defines)y.push(v),y.push(_.defines[v]);return _.isRawShaderMaterial===!1&&(b(y,_),w(y,_),y.push(n.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function b(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function w(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)}function S(_){let y=g[_.type],v;if(y){let A=Xn[y];v=wf.clone(A.uniforms)}else v=_.uniforms;return v}function D(_,y){let v;for(let A=0,C=h.length;A<C;A++){let P=h[A];if(P.cacheKey===y){v=P,++v.usedTimes;break}}return v===void 0&&(v=new Dg(n,y,_,r),h.push(v)),v}function L(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function U(_){l.remove(_)}function H(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:D,releaseProgram:L,releaseShaderCache:U,programs:h,dispose:H}}function Fg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Og(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function kh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,p,u,g,x,m){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:p,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[e]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=u,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),e++,d}function o(f,p,u,g,x,m){let d=a(f,p,u,g,x,m);u.transmission>0?i.push(d):u.transparent===!0?s.push(d):t.push(d)}function l(f,p,u,g,x,m){let d=a(f,p,u,g,x,m);u.transmission>0?i.unshift(d):u.transparent===!0?s.unshift(d):t.unshift(d)}function c(f,p){t.length>1&&t.sort(f||Og),i.length>1&&i.sort(p||kh),s.length>1&&s.sort(p||kh)}function h(){for(let f=e,p=n.length;f<p;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Bg(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new zh,n.set(i,[a])):s>=r.length?(a=new zh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function kg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ve};break;case"SpotLight":t={position:new z,direction:new z,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function zg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Hg=0;function Vg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gg(n){let e=new kg,t=zg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new ht,a=new ht;function o(c){let h=0,f=0,p=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let u=0,g=0,x=0,m=0,d=0,b=0,w=0,S=0,D=0,L=0,U=0;c.sort(Vg);for(let _=0,y=c.length;_<y;_++){let v=c[_],A=v.color,C=v.intensity,P=v.distance,I=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)h+=A.r*C,f+=A.g*C,p+=A.b*C;else if(v.isLightProbe){for(let E=0;E<9;E++)i.probe[E].addScaledVector(v.sh.coefficients[E],C);U++}else if(v.isDirectionalLight){let E=e.get(v);if(E.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let F=v.shadow,N=t.get(v);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,i.directionalShadow[u]=N,i.directionalShadowMap[u]=I,i.directionalShadowMatrix[u]=v.shadow.matrix,b++}i.directional[u]=E,u++}else if(v.isSpotLight){let E=e.get(v);E.position.setFromMatrixPosition(v.matrixWorld),E.color.copy(A).multiplyScalar(C),E.distance=P,E.coneCos=Math.cos(v.angle),E.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),E.decay=v.decay,i.spot[x]=E;let F=v.shadow;if(v.map&&(i.spotLightMap[D]=v.map,D++,F.updateMatrices(v),v.castShadow&&L++),i.spotLightMatrix[x]=F.matrix,v.castShadow){let N=t.get(v);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=I,S++}x++}else if(v.isRectAreaLight){let E=e.get(v);E.color.copy(A).multiplyScalar(C),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),i.rectArea[m]=E,m++}else if(v.isPointLight){let E=e.get(v);if(E.color.copy(v.color).multiplyScalar(v.intensity),E.distance=v.distance,E.decay=v.decay,v.castShadow){let F=v.shadow,N=t.get(v);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,N.shadowCameraNear=F.camera.near,N.shadowCameraFar=F.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=v.shadow.matrix,w++}i.point[g]=E,g++}else if(v.isHemisphereLight){let E=e.get(v);E.skyColor.copy(v.color).multiplyScalar(C),E.groundColor.copy(v.groundColor).multiplyScalar(C),i.hemi[d]=E,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let H=i.hash;(H.directionalLength!==u||H.pointLength!==g||H.spotLength!==x||H.rectAreaLength!==m||H.hemiLength!==d||H.numDirectionalShadows!==b||H.numPointShadows!==w||H.numSpotShadows!==S||H.numSpotMaps!==D||H.numLightProbes!==U)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=S+D-L,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=U,H.directionalLength=u,H.pointLength=g,H.spotLength=x,H.rectAreaLength=m,H.hemiLength=d,H.numDirectionalShadows=b,H.numPointShadows=w,H.numSpotShadows=S,H.numSpotMaps=D,H.numLightProbes=U,i.version=Hg++)}function l(c,h){let f=0,p=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,b=c.length;d<b;d++){let w=c[d];if(w.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(w.isSpotLight){let S=i.spot[u];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(w.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Hh(n){let e=new Gg(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Wg(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Hh(n),e.set(s,[o])):r>=a.length?(o=new Hh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ul=class extends Bi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nl=class extends Bi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qg=`uniform sampler2D shadow_pass;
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
}`;function Yg(n,e,t){let i=new pr,s=new Re,r=new Re,a=new Ct,o=new Ul({depthPacking:jd}),l=new Nl,c={},h=t.maxTextureSize,f={[Ni]:Zt,[Zt]:Ni,[at]:at},p=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Xg,fragmentShader:qg}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new Dt;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kh;let d=this.type;this.render=function(L,U,H){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let _=n.getRenderTarget(),y=n.getActiveCubeFace(),v=n.getActiveMipmapLevel(),A=n.state;A.setBlending(Di),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let C=d!==oi&&this.type===oi,P=d===oi&&this.type!==oi;for(let I=0,E=L.length;I<E;I++){let F=L[I],N=F.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let O=N.getFrameExtents();if(s.multiply(O),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,N.mapSize.y=r.y)),N.map===null||C===!0||P===!0){let B=this.type!==oi?{minFilter:Qt,magFilter:Qt}:{};N.map!==null&&N.map.dispose(),N.map=new fi(s.x,s.y,B),N.map.texture.name=F.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let G=N.getViewportCount();for(let B=0;B<G;B++){let V=N.getViewport(B);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),A.viewport(a),N.updateMatrices(F,B),i=N.getFrustum(),S(U,H,N.camera,F,this.type)}N.isPointLightShadow!==!0&&this.type===oi&&b(N,H),N.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(_,y,v)};function b(L,U){let H=e.update(x);p.defines.VSM_SAMPLES!==L.blurSamples&&(p.defines.VSM_SAMPLES=L.blurSamples,u.defines.VSM_SAMPLES=L.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new fi(s.x,s.y)),p.uniforms.shadow_pass.value=L.map.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(U,null,H,p,x,null),u.uniforms.shadow_pass.value=L.mapPass.texture,u.uniforms.resolution.value=L.mapSize,u.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(U,null,H,u,x,null)}function w(L,U,H,_){let y=null,v=H.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(v!==void 0)y=v;else if(y=H.isPointLight===!0?l:o,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let A=y.uuid,C=U.uuid,P=c[A];P===void 0&&(P={},c[A]=P);let I=P[C];I===void 0&&(I=y.clone(),P[C]=I,U.addEventListener("dispose",D)),y=I}if(y.visible=U.visible,y.wireframe=U.wireframe,_===oi?y.side=U.shadowSide!==null?U.shadowSide:U.side:y.side=U.shadowSide!==null?U.shadowSide:f[U.side],y.alphaMap=U.alphaMap,y.alphaTest=U.alphaTest,y.map=U.map,y.clipShadows=U.clipShadows,y.clippingPlanes=U.clippingPlanes,y.clipIntersection=U.clipIntersection,y.displacementMap=U.displacementMap,y.displacementScale=U.displacementScale,y.displacementBias=U.displacementBias,y.wireframeLinewidth=U.wireframeLinewidth,y.linewidth=U.linewidth,H.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let A=n.properties.get(y);A.light=H}return y}function S(L,U,H,_,y){if(L.visible===!1)return;if(L.layers.test(U.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&y===oi)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,L.matrixWorld);let C=e.update(L),P=L.material;if(Array.isArray(P)){let I=C.groups;for(let E=0,F=I.length;E<F;E++){let N=I[E],O=P[N.materialIndex];if(O&&O.visible){let G=w(L,O,_,y);L.onBeforeShadow(n,L,U,H,C,G,N),n.renderBufferDirect(H,null,C,G,L,N),L.onAfterShadow(n,L,U,H,C,G,N)}}}else if(P.visible){let I=w(L,P,_,y);L.onBeforeShadow(n,L,U,H,C,I,null),n.renderBufferDirect(H,null,C,I,L,null),L.onAfterShadow(n,L,U,H,C,I,null)}}let A=L.children;for(let C=0,P=A.length;C<P;C++)S(A[C],U,H,_,y)}function D(L){L.target.removeEventListener("dispose",D);for(let H in c){let _=c[H],y=L.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var $g={[ko]:zo,[Ho]:Wo,[Vo]:Xo,[Ps]:Go,[zo]:ko,[Wo]:Ho,[Xo]:Vo,[Go]:Ps};function Zg(n,e){function t(){let W=!1,Me=new Ct,ie=null,ae=new Ct(0,0,0,0);return{setMask:function(Ee){ie!==Ee&&!W&&(n.colorMask(Ee,Ee,Ee,Ee),ie=Ee)},setLocked:function(Ee){W=Ee},setClear:function(Ee,be,Xe,At,Xt){Xt===!0&&(Ee*=At,be*=At,Xe*=At),Me.set(Ee,be,Xe,At),ae.equals(Me)===!1&&(n.clearColor(Ee,be,Xe,At),ae.copy(Me))},reset:function(){W=!1,ie=null,ae.set(-1,0,0,0)}}}function i(){let W=!1,Me=!1,ie=null,ae=null,Ee=null;return{setReversed:function(be){if(Me!==be){let Xe=e.get("EXT_clip_control");Me?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);let At=Ee;Ee=null,this.setClear(At)}Me=be},getReversed:function(){return Me},setTest:function(be){be?he(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(be){ie!==be&&!W&&(n.depthMask(be),ie=be)},setFunc:function(be){if(Me&&(be=$g[be]),ae!==be){switch(be){case ko:n.depthFunc(n.NEVER);break;case zo:n.depthFunc(n.ALWAYS);break;case Ho:n.depthFunc(n.LESS);break;case Ps:n.depthFunc(n.LEQUAL);break;case Vo:n.depthFunc(n.EQUAL);break;case Go:n.depthFunc(n.GEQUAL);break;case Wo:n.depthFunc(n.GREATER);break;case Xo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=be}},setLocked:function(be){W=be},setClear:function(be){Ee!==be&&(Me&&(be=1-be),n.clearDepth(be),Ee=be)},reset:function(){W=!1,ie=null,ae=null,Ee=null,Me=!1}}}function s(){let W=!1,Me=null,ie=null,ae=null,Ee=null,be=null,Xe=null,At=null,Xt=null;return{setTest:function(ut){W||(ut?he(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(ut){Me!==ut&&!W&&(n.stencilMask(ut),Me=ut)},setFunc:function(ut,Ln,ei){(ie!==ut||ae!==Ln||Ee!==ei)&&(n.stencilFunc(ut,Ln,ei),ie=ut,ae=Ln,Ee=ei)},setOp:function(ut,Ln,ei){(be!==ut||Xe!==Ln||At!==ei)&&(n.stencilOp(ut,Ln,ei),be=ut,Xe=Ln,At=ei)},setLocked:function(ut){W=ut},setClear:function(ut){Xt!==ut&&(n.clearStencil(ut),Xt=ut)},reset:function(){W=!1,Me=null,ie=null,ae=null,Ee=null,be=null,Xe=null,At=null,Xt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,b=null,w=null,S=null,D=null,L=null,U=new Ve(0,0,0),H=0,_=!1,y=null,v=null,A=null,C=null,P=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,F=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),E=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),E=F>=2);let O=null,G={},B=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),Z=new Ct().fromArray(B),X=new Ct().fromArray(V);function ne(W,Me,ie,ae){let Ee=new Uint8Array(4),be=n.createTexture();n.bindTexture(W,be),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<ie;Xe++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(Me+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return be}let ce={};ce[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(n.DEPTH_TEST),a.setFunc(Ps),Qe(!1),et(Gc),he(n.CULL_FACE),$(Di);function he(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function we(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function Ce(W,Me){return f[W]!==Me?(n.bindFramebuffer(W,Me),f[W]=Me,W===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Me),W===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function Be(W,Me){let ie=u,ae=!1;if(W){ie=p.get(Me),ie===void 0&&(ie=[],p.set(Me,ie));let Ee=W.textures;if(ie.length!==Ee.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Xe=Ee.length;be<Xe;be++)ie[be]=n.COLOR_ATTACHMENT0+be;ie.length=Ee.length,ae=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ae=!0);ae&&n.drawBuffers(ie)}function dt(W){return g!==W?(n.useProgram(W),g=W,!0):!1}let je={[ji]:n.FUNC_ADD,[Sd]:n.FUNC_SUBTRACT,[Ed]:n.FUNC_REVERSE_SUBTRACT};je[wd]=n.MIN,je[Td]=n.MAX;let Et={[Ad]:n.ZERO,[Rd]:n.ONE,[Cd]:n.SRC_COLOR,[Oo]:n.SRC_ALPHA,[Nd]:n.SRC_ALPHA_SATURATE,[Dd]:n.DST_COLOR,[Id]:n.DST_ALPHA,[Pd]:n.ONE_MINUS_SRC_COLOR,[Bo]:n.ONE_MINUS_SRC_ALPHA,[Ud]:n.ONE_MINUS_DST_COLOR,[Ld]:n.ONE_MINUS_DST_ALPHA,[Fd]:n.CONSTANT_COLOR,[Od]:n.ONE_MINUS_CONSTANT_COLOR,[Bd]:n.CONSTANT_ALPHA,[kd]:n.ONE_MINUS_CONSTANT_ALPHA};function $(W,Me,ie,ae,Ee,be,Xe,At,Xt,ut){if(W===Di){x===!0&&(we(n.BLEND),x=!1);return}if(x===!1&&(he(n.BLEND),x=!0),W!==bd){if(W!==m||ut!==_){if((d!==ji||S!==ji)&&(n.blendEquation(n.FUNC_ADD),d=ji,S=ji),ut)switch(W){case Ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wc:n.blendFunc(n.ONE,n.ONE);break;case Xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}b=null,w=null,D=null,L=null,U.set(0,0,0),H=0,m=W,_=ut}return}Ee=Ee||Me,be=be||ie,Xe=Xe||ae,(Me!==d||Ee!==S)&&(n.blendEquationSeparate(je[Me],je[Ee]),d=Me,S=Ee),(ie!==b||ae!==w||be!==D||Xe!==L)&&(n.blendFuncSeparate(Et[ie],Et[ae],Et[be],Et[Xe]),b=ie,w=ae,D=be,L=Xe),(At.equals(U)===!1||Xt!==H)&&(n.blendColor(At.r,At.g,At.b,Xt),U.copy(At),H=Xt),m=W,_=!1}function nn(W,Me){W.side===at?we(n.CULL_FACE):he(n.CULL_FACE);let ie=W.side===Zt;Me&&(ie=!ie),Qe(ie),W.blending===Ts&&W.transparent===!1?$(Di):$(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let ae=W.stencilWrite;o.setTest(ae),ae&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Q(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(W){y!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),y=W)}function et(W){W!==vd?(he(n.CULL_FACE),W!==v&&(W===Gc?n.cullFace(n.BACK):W===yd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),v=W}function ke(W){W!==A&&(E&&n.lineWidth(W),A=W)}function Q(W,Me,ie){W?(he(n.POLYGON_OFFSET_FILL),(C!==Me||P!==ie)&&(n.polygonOffset(Me,ie),C=Me,P=ie)):we(n.POLYGON_OFFSET_FILL)}function se(W){W?he(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function R(W){W===void 0&&(W=n.TEXTURE0+I-1),O!==W&&(n.activeTexture(W),O=W)}function M(W,Me,ie){ie===void 0&&(O===null?ie=n.TEXTURE0+I-1:ie=O);let ae=G[ie];ae===void 0&&(ae={type:void 0,texture:void 0},G[ie]=ae),(ae.type!==W||ae.texture!==Me)&&(O!==ie&&(n.activeTexture(ie),O=ie),n.bindTexture(W,Me||ce[W]),ae.type=W,ae.texture=Me)}function k(){let W=G[O];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function te(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function de(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function re(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ue(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ye(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ne(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function He(W){Z.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Z.copy(W))}function Ae(W){X.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),X.copy(W))}function tt(W,Me){let ie=c.get(Me);ie===void 0&&(ie=new WeakMap,c.set(Me,ie));let ae=ie.get(W);ae===void 0&&(ae=n.getUniformBlockIndex(Me,W.name),ie.set(W,ae))}function $e(W,Me){let ae=c.get(Me).get(W);l.get(Me)!==ae&&(n.uniformBlockBinding(Me,ae,W.__bindingPointIndex),l.set(Me,ae))}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},O=null,G={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,b=null,w=null,S=null,D=null,L=null,U=new Ve(0,0,0),H=0,_=!1,y=null,v=null,A=null,C=null,P=null,Z.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:we,bindFramebuffer:Ce,drawBuffers:Be,useProgram:dt,setBlending:$,setMaterial:nn,setFlipSided:Qe,setCullFace:et,setLineWidth:ke,setPolygonOffset:Q,setScissorTest:se,activeTexture:R,bindTexture:M,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:te,texImage2D:ye,texImage3D:Ne,updateUBOMapping:tt,uniformBlockBinding:$e,texStorage2D:Ue,texStorage3D:pe,texSubImage2D:j,texSubImage3D:de,compressedTexSubImage2D:re,compressedTexSubImage3D:ge,scissor:He,viewport:Ae,reset:gt}}function Vh(n,e,t,i){let s=Jg(i);switch(t){case iu:return n*e;case ru:return n*e;case au:return n*e*2;case uc:return n*e/s.components*s.byteLength;case dc:return n*e/s.components*s.byteLength;case ou:return n*e*2/s.components*s.byteLength;case fc:return n*e*2/s.components*s.byteLength;case su:return n*e*3/s.components*s.byteLength;case On:return n*e*4/s.components*s.byteLength;case pc:return n*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jo:case Ko:return Math.max(n,16)*Math.max(e,8)/4;case Zo:case jo:return Math.max(n,8)*Math.max(e,8)/2;case Qo:case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ml:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case aa:case gl:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lu:case _l:return Math.ceil(n/4)*Math.ceil(e/4)*8;case vl:case yl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jg(n){switch(n){case di:case eu:return{byteLength:1,components:1};case fr:case tu:case vr:return{byteLength:2,components:1};case cc:case hc:return{byteLength:2,components:4};case ts:case lc:case Yn:return{byteLength:4,components:1};case nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function jg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,f,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return u?new OffscreenCanvas(R,M):ca("canvas")}function x(R,M,k){let J=1,te=se(R);if((te.width>k||te.height>k)&&(J=k/Math.max(te.width,te.height)),J<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let j=Math.floor(J*te.width),de=Math.floor(J*te.height);f===void 0&&(f=g(j,de));let re=M?g(j,de):f;return re.width=j,re.height=de,re.getContext("2d").drawImage(R,0,0,j,de),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+j+"x"+de+")."),re}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,M,k,J,te=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=M;if(M===n.RED&&(k===n.FLOAT&&(j=n.R32F),k===n.HALF_FLOAT&&(j=n.R16F),k===n.UNSIGNED_BYTE&&(j=n.R8)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.R8UI),k===n.UNSIGNED_SHORT&&(j=n.R16UI),k===n.UNSIGNED_INT&&(j=n.R32UI),k===n.BYTE&&(j=n.R8I),k===n.SHORT&&(j=n.R16I),k===n.INT&&(j=n.R32I)),M===n.RG&&(k===n.FLOAT&&(j=n.RG32F),k===n.HALF_FLOAT&&(j=n.RG16F),k===n.UNSIGNED_BYTE&&(j=n.RG8)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RG8UI),k===n.UNSIGNED_SHORT&&(j=n.RG16UI),k===n.UNSIGNED_INT&&(j=n.RG32UI),k===n.BYTE&&(j=n.RG8I),k===n.SHORT&&(j=n.RG16I),k===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGB8UI),k===n.UNSIGNED_SHORT&&(j=n.RGB16UI),k===n.UNSIGNED_INT&&(j=n.RGB32UI),k===n.BYTE&&(j=n.RGB8I),k===n.SHORT&&(j=n.RGB16I),k===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),k===n.UNSIGNED_INT&&(j=n.RGBA32UI),k===n.BYTE&&(j=n.RGBA8I),k===n.SHORT&&(j=n.RGBA16I),k===n.INT&&(j=n.RGBA32I)),M===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),M===n.RGBA){let de=te?Na:nt.getTransfer(J);k===n.FLOAT&&(j=n.RGBA32F),k===n.HALF_FLOAT&&(j=n.RGBA16F),k===n.UNSIGNED_BYTE&&(j=de===ft?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function S(R,M){let k;return R?M===null||M===ts||M===Ds?k=n.DEPTH24_STENCIL8:M===Yn?k=n.DEPTH32F_STENCIL8:M===fr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ts||M===Ds?k=n.DEPTH_COMPONENT24:M===Yn?k=n.DEPTH_COMPONENT32F:M===fr&&(k=n.DEPTH_COMPONENT16),k}function D(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Qt&&R.minFilter!==qn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function L(R){let M=R.target;M.removeEventListener("dispose",L),H(M),M.isVideoTexture&&h.delete(M)}function U(R){let M=R.target;M.removeEventListener("dispose",U),y(M)}function H(R){let M=i.get(R);if(M.__webglInit===void 0)return;let k=R.source,J=p.get(k);if(J){let te=J[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&_(R),Object.keys(J).length===0&&p.delete(k)}i.remove(R)}function _(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let k=R.source,J=p.get(k);delete J[M.__cacheKey],a.memory.textures--}function y(R){let M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let te=0;te<M.__webglFramebuffer[J].length;te++)n.deleteFramebuffer(M.__webglFramebuffer[J][te]);else n.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)n.deleteFramebuffer(M.__webglFramebuffer[J]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=R.textures;for(let J=0,te=k.length;J<te;J++){let j=i.get(k[J]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(k[J])}i.remove(R)}let v=0;function A(){v=0}function C(){let R=v;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),v+=1,R}function P(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function I(R,M){let k=i.get(R);if(R.isVideoTexture&&ke(R),R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(k,R,M);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function E(R,M){let k=i.get(R);if(R.version>0&&k.__version!==R.version){X(k,R,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function F(R,M){let k=i.get(R);if(R.version>0&&k.__version!==R.version){X(k,R,M);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function N(R,M){let k=i.get(R);if(R.version>0&&k.__version!==R.version){ne(k,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let O={[dr]:n.REPEAT,[ci]:n.CLAMP_TO_EDGE,[$o]:n.MIRRORED_REPEAT},G={[Qt]:n.NEAREST,[Zd]:n.NEAREST_MIPMAP_NEAREST,[Pr]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[to]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},B={[Qd]:n.NEVER,[af]:n.ALWAYS,[ef]:n.LESS,[hu]:n.LEQUAL,[tf]:n.EQUAL,[rf]:n.GEQUAL,[nf]:n.GREATER,[sf]:n.NOTEQUAL};function V(R,M){if(M.type===Yn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===qn||M.magFilter===to||M.magFilter===Pr||M.magFilter===es||M.minFilter===qn||M.minFilter===to||M.minFilter===Pr||M.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,O[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,O[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,O[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,G[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,G[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,B[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qt||M.minFilter!==Pr&&M.minFilter!==es||M.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Z(R,M){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",L));let J=M.source,te=p.get(J);te===void 0&&(te={},p.set(J,te));let j=P(M);if(j!==R.__cacheKey){te[j]===void 0&&(te[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),te[j].usedTimes++;let de=te[R.__cacheKey];de!==void 0&&(te[R.__cacheKey].usedTimes--,de.usedTimes===0&&_(M)),R.__cacheKey=j,R.__webglTexture=te[j].texture}return k}function X(R,M,k){let J=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=n.TEXTURE_3D);let te=Z(R,M),j=M.source;t.bindTexture(J,R.__webglTexture,n.TEXTURE0+k);let de=i.get(j);if(j.version!==de.__version||te===!0){t.activeTexture(n.TEXTURE0+k);let re=nt.getPrimaries(nt.workingColorSpace),ge=M.colorSpace===Li?null:nt.getPrimaries(M.colorSpace),Ue=M.colorSpace===Li||re===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let pe=x(M.image,!1,s.maxTextureSize);pe=Q(M,pe);let ye=r.convert(M.format,M.colorSpace),Ne=r.convert(M.type),He=w(M.internalFormat,ye,Ne,M.colorSpace,M.isVideoTexture);V(J,M);let Ae,tt=M.mipmaps,$e=M.isVideoTexture!==!0,gt=de.__version===void 0||te===!0,W=j.dataReady,Me=D(M,pe);if(M.isDepthTexture)He=S(M.format===Us,M.type),gt&&($e?t.texStorage2D(n.TEXTURE_2D,1,He,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,He,pe.width,pe.height,0,ye,Ne,null));else if(M.isDataTexture)if(tt.length>0){$e&&gt&&t.texStorage2D(n.TEXTURE_2D,Me,He,tt[0].width,tt[0].height);for(let ie=0,ae=tt.length;ie<ae;ie++)Ae=tt[ie],$e?W&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Ae.width,Ae.height,ye,Ne,Ae.data):t.texImage2D(n.TEXTURE_2D,ie,He,Ae.width,Ae.height,0,ye,Ne,Ae.data);M.generateMipmaps=!1}else $e?(gt&&t.texStorage2D(n.TEXTURE_2D,Me,He,pe.width,pe.height),W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,ye,Ne,pe.data)):t.texImage2D(n.TEXTURE_2D,0,He,pe.width,pe.height,0,ye,Ne,pe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){$e&&gt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,He,tt[0].width,tt[0].height,pe.depth);for(let ie=0,ae=tt.length;ie<ae;ie++)if(Ae=tt[ie],M.format!==On)if(ye!==null)if($e){if(W)if(M.layerUpdates.size>0){let Ee=Vh(Ae.width,Ae.height,M.format,M.type);for(let be of M.layerUpdates){let Xe=Ae.data.subarray(be*Ee/Ae.data.BYTES_PER_ELEMENT,(be+1)*Ee/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,be,Ae.width,Ae.height,1,ye,Xe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Ae.width,Ae.height,pe.depth,ye,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,He,Ae.width,Ae.height,pe.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Ae.width,Ae.height,pe.depth,ye,Ne,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,He,Ae.width,Ae.height,pe.depth,0,ye,Ne,Ae.data)}else{$e&&gt&&t.texStorage2D(n.TEXTURE_2D,Me,He,tt[0].width,tt[0].height);for(let ie=0,ae=tt.length;ie<ae;ie++)Ae=tt[ie],M.format!==On?ye!==null?$e?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Ae.width,Ae.height,ye,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,He,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?W&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Ae.width,Ae.height,ye,Ne,Ae.data):t.texImage2D(n.TEXTURE_2D,ie,He,Ae.width,Ae.height,0,ye,Ne,Ae.data)}else if(M.isDataArrayTexture)if($e){if(gt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,He,pe.width,pe.height,pe.depth),W)if(M.layerUpdates.size>0){let ie=Vh(pe.width,pe.height,M.format,M.type);for(let ae of M.layerUpdates){let Ee=pe.data.subarray(ae*ie/pe.data.BYTES_PER_ELEMENT,(ae+1)*ie/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,pe.width,pe.height,1,ye,Ne,Ee)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,ye,Ne,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,He,pe.width,pe.height,pe.depth,0,ye,Ne,pe.data);else if(M.isData3DTexture)$e?(gt&&t.texStorage3D(n.TEXTURE_3D,Me,He,pe.width,pe.height,pe.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,ye,Ne,pe.data)):t.texImage3D(n.TEXTURE_3D,0,He,pe.width,pe.height,pe.depth,0,ye,Ne,pe.data);else if(M.isFramebufferTexture){if(gt)if($e)t.texStorage2D(n.TEXTURE_2D,Me,He,pe.width,pe.height);else{let ie=pe.width,ae=pe.height;for(let Ee=0;Ee<Me;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,He,ie,ae,0,ye,Ne,null),ie>>=1,ae>>=1}}else if(tt.length>0){if($e&&gt){let ie=se(tt[0]);t.texStorage2D(n.TEXTURE_2D,Me,He,ie.width,ie.height)}for(let ie=0,ae=tt.length;ie<ae;ie++)Ae=tt[ie],$e?W&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ye,Ne,Ae):t.texImage2D(n.TEXTURE_2D,ie,He,ye,Ne,Ae);M.generateMipmaps=!1}else if($e){if(gt){let ie=se(pe);t.texStorage2D(n.TEXTURE_2D,Me,He,ie.width,ie.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Ne,pe)}else t.texImage2D(n.TEXTURE_2D,0,He,ye,Ne,pe);m(M)&&d(J),de.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ne(R,M,k){if(M.image.length!==6)return;let J=Z(R,M),te=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+k);let j=i.get(te);if(te.version!==j.__version||J===!0){t.activeTexture(n.TEXTURE0+k);let de=nt.getPrimaries(nt.workingColorSpace),re=M.colorSpace===Li?null:nt.getPrimaries(M.colorSpace),ge=M.colorSpace===Li||de===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Ue=M.isCompressedTexture||M.image[0].isCompressedTexture,pe=M.image[0]&&M.image[0].isDataTexture,ye=[];for(let ae=0;ae<6;ae++)!Ue&&!pe?ye[ae]=x(M.image[ae],!0,s.maxCubemapSize):ye[ae]=pe?M.image[ae].image:M.image[ae],ye[ae]=Q(M,ye[ae]);let Ne=ye[0],He=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type),tt=w(M.internalFormat,He,Ae,M.colorSpace),$e=M.isVideoTexture!==!0,gt=j.__version===void 0||J===!0,W=te.dataReady,Me=D(M,Ne);V(n.TEXTURE_CUBE_MAP,M);let ie;if(Ue){$e&&gt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,tt,Ne.width,Ne.height);for(let ae=0;ae<6;ae++){ie=ye[ae].mipmaps;for(let Ee=0;Ee<ie.length;Ee++){let be=ie[Ee];M.format!==On?He!==null?$e?W&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee,0,0,be.width,be.height,He,be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee,tt,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee,0,0,be.width,be.height,He,Ae,be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee,tt,be.width,be.height,0,He,Ae,be.data)}}}else{if(ie=M.mipmaps,$e&&gt){ie.length>0&&Me++;let ae=se(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,tt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(pe){$e?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ye[ae].width,ye[ae].height,He,Ae,ye[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,tt,ye[ae].width,ye[ae].height,0,He,Ae,ye[ae].data);for(let Ee=0;Ee<ie.length;Ee++){let Xe=ie[Ee].image[ae].image;$e?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee+1,0,0,Xe.width,Xe.height,He,Ae,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee+1,tt,Xe.width,Xe.height,0,He,Ae,Xe.data)}}else{$e?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,He,Ae,ye[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,tt,He,Ae,ye[ae]);for(let Ee=0;Ee<ie.length;Ee++){let be=ie[Ee];$e?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee+1,0,0,He,Ae,be.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee+1,tt,He,Ae,be.image[ae])}}}m(M)&&d(n.TEXTURE_CUBE_MAP),j.__version=te.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ce(R,M,k,J,te,j){let de=r.convert(k.format,k.colorSpace),re=r.convert(k.type),ge=w(k.internalFormat,de,re,k.colorSpace),Ue=i.get(M),pe=i.get(k);if(pe.__renderTarget=M,!Ue.__hasExternalTextures){let ye=Math.max(1,M.width>>j),Ne=Math.max(1,M.height>>j);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,j,ge,ye,Ne,M.depth,0,de,re,null):t.texImage2D(te,j,ge,ye,Ne,0,de,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),et(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,te,pe.__webglTexture,0,Qe(M)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,te,pe.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(R,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let J=M.depthTexture,te=J&&J.isDepthTexture?J.type:null,j=S(M.stencilBuffer,te),de=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=Qe(M);et(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,j,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,j,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,j,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,R)}else{let J=M.textures;for(let te=0;te<J.length;te++){let j=J[te],de=r.convert(j.format,j.colorSpace),re=r.convert(j.type),ge=w(j.internalFormat,de,re,j.colorSpace),Ue=Qe(M);k&&et(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,ge,M.width,M.height):et(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,ge,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ge,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),I(M.depthTexture,0);let te=J.__webglTexture,j=Qe(M);if(M.depthTexture.format===As)et(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(M.depthTexture.format===Us)et(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ce(R){let M=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",te)};J.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=J}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");we(M.__webglFramebuffer,R)}else if(k){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=n.createRenderbuffer(),he(M.__webglDepthbuffer[J],R,!1);else{let te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),he(M.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(R,M,k){let J=i.get(R);M!==void 0&&ce(J.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Ce(R)}function dt(R){let M=R.texture,k=i.get(R),J=i.get(M);R.addEventListener("dispose",U);let te=R.textures,j=R.isWebGLCubeRenderTarget===!0,de=te.length>1;if(de||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=M.version,a.memory.textures++),j){k.__webglFramebuffer=[];for(let re=0;re<6;re++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[re]=[];for(let ge=0;ge<M.mipmaps.length;ge++)k.__webglFramebuffer[re][ge]=n.createFramebuffer()}else k.__webglFramebuffer[re]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let re=0;re<M.mipmaps.length;re++)k.__webglFramebuffer[re]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(de)for(let re=0,ge=te.length;re<ge;re++){let Ue=i.get(te[re]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&et(R)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let re=0;re<te.length;re++){let ge=te[re];k.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[re]);let Ue=r.convert(ge.format,ge.colorSpace),pe=r.convert(ge.type),ye=w(ge.internalFormat,Ue,pe,ge.colorSpace,R.isXRRenderTarget===!0),Ne=Qe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,ye,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,k.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),he(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),V(n.TEXTURE_CUBE_MAP,M);for(let re=0;re<6;re++)if(M.mipmaps&&M.mipmaps.length>0)for(let ge=0;ge<M.mipmaps.length;ge++)ce(k.__webglFramebuffer[re][ge],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge);else ce(k.__webglFramebuffer[re],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(M)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let re=0,ge=te.length;re<ge;re++){let Ue=te[re],pe=i.get(Ue);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),V(n.TEXTURE_2D,Ue),ce(k.__webglFramebuffer,R,Ue,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,0),m(Ue)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,J.__webglTexture),V(re,M),M.mipmaps&&M.mipmaps.length>0)for(let ge=0;ge<M.mipmaps.length;ge++)ce(k.__webglFramebuffer[ge],R,M,n.COLOR_ATTACHMENT0,re,ge);else ce(k.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,re,0);m(M)&&d(re),t.unbindTexture()}R.depthBuffer&&Ce(R)}function je(R){let M=R.textures;for(let k=0,J=M.length;k<J;k++){let te=M[k];if(m(te)){let j=b(R),de=i.get(te).__webglTexture;t.bindTexture(j,de),d(j),t.unbindTexture()}}}let Et=[],$=[];function nn(R){if(R.samples>0){if(et(R)===!1){let M=R.textures,k=R.width,J=R.height,te=n.COLOR_BUFFER_BIT,j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(R),re=M.length>1;if(re)for(let ge=0;ge<M.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[ge]);let Ue=i.get(M[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ue,0)}n.blitFramebuffer(0,0,k,J,0,0,k,J,te,n.NEAREST),l===!0&&(Et.length=0,$.length=0,Et.push(n.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Et.push(j),$.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let ge=0;ge<M.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,de.__webglColorRenderbuffer[ge]);let Ue=i.get(M[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,Ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Qe(R){return Math.min(s.maxSamples,R.samples)}function et(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ke(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Q(R,M){let k=R.colorSpace,J=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Gs&&k!==Li&&(nt.getTransfer(k)===ft?(J!==On||te!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function se(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=A,this.setTexture2D=I,this.setTexture2DArray=E,this.setTexture3D=F,this.setTextureCube=N,this.rebindTextures=Be,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=et}function Kg(n,e){function t(i,s=Li){let r,a=nt.getTransfer(s);if(i===di)return n.UNSIGNED_BYTE;if(i===cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eu)return n.BYTE;if(i===tu)return n.SHORT;if(i===fr)return n.UNSIGNED_SHORT;if(i===lc)return n.INT;if(i===ts)return n.UNSIGNED_INT;if(i===Yn)return n.FLOAT;if(i===vr)return n.HALF_FLOAT;if(i===iu)return n.ALPHA;if(i===su)return n.RGB;if(i===On)return n.RGBA;if(i===ru)return n.LUMINANCE;if(i===au)return n.LUMINANCE_ALPHA;if(i===As)return n.DEPTH_COMPONENT;if(i===Us)return n.DEPTH_STENCIL;if(i===uc)return n.RED;if(i===dc)return n.RED_INTEGER;if(i===ou)return n.RG;if(i===fc)return n.RG_INTEGER;if(i===pc)return n.RGBA_INTEGER;if(i===na||i===ia||i===sa||i===ra)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zo||i===Jo||i===jo||i===Ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qo||i===el||i===tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qo||i===el)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===il)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===al)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ll)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ul)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ml)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===aa||i===gl||i===xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===aa)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lu||i===_l||i===vl||i===yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===aa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Fl=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ot=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qg={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tx=`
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

}`,Ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new an,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $n({vertexShader:ex,fragmentShader:tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fe(new mt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bl=class extends Fi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,g=null,x=new Ol,m=t.getContextAttributes(),d=null,b=null,w=[],S=[],D=new Re,L=null,U=new $t;U.viewport=new Ct;let H=new $t;H.viewport=new Ct;let _=[U,H],y=new Fl,v=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ne=w[X];return ne===void 0&&(ne=new cr,w[X]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(X){let ne=w[X];return ne===void 0&&(ne=new cr,w[X]=ne),ne.getGripSpace()},this.getHand=function(X){let ne=w[X];return ne===void 0&&(ne=new cr,w[X]=ne),ne.getHandSpace()};function C(X){let ne=S.indexOf(X.inputSource);if(ne===-1)return;let ce=w[ne];ce!==void 0&&(ce.update(X.inputSource,X.frame,c||a),ce.dispatchEvent({type:X.type,data:X.inputSource}))}function P(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",I);for(let X=0;X<w.length;X++){let ne=S[X];ne!==null&&(S[X]=null,w[X].disconnect(ne))}v=null,A=null,x.reset(),e.setRenderTarget(d),u=null,p=null,f=null,s=null,b=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",P),s.addEventListener("inputsourceschange",I),m.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){let ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new fi(u.framebufferWidth,u.framebufferHeight,{format:On,type:di,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ne=null,ce=null,he=null;m.depth&&(he=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?Us:As,ce=m.stencil?Ds:ts);let we={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};f=new XRWebGLBinding(s,t),p=f.createProjectionLayer(we),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new fi(p.textureWidth,p.textureHeight,{format:On,type:di,depthTexture:new ya(p.textureWidth,p.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function I(X){for(let ne=0;ne<X.removed.length;ne++){let ce=X.removed[ne],he=S.indexOf(ce);he>=0&&(S[he]=null,w[he].disconnect(ce))}for(let ne=0;ne<X.added.length;ne++){let ce=X.added[ne],he=S.indexOf(ce);if(he===-1){for(let Ce=0;Ce<w.length;Ce++)if(Ce>=S.length){S.push(ce),he=Ce;break}else if(S[Ce]===null){S[Ce]=ce,he=Ce;break}if(he===-1)break}let we=w[he];we&&we.connect(ce)}}let E=new z,F=new z;function N(X,ne,ce){E.setFromMatrixPosition(ne.matrixWorld),F.setFromMatrixPosition(ce.matrixWorld);let he=E.distanceTo(F),we=ne.projectionMatrix.elements,Ce=ce.projectionMatrix.elements,Be=we[14]/(we[10]-1),dt=we[14]/(we[10]+1),je=(we[9]+1)/we[5],Et=(we[9]-1)/we[5],$=(we[8]-1)/we[0],nn=(Ce[8]+1)/Ce[0],Qe=Be*$,et=Be*nn,ke=he/(-$+nn),Q=ke*-$;if(ne.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Q),X.translateZ(ke),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),we[10]===-1)X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let se=Be+ke,R=dt+ke,M=Qe-Q,k=et+(he-Q),J=je*dt/R*se,te=Et*dt/R*se;X.projectionMatrix.makePerspective(M,k,J,te,se,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function O(X,ne){ne===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ne.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ne=X.near,ce=X.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(ce=x.depthFar)),y.near=H.near=U.near=ne,y.far=H.far=U.far=ce,(v!==y.near||A!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),v=y.near,A=y.far),U.layers.mask=X.layers.mask|2,H.layers.mask=X.layers.mask|4,y.layers.mask=U.layers.mask|H.layers.mask;let he=X.parent,we=y.cameras;O(y,he);for(let Ce=0;Ce<we.length;Ce++)O(we[Ce],he);we.length===2?N(y,U,H):y.projectionMatrix.copy(U.projectionMatrix),G(X,y,he)};function G(X,ne,ce){ce===null?X.matrix.copy(ne.matrixWorld):(X.matrix.copy(ce.matrixWorld),X.matrix.invert(),X.matrix.multiply(ne.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=bl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let B=null;function V(X,ne){if(h=ne.getViewerPose(c||a),g=ne,h!==null){let ce=h.views;u!==null&&(e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b));let he=!1;ce.length!==y.cameras.length&&(y.cameras.length=0,he=!0);for(let Ce=0;Ce<ce.length;Ce++){let Be=ce[Ce],dt=null;if(u!==null)dt=u.getViewport(Be);else{let Et=f.getViewSubImage(p,Be);dt=Et.viewport,Ce===0&&(e.setRenderTargetTextures(b,Et.colorTexture,p.ignoreDepthValues?void 0:Et.depthStencilTexture),e.setRenderTarget(b))}let je=_[Ce];je===void 0&&(je=new $t,je.layers.enable(Ce),je.viewport=new Ct,_[Ce]=je),je.matrix.fromArray(Be.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Be.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(dt.x,dt.y,dt.width,dt.height),Ce===0&&(y.matrix.copy(je.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),he===!0&&y.cameras.push(je)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")){let Ce=f.getDepthInformation(ce[0]);Ce&&Ce.isValid&&Ce.texture&&x.init(e,Ce,s.renderState)}}for(let ce=0;ce<w.length;ce++){let he=S[ce],we=w[ce];he!==null&&we!==void 0&&we.update(he,ne,c||a)}B&&B(X,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Z=new pu;Z.setAnimationLoop(V),this.setAnimationLoop=function(X){B=X},this.dispose=function(){}}},Zi=new on,nx=new ht;function ix(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,fu(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,w,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&u(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,b,w):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Zt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Zt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=e.get(d),w=b.envMap,S=b.envMapRotation;w&&(m.envMap.value=w,Zi.copy(S),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),m.envMapRotation.value.setFromMatrix4(nx.makeRotationFromEuler(Zi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,b,w){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=w*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Zt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sx(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let S=w.program;i.uniformBlockBinding(b,S)}function c(b,w){let S=s[b.id];S===void 0&&(g(b),S=h(b),s[b.id]=S,b.addEventListener("dispose",m));let D=w.program;i.updateUBOMapping(b,D);let L=e.render.frame;r[b.id]!==L&&(p(b),r[b.id]=L)}function h(b){let w=f();b.__bindingPointIndex=w;let S=n.createBuffer(),D=b.__size,L=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,D,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,S),S}function f(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let w=s[b.id],S=b.uniforms,D=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let L=0,U=S.length;L<U;L++){let H=Array.isArray(S[L])?S[L]:[S[L]];for(let _=0,y=H.length;_<y;_++){let v=H[_];if(u(v,L,_,D)===!0){let A=v.__offset,C=Array.isArray(v.value)?v.value:[v.value],P=0;for(let I=0;I<C.length;I++){let E=C[I],F=x(E);typeof E=="number"||typeof E=="boolean"?(v.__data[0]=E,n.bufferSubData(n.UNIFORM_BUFFER,A+P,v.__data)):E.isMatrix3?(v.__data[0]=E.elements[0],v.__data[1]=E.elements[1],v.__data[2]=E.elements[2],v.__data[3]=0,v.__data[4]=E.elements[3],v.__data[5]=E.elements[4],v.__data[6]=E.elements[5],v.__data[7]=0,v.__data[8]=E.elements[6],v.__data[9]=E.elements[7],v.__data[10]=E.elements[8],v.__data[11]=0):(E.toArray(v.__data,P),P+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,A,v.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,w,S,D){let L=b.value,U=w+"_"+S;if(D[U]===void 0)return typeof L=="number"||typeof L=="boolean"?D[U]=L:D[U]=L.clone(),!0;{let H=D[U];if(typeof L=="number"||typeof L=="boolean"){if(H!==L)return D[U]=L,!0}else if(H.equals(L)===!1)return H.copy(L),!0}return!1}function g(b){let w=b.uniforms,S=0,D=16;for(let U=0,H=w.length;U<H;U++){let _=Array.isArray(w[U])?w[U]:[w[U]];for(let y=0,v=_.length;y<v;y++){let A=_[y],C=Array.isArray(A.value)?A.value:[A.value];for(let P=0,I=C.length;P<I;P++){let E=C[P],F=x(E),N=S%D,O=N%F.boundary,G=N+O;S+=O,G!==0&&D-G<F.storage&&(S+=D-G),A.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=S,S+=F.storage}}}let L=S%D;return L>0&&(S+=D-L),b.__size=S,b.__cache={},this}function x(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){let w=b.target;w.removeEventListener("dispose",m);let S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function d(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Ma=class{constructor(e={}){let{canvas:t=lf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rt,this.toneMapping=Ui,this.toneMappingExposure=1;let S=this,D=!1,L=0,U=0,H=null,_=-1,y=null,v=new Ct,A=new Ct,C=null,P=new Ve(0),I=0,E=t.width,F=t.height,N=1,O=null,G=null,B=new Ct(0,0,E,F),V=new Ct(0,0,E,F),Z=!1,X=new pr,ne=!1,ce=!1,he=new ht,we=new ht,Ce=new z,Be=new Ct,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Et(){return H===null?N:1}let $=i;function nn(T,q){return t.getContext(T,q)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ac}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",be,!1),$===null){let q="webgl2";if($=nn(q,T),$===null)throw nn(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Qe,et,ke,Q,se,R,M,k,J,te,j,de,re,ge,Ue,pe,ye,Ne,He,Ae,tt,$e,gt,W;function Me(){Qe=new y0($),Qe.init(),$e=new Kg($,Qe),et=new p0($,Qe,e,$e),ke=new Zg($,Qe),et.reverseDepthBuffer&&p&&ke.buffers.depth.setReversed(!0),Q=new S0($),se=new Fg,R=new jg($,Qe,ke,se,et,$e,Q),M=new g0(S),k=new v0(S),J=new Pf($),gt=new d0($,J),te=new M0($,J,Q,gt),j=new w0($,te,J,Q),He=new E0($,et,R),pe=new m0(se),de=new Ng(S,M,k,Qe,et,gt,pe),re=new ix(S,se),ge=new Bg,Ue=new Wg(Qe),Ne=new u0(S,M,k,ke,j,u,l),ye=new Yg(S,j,et),W=new sx($,Q,et,ke),Ae=new f0($,Qe,Q),tt=new b0($,Qe,Q),Q.programs=de.programs,S.capabilities=et,S.extensions=Qe,S.properties=se,S.renderLists=ge,S.shadowMap=ye,S.state=ke,S.info=Q}Me();let ie=new Bl(S,$);this.xr=ie,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let T=Qe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Qe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(T){T!==void 0&&(N=T,this.setSize(E,F,!1))},this.getSize=function(T){return T.set(E,F)},this.setSize=function(T,q,K=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}E=T,F=q,t.width=Math.floor(T*N),t.height=Math.floor(q*N),K===!0&&(t.style.width=T+"px",t.style.height=q+"px"),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(E*N,F*N).floor()},this.setDrawingBufferSize=function(T,q,K){E=T,F=q,N=K,t.width=Math.floor(T*K),t.height=Math.floor(q*K),this.setViewport(0,0,T,q)},this.getCurrentViewport=function(T){return T.copy(v)},this.getViewport=function(T){return T.copy(B)},this.setViewport=function(T,q,K,ee){T.isVector4?B.set(T.x,T.y,T.z,T.w):B.set(T,q,K,ee),ke.viewport(v.copy(B).multiplyScalar(N).round())},this.getScissor=function(T){return T.copy(V)},this.setScissor=function(T,q,K,ee){T.isVector4?V.set(T.x,T.y,T.z,T.w):V.set(T,q,K,ee),ke.scissor(A.copy(V).multiplyScalar(N).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(T){ke.setScissorTest(Z=T)},this.setOpaqueSort=function(T){O=T},this.setTransparentSort=function(T){G=T},this.getClearColor=function(T){return T.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(T=!0,q=!0,K=!0){let ee=0;if(T){let Y=!1;if(H!==null){let me=H.texture.format;Y=me===pc||me===fc||me===dc}if(Y){let me=H.texture.type,Se=me===di||me===ts||me===fr||me===Ds||me===cc||me===hc,Pe=Ne.getClearColor(),Ie=Ne.getClearAlpha(),Ge=Pe.r,qe=Pe.g,Le=Pe.b;Se?(g[0]=Ge,g[1]=qe,g[2]=Le,g[3]=Ie,$.clearBufferuiv($.COLOR,0,g)):(x[0]=Ge,x[1]=qe,x[2]=Le,x[3]=Ie,$.clearBufferiv($.COLOR,0,x))}else ee|=$.COLOR_BUFFER_BIT}q&&(ee|=$.DEPTH_BUFFER_BIT),K&&(ee|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ge.dispose(),Ue.dispose(),se.dispose(),M.dispose(),k.dispose(),j.dispose(),gt.dispose(),W.dispose(),de.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Nc),ie.removeEventListener("sessionend",Fc),Gi.stop()};function ae(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let T=Q.autoReset,q=ye.enabled,K=ye.autoUpdate,ee=ye.needsUpdate,Y=ye.type;Me(),Q.autoReset=T,ye.enabled=q,ye.autoUpdate=K,ye.needsUpdate=ee,ye.type=Y}function be(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Xe(T){let q=T.target;q.removeEventListener("dispose",Xe),At(q)}function At(T){Xt(T),se.remove(T)}function Xt(T){let q=se.get(T).programs;q!==void 0&&(q.forEach(function(K){de.releaseProgram(K)}),T.isShaderMaterial&&de.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,K,ee,Y,me){q===null&&(q=dt);let Se=Y.isMesh&&Y.matrixWorld.determinant()<0,Pe=gd(T,q,K,ee,Y);ke.setMaterial(ee,Se);let Ie=K.index,Ge=1;if(ee.wireframe===!0){if(Ie=te.getWireframeAttribute(K),Ie===void 0)return;Ge=2}let qe=K.drawRange,Le=K.attributes.position,it=qe.start*Ge,xt=(qe.start+qe.count)*Ge;me!==null&&(it=Math.max(it,me.start*Ge),xt=Math.min(xt,(me.start+me.count)*Ge)),Ie!==null?(it=Math.max(it,0),xt=Math.min(xt,Ie.count)):Le!=null&&(it=Math.max(it,0),xt=Math.min(xt,Le.count));let vt=xt-it;if(vt<0||vt===1/0)return;gt.setup(Y,ee,Pe,K,Ie);let sn,lt=Ae;if(Ie!==null&&(sn=J.get(Ie),lt=tt,lt.setIndex(sn)),Y.isMesh)ee.wireframe===!0?(ke.setLineWidth(ee.wireframeLinewidth*Et()),lt.setMode($.LINES)):lt.setMode($.TRIANGLES);else if(Y.isLine){let De=ee.linewidth;De===void 0&&(De=1),ke.setLineWidth(De*Et()),Y.isLineSegments?lt.setMode($.LINES):Y.isLineLoop?lt.setMode($.LINE_LOOP):lt.setMode($.LINE_STRIP)}else Y.isPoints?lt.setMode($.POINTS):Y.isSprite&&lt.setMode($.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)lt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))lt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let De=Y._multiDrawStarts,ti=Y._multiDrawCounts,ct=Y._multiDrawCount,Dn=Ie?J.get(Ie).bytesPerElement:1,cs=se.get(ee).currentProgram.getUniforms();for(let fn=0;fn<ct;fn++)cs.setValue($,"_gl_DrawID",fn),lt.render(De[fn]/Dn,ti[fn])}else if(Y.isInstancedMesh)lt.renderInstances(it,vt,Y.count);else if(K.isInstancedBufferGeometry){let De=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ti=Math.min(K.instanceCount,De);lt.renderInstances(it,vt,ti)}else lt.render(it,vt)};function ut(T,q,K){T.transparent===!0&&T.side===at&&T.forceSinglePass===!1?(T.side=Zt,T.needsUpdate=!0,Cr(T,q,K),T.side=Ni,T.needsUpdate=!0,Cr(T,q,K),T.side=at):Cr(T,q,K)}this.compile=function(T,q,K=null){K===null&&(K=T),d=Ue.get(K),d.init(q),w.push(d),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),T!==K&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),d.setupLights();let ee=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let me=Y.material;if(me)if(Array.isArray(me))for(let Se=0;Se<me.length;Se++){let Pe=me[Se];ut(Pe,K,Y),ee.add(Pe)}else ut(me,K,Y),ee.add(me)}),w.pop(),d=null,ee},this.compileAsync=function(T,q,K=null){let ee=this.compile(T,q,K);return new Promise(Y=>{function me(){if(ee.forEach(function(Se){se.get(Se).currentProgram.isReady()&&ee.delete(Se)}),ee.size===0){Y(T);return}setTimeout(me,10)}Qe.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Ln=null;function ei(T){Ln&&Ln(T)}function Nc(){Gi.stop()}function Fc(){Gi.start()}let Gi=new pu;Gi.setAnimationLoop(ei),typeof self!="undefined"&&Gi.setContext(self),this.setAnimationLoop=function(T){Ln=T,ie.setAnimationLoop(T),T===null?Gi.stop():Gi.start()},ie.addEventListener("sessionstart",Nc),ie.addEventListener("sessionend",Fc),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(q),q=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,q,H),d=Ue.get(T,w.length),d.init(q),w.push(d),we.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),X.setFromProjectionMatrix(we),ce=this.localClippingEnabled,ne=pe.init(this.clippingPlanes,ce),m=ge.get(T,b.length),m.init(),b.push(m),ie.enabled===!0&&ie.isPresenting===!0){let me=S.xr.getDepthSensingMesh();me!==null&&eo(me,q,-1/0,S.sortObjects)}eo(T,q,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(O,G),je=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,je&&Ne.addToRenderList(m,T),this.info.render.frame++,ne===!0&&pe.beginShadows();let K=d.state.shadowsArray;ye.render(K,T,q),ne===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,Y=m.transmissive;if(d.setupLights(),q.isArrayCamera){let me=q.cameras;if(Y.length>0)for(let Se=0,Pe=me.length;Se<Pe;Se++){let Ie=me[Se];Bc(ee,Y,T,Ie)}je&&Ne.render(T);for(let Se=0,Pe=me.length;Se<Pe;Se++){let Ie=me[Se];Oc(m,T,Ie,Ie.viewport)}}else Y.length>0&&Bc(ee,Y,T,q),je&&Ne.render(T),Oc(m,T,q);H!==null&&(R.updateMultisampleRenderTarget(H),R.updateRenderTargetMipmap(H)),T.isScene===!0&&T.onAfterRender(S,T,q),gt.resetDefaultState(),_=-1,y=null,w.pop(),w.length>0?(d=w[w.length-1],ne===!0&&pe.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function eo(T,q,K,ee){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||X.intersectsSprite(T)){ee&&Be.setFromMatrixPosition(T.matrixWorld).applyMatrix4(we);let Se=j.update(T),Pe=T.material;Pe.visible&&m.push(T,Se,Pe,K,Be.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||X.intersectsObject(T))){let Se=j.update(T),Pe=T.material;if(ee&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Be.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Be.copy(Se.boundingSphere.center)),Be.applyMatrix4(T.matrixWorld).applyMatrix4(we)),Array.isArray(Pe)){let Ie=Se.groups;for(let Ge=0,qe=Ie.length;Ge<qe;Ge++){let Le=Ie[Ge],it=Pe[Le.materialIndex];it&&it.visible&&m.push(T,Se,it,K,Be.z,Le)}}else Pe.visible&&m.push(T,Se,Pe,K,Be.z,null)}}let me=T.children;for(let Se=0,Pe=me.length;Se<Pe;Se++)eo(me[Se],q,K,ee)}function Oc(T,q,K,ee){let Y=T.opaque,me=T.transmissive,Se=T.transparent;d.setupLightsView(K),ne===!0&&pe.setGlobalState(S.clippingPlanes,K),ee&&ke.viewport(v.copy(ee)),Y.length>0&&Rr(Y,q,K),me.length>0&&Rr(me,q,K),Se.length>0&&Rr(Se,q,K),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function Bc(T,q,K,ee){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ee.id]===void 0&&(d.state.transmissionRenderTarget[ee.id]=new fi(1,1,{generateMipmaps:!0,type:Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float")?vr:di,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let me=d.state.transmissionRenderTarget[ee.id],Se=ee.viewport||v;me.setSize(Se.z,Se.w);let Pe=S.getRenderTarget();S.setRenderTarget(me),S.getClearColor(P),I=S.getClearAlpha(),I<1&&S.setClearColor(16777215,.5),S.clear(),je&&Ne.render(K);let Ie=S.toneMapping;S.toneMapping=Ui;let Ge=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),d.setupLightsView(ee),ne===!0&&pe.setGlobalState(S.clippingPlanes,ee),Rr(T,K,ee),R.updateMultisampleRenderTarget(me),R.updateRenderTargetMipmap(me),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Le=0,it=q.length;Le<it;Le++){let xt=q[Le],vt=xt.object,sn=xt.geometry,lt=xt.material,De=xt.group;if(lt.side===at&&vt.layers.test(ee.layers)){let ti=lt.side;lt.side=Zt,lt.needsUpdate=!0,kc(vt,K,ee,sn,lt,De),lt.side=ti,lt.needsUpdate=!0,qe=!0}}qe===!0&&(R.updateMultisampleRenderTarget(me),R.updateRenderTargetMipmap(me))}S.setRenderTarget(Pe),S.setClearColor(P,I),Ge!==void 0&&(ee.viewport=Ge),S.toneMapping=Ie}function Rr(T,q,K){let ee=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,me=T.length;Y<me;Y++){let Se=T[Y],Pe=Se.object,Ie=Se.geometry,Ge=ee===null?Se.material:ee,qe=Se.group;Pe.layers.test(K.layers)&&kc(Pe,q,K,Ie,Ge,qe)}}function kc(T,q,K,ee,Y,me){T.onBeforeRender(S,q,K,ee,Y,me),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(S,q,K,ee,T,me),Y.transparent===!0&&Y.side===at&&Y.forceSinglePass===!1?(Y.side=Zt,Y.needsUpdate=!0,S.renderBufferDirect(K,q,ee,Y,T,me),Y.side=Ni,Y.needsUpdate=!0,S.renderBufferDirect(K,q,ee,Y,T,me),Y.side=at):S.renderBufferDirect(K,q,ee,Y,T,me),T.onAfterRender(S,q,K,ee,Y,me)}function Cr(T,q,K){q.isScene!==!0&&(q=dt);let ee=se.get(T),Y=d.state.lights,me=d.state.shadowsArray,Se=Y.state.version,Pe=de.getParameters(T,Y.state,me,q,K),Ie=de.getProgramCacheKey(Pe),Ge=ee.programs;ee.environment=T.isMeshStandardMaterial?q.environment:null,ee.fog=q.fog,ee.envMap=(T.isMeshStandardMaterial?k:M).get(T.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&T.envMap===null?q.environmentRotation:T.envMapRotation,Ge===void 0&&(T.addEventListener("dispose",Xe),Ge=new Map,ee.programs=Ge);let qe=Ge.get(Ie);if(qe!==void 0){if(ee.currentProgram===qe&&ee.lightsStateVersion===Se)return Hc(T,Pe),qe}else Pe.uniforms=de.getUniforms(T),T.onBeforeCompile(Pe,S),qe=de.acquireProgram(Pe,Ie),Ge.set(Ie,qe),ee.uniforms=Pe.uniforms;let Le=ee.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=pe.uniform),Hc(T,Pe),ee.needsLights=_d(T),ee.lightsStateVersion=Se,ee.needsLights&&(Le.ambientLightColor.value=Y.state.ambient,Le.lightProbe.value=Y.state.probe,Le.directionalLights.value=Y.state.directional,Le.directionalLightShadows.value=Y.state.directionalShadow,Le.spotLights.value=Y.state.spot,Le.spotLightShadows.value=Y.state.spotShadow,Le.rectAreaLights.value=Y.state.rectArea,Le.ltc_1.value=Y.state.rectAreaLTC1,Le.ltc_2.value=Y.state.rectAreaLTC2,Le.pointLights.value=Y.state.point,Le.pointLightShadows.value=Y.state.pointShadow,Le.hemisphereLights.value=Y.state.hemi,Le.directionalShadowMap.value=Y.state.directionalShadowMap,Le.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Le.spotShadowMap.value=Y.state.spotShadowMap,Le.spotLightMatrix.value=Y.state.spotLightMatrix,Le.spotLightMap.value=Y.state.spotLightMap,Le.pointShadowMap.value=Y.state.pointShadowMap,Le.pointShadowMatrix.value=Y.state.pointShadowMatrix),ee.currentProgram=qe,ee.uniformsList=null,qe}function zc(T){if(T.uniformsList===null){let q=T.currentProgram.getUniforms();T.uniformsList=Cs.seqWithValue(q.seq,T.uniforms)}return T.uniformsList}function Hc(T,q){let K=se.get(T);K.outputColorSpace=q.outputColorSpace,K.batching=q.batching,K.batchingColor=q.batchingColor,K.instancing=q.instancing,K.instancingColor=q.instancingColor,K.instancingMorph=q.instancingMorph,K.skinning=q.skinning,K.morphTargets=q.morphTargets,K.morphNormals=q.morphNormals,K.morphColors=q.morphColors,K.morphTargetsCount=q.morphTargetsCount,K.numClippingPlanes=q.numClippingPlanes,K.numIntersection=q.numClipIntersection,K.vertexAlphas=q.vertexAlphas,K.vertexTangents=q.vertexTangents,K.toneMapping=q.toneMapping}function gd(T,q,K,ee,Y){q.isScene!==!0&&(q=dt),R.resetTextureUnits();let me=q.fog,Se=ee.isMeshStandardMaterial?q.environment:null,Pe=H===null?S.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Gs,Ie=(ee.isMeshStandardMaterial?k:M).get(ee.envMap||Se),Ge=ee.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,qe=!!K.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Le=!!K.morphAttributes.position,it=!!K.morphAttributes.normal,xt=!!K.morphAttributes.color,vt=Ui;ee.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(vt=S.toneMapping);let sn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,lt=sn!==void 0?sn.length:0,De=se.get(ee),ti=d.state.lights;if(ne===!0&&(ce===!0||T!==y)){let bn=T===y&&ee.id===_;pe.setState(ee,T,bn)}let ct=!1;ee.version===De.__version?(De.needsLights&&De.lightsStateVersion!==ti.state.version||De.outputColorSpace!==Pe||Y.isBatchedMesh&&De.batching===!1||!Y.isBatchedMesh&&De.batching===!0||Y.isBatchedMesh&&De.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&De.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&De.instancing===!1||!Y.isInstancedMesh&&De.instancing===!0||Y.isSkinnedMesh&&De.skinning===!1||!Y.isSkinnedMesh&&De.skinning===!0||Y.isInstancedMesh&&De.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&De.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&De.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&De.instancingMorph===!1&&Y.morphTexture!==null||De.envMap!==Ie||ee.fog===!0&&De.fog!==me||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==pe.numPlanes||De.numIntersection!==pe.numIntersection)||De.vertexAlphas!==Ge||De.vertexTangents!==qe||De.morphTargets!==Le||De.morphNormals!==it||De.morphColors!==xt||De.toneMapping!==vt||De.morphTargetsCount!==lt)&&(ct=!0):(ct=!0,De.__version=ee.version);let Dn=De.currentProgram;ct===!0&&(Dn=Cr(ee,q,Y));let cs=!1,fn=!1,js=!1,yt=Dn.getUniforms(),Wn=De.uniforms;if(ke.useProgram(Dn.program)&&(cs=!0,fn=!0,js=!0),ee.id!==_&&(_=ee.id,fn=!0),cs||y!==T){ke.buffers.depth.getReversed()?(he.copy(T.projectionMatrix),hf(he),uf(he),yt.setValue($,"projectionMatrix",he)):yt.setValue($,"projectionMatrix",T.projectionMatrix),yt.setValue($,"viewMatrix",T.matrixWorldInverse);let Ei=yt.map.cameraPosition;Ei!==void 0&&Ei.setValue($,Ce.setFromMatrixPosition(T.matrixWorld)),et.logarithmicDepthBuffer&&yt.setValue($,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&yt.setValue($,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,fn=!0,js=!0)}if(Y.isSkinnedMesh){yt.setOptional($,Y,"bindMatrix"),yt.setOptional($,Y,"bindMatrixInverse");let bn=Y.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),yt.setValue($,"boneTexture",bn.boneTexture,R))}Y.isBatchedMesh&&(yt.setOptional($,Y,"batchingTexture"),yt.setValue($,"batchingTexture",Y._matricesTexture,R),yt.setOptional($,Y,"batchingIdTexture"),yt.setValue($,"batchingIdTexture",Y._indirectTexture,R),yt.setOptional($,Y,"batchingColorTexture"),Y._colorsTexture!==null&&yt.setValue($,"batchingColorTexture",Y._colorsTexture,R));let Ks=K.morphAttributes;if((Ks.position!==void 0||Ks.normal!==void 0||Ks.color!==void 0)&&He.update(Y,K,Dn),(fn||De.receiveShadow!==Y.receiveShadow)&&(De.receiveShadow=Y.receiveShadow,yt.setValue($,"receiveShadow",Y.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Wn.envMap.value=Ie,Wn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&q.environment!==null&&(Wn.envMapIntensity.value=q.environmentIntensity),fn&&(yt.setValue($,"toneMappingExposure",S.toneMappingExposure),De.needsLights&&xd(Wn,js),me&&ee.fog===!0&&re.refreshFogUniforms(Wn,me),re.refreshMaterialUniforms(Wn,ee,N,F,d.state.transmissionRenderTarget[T.id]),Cs.upload($,zc(De),Wn,R)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Cs.upload($,zc(De),Wn,R),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&yt.setValue($,"center",Y.center),yt.setValue($,"modelViewMatrix",Y.modelViewMatrix),yt.setValue($,"normalMatrix",Y.normalMatrix),yt.setValue($,"modelMatrix",Y.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let bn=ee.uniformsGroups;for(let Ei=0,wi=bn.length;Ei<wi;Ei++){let Vc=bn[Ei];W.update(Vc,Dn),W.bind(Vc,Dn)}}return Dn}function xd(T,q){T.ambientLightColor.needsUpdate=q,T.lightProbe.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function _d(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,q,K){se.get(T.texture).__webglTexture=q,se.get(T.depthTexture).__webglTexture=K;let ee=se.get(T);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=K===void 0,ee.__autoAllocateDepthBuffer||Qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,q){let K=se.get(T);K.__webglFramebuffer=q,K.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(T,q=0,K=0){H=T,L=q,U=K;let ee=!0,Y=null,me=!1,Se=!1;if(T){let Ie=se.get(T);if(Ie.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer($.FRAMEBUFFER,null),ee=!1;else if(Ie.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Ie.__hasExternalTextures)R.rebindTextures(T,se.get(T.texture).__webglTexture,se.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Le=T.depthTexture;if(Ie.__boundDepthTexture!==Le){if(Le!==null&&se.has(Le)&&(T.width!==Le.image.width||T.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let Ge=T.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Se=!0);let qe=se.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[q])?Y=qe[q][K]:Y=qe[q],me=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?Y=se.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?Y=qe[K]:Y=qe,v.copy(T.viewport),A.copy(T.scissor),C=T.scissorTest}else v.copy(B).multiplyScalar(N).floor(),A.copy(V).multiplyScalar(N).floor(),C=Z;if(ke.bindFramebuffer($.FRAMEBUFFER,Y)&&ee&&ke.drawBuffers(T,Y),ke.viewport(v),ke.scissor(A),ke.setScissorTest(C),me){let Ie=se.get(T.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ie.__webglTexture,K)}else if(Se){let Ie=se.get(T.texture),Ge=q||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ie.__webglTexture,K||0,Ge)}_=-1},this.readRenderTargetPixels=function(T,q,K,ee,Y,me,Se){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe){ke.bindFramebuffer($.FRAMEBUFFER,Pe);try{let Ie=T.texture,Ge=Ie.format,qe=Ie.type;if(!et.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-ee&&K>=0&&K<=T.height-Y&&$.readPixels(q,K,ee,Y,$e.convert(Ge),$e.convert(qe),me)}finally{let Ie=H!==null?se.get(H).__webglFramebuffer:null;ke.bindFramebuffer($.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,q,K,ee,Y,me,Se){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe){let Ie=T.texture,Ge=Ie.format,qe=Ie.type;if(!et.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=T.width-ee&&K>=0&&K<=T.height-Y){ke.bindFramebuffer($.FRAMEBUFFER,Pe);let Le=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Le),$.bufferData($.PIXEL_PACK_BUFFER,me.byteLength,$.STREAM_READ),$.readPixels(q,K,ee,Y,$e.convert(Ge),$e.convert(qe),0);let it=H!==null?se.get(H).__webglFramebuffer:null;ke.bindFramebuffer($.FRAMEBUFFER,it);let xt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await cf($,xt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Le),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,me),$.deleteBuffer(Le),$.deleteSync(xt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,q=null,K=0){T.isTexture!==!0&&(or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1]);let ee=Math.pow(2,-K),Y=Math.floor(T.image.width*ee),me=Math.floor(T.image.height*ee),Se=q!==null?q.x:0,Pe=q!==null?q.y:0;R.setTexture2D(T,0),$.copyTexSubImage2D($.TEXTURE_2D,K,0,0,Se,Pe,Y,me),ke.unbindTexture()},this.copyTextureToTexture=function(T,q,K=null,ee=null,Y=0){T.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,T=arguments[1],q=arguments[2],Y=arguments[3]||0,K=null);let me,Se,Pe,Ie,Ge,qe,Le,it,xt,vt=T.isCompressedTexture?T.mipmaps[Y]:T.image;K!==null?(me=K.max.x-K.min.x,Se=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,Ie=K.min.x,Ge=K.min.y,qe=K.isBox3?K.min.z:0):(me=vt.width,Se=vt.height,Pe=vt.depth||1,Ie=0,Ge=0,qe=0),ee!==null?(Le=ee.x,it=ee.y,xt=ee.z):(Le=0,it=0,xt=0);let sn=$e.convert(q.format),lt=$e.convert(q.type),De;q.isData3DTexture?(R.setTexture3D(q,0),De=$.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(R.setTexture2DArray(q,0),De=$.TEXTURE_2D_ARRAY):(R.setTexture2D(q,0),De=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,q.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,q.unpackAlignment);let ti=$.getParameter($.UNPACK_ROW_LENGTH),ct=$.getParameter($.UNPACK_IMAGE_HEIGHT),Dn=$.getParameter($.UNPACK_SKIP_PIXELS),cs=$.getParameter($.UNPACK_SKIP_ROWS),fn=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,vt.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,vt.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,Ie),$.pixelStorei($.UNPACK_SKIP_ROWS,Ge),$.pixelStorei($.UNPACK_SKIP_IMAGES,qe);let js=T.isDataArrayTexture||T.isData3DTexture,yt=q.isDataArrayTexture||q.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Wn=se.get(T),Ks=se.get(q),bn=se.get(Wn.__renderTarget),Ei=se.get(Ks.__renderTarget);ke.bindFramebuffer($.READ_FRAMEBUFFER,bn.__webglFramebuffer),ke.bindFramebuffer($.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let wi=0;wi<Pe;wi++)js&&$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,se.get(T).__webglTexture,Y,qe+wi),T.isDepthTexture?(yt&&$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,se.get(q).__webglTexture,Y,xt+wi),$.blitFramebuffer(Ie,Ge,me,Se,Le,it,me,Se,$.DEPTH_BUFFER_BIT,$.NEAREST)):yt?$.copyTexSubImage3D(De,Y,Le,it,xt+wi,Ie,Ge,me,Se):$.copyTexSubImage2D(De,Y,Le,it,xt+wi,Ie,Ge,me,Se);ke.bindFramebuffer($.READ_FRAMEBUFFER,null),ke.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else yt?T.isDataTexture||T.isData3DTexture?$.texSubImage3D(De,Y,Le,it,xt,me,Se,Pe,sn,lt,vt.data):q.isCompressedArrayTexture?$.compressedTexSubImage3D(De,Y,Le,it,xt,me,Se,Pe,sn,vt.data):$.texSubImage3D(De,Y,Le,it,xt,me,Se,Pe,sn,lt,vt):T.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Y,Le,it,me,Se,sn,lt,vt.data):T.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Y,Le,it,vt.width,vt.height,sn,vt.data):$.texSubImage2D($.TEXTURE_2D,Y,Le,it,me,Se,sn,lt,vt);$.pixelStorei($.UNPACK_ROW_LENGTH,ti),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,ct),$.pixelStorei($.UNPACK_SKIP_PIXELS,Dn),$.pixelStorei($.UNPACK_SKIP_ROWS,cs),$.pixelStorei($.UNPACK_SKIP_IMAGES,fn),Y===0&&q.generateMipmaps&&$.generateMipmap(De),ke.unbindTexture()},this.copyTextureToTexture3D=function(T,q,K=null,ee=null,Y=0){return T.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,ee=arguments[1]||null,T=arguments[2],q=arguments[3],Y=arguments[4]||0),or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,q,K,ee,Y)},this.initRenderTarget=function(T){se.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),ke.unbindTexture()},this.resetState=function(){L=0,U=0,H=null,ke.reset(),gt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var ba=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Os=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var kl=class extends an{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Qt,h=Qt,f,p){super(null,a,o,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mr=class extends wt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new ht,Gh=new ht,jr=[],Wh=new pi,rx=new ht,sr=new fe,rr=new Oi,en=class extends fe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,rx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),Wh.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),rr.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(i),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),Gh.multiplyMatrices(i,Es),sr.matrixWorld=Gh,sr.raycast(e,jr);for(let a=0,o=jr.length;a<o;a++){let l=jr[a];l.instanceId=r,l.object=this,t.push(l)}jr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new kl(new Float32Array(s*this.count),s,this.count,uc,Yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var gr=class extends Bi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sa=new z,Ea=new z,Xh=new ht,ar=new da,Kr=new Oi,Lo=new z,qh=new z,zl=class extends Jt{constructor(e=new Dt,t=new gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Sa.fromBufferAttribute(t,s-1),Ea.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Sa.distanceTo(Ea);e.setAttribute("lineDistance",new st(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kr.copy(i.boundingSphere),Kr.applyMatrix4(s),Kr.radius+=r,e.ray.intersectsSphere(Kr)===!1)return;Xh.copy(s).invert(),ar.copy(e.ray).applyMatrix4(Xh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=c){let d=h.getX(x),b=h.getX(x+1),w=Qr(this,e,ar,l,d,b);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(u),d=Qr(this,e,ar,l,x,m);d&&t.push(d)}}else{let u=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=c){let d=Qr(this,e,ar,l,x,x+1);d&&t.push(d)}if(this.isLineLoop){let x=Qr(this,e,ar,l,g-1,u);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qr(n,e,t,i,s,r){let a=n.geometry.attributes.position;if(Sa.fromBufferAttribute(a,s),Ea.fromBufferAttribute(a,r),t.distanceSqToSegment(Sa,Ea,Lo,qh)>i)return;Lo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Lo);if(!(l<e.near||l>e.far))return{distance:l,point:qh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Yh=new z,$h=new z,wa=class extends zl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Yh.fromBufferAttribute(t,s),$h.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Yh.distanceTo($h);e.setAttribute("lineDistance",new st(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zn=class extends an{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],p=i[s+1]-h,u=(a-h)/p;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Re:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new z,s=[],r=[],a=[],o=new z,l=new ht;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ht(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(Ht(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xr=class extends En{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*f+this.aX,c=p*f+u*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hl=class extends xr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,u*=h,s(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var ea=new z,Do=new gc,Uo=new gc,No=new gc,Bs=class extends En{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ea.subVectors(s[0],s[1]).add(s[0]),c=ea);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ea.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ea),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Do.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,g,x,m),Uo.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,g,x,m),No.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Do.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Uo.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),No.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return i.set(Do.calc(l),Uo.calc(l),No.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function ax(n,e){let t=1-n;return t*t*e}function ox(n,e){return 2*(1-n)*n*e}function lx(n,e){return n*n*e}function hr(n,e,t,i){return ax(n,e)+ox(n,t)+lx(n,i)}function cx(n,e){let t=1-n;return t*t*t*e}function hx(n,e){let t=1-n;return 3*t*t*n*e}function ux(n,e){return 3*(1-n)*n*n*e}function dx(n,e){return n*n*n*e}function ur(n,e,t,i,s){return cx(n,e)+hx(n,t)+ux(n,i)+dx(n,s)}var Ta=class extends En{constructor(e=new Re,t=new Re,i=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Re){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ur(e,s.x,r.x,a.x,o.x),ur(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vl=class extends En{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ur(e,s.x,r.x,a.x,o.x),ur(e,s.y,r.y,a.y,o.y),ur(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Aa=class extends En{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends En{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends En{constructor(e=new Re,t=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Re){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(hr(e,s.x,r.x,a.x),hr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends En{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(hr(e,s.x,r.x,a.x),hr(e,s.y,r.y,a.y),hr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Zh(o,l.x,c.x,h.x,f.x),Zh(o,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},Wl=Object.freeze({__proto__:null,ArcCurve:Hl,CatmullRomCurve3:Bs,CubicBezierCurve:Ta,CubicBezierCurve3:Vl,EllipseCurve:xr,LineCurve:Aa,LineCurve3:Gl,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Ca,SplineCurve:Pa}),Xl=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Wl[s.type]().fromJSON(s))}return this}},ql=class extends Xl{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Aa(this.currentPoint.clone(),new Re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ra(this.currentPoint.clone(),new Re(e,t),new Re(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ta(this.currentPoint.clone(),new Re(e,t),new Re(i,s),new Re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Pa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new xr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yl=class n extends Dt{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ht(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new z,p=new Re,u=new z,g=new z,x=new z,m=0,d=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,u.x=d*1,u.y=-m,u.z=d*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,u.x=d*1,u.y=-m,u.z=d*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(g)}for(let b=0;b<=t;b++){let w=i+b*h*s,S=Math.sin(w),D=Math.cos(w);for(let L=0;L<=e.length-1;L++){f.x=e[L].x*S,f.y=e[L].y,f.z=e[L].x*D,a.push(f.x,f.y,f.z),p.x=b/t,p.y=L/(e.length-1),o.push(p.x,p.y);let U=l[3*L+0]*S,H=l[3*L+1],_=l[3*L+0]*D;c.push(U,H,_)}}for(let b=0;b<t;b++)for(let w=0;w<e.length-1;w++){let S=w+b*e.length,D=S,L=S+e.length,U=S+e.length+1,H=S+1;r.push(D,L,H),r.push(U,H,L)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ia=class n extends Yl{constructor(e=1,t=1,i=4,s=8){let r=new ql;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var Vt=class n extends Dt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],g=0,x=[],m=i/2,d=0;b(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(p,3)),this.setAttribute("uv",new st(u,2));function b(){let S=new z,D=new z,L=0,U=(t-e)/i;for(let H=0;H<=r;H++){let _=[],y=H/r,v=y*(t-e)+e;for(let A=0;A<=s;A++){let C=A/s,P=C*l+o,I=Math.sin(P),E=Math.cos(P);D.x=v*I,D.y=-y*i+m,D.z=v*E,f.push(D.x,D.y,D.z),S.set(I,U,E).normalize(),p.push(S.x,S.y,S.z),u.push(C,1-y),_.push(g++)}x.push(_)}for(let H=0;H<s;H++)for(let _=0;_<r;_++){let y=x[_][H],v=x[_+1][H],A=x[_+1][H+1],C=x[_][H+1];(e>0||_!==0)&&(h.push(y,v,C),L+=3),(t>0||_!==r-1)&&(h.push(v,A,C),L+=3)}c.addGroup(d,L,0),d+=L}function w(S){let D=g,L=new Re,U=new z,H=0,_=S===!0?e:t,y=S===!0?1:-1;for(let A=1;A<=s;A++)f.push(0,m*y,0),p.push(0,y,0),u.push(.5,.5),g++;let v=g;for(let A=0;A<=s;A++){let P=A/s*l+o,I=Math.cos(P),E=Math.sin(P);U.x=_*E,U.y=m*y,U.z=_*I,f.push(U.x,U.y,U.z),p.push(0,y,0),L.x=I*.5+.5,L.y=E*.5*y+.5,u.push(L.x,L.y),g++}for(let A=0;A<s;A++){let C=D+A,P=v+A;S===!0?h.push(P,P+1,C):h.push(P+1,P,C),H+=3}c.addGroup(d,H,S===!0?1:2),d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ks=class n extends Vt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var tn=class n extends Dt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new z,p=new z,u=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let b=[],w=d/i,S=0;d===0&&a===0?S=.5/t:d===i&&l===Math.PI&&(S=-.5/t);for(let D=0;D<=t;D++){let L=D/t;f.x=-e*Math.cos(s+L*r)*Math.sin(a+w*o),f.y=e*Math.cos(a+w*o),f.z=e*Math.sin(s+L*r)*Math.sin(a+w*o),g.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),m.push(L+S,1-w),b.push(c++)}h.push(b)}for(let d=0;d<i;d++)for(let b=0;b<t;b++){let w=h[d][b+1],S=h[d][b],D=h[d+1][b],L=h[d+1][b+1];(d!==0||a>0)&&u.push(w,S,L),(d!==i-1||l<Math.PI)&&u.push(S,D,L)}this.setIndex(u),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wn=class n extends Dt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new z,f=new z,p=new z;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){let x=g/s*r,m=u/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),p.subVectors(f,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){let x=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,d=(s+1)*(u-1)+g,b=(s+1)*u+g;a.push(x,m,b),a.push(m,d,b)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var _r=class n extends Dt{constructor(e=new Ca(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new Re,h=new z,f=[],p=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(p,3)),this.setAttribute("uv",new st(u,2));function x(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),b(),d()}function m(w){h=e.getPointAt(w/t,h);let S=a.normals[w],D=a.binormals[w];for(let L=0;L<=s;L++){let U=L/s*Math.PI*2,H=Math.sin(U),_=-Math.cos(U);l.x=_*S.x+H*D.x,l.y=_*S.y+H*D.y,l.z=_*S.z+H*D.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function d(){for(let w=1;w<=t;w++)for(let S=1;S<=s;S++){let D=(s+1)*(w-1)+(S-1),L=(s+1)*w+(S-1),U=(s+1)*w+S,H=(s+1)*(w-1)+S;g.push(D,L,H),g.push(L,U,H)}}function b(){for(let w=0;w<=t;w++)for(let S=0;S<=s;S++)c.x=w/t,c.y=S/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Wl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ki=class extends Bi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ta(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function fx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$l=class extends zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=e,o=2*t-i;break;case Zc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:a=e,l=2*i-t;break;case Zc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,b=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,w=(-1-u)*m+(1.5+u)*x+.5*g,S=u*m-u*x;for(let D=0;D!==o;++D)r[D]=d*a[h+D]+b*a[c+D]+w*a[l+D]+S*a[f+D];return r}},Zl=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*h;return r}},Jl=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ta(t,this.TimeBufferType),this.values=ta(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ta(e.times,Array),values:ta(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $l(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case Ml:t=this.InterpolantFactoryMethodLinear;break;case no:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return no}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&fx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===no,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,p=f-i,u=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[p+g]||x!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,p=a*i;for(let u=0;u!==i;++u)t[p+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Ml;var ns=class extends Bn{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=oa;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Bn{};jl.prototype.ValueTypeName="color";var Kl=class extends Bn{};Kl.prototype.ValueTypeName="number";var Ql=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},La=class extends Bn{InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Bn{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=oa;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Bn{};ec.prototype.ValueTypeName="vector";var tc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},px=new tc,nc=class{constructor(e){this.manager=e!==void 0?e:px,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Da=class extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Hs=class extends Da{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fo=new ht,Jh=new z,jh=new z,ic=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jh),jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jh),t.updateMatrixWorld(),Fo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var sc=class extends ic{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new sc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var xc="\\[\\]\\.:\\/",mx=new RegExp("["+xc+"]","g"),_c="[^"+xc+"]",gx="[^"+xc.replace("\\.","")+"]",xx=/((?:WC+[\/:])*)/.source.replace("WC",_c),_x=/(WCOD+)?/.source.replace("WCOD",gx),vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_c),yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_c),Mx=new RegExp("^"+xx+_x+vx+yx+"$"),bx=["material","materials","bones","map"],rc=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mx,"")}static parseTrackName(e){let t=Mx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);bx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=rc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p_=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac);var Ba=(n,e,t)=>n<e?e:n>t?t:n,Sx=(()=>{let n=null,e,t,i,s,r,a,o,l,c,h,f,p,u=!1,g=.8,x=.7,m=.8,d=null,b=null,w=0,S=0,D=null,L=null,U=new Map;function H(){if(n){n.state==="suspended"&&n.resume();return}let Q=window.AudioContext||window.webkitAudioContext;if(!Q)return;let se=matchMedia("(pointer: coarse)").matches;try{n=new Q({latencyHint:se?"playback":"interactive"})}catch{n=new Q}d=n.createDynamicsCompressor(),d.threshold.value=-16,d.knee.value=8,d.ratio.value=12,d.attack.value=.003,d.release.value=.25;let R=n.createGain();R.gain.value=.85,e=n.createGain(),e.gain.value=u?0:g,e.connect(d),d.connect(R),R.connect(n.destination),t=n.createGain(),t.gain.value=.3*x,t.connect(e),i=n.createGain(),i.gain.value=.75*m,i.connect(e),L=n.createGain(),L.gain.value=0;let M=n.createDelay(.5);M.delayTime.value=.13;let k=n.createGain();k.gain.value=.35,L.connect(M),M.connect(k),k.connect(M),M.connect(i),s=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let J=s.getChannelData(0);for(let Ue=0;Ue<J.length;Ue++)J[Ue]=Math.random()*2-1;let te=()=>{let Ue=n.createBufferSource();return Ue.buffer=s,Ue.loop=!0,Ue.start(),Ue};r=te(),a=n.createBiquadFilter(),a.type="bandpass",a.frequency.value=700,a.Q.value=.8,o=n.createGain(),o.gain.value=0,r.connect(a),a.connect(o),o.connect(i),o.connect(L);let j=te();c=n.createBiquadFilter(),c.type="highpass",c.frequency.value=900,l=n.createGain(),l.gain.value=0,j.connect(c),c.connect(l),l.connect(i);let de=te(),re=n.createBiquadFilter();re.type="bandpass",re.frequency.value=2600,re.Q.value=2.5,h=n.createGain(),h.gain.value=0,de.connect(re),re.connect(h),h.connect(i);let ge=te();p=n.createBiquadFilter(),p.type="bandpass",p.frequency.value=900,p.Q.value=.6,f=n.createGain(),f.gain.value=0,ge.connect(p),p.connect(f),f.connect(i),D=setInterval(et,30)}let _=()=>n&&n.state==="running";function y(Q){u=Q,n&&e.gain.setTargetAtTime(Q?0:g,n.currentTime,.05)}function v(Q){g=Ba(Q,0,1),n&&!u&&e.gain.setTargetAtTime(g,n.currentTime,.05)}function A(Q){m=Ba(Q,0,1),n&&i.gain.setTargetAtTime(.75*m,n.currentTime,.05)}function C(Q){x=Ba(Q,0,1),n&&t.gain.setTargetAtTime(.3*x,n.currentTime,.05)}let P={},I=Q=>{let se=n.currentTime;return P[Q]&&se-P[Q]<.045?!1:(P[Q]=se,!0)};function E(Q,se,R){if(!n)return;let M=Q._last;if(M!=null&&Math.abs(se-M)<Math.max(.004,Math.abs(M)*.03))return;Q._last=se;let k=n.currentTime;Q.cancelScheduledValues(k),Q.setTargetAtTime(se,k,R)}function F(Q,se,R=.06){E(Q.gain,se,R)}let N={tierra:260,cemento:900,adoquin:620,madera:420,metal:1900};function O(Q,se,R,M,k,J){if(!_())return;let te=Ba(Q/26,0,1.2);F(o,R?.04+te*.2:0,.04),E(a.frequency,(N[se]||700)*(.8+te*.6),.08),F(l,te*te*.15,.1),E(c.frequency,700+te*1500,.1),F(h,M&&R?.06+te*.14:0,.03),F(f,k*.15,.25),F(L,J?.45:0,.2)}function G(){n&&[o,l,h,f].forEach(Q=>F(Q,0,.08))}function B(Q,se,R,M,k){Q.gain.setValueAtTime(1e-4,se),Q.gain.linearRampToValueAtTime(M,se+R),Q.gain.exponentialRampToValueAtTime(1e-4,se+R+k)}function V(Q,se,R,M,k,J="bandpass",te=i){let j=n.createBufferSource();j.buffer=s;let de=n.createBiquadFilter();de.type=J,de.frequency.value=se,de.Q.value=R;let re=n.createGain();B(re,Q,.004,M,k),j.connect(de),de.connect(re),re.connect(te),j.start(Q,Math.random()*1.5),j.stop(Q+k+.05)}function Z(Q,se,R,M,k,J,te=i){let j=n.createOscillator();j.type=se,j.frequency.setValueAtTime(R,Q),M&&j.frequency.exponentialRampToValueAtTime(M,Q+J);let de=n.createGain();B(de,Q,.006,k,J),j.connect(de),de.connect(te),j.start(Q),j.stop(Q+J+.05)}let X={jump(){if(!_())return;let Q=n.currentTime;Z(Q,"triangle",180,420,.25,.18),V(Q,1200,1,.2,.12)},boost(){if(!_())return;let Q=n.currentTime;Z(Q,"sawtooth",220,880,.12,.25)},land(Q){if(!_()||!I("land"))return;let se=n.currentTime;Z(se,"sine",120,45,.35*Q,.22),V(se,500,.8,.3*Q,.15)},clack(){!_()||!I("clack")||V(n.currentTime,1500,2,.12,.035)},crash(){if(!_())return;let Q=n.currentTime;V(Q,400,.6,.7,.5),Z(Q,"square",90,40,.25,.3);for(let se=0;se<6;se++)V(Q+.08+se*.06+Math.random()*.03,2500+Math.random()*2500,6,.18,.05)},nut(){if(!_()||!I("nut"))return;let Q=n.currentTime;Z(Q,"square",1320,0,.07,.07),Z(Q+.06,"square",1760,0,.07,.1)},trick(){if(!_()||!I("trick"))return;let Q=n.currentTime;V(Q,2e3,.7,.25,.3,"bandpass")},cheer(){if(!_()||!I("cheer"))return;let Q=n.currentTime;for(let se=0;se<5;se++)V(Q+se*.05,700+Math.random()*900,1.2,.25,.6)},roar(Q=1,se=2.2){if(!_()||!I("roar"))return;let R=n.currentTime,M=n.createBufferSource();M.buffer=s,M.loop=!0;let k=n.createBiquadFilter();k.type="bandpass",k.frequency.setValueAtTime(500,R),k.frequency.linearRampToValueAtTime(1100,R+.6),k.Q.value=.7;let J=n.createGain();J.gain.setValueAtTime(1e-4,R),J.gain.linearRampToValueAtTime(.32*Q,R+.35),J.gain.setValueAtTime(.32*Q,R+se*.5),J.gain.exponentialRampToValueAtTime(1e-4,R+se),M.connect(k),k.connect(J),J.connect(i),M.start(R,Math.random()),M.stop(R+se+.1);let te=Math.round(14*Q+6);for(let de=0;de<te;de++)V(R+.1+Math.random()*se*.8,1400+Math.random()*1800,2.5,.12*Q,.04);let j=Math.round(3+3*Q);for(let de=0;de<j;de++){let re=n.createOscillator(),ge=n.createGain(),Ue=n.createBiquadFilter();re.type="sawtooth";let pe=180+Math.random()*220,ye=R+Math.random()*.3,Ne=.7+Math.random()*.9;re.frequency.setValueAtTime(pe,ye),re.frequency.linearRampToValueAtTime(pe*(1.25+Math.random()*.3),ye+Ne*.6),re.frequency.linearRampToValueAtTime(pe*1.05,ye+Ne),Ue.type="bandpass",Ue.frequency.value=900+Math.random()*600,Ue.Q.value=3,ge.gain.setValueAtTime(1e-4,ye),ge.gain.linearRampToValueAtTime(.05*Q,ye+.08),ge.gain.exponentialRampToValueAtTime(1e-4,ye+Ne),re.connect(Ue),Ue.connect(ge),ge.connect(i),re.start(ye),re.stop(ye+Ne+.05)}if(Q>.6)for(let de=0;de<2;de++){let re=R+.2+Math.random()*.8;Z(re,"sine",2300,3e3,.06*Q,.25),Z(re+.3,"sine",3e3,2200,.05*Q,.3)}},bark(){if(!_())return;let Q=n.currentTime;for(let se=0;se<2;se++)Z(Q+se*.16,"sawtooth",520,300,.18,.09),V(Q+se*.16,900,2,.12,.08)},beep(Q){_()&&Z(n.currentTime,"square",Q?880:440,0,.18,Q?.55:.18)},buy(){if(!_())return;let Q=n.currentTime;for(let se=0;se<3;se++)V(Q+se*.09,3200,8,.22,.06);Z(Q+.28,"triangle",660,0,.2,.25)},click(){_()&&V(n.currentTime,2400,4,.12,.03)},cable(){if(!_())return;let Q=n.currentTime;Z(Q,"sawtooth",70,60,.12,.35),V(Q,5e3,1,.12,.3,"highpass")},cone(){if(!_()||!I("cone"))return;let Q=n.currentTime;Z(Q,"triangle",300,200,.18,.12)}};function ne(Q){let se=Math.round(Q*10);if(U.has(se))return U.get(se);let R=n.sampleRate,M=Math.max(2,Math.round(R/Q)),k=Math.floor(R*1.3),J=n.createBuffer(1,k,R),te=J.getChannelData(0),j=new Float32Array(M);for(let re=0;re<M;re++)j[re]=Math.random()*2-1;let de=0;for(let re=0;re<k;re++){let ge=j[de],Ue=j[(de+1)%M];j[de]=(ge+Ue)*.4985,te[re]=ge,de=(de+1)%M}return U.set(se,J),J}let ce=Q=>440*Math.pow(2,(Q-69)/12);function he(Q,se,R){let M=n.createBufferSource();M.buffer=ne(ce(se));let k=n.createGain();k.gain.value=R;let J=n.createBiquadFilter();J.type="lowpass",J.frequency.value=3200,M.connect(J),J.connect(k),k.connect(t),M.start(Q),M.stop(Q+1.25)}function we(Q,se,R,M){let k=ce(se),J=n.createOscillator(),te=n.createOscillator();J.type="sawtooth",te.type="square",J.frequency.value=k,te.frequency.value=k*1.0045;let j=n.createBiquadFilter();j.type="lowpass",j.frequency.value=1700,j.Q.value=1.2;let de=n.createGain();de.gain.setValueAtTime(1e-4,Q),de.gain.linearRampToValueAtTime(M,Q+.03),de.gain.setValueAtTime(M,Q+R-.05),de.gain.linearRampToValueAtTime(1e-4,Q+R);let re=n.createOscillator();re.frequency.value=5.6;let ge=n.createGain();ge.gain.value=M*.18,re.connect(ge),ge.connect(de.gain),J.connect(j),te.connect(j),j.connect(de),de.connect(t),[J,te,re].forEach(Ue=>{Ue.start(Q),Ue.stop(Q+R+.02)})}function Ce(Q,se,R,M){let k=n.createOscillator();k.type="triangle",k.frequency.value=ce(se);let J=n.createGain();B(J,Q,.01,M,R),k.connect(J),J.connect(t),k.start(Q),k.stop(Q+R+.05)}function Be(Q,se){for(let R=0;R<4;R++)V(Q+R*.012,4200,3,se,.02,"bandpass",t)}let dt={D:[50,57,62,66,69],A:[45,52,57,61,64],G:[43,50,55,59,62],E:[40,47,52,56,59],Am:[45,52,57,60,64],Dm:[50,57,62,65,69],C:[48,52,55,60,64],F:[41,48,53,57,60]},je=["D","D","A","A","A","A","D","D","G","G","D","D","A","A","D","D"],Et=[[0,69,2],[2,66,1],[3,69,2],[5,74,1],[6,78,3],[9,76,1],[10,74,1],[11,73,1],[12,71,2],[14,73,1],[15,76,2],[17,73,1],[18,69,5],[24,76,2],[26,73,1],[27,76,2],[29,79,1],[30,78,2],[32,76,1],[33,74,2],[35,73,1],[36,74,3],[39,69,3],[42,74,5],[48,71,2],[50,74,1],[51,79,2],[53,78,1],[54,76,2],[56,74,1],[57,71,3],[60,69,2],[62,74,1],[63,78,2],[65,76,1],[66,74,5],[72,73,2],[74,76,1],[75,81,2],[77,79,1],[78,78,2],[80,76,1],[81,73,3],[84,74,2],[86,78,1],[87,76,2],[89,73,1],[90,74,5]],$=new Map(Et.map(Q=>[Q[0],Q])),nn=["Am","Dm","G","C","F","Dm","E","E"],Qe=[[0,76,2],[2,77,2],[4,76,2],[6,74,2],[8,72,4],[12,71,2],[14,69,2]];function et(){if(!n||!b||n.state!=="running")return;let Q=n.currentTime;for(w<Q&&(w=Q+.05);w<Q+.15;){if(b==="menu"){let R=S%96,M=Math.floor(R/6),k=R%6,J=dt[je[M]];if(k===0||k===2||k===3||k===5){let j=k===0||k===3?.22:.13;J.forEach((de,re)=>he(w+re*.012,de+12,j*(re===0?1:.75)))}k===0&&Ce(w,J[0]-12+12,.475,.28),k===3&&Ce(w,J[1]-12+12,.475,.22);let te=$.get(R);te&&we(w,te[1],te[2]*.19*.95,.09),w+=.19}else if(b==="race"){let R=S%128,M=Math.floor(R/16),k=R%16,J=dt[nn[M]];if(k%4===0?Be(w,.13):k%2===0&&Be(w,.07),k===0&&Ce(w,J[0]-12,.44999999999999996,.3),k===6&&Ce(w,J[1]-12,.22499999999999998,.22),k===8&&Ce(w,J[1]-12,.44999999999999996,.26),k===14&&Ce(w,J[0]-12,.22499999999999998,.22),k%4===2&&J.slice(2).forEach(te=>we(w,te+12,.135,.035)),(k===0||k===8)&&V(w,180,1,.22,.12,"lowpass",t),M%4===3){let te=Qe.find(j=>j[0]===k);te&&we(w,te[1],te[2]*.15*.95,.075)}w+=.15}S++}}function ke(Q){b!==Q&&(b=Q,S=0,n&&(w=n.currentTime+.08))}return{init:H,setMuted:y,setVolume:v,setMusicVolume:C,setSfxVolume:A,updateRide:O,silenceRide:G,sfx:X,music:ke,get ready(){return _()}}})(),ze=Sx;var Xs={ink:"#151515",paper:"#f1e8d4",oxido:"#b5432a",mostaza:"#d9a21b",petroleo:"#1f5c6b",menta:"#8fcfb5",rosa:"#e58fa6",naranja:"#e0752d",blanco:"#efe6d2",azul:"#2e6fd1",madera:"#9a6a3c",maderaOsc:"#6b4424",fierro:"#5b5f63",fierroCl:"#9aa0a4"},ka=["#b5432a","#d9a21b","#1f5c6b","#8fcfb5","#e58fa6","#e0752d","#efe6d2","#c9d7e0","#e8c547","#6f9a4a"],mi={bici:{name:"Bici de descenso",short:"Bici",view:"bici",eye:1.55,locked:!1,desc:"Como en la carrera de verdad: suspensi\xF3n, frenos de disco y manubrio ancho.",base:{vmax:21,crr:.016,cd:.0021,steer:5.2,brake:7.5,heat:.22,grip:1.15,hop:4.6,spin:6.2,flip:5.6},parts:{rodamientos:"Bujes",direccion:"Manubrio",freno:"Frenos",chasis:"Cuadro",ruedas:"Neum\xE1ticos",casco:"Casco"}},carreton:{name:"Carret\xF3n de rodamientos",short:"Carret\xF3n",view:"carreton",eye:1,locked:!1,desc:"Tabla, rodamientos de taller y un zapato de freno. Ingenio porte\xF1o puro.",base:{vmax:20,crr:.021,cd:.0024,steer:4.2,brake:6.2,heat:.34,grip:.95,hop:3.9,spin:5,flip:4.8},parts:{rodamientos:"Rodamientos",direccion:"Direcci\xF3n",freno:"Freno de zapato",chasis:"Tabla / chasis",ruedas:"Ruedas",casco:"Casco"}},patines:{name:"Patines",short:"Patines",view:"patines",eye:1.6,locked:!0,desc:"Pr\xF3ximamente.",base:null,parts:{}},tabla:{name:"Tabla / skate",short:"Tabla",view:"tabla",eye:1.6,locked:!0,desc:"Pr\xF3ximamente.",base:null,parts:{}}},vc=[{id:"valpo",n:1,name:"Valpara\xEDso",country:"Chile",available:!0,art:"assets/temporada-valpo.svg",blurb:"Cerros, escaleras de baranda azul, callejones con murales y la bah\xEDa.",vehicles:["bici","carreton","patines","tabla"]},{id:"sanfrancisco",n:2,name:"San Francisco",country:"EE.UU.",available:!1,art:"assets/temporada-sf.svg",blurb:"Calles empinadas y tranv\xEDa.",vehicles:["bici"]},{id:"rio",n:3,name:"R\xEDo de Janeiro",country:"Brasil",available:!1,art:"assets/temporada-rio.svg",blurb:"Favela, escaleras y playa.",vehicles:["tabla"]}],vu=[{id:"rodamientos",base:60,desc:"Menos vibraci\xF3n y m\xE1s velocidad punta."},{id:"direccion",base:90,desc:"M\xE1s control en curvas y giros y mortales m\xE1s r\xE1pidos en el aire."},{id:"freno",base:120,desc:"Frena m\xE1s y se calienta menos."},{id:"chasis",base:160,desc:"Aguanta m\xE1s golpes y aterrizajes duros."},{id:"ruedas",base:200,desc:"Mejor agarre en curvas y escaleras."},{id:"casco",base:250,desc:"Te caes menos tiempo: te levantai al toque."}],yu=["De segunda mano","Del taller del barrio","Buenas buenas","De competencia"],Ex=[1,2.2,4],yc=3,Mu=(n,e)=>Math.round(n.base*Ex[e]);function Mr(n,e,t=0){let i=mi[n].base;return{vmax:(i.vmax+2.4*e.rodamientos+.5*e.ruedas)*(1-t),crr:i.crr-.003*e.rodamientos,cd:i.cd-18e-5*e.rodamientos,vib:[1,.6,.3,.08][e.rodamientos],steer:i.steer+.8*e.direccion,spin:i.spin+.7*e.direccion,flip:i.flip+.45*e.direccion,brake:i.brake+1.7*e.freno,heat:i.heat*(1-.2*e.freno),landTol:.55+.07*e.chasis,hitTol:6+2.2*e.chasis,dmgPerCrash:.07*(1-.22*e.chasis),grip:i.grip+.12*e.ruedas+.04*e.direccion,downTime:3-.45*e.casco,hop:i.hop}}function bu(n,e){let t=Mr(n,e);return[["Velocidad",(t.vmax-17)/14],["Control",(t.steer-3)/5],["Freno",(t.brake-5)/8],["Aguante",(t.hitTol-4)/9],["Agarre",(t.grip-.7)/.9],["Te levantai",(3.4-t.downTime)/1.9]]}var Su=[{name:"Nacho Mostaza",col:"#d9a21b",skill:.85,vmax:22.4},{name:"La Jose",col:"#e58fa6",skill:.75,vmax:22},{name:"Tito Gr\xFAa",col:"#1f5c6b",skill:.6,vmax:21.6},{name:"El Rucio",col:"#efe6d2",skill:.5,vmax:21},{name:"Vale Gaviota",col:"#8fcfb5",skill:.68,vmax:21.8}],Mc=["\xA1Dale, dale!","\xA1Cuidado, cabro!","\xA1Baja, po!","\xA1Qu\xE9 terrible la pendiente!","\xA1Er\xEDs seco!","\xA1Vamos, que se puede!","\xA1Frena, frena!","\xA1Aguante el cerro!","\xA1Bien ah\xED!","\xA1Vuela, cabro!"],bc=["Te ca\xEDste, pero te levantai","\xA1Uy! Pero te levantai","Se soltaron unas tuercas\u2026","Al suelo\u2026 \xA1arriba de nuevo!"];function xi(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var qs=(n,e,t)=>n<e?e:n>t?t:n,gi=n=>n<=0?0:n>=1?1:n*n*(3-2*n),wx={rampa:{len:36,grade:0,hw:4.2,surf:"madera"},tierra:{len:60,grade:.18,hw:3,surf:"tierra"},calle:{len:60,grade:.14,hw:3.6,surf:"cemento"},callejon:{len:70,grade:.13,hw:2.4,surf:"adoquin"},escalera:{len:50,grade:.48,hw:1.9,surf:"escalera"},malla:{len:60,grade:.32,hw:1.8,surf:"metal"},peralte:{len:50,grade:.08,hw:3,surf:"madera"},salto:{len:46,grade:.1,hw:2.9,surf:"cemento"},tunel:{len:45,grade:.12,hw:2.6,surf:"cemento"},muro:{len:60,grade:.11,hw:3.2,surf:"cemento"},taller:{len:26,grade:.05,hw:3.6,surf:"cemento"},atajo:{len:110,grade:.14,hw:5,surf:"adoquin"},meta:{len:90,grade:.015,hw:5.5,surf:"adoquin"}},ss={k0:10,lip:16,o0:19,o1:26,l1:35,H:1.5},Tx={caja:0,camioneta:.15,contenedor:.5,cabina:.6};function Eu(n){var H,_,y,v;let e=xi(n.seed),t=[],i=0;for(let[A,C]of n.sections){let P=wx[A],I=Object.assign({type:A,idx:t.length,turn:0},P,C);I.len=C.len||P.len,I.grade=C.grade!=null?C.grade:P.grade,I.surf=C.surf||P.surf,I.s0=i,I.s1=i+I.len,i=I.s1,A==="salto"&&(I.kind=C.kind||"caja"),A==="muro"&&(I.side=(C.turn||0)>0?-1:1),A==="atajo"&&(I.side=(C.turn||0)>=0?1:-1),t.push(I)}let s=i,r=Math.ceil(s/.5)+1,a=new Float32Array(r),o=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r),h=new Float32Array(r),f=new Float32Array(r),p=new Float32Array(r),u=new Uint8Array(r),g=0,x=0,m=0,d=0,b=.1,w=4.2,S=0;for(let A=0;A<r;A++){let C=A*.5;for(;S<t.length-1&&C>=t[S].s1;)b=(H=t[S].gradeEnd)!=null?H:t[S].grade,w=t[S].hw,S++;let P=t[S],I=C-P.s0,E=P.grade,F=P.hw,N=(_=P.flat)!=null?_:12,O=(y=P.rampG)!=null?y:.36,G=(v=P.hwEnd)!=null?v:2.8;P.type==="rampa"?E=I<N?0:O*gi((I-N)/3):E=b+(E-b)*gi(I/(P.type==="escalera"||P.type==="malla"?3:7)),P.type==="rampa"?(F=I<N?P.hw:P.hw-(P.hw-G)*gi((I-N)/6),P.gradeEnd=O):F=w+(F-w)*gi(I/5);let B=qs(I/P.len,0,1),V=P.zig||1,Z=(P.turn||0)*Math.PI/180*(Math.PI/2)*V*Math.sin(Math.PI*V*B)*.5/P.len;a[A]=g,o[A]=x,l[A]=m,c[A]=d,h[A]=F,p[A]=E,u[A]=S,f[A]=Z/.5,d+=Z,g+=Math.sin(d)*.5,m-=Math.cos(d)*.5,x-=E*.5}let L=t[t.length-1].s0+32,U={route:n,secs:t,total:s,n:r,X:a,Y:o,Z:l,TH:c,HW:h,K:f,G:p,SEC:u,finishS:L,rng:e,idx(A){return qs(Math.floor(A/.5),0,r-2)},secAt(A){return t[u[this.idx(A)]]},baseY(A){let C=this.idx(A),P=qs(A/.5-C,0,1);return o[C]+(o[C+1]-o[C])*P},hwAt(A){return h[this.idx(A)]},offset(A,C,P){P=P||this.secAt(A);let I=A-P.s0;if(P.type==="salto")return Ax(P,I);if(P.type==="muro"){let F=this.hwAt(A),N=qs((C*P.side-(F-1.9))/1.9,0,1);return 1.05*N*N*gi((I-6)/6)*gi((P.len-4-I)/6)}if(P.bumps&&I>6&&I<P.len-6){let E=(I-6)/P.bumps.w;return P.bumps.h*(.5-.5*Math.cos(E*Math.PI*2))*(.85+.15*Math.sin(C*1.7+E))}if(P.type==="peralte"){let E=gi(I/8)*gi((P.len-I)/8);return-Math.sign(P.turn)*.62*E*C+.62*E*P.hw*0}return 0},ground(A,C){return this.baseY(A)+this.offset(A,C)},frame(A,C){let P=this.idx(A),I=qs(A/.5-P,0,1),E=c[P]+(c[P+1]-c[P])*I;return C.x=a[P]+(a[P+1]-a[P])*I,C.z=l[P]+(l[P+1]-l[P])*I,C.y=o[P]+(o[P+1]-o[P])*I,C.th=E,C.fx=Math.sin(E),C.fz=-Math.cos(E),C.rx=Math.cos(E),C.rz=Math.sin(E),C}};return U.obstacles=[],U.nuts=[],U.cables=[],Rx(U,e),U}function Ax(n,e){let t=ss,i=t.H,s=Tx[n.kind]||0;if(e<t.k0)return 0;if(e<t.lip){let r=(e-t.k0)/(t.lip-t.k0);return i*r*r}if(n.kind==="caja"){if(e<t.o1)return i}else{if(e<t.o0)return 0;if(e<t.o1)return i+s}if(e<t.l1){let r=(e-t.o1)/(t.l1-t.o1);return i*(1-gi(r))}return 0}function Rx(n,e){let t=n.obstacles,i=n.nuts,s=a=>{a.hit=!1,t.push(a)},r=(a,o,l=5,c=2.2,h=.9)=>{for(let f=0;f<l;f++)i.push({s:a+f*c,u:o,h,taken:!1})};for(let a of n.secs){let o=a.len,l=a.hw,c=()=>(e()*2-1)*(l-.9);switch(a.type){case"tierra":if(!a.bumps)for(let h=0;h<3;h++)s({kind:e()<.5?"caja":"barril",s:a.s0+14+h*(o-20)/3+e()*6,u:c(),hw:.45,hl:.45,h:.8});r(a.s0+8,c());break;case"calle":{let h=Math.max(2,Math.round(o/22));for(let f=0;f<h;f++){let p=a.s0+10+f*(o-14)/h+e()*5,u=e();if(u<.3){let g=c();for(let x=0;x<3;x++)s({kind:"cono",s:p+x*1.6,u:qs(g+(x-1)*.9,-l+.4,l-.4),hw:.22,hl:.22,h:.6,soft:!0})}else u<.55?s({kind:"caja",s:p,u:c(),hw:.5,hl:.5,h:.9}):u<.8?s({kind:"barril",s:p,u:c(),hw:.38,hl:.38,h:.95}):s({kind:"perro",s:p,u:0,u0:c()*.6,hw:.45,hl:.3,h:.6,ph:e()*6})}o>45&&n.cables.push({s:a.s0+o*.55,hc:2.35,kind:"cable"}),r(a.s0+6+e()*10,c());break}case"callejon":for(let h=0;h<2;h++)s({kind:"barril",s:a.s0+18+h*30+e()*8,u:c(),hw:.38,hl:.38,h:.95});n.cables.push({s:a.s0+o*.35,hc:2.7,kind:"ropa"}),n.cables.push({s:a.s0+o*.75,hc:2.5,kind:"cable"}),r(a.s0+10,0,6,2);break;case"atajo":{for(let h=0;h<4;h++)s({kind:e()<.5?"caja":"barril",s:a.s0+18+h*20+e()*6,u:a.side*(1.4+e()*(l-2.2)),hw:.45,hl:.45,h:.9});for(let h=0;h<2;h++)s({kind:"cono",s:a.s0+30+h*34,u:-a.side*(1.2+e()*(l-2)),hw:.22,hl:.22,h:.6,soft:!0});r(a.s0+26,a.side*(l*.55),6,2);break}case"meta":r(a.s0+4,0,5,2.4);break;case"salto":{let h=ss,f=h.H+(a.kind==="caja"?0:.6);for(let p=0;p<4;p++){let u=p/3;i.push({s:a.s0+h.lip+2+u*9,u:0,h:.9+f+1.4*Math.sin(Math.PI*(.2+.6*u)),air:!0,taken:!1})}break}case"muro":for(let h=0;h<5;h++)i.push({s:a.s0+18+h*3.5,u:a.side*(l-.5),h:2.6,air:!0,taken:!1});break;case"peralte":r(a.s0+14,-Math.sign(a.turn)*(l-.8),6,2.6);break;case"tunel":r(a.s0+12,0,5,2.2);break;default:break}}t.sort((a,o)=>a.s-o.s),i.sort((a,o)=>a.s-o.s)}var Cx=["Pasaje de los Gatos","Escalera del Farol","Callej\xF3n de los Volantines","Bajada del Organillero","Pasaje de las Gaviotas","Escalera de los Pintores","Calle del Ancla","Pasaje del Tendedero","Callej\xF3n del Acorde\xF3n","Bajada de la Neblina","Pasaje del Remolcador","Escalera del Faro Viejo","Calle de los Botes","Pasaje de la Lavandera","Callej\xF3n del Loro","Bajada del Carretonero","Pasaje Sin Salida (casi)","Escalera de las T\xEDas","Calle del Pescador","Pasaje de la Banda","Bajada del Muelle","Callej\xF3n de los Cables","Escalera de la Ola"],Px=["Cerro del Viento","Cerro de las Gaviotas","Cerro del Farol","Cerro Colorado","Cerro de la Neblina","Cerro del Ancla","Cerro de los Volantines","Cerro Mirador"],Ix=["Plaza del Puerto","Avenida del Plan","La feria del plan","Plaza de los Pescadores","Muelle de la bah\xEDa"],Lx=["Taller del T\xEDo Lucho","Taller de la Se\xF1ora Rosa","Taller de Don Hugo","Taller del Flaco","Taller de la Chica Vero"],wu=["Ascensor Las Gaviotas","Ascensor Mirador","Ascensor del Farol","Ascensor La Neblina","Ascensor del Ancla"],Tn=[{id:"suave",name:"Suave",n:[11,13],steep:.75,desc:"M\xE1s corta y tranquila: para agarrarle la mano."},{id:"brava",name:"Brava",n:[15,18],steep:1,desc:"La bajada normal del barrio, con todo."},{id:"extrema",name:"Extrema",n:[19,23],steep:1.25,desc:"Larga, m\xE1s empinada y con m\xE1s curvas. Pa' valientes."}],Sc=n=>(n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),(n^n>>>16)>>>0);function Ec(n,e="brava",t={}){let i=xi(Sc(n));for(let _=0;_<5;_++)i();let s=Tn.find(_=>_.id===e)||Tn[1],r=_=>_[Math.floor(i()*_.length)],a=(_,y)=>_+(y-_)*i(),o=new Set,l=()=>{let _;for(let y=0;y<10&&(_=r(Cx),!!o.has(_));y++);return o.add(_),_},c=s.steep,h=r(Px),f=r(Ix),p=i()<.5?-1:1,u=_=>(p=i()<.7?-p:p,Math.round(p*a(_*.3,_))),g=Math.round(a(s.n[0],s.n[1])),x=(_,y,v,A)=>{let C=Math.round(a(v,A)),P=y*_*2/(Math.PI*Math.PI*C)*180/Math.PI;return{zig:C,turn:(i()<.5?-1:1)*Math.round(P)}},m=["escalera","angosta","malla","peralte","callejon","muro","atajo","tunel","salto:camioneta","salto:contenedor","salto:cabina","salto:caja","bajada","lomos","sendero","zigzag"],d=["zigzag","calle","callejon","escalera","angosta","tierra","lomos","sendero","bajada","bajada","salto:caja","peralte","malla","salto:camioneta","callejon"],b=m.slice();for(;b.length<g;)b.push(r(d));for(let _=b.length-1;_>0;_--){let y=Math.floor(i()*(_+1));[b[_],b[y]]=[b[y],b[_]]}for(let _=1;_<b.length;_++){let y=b[_-1].split(":")[0],v=b[_].split(":")[0],A=C=>C==="angosta"?"escalera":C==="sendero"||C==="lomos"?"tierra":C;if(A(y)===A(v)&&(A(y)==="salto"||A(y)==="escalera"||y==="malla"||A(y)==="tierra")){let C=(_+3)%b.length;[b[_],b[C]]=[b[C],b[_]]}}let w=new Set(["bajada","sendero","lomos","angosta","escalera","malla"]);for(let _=1;_<b.length;_++)if(b[_].startsWith("salto")&&w.has(b[_-1])){let y=b.findIndex((v,A)=>A>0&&!v.startsWith("salto")&&!w.has(v)&&!b[A-1].startsWith("salto")&&!w.has(b[A-1])&&A!==_);if(y>0){let[v]=b.splice(_,1);b.splice(y>_?y-1:y,0,v)}}b.splice(Math.floor(b.length/2),0,"taller");let S=r(["rampa","rampa","plaza","mirador"]);t.start&&(S=t.start);let D=[];S==="rampa"?D.push(["rampa",{len:36,hw:4.2,flat:12,rampG:+a(.34,.44).toFixed(3),hwEnd:a(2.6,3.2),surf:"madera",place:h+" \xB7 la rampa de salida"}]):S==="plaza"?D.push(["rampa",{len:34,hw:5,flat:10,rampG:+a(.14,.2).toFixed(3),hwEnd:a(3.2,3.8),surf:"adoquin",place:h+" \xB7 partida en la plaza"}]):D.push(["rampa",{len:30,hw:3.8,flat:8,rampG:+a(.46,.52).toFixed(3),hwEnd:2.2,surf:"madera",place:h+" \xB7 partida del mirador"}]);let L=r(["tierra","calle","callejon","lomos"]);L==="calle"?D.push(["calle",{len:Math.round(a(45,65)),grade:+(a(.14,.22)*c).toFixed(3),turn:u(70),surf:"adoquin",place:h+" \xB7 primera curva"}]):L==="callejon"?D.push(["callejon",{len:Math.round(a(50,70)),grade:+(a(.12,.18)*c).toFixed(3),turn:u(30),mural:!0,place:h+" \xB7 callej\xF3n de salida"}]):L==="lomos"?D.push(["tierra",{len:Math.round(a(50,70)),grade:+(a(.12,.18)*c).toFixed(3),turn:u(25),bumps:{w:a(8,11),h:a(.28,.38)},place:h+" \xB7 lomos de tierra"}]):D.push(["tierra",{len:Math.round(a(40,70)),grade:+(a(.16,.26)*c).toFixed(3),turn:u(25),place:h+" \xB7 bajada de tierra"}]);for(let _ of b){let[y,v]=_.split(":");switch(y){case"calle":D.push(["calle",{len:Math.round(a(40,75)),grade:+(a(.11,.24)*c).toFixed(3),turn:u(45),surf:i()<.5?"cemento":"adoquin",place:l()}]);break;case"bajada":D.push(["calle",{len:Math.round(a(35,55)),grade:+(a(.28,.4)*c).toFixed(3),turn:u(14),surf:i()<.6?"cemento":"adoquin",place:"\xA1Bajada empinada! "+l()}]);break;case"angosta":D.push(["escalera",{...i()<.4?x(40,.08,2,3):{},len:40,hw:+a(1.05,1.3).toFixed(2),grade:+Math.min(.62,a(.46,.58)*(.9+.1*c)).toFixed(3),place:"Escalera angosta \xB7 "+l()}]);break;case"lomos":D.push(["tierra",{len:Math.round(a(50,75)),grade:+(a(.12,.18)*c).toFixed(3),turn:u(25),bumps:{w:a(8,11),h:a(.3,.42)},place:"Lomos de tierra \xB7 \xA1a volar!"}]);break;case"sendero":D.push(["tierra",{...x(56,a(.07,.1),3,4),len:56,hw:+a(1.5,1.9).toFixed(2),grade:+(a(.24,.34)*c).toFixed(3),place:"Sendero de quebrada \xB7 tierra suelta"}]);break;case"callejon":{let A=Math.round(a(55,90));D.push(["callejon",Object.assign({len:A,grade:+(a(.11,.2)*c).toFixed(3),turn:u(30),mural:!0,place:l()+" \xB7 murales"},i()<.5?x(A,a(.07,.1)*(.85+.15*c),3,5):{})]);break}case"escalera":{let A=Math.round(a(35,65)),C=i()<.6;D.push(["escalera",Object.assign({len:A,grade:+Math.min(.62,a(.42,.56)*(.9+.1*c)).toFixed(3),place:(C?"Escalera en zigzag \xB7 ":"")+l()},C?x(A,a(.08,.12),3,5):{})]);break}case"zigzag":{let A=Math.round(a(60,90));D.push(["calle",Object.assign({len:A,grade:+(a(.16,.24)*c).toFixed(3),surf:i()<.5?"adoquin":"cemento",place:"Bajada en zigzag \xB7 "+l()},x(A,a(.07,.1)*(.85+.15*c),3,4))]);break}case"malla":D.push(["malla",{len:Math.round(a(45,75)),grade:+(a(.28,.38)*(.9+.1*c)).toFixed(3),place:"Rampa de malla \xB7 "+l()}]);break;case"peralte":D.push(["peralte",{len:Math.round(a(40,60)),grade:+a(.06,.1).toFixed(3),turn:(i()<.5?-1:1)*Math.round(a(95,150)),place:"Peralte de madera"}]);break;case"muro":D.push(["muro",{len:Math.round(a(50,65)),grade:+a(.09,.13).toFixed(3),turn:u(12),place:"Muro pintado \xB7 wallride"}]);break;case"atajo":D.push(["atajo",{len:Math.round(a(95,125)),grade:+(a(.12,.16)*c).toFixed(3),turn:u(24),place:"Bifurcaci\xF3n: atajo por el pasaje"}]);break;case"tunel":D.push(["tunel",{len:Math.round(a(40,55)),grade:+a(.1,.14).toFixed(3),place:"T\xFAnel de piedra"}]);break;case"taller":D.push(["taller",{len:26,grade:.05,place:r(Lx)}]);break;case"tierra":D.push(["tierra",{len:Math.round(a(40,60)),grade:+(a(.2,.32)*c).toFixed(3),turn:u(30),place:"Quebrada \xB7 tierra suelta"}]);break;case"salto":{let A={camioneta:"\xA1Salto de la camioneta!",contenedor:"\xA1Salto del contenedor!",cabina:"Ascensor en reparaci\xF3n: \xA1salta!",caja:"Caj\xF3n de mosaico"};D.push(["salto",{kind:v,place:A[v]}]);break}}}D.push(["calle",{len:Math.round(a(40,60)),grade:+a(.07,.11).toFixed(3),turn:u(20),surf:"adoquin",place:"Llegando al plan"}]),D.push(["meta",{len:90,grade:.015,place:f}]);let U=r(["tarde","manana","atardecer"]),H=String(n%1e5).padStart(5,"0");return{start:S,id:"azar-"+n+"-"+s.id,city:"valpo",seed:n,diff:s.id,diffName:s.name,code:H,sky:U,name:h+" \u2192 "+f,hill:a(.7,1.35),ascensores:[r(wu),r(wu.filter(_=>!0))],sections:D}}var wc=[15,12,10,8,6,4];function Tu(n){let e=xi(Sc(n^1540483477));return[0,1,2].map(()=>Math.floor(e()*2147483e3)+1)}function Au(n){let e=["rampa","plaza","mirador"],t=xi(Sc(n));for(let i=2;i>0;i--){let s=Math.floor(t()*(i+1));[e[i],e[s]]=[e[s],e[i]]}return e}function zi(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Dt,c=0;for(let h=0;h<n.length;++h){let f=n[h],p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(t){let h=0,f=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=n[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Ru(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][p]);let g=Ru(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ru(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new wt(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<t;g++){let x=h.getComponent(p,g);o.setComponent(p+f,g,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Tc=new Map;function Dx(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ln(n,e,t,i,s={}){if(Tc.has(n))return Tc.get(n);let r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d");i(a,e,t,Dx(n.length*977+e));let o=new Zn(r);return o.colorSpace=Rt,o.wrapS=o.wrapT=s.clamp?ci:dr,o.anisotropy=4,s.nearest&&(o.magFilter=Qt),Tc.set(n,o),o}var br='"Arial Black", "Arial Bold", Impact, sans-serif',Ke={cemento:()=>ln("cemento",256,256,(n,e,t,i)=>{n.fillStyle="#b9b2a6",n.fillRect(0,0,e,t);for(let s=0;s<2200;s++)n.fillStyle=`rgba(${i()<.5?"60,55,50":"230,225,215"},${.05+i()*.12})`,n.fillRect(i()*e,i()*t,1+i()*3,1+i()*3);n.strokeStyle="rgba(40,36,32,.35)",n.lineWidth=2,n.beginPath(),n.moveTo(0,2),n.lineTo(e,2),n.stroke(),n.lineWidth=1;for(let s=0;s<4;s++){n.beginPath();let r=i()*e,a=i()*t;n.moveTo(r,a);for(let o=0;o<6;o++)r+=(i()-.5)*40,a+=(i()-.5)*40,n.lineTo(r,a);n.stroke()}for(let s=0;s<3;s++)n.fillStyle=`rgba(90,85,75,${.1+i()*.15})`,n.beginPath(),n.ellipse(i()*e,i()*t,10+i()*30,6+i()*20,i()*3,0,7),n.fill()}),adoquin:()=>ln("adoquin",256,256,(n,e,t,i)=>{n.fillStyle="#4a4540",n.fillRect(0,0,e,t);for(let s=0;s<t;s+=16)for(let r=-(s/16%2)*9;r<e;r+=18){let a=140+i()*60|0,o=i();n.fillStyle=`rgb(${a},${a-8-o*20|0},${a-20-o*30|0})`,n.beginPath(),n.ellipse(r+9,s+8,7.5+i()*1.5,6+i(),i()*.4,0,7),n.fill()}}),tierra:()=>ln("tierra",256,256,(n,e,t,i)=>{n.fillStyle="#8f6a45",n.fillRect(0,0,e,t);for(let s=0;s<3e3;s++){let r=i();n.fillStyle=r<.4?"rgba(60,40,25,.25)":r<.8?"rgba(190,150,105,.25)":"rgba(120,120,110,.5)",n.fillRect(i()*e,i()*t,1+i()*4,1+i()*3)}n.strokeStyle="rgba(55,38,22,.35)",n.lineWidth=5;for(let s of[e*.35,e*.62])n.beginPath(),n.moveTo(s,0),n.bezierCurveTo(s+15,t*.3,s-15,t*.7,s,t),n.stroke()}),madera:()=>ln("madera",256,256,(n,e,t,i)=>{for(let s=0;s<t;s+=32){let r=i();n.fillStyle=`rgb(${150+r*40|0},${100+r*30|0},${55+r*20|0})`,n.fillRect(0,s,e,30),n.strokeStyle="rgba(70,40,15,.35)",n.lineWidth=1;for(let a=0;a<4;a++){n.beginPath();let o=s+4+i()*22;n.moveTo(0,o),n.bezierCurveTo(e*.3,o+4,e*.6,o-4,e,o),n.stroke()}n.fillStyle="#3b2412",n.fillRect(0,s+30,e,2),n.fillStyle="#222",n.fillRect(20,s+13,4,4),n.fillRect(e-24,s+13,4,4)}}),malla:()=>ln("malla",128,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.strokeStyle="#1b1b1d",n.lineWidth=7;for(let i=-1;i<3;i++)n.beginPath(),n.moveTo(i*64,0),n.lineTo(i*64+128,t),n.stroke(),n.beginPath(),n.moveTo(i*64+128,0),n.lineTo(i*64,t),n.stroke();n.lineWidth=10,n.strokeRect(0,0,e,t)}),piedra:()=>ln("piedra",256,256,(n,e,t,i)=>{n.fillStyle="#3d3834",n.fillRect(0,0,e,t);for(let s=0;s<t;s+=32)for(let r=-(s/32%2)*24;r<e;r+=48){let a=90+i()*50|0;n.fillStyle=`rgb(${a},${a-6},${a-14})`,n.fillRect(r+2,s+2,44,28),n.fillStyle="rgba(255,255,255,.07)",n.fillRect(r+4,s+4,40,6)}}),fachada:()=>ln("fachada",256,256,(n,e,t,i)=>{n.fillStyle="#ffffff",n.fillRect(0,0,e,t),n.strokeStyle="rgba(0,0,0,.13)",n.lineWidth=2;for(let s=3;s<e;s+=7)n.beginPath(),n.moveTo(s,0),n.lineTo(s,t),n.stroke();for(let s=0;s<2;s++)for(let r=0;r<2;r++){let a=34+r*128,o=30+s*128;n.fillStyle="#efe9dd",n.fillRect(a-6,o-6,64,82),n.fillStyle=i()<.3?"#3a3020":"#1c2226",n.fillRect(a,o,52,70),n.fillStyle="rgba(255,255,255,.15)",n.fillRect(a+4,o+4,18,62),n.fillStyle="#efe9dd",n.fillRect(a+24,o,4,70),n.fillRect(a,o+33,52,4)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(0,t-6,e,6)}),techo:()=>ln("techo",128,128,(n,e,t)=>{n.fillStyle="#ffffff",n.fillRect(0,0,e,t),n.strokeStyle="rgba(0,0,0,.3)",n.lineWidth=3;for(let i=2;i<e;i+=8)n.beginPath(),n.moveTo(i,0),n.lineTo(i,t),n.stroke()}),mosaico:()=>ln("mosaico",256,256,(n,e,t,i)=>{n.fillStyle="#f4f1ea",n.fillRect(0,0,e,t);let s=["#5b6ee1","#9b6bd6","#e58fa6","#8fcfb5","#d9a21b","#e0752d","#2e6fd1","#b5432a","#6fc3df"];for(let r=0;r<260;r++){n.fillStyle=s[r%s.length];let a=i()*e,o=i()*t,l=6+i()*14;n.beginPath();for(let c=0;c<5;c++){let h=c/5*6.28+i();n.lineTo(a+Math.cos(h)*l,o+Math.sin(h)*l)}n.closePath(),n.fill(),n.strokeStyle="#f4f1ea",n.lineWidth=2,n.stroke()}}),valla:()=>ln("valla",128,64,(n,e,t)=>{n.clearRect(0,0,e,t),n.strokeStyle="#c7cbce",n.lineWidth=5,n.strokeRect(3,3,e-6,t-10),n.lineWidth=3;for(let i=14;i<e;i+=12)n.beginPath(),n.moveTo(i,4),n.lineTo(i,t-8),n.stroke();n.lineWidth=4,n.beginPath(),n.moveTo(4,t-4),n.lineTo(14,t-8),n.moveTo(e-4,t-4),n.lineTo(e-14,t-8),n.stroke()}),agua:()=>ln("agua",256,256,(n,e,t,i)=>{n.fillStyle="#2f6577",n.fillRect(0,0,e,t),n.strokeStyle="rgba(200,230,235,.25)",n.lineWidth=2;for(let s=0;s<70;s++){let r=i()*e,a=i()*t;n.beginPath(),n.moveTo(r,a),n.quadraticCurveTo(r+6,a-3,r+14,a),n.stroke()}}),banderines:()=>ln("banderines",256,64,(n,e,t)=>{n.clearRect(0,0,e,t);let i=["#b5432a","#d9a21b","#1f5c6b","#e58fa6","#8fcfb5","#2e6fd1","#e0752d","#efe6d2"];for(let s=0;s<8;s++)n.fillStyle=i[s],n.beginPath(),n.moveTo(s*32+2,4),n.lineTo(s*32+30,4),n.lineTo(s*32+16,56),n.closePath(),n.fill()},{clamp:!1}),mural:n=>ln("mural"+n,512,256,(e,t,i,s)=>Ux(e,t,i,s,n)),sign:(n,e=Xs.mostaza,t=Xs.ink,i=512,s=128)=>ln("sign:"+n+e+t+i,i,s,r=>{r.fillStyle=e,r.fillRect(0,0,i,s),r.strokeStyle=Xs.ink,r.lineWidth=12,r.strokeRect(6,6,i-12,s-12),r.fillStyle=t;let a=s*.5;for(r.font="bold "+a+"px "+br;r.measureText(n).width>i-50&&a>10;)a-=2,r.font="bold "+a+"px "+br;r.textAlign="center",r.textBaseline="middle",r.fillText(n,i/2,s/2+2)},{clamp:!0})},Cu=8,za=Cu;function Ux(n,e,t,i,s){let r=[["#1f5c6b","#d9a21b","#e0752d","#8fcfb5"],["#e58fa6","#2e6fd1","#d9a21b","#151515"],["#8fcfb5","#b5432a","#efe6d2","#1f5c6b"],["#d9a21b","#b5432a","#1f5c6b","#e58fa6"],["#6b3fa0","#e0752d","#8fcfb5","#efe6d2"],["#2e6fd1","#efe6d2","#e58fa6","#d9a21b"]][s%6];n.fillStyle=r[0],n.fillRect(0,0,e,t);for(let o=0;o<30;o++)n.fillStyle=r[1+o%3]+"55",n.beginPath(),n.arc(i()*e,i()*t,20+i()*60,0,7),n.fill();n.lineWidth=6,n.strokeStyle="#151515",n.lineJoin="round";let a=s%Cu;if(a===0)for(let o=0;o<6;o++){let l=50+o*80,c=70+o%2*110;n.fillStyle=r[1+o%3],n.beginPath(),n.ellipse(l,c,40,20,0,0,7),n.fill(),n.stroke(),n.beginPath(),n.moveTo(l+38,c),n.lineTo(l+62,c-20),n.lineTo(l+62,c+20),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#151515",n.beginPath(),n.arc(l-22,c-4,5,0,7),n.fill()}else if(a===1){n.fillStyle=r[2],n.beginPath(),n.ellipse(e/2,t/2+20,110,130,0,0,7),n.fill(),n.stroke(),n.fillStyle="#151515",n.beginPath(),n.ellipse(e/2,t/2-70,120,60,0,3.14,6.28),n.fill(),n.fillStyle="#fff";for(let o of[-40,40])n.beginPath(),n.ellipse(e/2+o,t/2,20,12,0,0,7),n.fill(),n.stroke(),n.fillStyle="#151515",n.beginPath(),n.arc(e/2+o,t/2,6,0,7),n.fill(),n.fillStyle="#fff";n.beginPath(),n.moveTo(e/2-30,t/2+60),n.quadraticCurveTo(e/2,t/2+80,e/2+30,t/2+60),n.stroke()}else if(a===2)n.font="bold 110px "+br,n.textAlign="center",n.textBaseline="middle",n.save(),n.translate(e/2,t/2),n.rotate(-.08),n.lineWidth=14,n.strokeText("VALPO",0,-10),n.fillStyle=r[2],n.fillText("VALPO",0,-10),n.font="bold 34px "+br,n.lineWidth=8,n.strokeText("PUERTO DE CERROS",0,80),n.fillStyle=r[3],n.fillText("PUERTO DE CERROS",0,80),n.restore();else if(a===3)n.fillStyle=r[2],n.fillRect(0,t*.62,e,t*.4),n.fillStyle=r[1],n.beginPath(),n.moveTo(130,160),n.lineTo(380,160),n.lineTo(340,210),n.lineTo(170,210),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#efe6d2",n.beginPath(),n.moveTo(260,150),n.lineTo(260,30),n.lineTo(350,140),n.closePath(),n.fill(),n.stroke(),n.fillStyle=r[3],n.beginPath(),n.arc(430,60,34,0,7),n.fill(),n.stroke();else if(a===4)n.fillStyle="#7ccf6a",n.beginPath(),n.ellipse(e/2,t/2+20,70,100,-.3,0,7),n.fill(),n.stroke(),n.fillStyle=r[1],n.beginPath(),n.ellipse(e/2+30,t/2-60,45,38,0,0,7),n.fill(),n.stroke(),n.fillStyle="#d9a21b",n.beginPath(),n.moveTo(e/2+70,t/2-70),n.quadraticCurveTo(e/2+110,t/2-50,e/2+70,t/2-30),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#fff",n.beginPath(),n.arc(e/2+40,t/2-70,10,0,7),n.fill(),n.stroke();else if(a===5)n.strokeStyle="#151515",n.lineWidth=12,n.beginPath(),n.moveTo(60,t),n.lineTo(e-80,0),n.moveTo(100,t),n.lineTo(e-40,0),n.stroke(),n.save(),n.translate(e/2,t/2),n.rotate(-.45),n.fillStyle="#b5432a",n.fillRect(-60,-40,120,70),n.lineWidth=6,n.strokeRect(-60,-40,120,70),n.fillStyle="#efe6d2",n.fillRect(-45,-28,35,28),n.fillRect(10,-28,35,28),n.restore();else if(a===6){for(let o=0;o<9;o++){n.strokeStyle=r[1+o%3],n.lineWidth=16,n.beginPath(),n.moveTo(0,20+o*28);for(let l=0;l<=e;l+=32)n.lineTo(l,20+o*28+Math.sin(l/40+o)*12);n.stroke()}n.strokeStyle="#151515",n.lineWidth=6,n.fillStyle="#fff",n.beginPath(),n.ellipse(e/2,t/2,90,50,0,0,7),n.fill(),n.stroke(),n.fillStyle=r[3],n.beginPath(),n.arc(e/2,t/2,30,0,7),n.fill(),n.stroke()}else{n.fillStyle=r[3],n.beginPath(),n.arc(e*.7,t*.4,60,0,7),n.fill(),n.stroke(),n.lineWidth=8;for(let o=0;o<7;o++){let l=40+i()*(e-80),c=30+i()*(t-60),h=18+i()*20;n.beginPath(),n.moveTo(l-h,c),n.quadraticCurveTo(l-h/2,c-h*.7,l,c),n.quadraticCurveTo(l+h/2,c-h*.7,l+h,c),n.stroke()}}n.font="bold 22px "+br,n.fillStyle="#151515",n.textAlign="right",n.fillText(["puerto","cerro","valpo","barrio","muelle","ola"][s%6],e-16,t-14)}var Fx=(n,e,t)=>n<e?e:n>t?t:n,Pu=n=>n<=0?0:n>=1?1:n*n*(3-2*n),oe={};var Pt=new z,jt=new gn,Jn=new on,It=new ht,Lt=new z,kn=new Ve,Iu={tarde:{top:"#6fa6cf",bot:"#f2dcae",fog:"#e9dcc0",sun:[.4,.8,.45],sunCol:"#fff1d6",hemi:1},manana:{top:"#86bde3",bot:"#e3ecef",fog:"#dfe7ea",sun:[-.5,.75,.4],sunCol:"#ffffff",hemi:1.05},atardecer:{top:"#4f63a0",bot:"#f0a25e",fog:"#e8b789",sun:[.7,.35,.5],sunCol:"#ffd2a0",hemi:.85}};function jn(n,e,t,i,s,r={}){let a=r.step||1,o=Math.max(2,Math.ceil((t-e)/a)+1),l=i.length,c=new Float32Array(o*l*3),h=new Float32Array(o*l*2),f=[];for(let u=0;u<o;u++){let g=e+(t-e)*u/(o-1);n.frame(g,oe);for(let x=0;x<l;x++){let m=typeof i[x]=="function"?i[x](g):i[x],d=u*l+x;c[d*3]=oe.x+oe.rx*m,c[d*3+1]=s(g,m),c[d*3+2]=oe.z+oe.rz*m,h[d*2]=r.uA!=null?m*r.uA:x/(l-1),h[d*2+1]=r.vL!=null?(g-(r.vOrigin||0))*r.vL:u/(o-1)}}for(let u=0;u<o-1;u++)for(let g=0;g<l-1;g++){let x=u*l+g,m=x+1,d=x+l,b=d+1;f.push(x,m,d,m,b,d)}let p=new Dt;return p.setAttribute("position",new wt(c,3)),p.setAttribute("uv",new wt(h,2)),p.setIndex(f),p.computeVertexNormals(),p}function rs(n,e,t,i,s,r,a={}){let o=a.step||1,l=Math.max(2,Math.ceil((t-e)/o)+1),c=new Float32Array(l*2*3),h=new Float32Array(l*2*2),f=[];for(let u=0;u<l;u++){let g=e+(t-e)*u/(l-1);n.frame(g,oe);let x=oe.x+oe.rx*i,m=oe.z+oe.rz*i,d=s(g),b=r(g);c.set([x,d,m,x,b,m],u*6);let w=a.repeat?(g-e)*a.repeat:u/(l-1),S=a.flip?1-w:w;h.set([S,0,S,a.vTop!=null?a.vTop:1],u*4)}for(let u=0;u<l-1;u++){let g=u*2;f.push(g,g+2,g+1,g+1,g+2,g+3)}let p=new Dt;return p.setAttribute("position",new wt(c,3)),p.setAttribute("uv",new wt(h,2)),p.setIndex(f),p.computeVertexNormals(),p}function Te(n){return new ki(n)}function zn(n,e,t,i,s=0,r=!0){return e.frame(t,oe),n.position.set(oe.x+oe.rx*i,e.baseY(t)+s,oe.z+oe.rz*i),n.rotation.set(0,0,0),n.rotation.order="YXZ",n.rotation.y=-oe.th,r&&(n.rotation.x=-Math.atan(e.G[e.idx(t)])),n}function Ox(n){let t=[];for(let i=0;i<n.n;i+=16)t.push(i);return function(s,r){let a=1e18,o=0;for(let x of t){let m=s-n.X[x],d=r-n.Z[x],b=m*m+d*d;b<a&&(a=b,o=x)}let l=Math.max(0,o-16*2),c=Math.min(n.n-1,o+16*2);for(let x=l;x<=c;x+=2){let m=s-n.X[x],d=r-n.Z[x],b=m*m+d*d;b<a&&(a=b,o=x)}let h=n.TH[o],f=s-n.X[o],p=r-n.Z[o],u=f*Math.cos(h)+p*Math.sin(h),g=f*Math.sin(h)-p*Math.cos(h);return{i:o,d:Math.sqrt(a),lat:u,along:g}}}function Lu(n,e="tarde"){let t=xi(n.route.seed*7+3),i=Iu[e]||Iu.tarde,s=new Os,r=new ot;s.add(r);let a=v=>(r.add(v),v);s.fog=new ba(i.fog,140,1500),s.background=new Ve(i.fog);{let v=new tn(4e3,24,12),A=new Ve(i.top),C=new Ve(i.bot),P=[],I=v.attributes.position;for(let F=0;F<I.count;F++){let N=Fx(I.getY(F)/4e3*2.2,0,1),O=C.clone().lerp(A,Math.pow(N,.7));P.push(O.r,O.g,O.b)}v.setAttribute("color",new st(P,3));let E=new fe(v,new Ns({vertexColors:!0,side:Zt,fog:!1,depthWrite:!1}));E.renderOrder=-10,s.add(E),s.userData.sky=E}let o=new Hs("#fff8ec","#6b5a48",1.25*i.hemi);s.add(o);let l=new Vs(i.sunCol,1.6);l.position.set(...i.sun).multiplyScalar(100),s.add(l),s.userData.lights={hemi:o,sun:l,hemiBase:o.intensity,sunBase:l.intensity};let c=n.n,h=c-1,f=new Re(n.X[h]-n.X[0],n.Z[h]-n.Z[0]).normalize(),p={x:n.X[h],z:n.Z[h],y:n.Y[h]},u=p.y-4,g=Ox(n);function x(v,A,C){C=C||g(v,A);let P=C.i,I=n.secs[n.SEC[P]],E=n.HW[P],F=n.Y[P],N=Math.abs(C.lat)-E,O=Math.sin(v*.045)*Math.cos(A*.05)*2.2+Math.sin(v*.013+A*.017)*5,G=F-.35;if(I.type==="peralte"&&(G=F-2.6),I.type==="rampa"&&(G=I.surf==="madera"?F-3.5:F-.35),(I.type==="escalera"||I.type==="malla")&&(G=F-.9),I.type==="tunel"&&(G=F-.35),N<.6)return G;let B=I.type==="meta"?.06:I.type==="rampa"?.12:1,V=(C.lat<0?.36:.2)*(n.route.hill||1),Z=(I.type==="peralte"?F-2.6-Math.min(N,4)*.1+Math.max(0,N-4)*.5*V:F-.35)+Math.min(N-.6,60)*V*B*(I.type==="peralte"?.3:1)+Math.max(0,N-60)*.12+O*Pu((N-4)/30),X=(v-p.x)*f.x+(A-p.z)*f.y;return X>10&&C.d>22&&(Z=Z+(u-6-Z)*Pu((X-10)/60)),Z}s.userData.terrainH=x;let m=1e9,d=-1e9,b=1e9,w=-1e9;for(let v=0;v<c;v+=4)m=Math.min(m,n.X[v]),d=Math.max(d,n.X[v]),b=Math.min(b,n.Z[v]),w=Math.max(w,n.Z[v]);let S=340;m-=S,d+=S,b-=S,w+=S;{let A=Math.ceil((d-m)/6)+1,C=Math.ceil((w-b)/6)+1,P=new Float32Array(A*C*3),I=new Float32Array(A*C*3),E=[],F=new Ve("#9c8f5e"),N=new Ve("#5f7a3f"),O=new Ve("#7d5f43"),G=new Ve("#9b9183");for(let V=0;V<C;V++)for(let Z=0;Z<A;Z++){let X=m+Z*6,ne=b+V*6,ce=g(X,ne),he=x(X,ne,ce),we=V*A+Z;P[we*3]=X,P[we*3+1]=he,P[we*3+2]=ne;let Ce=Math.sin(X*.21+ne*.13)*.5+.5,Be=Math.abs(ce.lat)-n.HW[ce.i];kn.copy(F).lerp(N,.35+Ce*.5).lerp(O,Be<6?.6:.1).lerp(G,he<u+1?.8:0),I[we*3]=kn.r,I[we*3+1]=kn.g,I[we*3+2]=kn.b}for(let V=0;V<C-1;V++)for(let Z=0;Z<A-1;Z++){let X=V*A+Z,ne=X+1,ce=X+A,he=ce+1;E.push(X,ce,ne,ne,ce,he)}let B=new Dt;B.setAttribute("position",new wt(P,3)),B.setAttribute("color",new wt(I,3)),B.setIndex(E),B.computeVertexNormals(),a(new fe(B,Te({vertexColors:!0})))}{let v=Ke.agua();v.repeat.set(220,220);let A=new fe(new mt(9e3,9e3),Te({map:v,color:"#7fb0bd"}));A.rotation.x=-Math.PI/2,A.position.set(p.x,u,p.z),a(A);let C=Math.atan2(f.x,-f.y),P=[Te({color:"#c94a2e"}),Te({color:"#2b3e4f"}),Te({color:"#efe6d2"}),Te({color:"#d9a21b"})];for(let E=0;E<9;E++){let F=260+t()*700,N=C+(t()-.5)*1.4,O=new ot,G=30+t()*60,B=new fe(new Je(G,7,G*.18),P[E%2]);B.position.y=2,O.add(B);let V=new fe(new Je(G*.18,9,G*.15),P[2]);V.position.set(-G*.35,9,0),O.add(V);for(let Z=0;Z<4;Z++){let X=new fe(new Je(G*.12,4,G*.15),P[(Z+E)%4]);X.position.set(-G*.1+Z*G*.13,7.5,0),O.add(X)}O.position.set(p.x+Math.sin(N)*F,u,p.z-Math.cos(N)*F),O.rotation.y=t()*3,a(O)}for(let E=0;E<4;E++){let F=new ot,N=Te({color:E%2?"#d9a21b":"#b5432a"}),O=new fe(new Je(1.5,40,1.5),N);O.position.set(-6,20,0),F.add(O);let G=O.clone();G.position.x=6,F.add(G);let B=new fe(new Je(2,2,55),N);B.position.set(0,40,14),F.add(B);let V=C+(E-1.5)*.18,Z=150+E*18;F.position.set(p.x+Math.sin(V)*Z,u,p.z-Math.cos(V)*Z),F.rotation.y=-V,a(F)}let I=Te({color:"#8a96a0",flatShading:!0});for(let E=0;E<9;E++){let F=C+(E-4)*.28,N=1500+t()*300,O=new fe(new ks(260+t()*200,120+t()*120,7),I);O.position.set(p.x+Math.sin(F)*N,u+30,p.z-Math.cos(F)*N),a(O)}}let D={cemento:Te({map:Ke.cemento()}),adoquin:Te({map:Ke.adoquin()}),tierra:Te({map:Ke.tierra()}),madera:Te({map:Ke.madera()}),piedra:Te({map:Ke.piedra(),side:at}),malla:Te({map:Ke.malla(),alphaTest:.5,side:at,color:"#5a5d60"}),mosaico:Te({map:Ke.mosaico()}),black:Te({color:"#1d1d1f"}),azul:Te({color:Xs.azul}),skirt:Te({map:Ke.madera(),side:at,color:"#b48a5c"})},L=new Map,U=(v,A)=>{L.has(v)||L.set(v,[]),L.get(v).push(A)};for(let v of n.secs){let{s0:A,s1:C,hw:P}=v,I=(O,G)=>n.baseY(O)+n.offset(O,G,v)+.01,E=O=>n.hwAt(O),F=O=>-E(O),N=O=>E(O);switch(v.type){case"escalera":break;case"malla":U(D.malla,jn(n,A,C,[F,N],(O,G)=>n.baseY(O)+.02,{step:1,uA:.5,vL:.5}));break;case"peralte":{let O=[0,1,2,3,4,5,6].map(B=>V=>-E(V)+2*E(V)*B/6);U(D.madera,jn(n,A,C,O,I,{step:.7,uA:.25,vL:.25}));let G=-Math.sign(v.turn);U(D.skirt,rs(n,A,C,G*P,B=>n.baseY(B)-2.6,B=>I(B,G*P)+.35,{repeat:.25})),U(D.skirt,rs(n,A,C,-G*P,B=>n.baseY(B)-2.6,B=>I(B,-G*P),{repeat:.25}));break}case"rampa":{U(D[v.surf]||D.madera,jn(n,A,C+.5,[O=>-E(O)-(v.surf==="madera"?0:1.2),O=>E(O)+(v.surf==="madera"?0:1.2)],I,{step:.5,uA:.25,vL:.25})),v.surf==="madera"&&(U(D.skirt,rs(n,A,C,-P,O=>n.baseY(O)-3.6,O=>n.baseY(O)+.9,{repeat:.25})),U(D.skirt,rs(n,A,C,P,O=>n.baseY(O)-3.6,O=>n.baseY(O)+.9,{repeat:.25})));break}case"salto":{let O=ss,G=v.s0;U(D.cemento,jn(n,A,C,[V=>-E(V)-.6,V=>E(V)+.6],V=>n.baseY(V)+.01,{step:1,uA:.25,vL:.25}));let B=(V,Z,X)=>{U(X,jn(n,V,Z,[F,N],(ne,ce)=>n.baseY(ne)+n.offset(ne,ce,v)+.03,{step:.4,uA:.25,vL:.25}));for(let ne of[-1,1])U(D.skirt,rs(n,V,Z,ne*E(V),ce=>n.baseY(ce),ce=>n.baseY(ce)+n.offset(ce,0,v)+.03,{step:.4,repeat:.25}))};if(B(G+O.k0,G+O.lip,D.madera),v.kind==="caja"){U(D.madera,jn(n,G+O.lip,G+O.o1,[F,N],V=>n.baseY(V)+O.H+.03,{step:1,uA:.25,vL:.25}));for(let V of[-1,1])U(D.mosaico,rs(n,G+O.lip,G+O.o1,V*E(G+O.lip),Z=>n.baseY(Z),Z=>n.baseY(Z)+O.H+.03,{step:1,repeat:.2}))}B(G+O.o1,G+O.l1,D.madera);break}case"atajo":{let O=v.side;U(D.adoquin,jn(n,A,C,[F,0,N],I,{step:1,uA:.25,vL:.25}));break}case"muro":{let O=[-1,-.5,0,.3,.5,.65,.78,.9,1].map(G=>B=>v.side*(G*E(B)+(G===1?.3:0)));v.side<0&&O.reverse(),U(D.cemento,jn(n,A,C+.5,O,I,{step:1,uA:.25,vL:.25})),U(D.madera,jn(n,A+6,C-4,[.55,.7,.82,.92,1].map(G=>B=>v.side*G*E(B)).sort((G,B)=>G(0)-B(0)),(G,B)=>I(G,B)+.015,{step:1,uA:.25,vL:.25}));break}default:{let O=D[v.surf]||D.cemento,G=v.type==="calle"||v.type==="meta"||v.type==="taller"?1.2:.3;U(O,jn(n,A,C+.5,[B=>-E(B)-G,B=>E(B)+G],I,{step:1,uA:.25,vL:.25}))}}}{let v=[],A=[];for(let E of n.secs){if(E.type!=="escalera"&&E.type!=="malla")continue;let F=.34,N=E.type==="malla"?.55:0;for(let O=E.s0+1.5;O<E.s1-.5;O+=F)v.push({s:O,hw:n.hwAt(O),drop:N,sec:E})}let C=new Je(1,1,1),P=new en(C,Te({map:Ke.cemento(),color:"#c9c2b6"}),v.length),I=new en(C,Te({color:"#ffffff"}),v.length);v.forEach((E,F)=>{n.frame(E.s,oe);let N=n.baseY(E.s)-E.drop;Jn.set(0,-oe.th,0,"YXZ"),jt.setFromEuler(Jn),Pt.set(oe.x-oe.fx*.17,N-.6,oe.z-oe.fz*.17),Lt.set(E.hw*2+.2,1.2,.36),It.compose(Pt,jt,Lt),P.setMatrixAt(F,It),Pt.set(oe.x,N+.005,oe.z),Lt.set(E.hw*2+.22,.05,.08),It.compose(Pt,jt,Lt),I.setMatrixAt(F,It),I.setColorAt(F,kn.set(F%2?"#e8c22a":"#2e6fd1"))}),a(P),a(I);for(let E of n.secs){if(E.type!=="escalera"&&E.type!=="malla")continue;let F=E.type==="escalera"?"#2e6fd1":"#202224",N=Te({color:F});for(let O of[-1,1]){let G=[];for(let Z=E.s0;Z<=E.s1;Z+=2){n.frame(Z,oe);let X=O*(n.hwAt(Z)+.05);G.push(new z(oe.x+oe.rx*X,n.baseY(Z)+.95,oe.z+oe.rz*X))}if(G.length<2)continue;a(new fe(new _r(new Bs(G),G.length*2,.045,6),N));let B=[];for(let Z=E.s0;Z<=E.s1;Z+=1.6)B.push(Z);let V=new en(new Vt(.035,.035,1,6),N,B.length);B.forEach((Z,X)=>{n.frame(Z,oe);let ne=O*(n.hwAt(Z)+.05);Pt.set(oe.x+oe.rx*ne,n.baseY(Z)+.45,oe.z+oe.rz*ne),Lt.set(1,1,1),It.compose(Pt,jt.identity(),Lt),V.setMatrixAt(X,It)}),a(V)}}}{let v=[];for(let P=0;P<za;P++)v.push(Te({map:Ke.mural(P),side:at}));let A=ka.map(P=>Te({map:Ke.fachada(),color:P,side:at})),C=Math.floor(t()*za);for(let P of n.secs){let I=P.type;if(!(I!=="callejon"&&I!=="escalera"&&I!=="muro"))for(let E of[-1,1]){if(I==="muro"&&E!==P.side)continue;let F=I==="muro"?10:8;for(let N=P.s0+(I==="escalera"?3:0);N<P.s1-1;N+=F){let O=Math.min(P.s1,N+F),G=I==="escalera"?.9:.25,B=I==="muro"?6.5:4.5+t()*3.5,V=I!=="escalera"&&(P.mural||I==="muro"||t()<.5),Z=V?v[C++%za]:A[Math.floor(t()*A.length)];U(Z,rs(n,N,O,E*(n.hwAt(N)+G),X=>n.baseY(X)-1.2,X=>n.baseY(X)+B,{step:1,vTop:V?1:B/5,repeat:V?1/(O-N):.2,flip:V&&E>0}))}}}}for(let v of n.secs){if(v.type!=="tunel")continue;let A=v.hw+.7,C=[];for(let G=0;G<=10;G++)C.push(G);let P=G=>Math.PI*G/10,I=[],E=[],F=[],N=Math.ceil(v.len)+1;for(let G=0;G<N;G++){let B=v.s0+v.len*G/(N-1);n.frame(B,oe);let V=n.baseY(B);for(let Z=0;Z<=10;Z++){let X=P(Z),ne=-Math.cos(X)*A,ce=V-.3+Math.sin(X)*(A+.6)+.3;I.push(oe.x+oe.rx*ne,ce,oe.z+oe.rz*ne),E.push(Z/10*3,B*.25)}}for(let G=0;G<N-1;G++)for(let B=0;B<10;B++){let V=G*11+B,Z=V+1,X=V+11,ne=X+1;F.push(V,X,Z,Z,X,ne)}let O=new Dt;O.setAttribute("position",new st(I,3)),O.setAttribute("uv",new st(E,2)),O.setIndex(F),O.computeVertexNormals(),U(D.piedra,O);for(let G of[v.s0,v.s1]){let B=new fe(new wn(A+.4,.7,6,16,Math.PI),Te({map:Ke.piedra()}));zn(B,n,G,0,0,!1),a(B);let V=new fe(new Je(2*A+6,4,2),Te({map:Ke.piedra()}));zn(V,n,G,0,A+2.4,!1),a(V)}}for(let[v,A]of L){let C=zi(A,!1);C&&a(new fe(C,v))}for(let v of n.secs){if(v.type!=="salto"||v.kind==="caja")continue;let A=ss,C=v.s0+(A.o0+A.o1)/2,P=A.o1-A.o0,I=A.H+{camioneta:.15,contenedor:.5,cabina:.6}[v.kind],E=new ot;if(v.kind==="camioneta"){let F=Te({color:"#1b1c1f"}),N=Te({color:"#3d5866"}),O=Te({color:"#0d0d0d"}),G=Te({color:"#9aa0a4"}),B=new fe(new Je(2.2,I-.5,P),F);B.position.y=.5+(I-.5)/2,E.add(B);let V=new fe(new Je(2.1,.9,2.2),N);V.position.set(0,I+.45,-P/2+1.6),E.add(V);let Z=new fe(new Je(2.15,.12,2),F);Z.position.set(0,I+.95,-P/2+1.6),E.add(Z);for(let X of[-P/2+1.3,P/2-1.3])for(let ne of[-1.05,1.05]){let ce=new fe(new Vt(.42,.42,.3,14),O);ce.rotation.z=Math.PI/2,ce.position.set(ne,.42,X),E.add(ce);let he=new fe(new Vt(.2,.2,.32,8),G);he.rotation.z=Math.PI/2,he.position.copy(ce.position),E.add(he)}}else if(v.kind==="contenedor"){let F=Ke.techo().clone();F.needsUpdate=!0,F.repeat.set(6,1);let N=new fe(new Je(2.5,I,P),Te({map:F,color:"#b5432a"}));N.position.y=I/2,E.add(N);let O=new fe(new mt(P*.8,.8),Te({map:Ke.sign("PUERTO DE VALPARA\xCDSO","#b5432a","#efe6d2"),side:at}));O.rotation.y=Math.PI/2,O.position.set(1.26,I*.6,0),E.add(O);let G=O.clone();G.position.x=-1.26,E.add(G)}else if(v.kind==="cabina"){let F=new fe(new Je(2.4,I,P),Te({color:"#b5432a"}));F.position.y=I/2,E.add(F);let N=Te({map:Ke.fachada(),color:"#e3d9c4"});for(let V of[-1.21,1.21]){let Z=new fe(new mt(P*.9,I*.5),N);Z.rotation.y=V>0?Math.PI/2:-Math.PI/2,Z.position.set(V,I*.6,0),E.add(Z)}let O=new fe(new mt(3.4,.85),Te({map:Ke.sign("EN REPARACI\xD3N","#d9a21b","#151515"),side:at}));O.position.set(0,I+.6,-P/2),E.add(O);let G=new fe(new Je(.1,.6,.1),D.black);G.position.set(0,I+.15,-P/2),E.add(G);let B=new fe(new Je(.25,.25,40),D.black);B.position.set(-6,12,0),B.rotation.x=0,E.add(B)}if(zn(E,n,C,0,0,!0),a(E),v.kind==="cabina"){n.frame(C,oe);let F=new ot;for(let O of[-.8,.8]){let G=new fe(new Je(.22,.22,60),D.black);G.position.x=O,F.add(G)}let N=n.baseY(C);F.position.set(oe.x+oe.rx*-12,N+14,oe.z+oe.rz*-12),F.rotation.order="YXZ",F.rotation.y=-oe.th+Math.PI/2,F.rotation.x=.5,a(F)}}{let v=[],A=[];for(let V of n.secs){let Z=V.type;if(!(Z==="rampa"&&V.surf!=="madera"||Z==="calle"||Z==="salto"||Z==="meta"||Z==="atajo"||Z==="taller"||Z==="tierra"&&V.idx<3||Z==="peralte"))continue;let ne=Z==="meta"?1.6:Z==="salto"?1.3:.75;for(let ce of[-1,1])if(!(Z==="peralte"&&ce!==-Math.sign(V.turn)))for(let he=V.s0+1;he<V.s1;he+=2.5){let we=n.hwAt(he)+(Z==="calle"||Z==="meta"||Z==="taller"||Z==="rampa"?1.25:.35);v.push({s:he,u:ce*we,sd:ce,sec:V});for(let Ce=0;Ce<2.5*ne;Ce++)t()<.8&&A.push({s:he+t()*2.5,u:ce*(we+.6+t()*1.8),sec:V})}}let C=new en(new mt(2.5,1.1),Te({map:Ke.valla(),alphaTest:.5,side:at,color:"#d0d4d6"}),v.length);v.forEach((V,Z)=>{n.frame(V.s+1.25,oe);let X=V.sec.type==="peralte"?n.baseY(V.s)+n.offset(V.s,V.u-V.sd*.35,V.sec):(V.sec.type==="salto",n.baseY(V.s));Pt.set(oe.x+oe.rx*V.u,X+.55,oe.z+oe.rz*V.u),Jn.set(0,-oe.th+Math.PI/2,0,"YXZ"),jt.setFromEuler(Jn),Lt.set(1,1,1),It.compose(Pt,jt,Lt),C.setMatrixAt(Z,It)}),a(C);let P=Bx(),I=Math.min(A.length,2200);s.userData.uTime=s.userData.uTime||{value:0};let E=(V={})=>{let Z=Te(Object.assign({color:"#ffffff"},V));return Z.onBeforeCompile=X=>{X.uniforms.uTime=s.userData.uTime;let ne=`uniform float uTime;
attribute float aArm;
`,ce=`
          float hId = fract(sin(float(gl_InstanceID) * 12.9898) * 43758.5453);
          float ph = float(gl_InstanceID) * 1.37;
          float ang = 0.1 + 0.05 * sin(uTime * 2.0 + ph);
          if (hId > 0.3) ang = (hId > 0.68 && aArm < 0.0) ? 0.25 : 2.3 + 0.5 * sin(uTime * (6.0 + hId * 3.0) + ph);
          if (hId > 0.88) ang = (aArm > 0.0) ? 1.4 + 0.25 * sin(uTime * 9.0 + ph) : 0.3;
          float th = aArm * ang;
          float cs = cos(th), sn = sin(th);
          vec2 pv = vec2(0.2 * aArm, 1.36);
          float jump = abs(sin(uTime * 5.0 + ph)) * (hId > 0.3 ? 0.14 : 0.03);`;X.vertexShader=ne+X.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          {`+ce+`
            if (aArm != 0.0) objectNormal.xy = vec2(cs * objectNormal.x - sn * objectNormal.y, sn * objectNormal.x + cs * objectNormal.y);
          }`).replace("#include <begin_vertex>",`#include <begin_vertex>
          {`+ce+`
            if (aArm != 0.0) { vec2 q = transformed.xy - pv; transformed.xy = pv + vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y); }
            transformed.y += jump;
          }`)},Z},F=["clothes","legs","skin","hair"].map(V=>{let Z=new en(P[V],E(),I);return Z.frustumCulled=!1,Z}),N=["#b5432a","#d9a21b","#1f5c6b","#8fcfb5","#e58fa6","#e0752d","#efe6d2","#2e6fd1","#151515","#6f9a4a","#ffffff","#7a2f5a","#c94040"],O=["#2b3a55","#1d1f24","#3d4f6e","#5a4a3a","#6b6b6b","#24324a","#8a7a5a"],G=["#e0b48f","#c99a76","#a87855","#7d5638","#f0c9a5","#b98a66"],B=["#1a1410","#2b1d14","#3d2a1c","#6b4a2a","#9a7b4f","#bdb6ad","#1a1410","#b5432a","#d9a21b","#1f5c6b"];for(let V=0;V<I;V++){let Z=A[V];n.frame(Z.s,oe);let X=Z.sec.type==="peralte"?n.baseY(Z.s)+.6*n.hwAt(Z.s)+.4:n.baseY(Z.s)+.1;Pt.set(oe.x+oe.rx*Z.u,X,oe.z+oe.rz*Z.u),Jn.set(0,-oe.th+(Z.u>0?-Math.PI/2:Math.PI/2)+(t()-.5)*.9,0,"YXZ"),jt.setFromEuler(Jn);let ne=t()<.12,ce=ne?.62+t()*.12:.9+t()*.2,he=ce*(.92+t()*.18);Lt.set(he,ce,he),It.compose(Pt,jt,Lt),F.forEach(we=>we.setMatrixAt(V,It)),F[0].setColorAt(V,kn.set(N[Math.floor(t()*N.length)])),F[1].setColorAt(V,kn.set(O[Math.floor(t()*O.length)])),F[2].setColorAt(V,kn.set(G[Math.floor(t()*G.length)])),F[3].setColorAt(V,kn.set(B[Math.floor(t()*B.length)]))}F.forEach(V=>a(V)),s.userData.crowdS=A.map(V=>V.s)}{let v=[],A=(B,V,Z)=>{let X=g(B,V);return X.d>n.HW[X.i]+Z},C=(B,V,Z,X,ne,ce,he)=>{let we=Math.hypot(Z,X)/2;if(!A(B,V,we+he))return!1;let Ce=g(B,V),Be=x(B,V,Ce);return Be<u+1.5?!1:(v.push({x:B,z:V,y:Be-1.2,w:Z,d:X,h:ne+1.2,rot:ce,c:ka[Math.floor(t()*ka.length)]}),!0)};for(let B=0;B<n.n;B+=9){let V=n.secs[n.SEC[B]];if(!(V.type==="rampa"&&B*.5<20))for(let Z of[-1,1]){let X=V.type==="tunel"?2.2:V.type==="meta"?7:V.type==="calle"||V.type==="taller"?4.2:V.type==="callejon"||V.type==="escalera"||V.type==="muro"?1.1:2.6;for(let ne=0;ne<3;ne++){let ce=4+t()*4,he=4+t()*3.5,we=3.5+t()*5+ne*1.5,Ce=Z*(n.HW[B]+X+he/2),Be=n.TH[B],dt=n.X[B]+Math.cos(Be)*Ce+Math.sin(Be)*(t()-.5)*2,je=n.Z[B]+Math.sin(Be)*Ce-Math.cos(Be)*(t()-.5)*2;C(dt,je,ce,he,we,-Be+(t()-.5)*.15,.5),X+=he+.6+t()*2.5}}}let P=Math.atan2(f.x,-f.y),I=[];for(let B=m+20;B<d-20;B+=12)for(let V=b+20;V<w-20;V+=12)I.push([B+(t()-.5)*8,V+(t()-.5)*8]);for(let B=I.length-1;B>0;B--){let V=Math.floor(t()*(B+1)),Z=I[B];I[B]=I[V],I[V]=Z}for(let[B,V]of I){if(v.length>5400)break;C(B,V,4+t()*3.5,4+t()*3,3+t()*5,-P+(t()-.5)*.6,7)}let E=new Je(1,1,1);E.translate(0,.5,0);let F=new en(E,Te({map:Ke.fachada()}),v.length),N=new Je(1,1,1);N.translate(0,.5,0);let O=new en(N,Te({map:Ke.techo()}),v.length),G=["#8e3b24","#5b5f63","#9aa0a4","#b5432a","#6b4424","#2f4f57"];v.forEach((B,V)=>{Pt.set(B.x,B.y,B.z),Jn.set(0,B.rot,0),jt.setFromEuler(Jn),Lt.set(B.w,B.h,B.d),It.compose(Pt,jt,Lt),F.setMatrixAt(V,It),F.setColorAt(V,kn.set(B.c)),Pt.set(B.x,B.y+B.h,B.z),Lt.set(B.w+.4,.25,B.d+.4),It.compose(Pt,jt,Lt),O.setMatrixAt(V,It),O.setColorAt(V,kn.set(G[V%G.length]))}),a(F),a(O),s.userData.houseCount=v.length}{let v=[],A=[];for(let E of n.secs){if(!["calle","callejon","escalera","tierra","muro","atajo","malla","taller"].includes(E.type))continue;let F=t()<.5?-1:1;for(let N=E.s0+5;N<E.s1;N+=18+t()*10){n.frame(N,oe);let O=F*(n.hwAt(N)+(E.type==="calle"?1:.5)),G=oe.x+oe.rx*O,B=oe.z+oe.rz*O,V=n.baseY(N);v.push({x:G,y:V,z:B,h:7.5+t()*1.5,sd:F,s:N}),F=t()<.6?-F:F}}let C=(E,F,N)=>{let G=E.x,B=E.y,V=E.z;for(let Z=1;Z<=10;Z++){let X=Z/10,ne=E.x+(F.x-E.x)*X,ce=E.z+(F.z-E.z)*X,he=E.y+(F.y-E.y)*X-N*4*X*(1-X);A.push(G,B,V,ne,he,ce),G=ne,B=he,V=ce}};for(let E=0;E<v.length;E++){let F=v[E];for(let N=0;N<3;N++){let O={x:F.x,y:F.y+F.h-N*.35,z:F.z};if(E+1<v.length&&Math.abs(v[E+1].s-F.s)<40){let B=v[E+1];C(O,{x:B.x,y:B.y+B.h-N*.35,z:B.z},.6+N*.3)}n.frame(F.s+3+N*3,oe);let G=-F.sd*(n.hwAt(F.s)+4+t()*3);C(O,{x:oe.x+oe.rx*G,y:n.baseY(F.s)+5.5+t()*2,z:oe.z+oe.rz*G},.8+t()*.8)}}let P=new en(new Vt(.11,.14,1,6),Te({color:"#5a4a3a"}),v.length);v.forEach((E,F)=>{Pt.set(E.x,E.y+E.h/2,E.z),Lt.set(1,E.h,1),It.compose(Pt,jt.identity(),Lt),P.setMatrixAt(F,It)}),a(P);let I=new Dt;I.setAttribute("position",new st(A,3)),a(new wa(I,new gr({color:"#1a1a1a"})))}for(let v of n.cables){n.frame(v.s,oe);let A=n.ground(v.s,0),C=n.hwAt(v.s)+1.2,P=[];for(let I=0;I<=16;I++){let E=I/16,F=-C+2*C*E;P.push(new z(oe.x+oe.rx*F,A+v.hc+1.4-1.4*Math.sin(Math.PI*E),oe.z+oe.rz*F))}if(a(new fe(new _r(new Bs(P),24,v.kind==="cable"?.03:.02,4),Te({color:v.kind==="cable"?"#111":"#ddd"}))),v.kind==="cable"){let I=new fe(new mt(1.4,.35),Te({map:Ke.sign("\xA1NO TOCAR!","#e0752d","#151515",256,64),side:at}));zn(I,n,v.s,0,v.hc-.2+(n.ground(v.s,0)-n.baseY(v.s)),!1),a(I)}else{let I=["#e58fa6","#efe6d2","#2e6fd1","#d9a21b","#8fcfb5","#b5432a"];for(let E=1;E<15;E+=1.5){let F=P[Math.round(E)],N=new fe(new mt(.5+t()*.3,.6+t()*.4),Te({color:I[Math.floor(t()*I.length)],side:at}));N.position.copy(F),N.position.y-=.35,N.rotation.y=-oe.th,a(N)}}}let H={caja:Te({map:Ke.madera(),color:"#c49a6c"}),barril:[Te({color:"#b5432a"}),Te({color:"#1f5c6b"}),Te({color:"#5b5f63"})],cono:Te({color:"#e0752d"}),conoB:Te({color:"#f4f1ea"}),perro:Te({color:"#8a6a48"}),perroO:Te({color:"#3b2a1c"})};for(let v of n.obstacles){let A;if(v.kind==="caja")A=new fe(new Je(v.hw*2,v.h,v.hl*2),H.caja),A.geometry.translate(0,v.h/2,0);else if(v.kind==="barril")A=new fe(new Vt(v.hw,v.hw,v.h,12),H.barril[Math.floor(t()*3)]),A.geometry.translate(0,v.h/2,0);else if(v.kind==="cono"){A=new ot;let C=new fe(new ks(.2,.6,10),H.cono);C.position.y=.3,A.add(C);let P=new fe(new Vt(.125,.15,.1,10),H.conoB);P.position.y=.3,A.add(P);let I=new fe(new Je(.42,.04,.42),H.cono);I.position.y=.02,A.add(I)}else if(v.kind==="perro"){A=new ot;let C=new fe(new Je(.3,.3,.75),H.perro);C.position.y=.45,A.add(C);let P=new fe(new Je(.24,.24,.28),H.perro);P.position.set(0,.68,-.45),A.add(P);let I=new fe(new Je(.26,.08,.08),H.perroO);I.position.set(0,.8,-.42),A.add(I);for(let[F,N]of[[-.1,-.28],[.1,-.28],[-.1,.28],[.1,.28]]){let O=new fe(new Je(.07,.32,.07),H.perroO);O.position.set(F,.16,N),A.add(O)}let E=new fe(new Je(.05,.05,.3),H.perro);E.position.set(0,.6,.48),E.rotation.x=-.6,A.add(E)}v.mesh=A,a(A),Ha(n,v,0)}{let v=new Vt(.2,.2,.08,6);v.rotateX(Math.PI/2);let A=new en(v,new ki({color:"#e2c66a",emissive:"#3a2a00"}),n.nuts.length);A.frustumCulled=!1,a(A),s.userData.nutMesh=A,n.nuts.forEach(C=>{n.frame(C.s,oe),C.x=oe.x+oe.rx*C.u,C.z=oe.z+oe.rz*C.u,C.y=n.ground(C.s,C.u)+C.h,C.th=oe.th})}let _=(v,A,C,P)=>{let I=n.hwAt(v)+1.2,E=new ot,F=Te({color:C}),N=Te({color:"#151515"}),O=new fe(new wn(I,.7,10,28,Math.PI),F);O.position.y=0,E.add(O);let G=new fe(new mt(I*1.5,I*.38),Te({map:Ke.sign(A,C,"#151515",1024,256),side:at}));G.position.set(0,I+.1,.75),E.add(G);let B=G.clone();if(B.position.z=-.75,B.rotation.y=Math.PI,E.add(B),P){let V=new fe(new mt(I*1.2,I*.16),Te({map:Ke.sign(P,"#efe6d2","#151515",1024,128),side:at}));V.position.set(0,I-.9,.76),E.add(V)}return zn(E,n,v,0,0,!1),a(E),E};_(9,"CERRO ABAJO","#d9a21b",n.route.name.split("\u2192")[0].trim().toUpperCase());let y=n.secs[n.secs.length-1];_(n.finishS,"META","#b5432a",(y.place||"").toUpperCase());{let v=document.createElement("canvas");v.width=128,v.height=16;let A=v.getContext("2d");for(let P=0;P<16;P++)for(let I=0;I<2;I++)A.fillStyle=(P+I)%2?"#111":"#f4f1ea",A.fillRect(P*8,I*8,8,8);let C=new Zn(v);C.colorSpace=Rt;for(let P of[7.2,n.finishS]){let I=new fe(new mt(n.hwAt(P)*2,.6),Te({map:C}));zn(I,n,P,0,.04,!1),I.rotation.x=-Math.PI/2,I.rotation.order="YXZ",a(I)}}{let v=Ke.banderines(),A=Te({map:v,alphaTest:.5,side:at}),C=[];for(let P=y.s0+8;P<y.s1;P+=9)C.push(P);C.push(3,14);for(let P of C){let I=n.hwAt(P)+2,E=new fe(new mt(I*2,.5),A);E.material.map.repeat.set(I*2/4,1),zn(E,n,P,0,5.6,!1),a(E)}}for(let v of n.secs){if(!v.place||["rampa","meta","salto"].includes(v.type))continue;let A=v.s0+4,C=n.hwAt(A)+.8,P=v.place.split("\xB7")[0].trim().toUpperCase(),I=new fe(new mt(Math.min(C*1.6,6),.9),Te({map:Ke.sign(P,"#efe6d2","#1f5c6b",1024,160),side:at}));if(zn(I,n,A,0,(v.type==="tunel"?4.6:5)+(v.type==="escalera"||v.type==="malla"?.5:0),!1),a(I),v.type!=="tunel")for(let E of[-1,1]){let F=new fe(new Vt(.06,.06,5.6,6),D.black);zn(F,n,A,E*C,2.8,!1),a(F)}}for(let v of n.secs){if(v.type!=="taller")continue;let A=v.s0+v.len/2,C=-1,P=n.hwAt(A)+2.6,I=new ot,E=document.createElement("canvas");E.width=64,E.height=8;let F=E.getContext("2d");for(let Z=0;Z<8;Z++)F.fillStyle=Z%2?"#efe6d2":"#1f5c6b",F.fillRect(Z*8,0,8,8);let N=new Zn(E);N.colorSpace=Rt;let O=new fe(new ks(4,1.6,4,1,!0),Te({map:N,side:at}));O.rotation.y=Math.PI/4,O.position.y=3.4,I.add(O);for(let[Z,X]of[[-2.6,-2.6],[2.6,-2.6],[-2.6,2.6],[2.6,2.6]]){let ne=new fe(new Vt(.06,.06,2.6,6),D.black);ne.position.set(Z,1.3,X),I.add(ne)}let G=new fe(new Je(3,.9,1),Te({map:Ke.madera()}));G.position.set(0,.45,1.6),I.add(G);let B=new fe(new wn(.4,.1,6,16),D.black);B.position.set(1.4,1.1,1.6),I.add(B);let V=new fe(new mt(4.8,.9),Te({map:Ke.sign((v.place||"TALLER").toUpperCase(),"#d9a21b","#151515",1024,192),side:at}));V.position.set(0,2.75,-2.7),I.add(V),zn(I,n,A,C*P,0,!1),I.rotation.y+=Math.PI/2,a(I),v.tallerS=A}n.route.ascensores.forEach((v,A)=>{let C=n.total*(.2+.28*A)+t()*20,P=A%2?1:-1;n.frame(C,oe);let I=n.baseY(C),E=new ot,F=Te({color:A%2?"#1f5c6b":"#b5432a"}),N=D.black;for(let Z of[-.7,.7]){let X=new fe(new Je(.2,.2,46),N);X.position.set(Z,0,0),E.add(X)}let O=new fe(new Je(2,2.2,3),F);O.position.set(0,1.4,-4),E.add(O);let G=new fe(new mt(2.6,.9),Te({map:Ke.fachada(),color:"#ddd"}));G.position.set(1.01,1.7,-4),G.rotation.y=Math.PI/2,E.add(G);let B=new fe(new mt(5,.8),Te({map:Ke.sign(v.toUpperCase(),"#efe6d2","#151515",1024,160),side:at}));B.position.set(0,3.2,21),B.rotation.x=.6,E.add(B);let V=P*(n.hwAt(C)+24);E.position.set(oe.x+oe.rx*V,0,oe.z+oe.rz*V),E.position.y=x(E.position.x,E.position.z)+12,E.rotation.order="YXZ",E.rotation.y=-oe.th+(P>0?-Math.PI/2:Math.PI/2),E.rotation.x=.52,a(E)});{let v=[];if(n.secs[0].surf==="madera")for(let C=0;C<n.secs[0].len;C+=3)for(let P of[-1,1])v.push([C,P*(n.hwAt(C)-.2)]);let A=new en(new Je(.25,1,.25),Te({color:"#6b4424"}),v.length);v.forEach(([C,P],I)=>{n.frame(C,oe);let E=n.baseY(C),F=E-4.5;Pt.set(oe.x+oe.rx*P,(E+F)/2,oe.z+oe.rz*P),Lt.set(1,E-F,1),It.compose(Pt,jt.identity(),Lt),A.setMatrixAt(I,It)}),a(A)}for(let v of n.secs){if(v.type!=="peralte")continue;let A=[];for(let I=v.s0;I<v.s1;I+=2.5)A.push(I);let C=-Math.sign(v.turn),P=new en(new Je(.2,1,.2),Te({color:"#6b4424"}),A.length);A.forEach((I,E)=>{n.frame(I,oe);let F=C*(n.hwAt(I)+.15),N=n.ground(I,C*n.hwAt(I))+.9,O=n.baseY(I)-2.6;Pt.set(oe.x+oe.rx*F,(N+O)/2,oe.z+oe.rz*F),Lt.set(1,N-O,1),It.compose(Pt,jt.identity(),Lt),P.setMatrixAt(E,It)}),a(P)}for(let v of n.secs){if(v.type!=="atajo")continue;let A=[];for(let I=v.s0+8;I<v.s1-8;I+=2.5)A.push(I);let C=new en(new mt(2.5,1),Te({map:Ke.valla(),alphaTest:.5,side:at,color:"#d9a21b"}),A.length);A.forEach((I,E)=>{n.frame(I+1.25,oe),Pt.set(oe.x,n.baseY(I)+.5,oe.z),Jn.set(0,-oe.th+Math.PI/2,0,"YXZ"),jt.setFromEuler(Jn),Lt.set(1,1,1),It.compose(Pt,jt,Lt),C.setMatrixAt(E,It)}),a(C);let P=new fe(new mt(2.6,.9),Te({map:Ke.sign(v.side>0?"ATAJO \u2192":"\u2190 ATAJO","#e0752d","#151515",512,160),side:at}));zn(P,n,v.s0+6,0,1.8,!1),a(P),v.dividerA=v.s0+8,v.dividerB=v.s1-8}return s.userData.bay=f,s.userData.seaY=u,s}function Ha(n,e,t){let i=e.u;e.kind==="perro"&&!e.hit&&(i=e.u0+Math.sin(t*1.3+e.ph)*(n.hwAt(e.s)-.8),e.u=i),n.frame(e.s,oe);let s=e.mesh;s&&(e.fly||(s.position.set(oe.x+oe.rx*i,n.ground(e.s,i),oe.z+oe.rz*i),s.rotation.set(0,-oe.th+(e.kind==="perro"?Math.cos(t*1.3+e.ph)>0?Math.PI/2:-Math.PI/2:0),0)))}function Bx(){let n=(l,c)=>{l=l.index?l.toNonIndexed():l;let h=l.attributes.position.count;return l.setAttribute("aArm",new wt(new Float32Array(h).fill(c),1)),l},e=(l,c,h,f,p=6)=>{let u=new z(...l),g=new z(...c),x=g.clone().sub(u),m=x.length(),d=new Vt(f,h,m,p,1,!1),b=new gn().setFromUnitVectors(new z(0,1,0),x.normalize());return d.applyQuaternion(b),d.translate((u.x+g.x)/2,(u.y+g.y)/2,(u.z+g.z)/2),d},t=(l,c,h,f,p=1,u=1,g=1,x=8,m=6,d=0,b=Math.PI)=>{let w=new tn(l,x,m,0,Math.PI*2,d,b);return w.scale(p,u,g),w.translate(c,h,f),w},i=[],s=[],r=[],a=[];for(let l of[-.09,.09]){s.push(n(e([l,.06,.02],[l*1.1,.92,0],.06,.085,5),0));let c=new Je(.1,.07,.22);c.translate(l,.035,.05),s.push(n(c,0))}let o=new Vt(.21,.16,.6,7,1);o.scale(1,1,.7),o.translate(0,1.17,0),i.push(n(o,0));for(let l of[-1,1]){let c=.2*l;i.push(n(e([c,1.42,0],[c*1.12,1.12,0],.055,.065,5),l)),r.push(n(e([c*1.12,1.12,0],[c*1.15,.8,.03],.04,.05,5),l))}return r.push(n(e([0,1.46,0],[0,1.56,0],.05,.05,5),0)),r.push(n(t(.11,0,1.66,0,.92,1.12,1,7,5),0)),a.push(n(t(.118,0,1.69,-.015,.95,1.05,1.03,7,3,0,Math.PI*.55),0)),{clothes:zi(i),legs:zi(s),skin:zi(r),hair:zi(a)}}var as=(n,e,t)=>n+(e-n)*t,rt=(n,e={})=>new ki(Object.assign({color:n},e));function Hn(n,e,t,i,s=8){return new fe(new Vt(n,e,t,s),i)}function Gt(n,e,t,i){return new fe(new Je(n,e,t),i)}function Rn(n,e,t,i){let s=new z(...n),r=new z(...e),a=r.clone().sub(s),o=a.length(),l=Hn(t,t*.9,o,i,7);return l.position.copy(s).add(r).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new z(0,1,0),a.normalize()),l}var An=(n,e,t,i,s=8)=>{let r=new z(...n),a=new z(...e),o=a.clone().sub(r),l=Math.max(.001,o.length()),c=new fe(new Ia(t,l,3,s),i);return c.position.copy(r).add(a).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new z(0,1,0),o.normalize()),c};function Du(n,e){let t=document.createElement("canvas");t.width=128,t.height=128;let i=t.getContext("2d");i.fillStyle=e,i.fillRect(0,0,128,128),i.fillStyle="rgba(0,0,0,.18)",i.fillRect(0,96,128,32),i.fillStyle="#efe6d2",i.beginPath(),i.arc(64,54,36,0,Math.PI*2),i.fill(),i.fillStyle="#151515",i.font='bold 46px "Arial Black", Impact, sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(String(n),64,56);let s=new Zn(t);return s.colorSpace=Rt,s}function Uu(n,e,t){let i=new ot,s=rt("#1b1b1d"),r=rt(n),a=new fe(new tn(.105,12,10),e);if(a.scale.set(.9,1.08,1),i.add(a),t){let o=new fe(new tn(.15,14,10),r);o.scale.set(.95,1,1.12),o.position.set(0,.03,.01),i.add(o);let l=new fe(new wn(.1,.03,6,12,Math.PI),r);l.rotation.set(Math.PI/2,0,Math.PI),l.position.set(0,-.07,-.06),i.add(l);let c=Gt(.2,.015,.1,r);c.position.set(0,.11,-.15),c.rotation.x=.25,i.add(c);let h=Gt(.2,.05,.04,rt("#e0752d",{emissive:"#3a1a00"}));h.position.set(0,.01,-.145),i.add(h);let f=new fe(new wn(.148,.012,4,16),s);f.rotation.x=Math.PI/2,f.position.y=.01,f.scale.set(1,1.15,1),i.add(f)}else{let o=new fe(new tn(.135,12,8,0,Math.PI*2,0,Math.PI*.55),r);o.position.y=.02,i.add(o);let l=new fe(new tn(.02,6,4),e);l.position.set(0,-.01,-.1),i.add(l);let c=Gt(.2,.012,.012,s);c.position.set(0,-.08,-.02),i.add(c)}return i}function Va(n,e,t="#efe6d2",i=7){let s=new ot,r=new ot;s.add(r);let a=["#e0b48f","#c99a76","#a87855","#7d5638"],o=rt(e),l=rt("#ffffff",{map:Du(i,e)}),c=rt("#1b1b1d"),h=rt(a[i%a.length]),f=rt("#2a2a2e"),p=rt("#30343a"),u=rt("#3c3f44"),g=rt("#151515"),x={};if(n==="carreton"){let m=rt("#9a6a3c",{map:Ke.madera()}),d=rt("#9aa0a4"),b=Gt(.5,.06,1.25,m);b.position.y=.2,r.add(b);for(let _ of[-.55,.55])for(let y of[-.3,.3]){let v=Hn(.09,.09,.06,d,12);v.rotation.z=Math.PI/2,v.position.set(y,.09,_),r.add(v)}let w=Gt(.66,.05,.06,c);w.position.set(0,.14,-.55),r.add(w);let S=rt("#d8c9a0"),D=new ot;D.position.set(0,.32,.28),r.add(D),x.torso=D;let L=An([0,.02,0],[0,.42,-.1],.15,o,10);L.scale.set(1,1,.75),D.add(L);let U=new fe(new mt(.24,.24),l);U.position.set(0,.26,.075),U.rotation.x=-.25,D.add(U);let H=Uu(t,h,!1);H.position.set(0,.66,-.15),D.add(H);for(let _ of[-1,1]){let y=.1*_;r.add(An([y,.32,.25],[y*1.4,.62,-.12],.075,f)),r.add(An([y*1.4,.62,-.12],[y*1.6,.26,-.5],.06,f));let v=new fe(new tn(.07,8,6),u);v.position.set(y*1.4,.63,-.14),r.add(v);let A=Gt(.1,.08,.22,g);A.position.set(y*1.6,.22,-.56),r.add(A);let C=new ot;C.position.set(.17*_,.38,-.08),D.add(C),x["arm"+_]=C,C.add(An([0,0,0],[.04*_,-.2,-.16],.05,o)),C.add(An([.04*_,-.2,-.16],[.02*_,-.2,-.42],.042,h));let P=new fe(new tn(.05,8,6),p);P.position.set(.02*_,-.2,-.45),C.add(P)}r.add(An([-.15,.48,-.25],[-.3,.16,-.55],.01,S,4)),r.add(An([.15,.48,-.25],[.3,.16,-.55],.01,S,4)),s.userData.pose=_=>{let y=_.grab?1:0;D.rotation.x=as(D.rotation.x,y?.55:-.05-Math.min(_.v,25)*.01,.2),x["arm-1"].rotation.x=as(x["arm-1"].rotation.x,y?.9:0,.2)}}else{let m=rt(e),d=rt("#141414"),b=rt("#9aa0a4"),w=rt("#d9a21b"),S=[];for(let E of[-.56,.56]){let F=new ot;F.position.set(0,.36,E),r.add(F),S.push(F);let N=new fe(new wn(.33,.055,8,22),d);N.rotation.y=Math.PI/2,F.add(N);let O=new fe(new wn(.28,.015,4,22),b);O.rotation.y=Math.PI/2,F.add(O);for(let B=0;B<4;B++){let V=Gt(.008,.56,.008,b);V.rotation.x=B*Math.PI/4,F.add(V)}let G=Hn(.09,.09,.01,b,12);G.rotation.z=Math.PI/2,G.position.x=.05,F.add(G)}r.add(Rn([0,.36,.56],[0,.6,.05],.035,m)),r.add(Rn([0,.6,.05],[0,.86,-.42],.045,m)),r.add(Rn([0,.48,0],[0,.86,-.42],.045,m)),r.add(Rn([0,.6,.05],[0,.78,.12],.03,m));let D=Gt(.1,.04,.24,c);D.position.set(0,.8,.14),r.add(D);let L=Hn(.03,.03,.22,w);L.rotation.x=1.2,L.position.set(0,.62,.15),r.add(L);for(let E of[-.07,.07])r.add(Rn([E,.36,-.56],[E,.98,-.44],.026,w));let U=Hn(.016,.016,.78,c);U.rotation.z=Math.PI/2,U.position.set(0,1.02,-.42),r.add(U);let H=new fe(new mt(.2,.15),rt("#efe6d2",{map:Du(i,"#efe6d2"),side:at}));H.position.set(0,.92,-.52),H.rotation.y=Math.PI,r.add(H);let _=Hn(.07,.07,.02,b,10);_.rotation.z=Math.PI/2,_.position.set(.05,.42,.02),r.add(_);let y=new ot;r.add(y),x.rider=y;let v=new ot;v.position.set(0,.98,.16),y.add(v),x.hips=v;let A=new ot;v.add(A),x.torso=A;let C=An([0,0,0],[0,.34,-.3],.155,o,10);C.scale.set(1.05,1,.78),A.add(C);let P=new fe(new mt(.26,.26),l);P.position.set(0,.26,-.05),P.rotation.x=-.72,A.add(P);let I=Uu(t,h,!0);I.position.set(0,.52,-.42),A.add(I),x.head=I;for(let E of[-1,1]){let F=.1*E,N=new ot;N.position.set(F,0,0),v.add(N),x["leg"+E]=N,N.add(An([0,0,0],[.03*E,-.3,-.2],.075,f)),N.add(An([.03*E,-.3,-.2],[.04*E,-.6,-.06],.06,f));let O=new fe(new tn(.072,8,6),u);O.scale.set(1,1.2,1),O.position.set(.03*E,-.3,-.23),N.add(O);let G=Gt(.1,.08,.24,g);G.position.set(.05*E,-.64,-.08),N.add(G);let B=new ot;B.position.set(.18*E,.3,-.26),A.add(B),x["arm"+E]=B,B.add(An([0,0,0],[.12*E,-.14,-.14],.055,o)),B.add(An([.12*E,-.14,-.14],[.2*E,-.26,-.3],.045,o));let V=new fe(new tn(.05,8,6),p);V.position.set(.2*E,-.27,-.33),B.add(V)}s.userData.wheels=S,s.userData.pose=(E,F)=>{let N=E.grab&&(E.grabT||0)>.8,O=E.grab&&!N,G=Math.min(1,(F||.016)*10);x.hips.rotation.x=as(x.hips.rotation.x,N?.5:0,G);for(let B of[-1,1])x["leg"+B].rotation.x=as(x["leg"+B].rotation.x,N?1.3:0,G),x["arm"+B].rotation.z=as(x["arm"+B].rotation.z,O?B*1.2:0,G),x["arm"+B].rotation.x=as(x["arm"+B].rotation.x,O?-.5:0,G);x.rider.position.y=as(x.rider.position.y,N?.25:E.air?.06:-.02*Math.min(E.v,20)/20,G)}}return s.userData.body=r,kx(s),s}function kx(n){let e=[];n.traverse(t=>{(t.isGroup||t===n)&&e.push(t)});for(let t of e){let i=new Map;for(let s of t.children)s.isMesh&&!s.children.length&&(i.has(s.material)||i.set(s.material,[]),i.get(s.material).push(s));for(let[s,r]of i){if(r.length<2)continue;let a=r.map(l=>{l.updateMatrix();let c=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();c.applyMatrix4(l.matrix);for(let h of Object.keys(c.attributes))["position","normal","uv"].includes(h)||c.deleteAttribute(h);return c}),o=zi(a);o&&(r.forEach(l=>{t.remove(l),l.geometry.dispose()}),t.add(new fe(o,s)))}}}function Nu(n){let e=new ot,t=new ot;e.add(t);let i=rt("#1b1b1d"),s=rt("#30343a"),r=rt("#8e3420"),a=rt("#d9a21b"),o=rt("#141414"),l=rt("#8c9296");if(n==="carreton"){let c=rt("#a77a4a",{map:Ke.madera()}),h=Gt(.52,.05,1.3,c);h.position.set(0,-.86,-.55),e.add(h),t.position.set(0,-.86,-1.12);let f=Gt(.74,.06,.08,c);t.add(f);for(let g of[-.36,.36]){let x=Hn(.085,.085,.07,l,14);x.rotation.z=Math.PI/2,x.position.set(g,-.06,0),t.add(x);let m=Hn(.04,.04,.075,i,10);m.rotation.z=Math.PI/2,m.position.copy(x.position),t.add(m)}for(let g of[-.24,.24]){let x=Gt(.12,.07,.24,rt("#3a3a3e"));x.position.set(g,.06,.05),t.add(x)}e.add(Rn([-.2,-1.2,.1],[-.24,-.82,-1.08],.07,rt("#2a2a2e"))),e.add(Rn([.2,-1.2,.1],[.24,-.82,-1.08],.07,rt("#2a2a2e")));let p=rt("#d8c9a0"),u=[[-.2,-.52,-.5],[.2,-.52,-.5]];u.forEach((g,x)=>{let m=Gt(.1,.08,.12,s);m.position.set(...g),e.add(m),e.add(Rn([g[0]*1.6,-.85,.2],g,.045,r))}),e.userData.rope=[];for(let g of[0,1]){let x=Rn([u[g][0],u[g][1],u[g][2]],[g?.34:-.34,-.82,-1.1],.012,p);e.add(x),e.userData.rope.push(x)}e.userData.hands=u}else{t.position.set(0,-.27,-.52);let c=Hn(.017,.017,.8,i,10);c.rotation.z=Math.PI/2,t.add(c);let h=Gt(.05,.05,.12,i);h.position.set(0,-.02,-.02),t.add(h);for(let d of[-.37,.37]){let b=Hn(.023,.023,.12,rt("#2b2b2b"),10);b.rotation.z=Math.PI/2,b.position.set(d,0,0),t.add(b);let w=new fe(new tn(.05,12,8),s);w.scale.set(1.25,.85,1.1),w.position.set(d,.012,.004),t.add(w);let S=Hn(.04,.045,.05,rt("#d9a21b"),10);S.rotation.x=Math.PI/2,S.position.set(d*1.02,0,.06),t.add(S);let D=Gt(.12,.012,.02,l);D.position.set(d*.72,.01,-.06),D.rotation.y=d>0?.3:-.3,t.add(D);let L=Gt(.03,.03,.05,i);L.position.set(d*.62,0,0),t.add(L)}for(let d of[-.085,.085])t.add(Rn([d,-.06,-.06],[d,-.48,-.36],.024,a)),t.add(Rn([d,-.48,-.36],[d,-.72,-.53],.02,i));let f=Gt(.22,.04,.06,i);f.position.set(0,-.08,-.07),t.add(f);let p=new fe(new wn(.34,.06,8,28),o);p.rotation.y=Math.PI/2,p.position.set(0,-.72,-.53),t.add(p);let u=document.createElement("canvas");u.width=128,u.height=96;let g=u.getContext("2d");g.fillStyle="#efe6d2",g.fillRect(0,0,128,96),g.strokeStyle="#151515",g.lineWidth=8,g.strokeRect(4,4,120,88),g.fillStyle="#151515",g.font='bold 64px "Arial Black", Impact, sans-serif',g.textAlign="center",g.textBaseline="middle",g.fillText("32",64,52);let x=new Zn(u);x.colorSpace=Rt;let m=new fe(new mt(.2,.15),new ki({map:x}));m.position.set(0,-.1,-.1),m.rotation.x=-.25,t.add(m),e.userData.arms=[];for(let d of[-.37,.37]){let b=Rn([d*1.15,-.75,.15],[d*1.02,-.29,-.46],.038,r);e.add(b),e.userData.arms.push(b)}}return e.userData.steer=t,e}var vi=9.81,_t=(n,e,t)=>n<e?e:n>t?t:n,Mi=(n,e,t)=>n+(e-n)*t,_e=n=>document.querySelector(n),bi=n=>[...document.querySelectorAll(n)],Si=n=>{if(!isFinite(n))return"\u2014";let e=Math.floor(n/60),t=n-e*60;return e+":"+(t<10?"0":"")+t.toFixed(2)},_i=n=>n+"\xBA",yn=Math.PI*2,Zu="cuestaAbajoValpo3D.v1",Fu=()=>({rodamientos:0,direccion:0,freno:0,chasis:0,ruedas:0,casco:0}),le={tuercas:0,up:{bici:Fu(),carreton:Fu()},best:{},veh:"bici",city:"valpo",sound:!0,view:"fp",races:0};try{let n=JSON.parse(localStorage.getItem(Zu)||"null");n&&(le=Object.assign(le,n,{up:Object.assign(le.up,n.up||{})}))}catch{}var Mn=()=>{try{localStorage.setItem(Zu,JSON.stringify(le))}catch{}},zx=_e("#game"),_n=new Ma({canvas:zx,antialias:!0,powerPreference:"high-performance"}),Ys=Math.min(window.devicePixelRatio||1,matchMedia("(pointer: coarse)").matches?1.25:1.5);_n.setPixelRatio(Ys);var Sr=0,Xa=60;_n.outputColorSpace=Rt;_n.autoClear=!1;var kt=new $t(72,1,.08,6e3);kt.rotation.order="YXZ";var wr=new Os;wr.add(new Hs("#ffffff","#55483a",1.5));var Ju=new Vs("#ffffff",1.2);Ju.position.set(.3,1,.5);wr.add(Ju);var Tr=new $t(72,1,.01,10);function Pc(){let n=window.innerWidth,e=window.innerHeight;_n.setSize(n,e,!1),kt.aspect=Tr.aspect=n/e,kt.userData.portrait=e>n,kt.updateProjectionMatrix(),Tr.updateProjectionMatrix()}window.addEventListener("resize",Pc);Pc();var ue=null,zt=null,Hx=null,Fe="menu",ju="menu",un=0,$s=0,Ku=1,Ic=!1,Mt=[],ve=null,Vn=null,Vx=null,qa=0,Qu=!1,Ga=0,Ou=0,Hi=0,Ya=0,$a=3,Er=0,Rc=null,We={pitch:0,roll:0,shake:0,fov:72,crash:0,tpPos:new z,tpInit:!1},bt={left:!1,right:!1,brake:!1,jump:!1,trick:!1,jumpPressed:!1},Gn={},yi={};function Gx(n){n&&n.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose())})}var hn=null,Oe=null,In=!1,cn=null,Cn=null,ja=[],Ar=0,os=[],xn=0,ed=()=>hn.seed+":"+hn.diff+":"+le.veh,Js=()=>(Math.floor(Math.random()*1e9)+Date.now()%1e5)%2147483647;function td(n){hn&&n.id===hn.id&&ue||(hn=n,Gx(zt),ue=Eu(n),zt=Lu(ue,n.sky),Hx=n.id,Mt=[],ve=null)}function Wx(n,e,t,i=n){let s=e?null:Su[n-1],r=e?le.up[t]:(()=>{let l=Math.round(s.skill*2);return{rodamientos:l,direccion:l,freno:l,chasis:l,ruedas:l,casco:l}})(),a=[-.6,-3,-1.8,.6,1.8,3],o={i:n,isPlayer:e,veh:t,name:e?"T\xFA":s.name,col:e?"#b5432a":s.col,skill:e?1:s.skill,ups:r,s:i<3?5:2.5,u:a[i]*Math.min(1,(ue.secs[0].hw-.6)/3),y:0,v:0,vy:0,uv:0,slide:0,air:!1,airT:0,spin:0,flip:0,grab:0,grabT:0,score:0,down:0,inv:0,dmg:0,heat:0,bal:1,wall:0,wallT:0,finished:!1,time:1/0,obsIdx:0,cabIdx:0,nutIdx:0,lane:a[i]*.4,laneT:0,steerIn:0,place:n+1,atajo:!1,tallerDone:new Set,stepAcc:0,lastSec:-1,crashes:0};return o.stats=Mr(t,r,0),e||(o.aiV=s.vmax*mi[t].base.vmax/21),o.y=ue.ground(o.s,o.u),(!e||le.view==="tp")&&(o.model=Va(t,o.col,e?"#d9a21b":["#efe6d2","#151515","#e58fa6","#2e6fd1","#d9a21b"][n-1],e?32:[11,23,47,5,68][n-1]),zt.add(o.model)),o}function Xx(n){td(n),ue.obstacles.forEach(s=>{s.hit=!1,s.fly=null,s.mesh&&(s.mesh.visible=!0,s.mesh.rotation.set(0,0,0)),Ha(ue,s,0)}),ue.nuts.forEach(s=>s.taken=!1),Mt.forEach(s=>s.model&&zt.remove(s.model));let e=le.veh;Mt=[];let t=xi((n.seed^625341585)>>>0),i=[0,1,2,3,4,5];for(let s=5;s>0;s--){let r=Math.floor(t()*(s+1));[i[s],i[r]]=[i[r],i[s]]}for(let s=0;s<(In?1:6);s++)Mt.push(Wx(s,s===0,e,In?0:i[s]));Cn&&(zt.remove(Cn),Cn=null),cn=In&&le.ghosts&&le.ghosts[ed()]||null,ja=[],Ar=0,os=[],xn=0,cn&&(Cn=Va(e,"#efe6d2","#efe6d2",0),Cn.traverse(s=>{s.material&&(s.material=s.material.clone(),s.material.transparent=!0,s.material.opacity=.38,s.material.depthWrite=!1)}),zt.add(Cn)),ve=Mt[0],Vn&&wr.remove(Vn),Vn=Nu(e),wr.add(Vn),un=0,$s=3.999,qa=0,Vx=null,$a=4,Rc=null,ve.nuts=0,ve.trickNuts=0,ve.tricks=[],ve.atajoBonus=0,ve.combo=null,We={pitch:0,roll:0,shake:0,fov:72,crash:0,tpPos:new z,tpInit:!1},ld(0)}function Qn(n,e){n.down>0||n.inv>0||(n.down=n.stats.downTime,n.v*=.2,n.air=!1,n.vy=0,n.spin=0,n.flip=0,n.grab=0,n.grabT=0,n.airT=0,n.wall=0,n.uv=0,n.slide=0,n.bal=1,n.y=ue.ground(n.s,n.u),n.crashes++,(n.whys=n.whys||[]).push((e||"?")+"@"+Math.round(n.s)),n.dmg=Math.min(.4,n.dmg+n.stats.dmgPerCrash),n.stats=Mr(n.veh,n.ups,n.dmg),n.isPlayer&&(ze.sfx.crash(),We.crash=.001,Ja(bc[Math.floor(Math.random()*bc.length)],1.8,"fall"),e&&Tt(e+(n.combo&&n.combo.mult>1?" \xB7 se cort\xF3 el combo":""),2.2),n.combo=null))}function qx(n){let e=ue.HW[ue.idx(n.s)],t=Math.max(0,e-.9);Math.abs(n.u)>t&&(n.u=Math.sign(n.u)*t),n.uv=0,n.slide=0,n.lean=0,n.spin=0,n.flip=0,n.wall=0,n.grab=0,n.aiSpin=0,n.air=!1,n.y=ue.ground(n.s,n.u),n.vy=(ue.ground(n.s+.3,n.u)-ue.ground(n.s-.3,n.u))/.6*n.v,n.isPlayer&&(We.roll=0,We.bar=0,We.pitch=0,pt.ok&&(pt.zero=pt.raw),Bt.c=Bt.x,Wt.x0=Wt.lastX!=null?Wt.lastX:Wt.x0,Wt.v=0)}function Zs(n,e,t){if(!n.isPlayer){n.score+=t;return}n.combo&&un-n.combo.t<3.5?n.combo.mult=Math.min(3,n.combo.mult+.5):n.combo={mult:1},n.combo.t=un;let i=Math.round(t*n.combo.mult/10)*10;n.score+=i,n.trickNuts+=Math.max(1,Math.round(i/15)),n.tricks.push(e),Tt(e+"  +"+i+(n.combo.mult>1?"  \xB7 combo x"+n.combo.mult:""),1.8,"trick"),ze.sfx.trick(),a_(n.s)&&ze.sfx.roar(_t(i/600,.45,1.2),1.6+_t(i/800,0,1.4))}var Yx=["","360","720","1080","1440"],$x=[0,150,400,800,1300];function nd(n,e){let t=e?Math.floor(Math.abs(n.spin)/yn+.12):Math.round(Math.abs(n.spin)/yn),i=e?Math.floor(n.flip/yn+.12):Math.round(n.flip/yn),s=[],r=0;return t>=1&&(s.push(Yx[Math.min(4,t)]),r+=$x[Math.min(4,t)]),i>=1&&(s.push(i===1?"Backflip":i===2?"Doble backflip":i+"x backflip"),r+=350*i*(i+1)/2),n.grabT>.3&&(s.push(n.veh==="carreton"?"Agarre de tabla":n.grabT>.8?"Superman":"Sin manos"),r+=Math.round(60+Math.min(n.grabT,2)*180)),s.length>1&&(r*=1.5),{parts:s,pts:r}}function Zx(n,e,t){let i=n.vy-t*n.v;n.lastImpact=[+n.vy.toFixed(2),+t.toFixed(2),+n.v.toFixed(1),+(n.s-ue.secAt(n.s).s0).toFixed(1)];let s=n.stats,r=Math.abs(n.spin)/yn,a=Math.round(r),o=Math.abs(r-a)*yn,l=n.flip/yn,c=Math.abs(l-Math.round(l))*yn;if(n.air=!1,n.y=e,n.vy=t*n.v,n.grab>0){n.grab=0,Qn(n,"\xA1Suelta el agarre antes de aterrizar!");return}if(c>s.landTol+.2){Qn(n,"\xA1Te falt\xF3 vuelta en el mortal!");return}if(o>s.landTol+.1){Qn(n,"\xA1Aterrizaste chueco!");return}if(i<-(9.5+s.landTol*6)){Qn(n,"\xA1Aterrizaje muy duro! Frena un poco antes del salto");return}let h=nd(n,!1);n.isPlayer?(ze.sfx.land(_t(-i/8,.2,1)),We.shake=Math.max(We.shake,_t(-i/10,.1,.8)),h.parts.length?Zs(n,"\xA1"+h.parts.join(" + ")+"!",h.pts):n.airT>1.1&&Zs(n,"\xA1Volaste!",Math.round(n.airT*60))):h.pts&&Zs(n,"",h.pts),n.spin=0,n.flip=0,n.grabT=0,n.airT=0,n.aiSpin=0}function Bu(n,e,t){let i=n.stats;if(n.steerIn=t.steer,n.inv>0&&(n.inv-=e),n.finished){n.v=Math.max(0,n.v-7*e),n.s+=n.v*e,n.u*=1-e,n.s>ue.total-2&&(n.s=ue.total-2,n.v=0),n.y=ue.ground(n.s,n.u),n.air=!1;return}if(n.down>0){n.down-=e,n.v=Math.max(0,n.v-9*e),n.s+=n.v*e,n.y=ue.ground(n.s,n.u),n.down<=0&&(n.down=0,n.v=3.5,n.inv=1.6,qx(n),n.isPlayer&&Tt("\xA1Arriba de nuevo!",1.2));return}let s=ue.idx(n.s),r=ue.secs[ue.SEC[s]],a=ue.HW[s],o=ue.K[s],l=i.steer*_t(n.v/8,.4,1.05),c=t.steer;if(t.bar!=null){let _=_t(1-(n.v-4)/10,.15,1),y=_t((n.v-3)/8,.35,1);c=_t(t.steer*y+t.bar*(.45+.9*_),-1.3,1.3)}n.barIn=t.bar!=null?t.bar:t.steer;let h=t.brake&&t.steer!==0&&!n.air&&n.v>9&&Math.abs(o)>.008;!n.air&&!n.wall&&(n.uv+=(c*l-n.uv)*Math.min(1,e*(n.veh==="bici"?4.6:7)));let f=i.grip*vi*.55;if(r.type==="peralte"&&(f*=3.2),Math.abs(o)>.004&&n.isPlayer){let _=t.steer*Math.sign(o);f*=_>0?1+.35*_:1+.25*_}h&&(f*=1.35);let p=n.v*n.v*Math.abs(o);!n.air&&!n.wall&&p>f?(n.slide+=-Math.sign(o)*(p-f)*e*.9,n.isPlayer&&p>f*1.25&&Hi<=0&&Tt("\xA1Curva cerrada! Frena o derrapa",1.2)):n.slide*=Math.max(0,1-e*3),h&&n.isPlayer?(n.driftT=(n.driftT||0)+e,n.driftT>.9&&!n.driftAward&&(n.driftAward=!0,Zs(n,"\xA1Derrape!",80))):h||(n.driftT=0,n.driftAward=!1);let u=n.u;if(n.wall?n.u=n.wall*(a-.45):n.u+=(n.uv+n.slide)*e,r.type==="atajo"&&r.dividerA&&n.s>r.dividerA&&n.s<r.dividerB&&u*n.u<0&&(n.u=Math.sign(u)*.35,n.uv=0,n.slide=0,n.v*=.85,n.isPlayer&&(ze.sfx.cone(),Tt("\xA1Ojo con la valla!",1))),r.type==="atajo"&&!n.atajo&&r.dividerA&&n.s>r.dividerA+10&&Math.sign(n.u)===r.side&&Math.abs(n.u)>.6&&(n.atajo=!0,n.isPlayer&&Zs(n,"\xA1Atajo!",120)),r.type==="muro"&&!n.wall&&n.v>7&&n.u*r.side>a-1.15){let _=(n.uv+n.slide)*r.side;(n.air||_>.2)&&ue.offset(n.s,n.u,r)>.3&&(n.wall=r.side,n.wallT=0,n.vy=Math.max(n.vy,1.6),n.uv=0,n.slide=0,n.spin=0,n.flip=0,n.air=!1,n.u=r.side*(a-.45),n.isPlayer&&Tt("\xA1WALLRIDE!",1.2,"trick"))}let g=a-.35;if(Math.abs(n.u)>g){let _=Math.sign(n.u),y=(n.uv+n.slide)*_;if(r.type==="muro"&&_===r.side&&n.v>8&&!n.wall&&(n.air||y>.4&&ue.offset(n.s,n.u,r)>.5))n.wall=_,n.wallT=0,n.vy=Math.max(n.vy,1.6),n.uv=0,n.slide=0,n.spin=0,n.flip=0,n.air=!1,n.u=_*(a-.45),n.isPlayer&&Tt("\xA1WALLRIDE!",1.2,"trick");else{if(y>3.4&&n.v>9&&!n.air){n.u=_*g,Qn(n,r.type==="callejon"||r.type==="escalera"?"\xA1Te comiste la pared!":"\xA1Te fuiste a las vallas!");return}n.u=_*g,y>0&&(n.uv=0,n.slide=0),y>1.5&&(n.v*=1-.35*e*4,n.isPlayer&&(We.shake=Math.max(We.shake,.25),ze.sfx.clack()))}}let x=n.s,m=ue.ground(x,n.u),d=i.crr;if(r.type==="escalera"?d+=.03:r.surf==="tierra"?d+=.012:r.surf==="adoquin"&&(d+=.005),!n.air&&!n.wall){let _=(ue.ground(x+.3,n.u)-ue.ground(x-.3,n.u))/.6,y=-vi*_/Math.sqrt(1+_*_)-d*vi-i.cd*n.v*n.v,v=n.isPlayer?i.vmax:n.aiV*(1-n.dmg)*(n.rubber||1);if(n.v>v&&(y-=(n.v-v)*.9),!t.brake&&n.v<6.5&&(y+=(n.veh==="carreton"?1.3:2.2)*(1-n.v/6.5)),t.brake&&n.v>.5){let A=n.heat>1?.35:1-n.heat*.45;y-=i.brake*A*(h?.45:1),n.heat=Math.min(1.25,n.heat+i.heat*e*(n.v>3?1:.3)),n.isPlayer&&n.heat>1&&!n.heatWarn&&(n.heatWarn=!0,Tt("\xA1Freno caliente! Suelta un poco",1.6))}else n.heat=Math.max(0,n.heat-.22*e),n.heat<.6&&(n.heatWarn=!1);n.v=Math.max(0,n.v+y*e)}else n.wall||(n.v=Math.max(0,n.v-i.cd*n.v*n.v*e));let b=1;r.type==="atajo"&&r.dividerA&&n.s>r.dividerA&&n.s<r.dividerB&&Math.sign(n.u)===r.side&&Math.abs(n.u)>.5&&(b=1.24);let w=n.v*e*b,S=x+w,D=ue.ground(S,n.u);if(n.wall){n.wallT+=e,n.vy-=vi*.28*e,n.y+=n.vy*e,n.s=S;let _=ue.ground(S,n.u);if(n.wallT>1.5||t.jumpPressed||ue.secAt(S).type!=="muro"||n.y<_+.15){let y=n.wallT;n.wall=0,n.air=!0,n.flipArm=!1,n.spinLock=Math.sign(t.steer)||0,n.uv=-r.side*3.2,n.vy=Math.max(n.vy,t.jumpPressed?3.2:1.5),y>.45&&Zs(n,"\xA1Wallride en el muro pintado!",220)}return}if(n.air){n.airT+=e,n.vy-=vi*e,n.y+=n.vy*e,n.s=S,n.spinLock&&Math.sign(t.steer)!==n.spinLock&&(n.spinLock=0);let _=n.spinLock?0:Math.abs(t.steer)>.55?(t.steer-Math.sign(t.steer)*.55)/.45:0;if(_!==0)n.spin+=_*i.spin*e;else{let v=Math.round(n.spin/yn)*yn-n.spin;Math.abs(v)<1.3&&(n.spin+=Math.sign(v)*Math.min(Math.abs(v),e*5.5))}if(t.trick?(n.grab=1,n.grabT+=e):n.grab=0,t.brake||(n.flipArm=!0),n.isPlayer&&n.flipArm&&t.brake)n.flip+=i.flip*e;else{let y=Math.round(n.flip/yn)*yn,v=y-n.flip;v!==0&&Math.abs(v)<.95&&(n.flip+=Math.sign(v)*Math.min(Math.abs(v),e*4.5))}if(n.y<=D){if(D-m>.45&&n.y<D-.3&&n.inv<=0){Qn(n,r.type==="salto"?"\xA1No llegaste! M\xE1s velocidad para el salto":"\xA1Pum!"),n.s=x-.5,n.y=ue.ground(n.s,n.u),n.v=0;return}let y=_t((ue.ground(S+.3,n.u)-ue.ground(S-.3,n.u))/.6,-1,1);Zx(n,D,y)}}else{let _=D-m;if(_>Math.max(.28,w*.9)){if(n.v>4&&n.inv<=0){Qn(n,r.type==="salto"?"\xA1No llegaste! M\xE1s velocidad para el salto":"\xA1Pum!"),n.s=x-.5,n.y=ue.ground(n.s,n.u),n.v=0;return}n.v=0,n.s=x-.3,n.y=ue.ground(n.s,n.u);return}let y=_/Math.max(e,1e-4);y<n.vy-vi*e*1.15&&n.v>3?(n.air=!0,n.airT=0,n.y=m+n.vy*e,n.s=S,n.flipArm=!t.brake,!n.isPlayer&&r.type==="salto"&&Math.random()<n.skill*.45&&(n.aiSpin=1),t.jump&&(n.vy+=1.4,n.isPlayer&&Tt("\xA1Impulso!",.8)),n.isPlayer&&ze.sfx.jump()):(n.vy=y,n.y=D,n.s=S,t.jumpPressed&&!n.wall&&(n.air=!0,n.airT=0,n.flipArm=!t.brake,n.vy=y+i.hop,n.isPlayer&&ze.sfx.jump()))}if(r.type==="escalera"&&!n.air){let _=11.5+i.grip*1.6;if(n.v>_?(n.bal-=(n.v-_)*.07*e*(n.isPlayer?1:.5),n.isPlayer&&n.bal<.45&&Hi<=0&&Tt("\xA1Frena en la escalera o te vai al suelo!",1.2)):n.bal=Math.min(1,n.bal+.25*e),n.bal<=0){Qn(n,"Perdiste el equilibrio en la escalera");return}n.stepAcc+=w,n.stepAcc>.34&&(n.stepAcc=0,n.isPlayer&&Er<=0&&(ze.sfx.clack(),Er=.05))}else n.bal=Math.min(1,n.bal+.4*e);let L=ue.obstacles;for(;n.obsIdx<L.length&&L[n.obsIdx].s<n.s-3;)n.obsIdx++;let U=n.y-ue.ground(n.s,n.u);for(let _=n.obsIdx;_<L.length&&L[_].s<n.s+3;_++){let y=L[_];if(y.fly||Math.abs(y.s-n.s)>y.hl+.45||Math.abs(y.u-n.u)>y.hw+.32||U>y.h-.05||n.inv>0)continue;if(y.soft){y.fly={vx:(n.u>y.u?-1:1)*2,vy:4,vz:n.v*.6,t:0,rot:0},n.v*=.93,n.isPlayer&&(ze.sfx.cone(),Tt("\xA1Cono volando!",.8));continue}let v={caja:"\xA1Te comiste un caj\xF3n!",barril:"\xA1Barril en la cara!",perro:"\xA1El perro! Te esquiv\xF3 a medias"};y.kind==="perro"&&n.isPlayer&&ze.sfx.bark(),Qn(n,v[y.kind]);return}let H=ue.cables;for(let _ of H){if(Math.abs(_.s-n.s)>.35)continue;if(U+(n.veh==="carreton"?1.15:1.8)>_.hc&&n.inv<=0&&n.lastCable!==_){if(n.lastCable=_,_.kind==="cable"){n.isPlayer&&ze.sfx.cable(),Qn(n,"\xA1Los cables no se tocan, cabro!");return}n.v*=.85,n.isPlayer&&Tt("\xA1Te llevaste la ropa tendida de la vecina!",1.6)}}r.type==="taller"&&r.tallerS&&n.s>r.tallerS&&!n.tallerDone.has(r.idx)&&(n.tallerDone.add(r.idx),n.dmg>.001?(n.dmg*=.5,n.stats=Mr(n.veh,n.ups,n.dmg),n.isPlayer&&(Tt(r.place.split("\xB7")[0].trim()+": te arreglaron a la r\xE1pida (\u221250% da\xF1o)",2.4),ze.sfx.buy())):n.isPlayer&&Tt(r.place.split("\xB7")[0].trim()+": \xA1pasa no m\xE1s, vai impeque!",1.6)),n.s>=ue.finishS&&(n.finished=!0,n.time=un-(n.s-ue.finishS)/Math.max(n.v,1))}function id(n){let e={steer:0,brake:!1,jump:!1,jumpPressed:!1,trick:!1};if(n.down>0||n.finished)return e;let t=ue.secAt(n.s),i=ue.hwAt(n.s);n.laneT-=1/60,n.laneT<=0&&(n.laneT=2+Math.random()*3,n.lane=(Math.random()*2-1)*.45);let s=n.lane*i,r=ue.secAt(n.s+12);r.type==="atajo"&&n.skill>=.6&&(s=r.side*r.hw*.55),t.type==="atajo"&&t.dividerA&&n.s>t.dividerA-6&&n.s<t.dividerB&&(s=(Math.sign(n.u)||1)*Math.max(Math.abs(s),t.hw*.5));let a=ue.obstacles;for(let l=n.obsIdx;l<a.length&&a[l].s<n.s+30;l++){let c=a[l];if(c.s<n.s-.5||c.fly)continue;let h=ue.hwAt(c.s);if(Math.abs(c.u-s)<c.hw+1||Math.abs(c.u-n.u)<c.hw+.7&&c.s-n.s<8){let f=c.u-(c.hw+1.15),p=c.u+(c.hw+1.15),u=f>-h+.5,g=p<h-.5;s=u&&g?Math.abs(f-n.u)<Math.abs(p-n.u)?f:p:u?f:p;break}}t.type==="atajo"&&t.dividerA&&n.s>t.dividerA-3&&n.s<t.dividerB&&(s=Math.sign(n.u||1)*Math.max(.8,Math.abs(s))),s=_t(s,-i+.6,i-.6),e.steer=_t((s-n.u)*1.8,-1,1),(Math.abs(e.steer)<.08||n.air)&&(e.steer=0),n.air&&n.aiSpin&&(e.steer=Math.abs(n.spin)<yn-.45?1:0);let o=99;for(let l=0;l<34;l+=2){let c=n.s+l,h=Math.abs(ue.K[ue.idx(c)]),f=ue.secAt(c),p=n.stats.grip*vi*.55*(f.type==="peralte"?3.2:1);h>.002&&(o=Math.min(o,Math.sqrt(p/h)+l*.25)),f.type==="escalera"&&l<14&&(o=Math.min(o,11.5+n.stats.grip*1.6-.6+l*.2))}return n.v>o+.4&&(e.brake=!0),(t.type==="salto"||n.air)&&(e.brake=!1),t.type==="salto"&&n.s-t.s0<9&&n.v>19.5&&(e.brake=!0),e}var sd={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"brake",ArrowDown:"brake",KeyS:"brake",ArrowUp:"jump",KeyW:"jump",KeyZ:"jump",KeyJ:"jump",KeyX:"trick",KeyK:"trick"};window.addEventListener("keydown",n=>{ze.init();let e=sd[n.code];e&&(Fe==="race"||Fe==="countdown")&&(n.preventDefault(),e==="jump"&&!bt.jump&&(bt.jumpPressed=!0),bt[e]=!0),(n.code==="KeyP"||n.code==="Escape")&&(Fe==="race"||Fe==="countdown"?Ka():Fe==="paused"&&Dc()),n.code==="KeyC"&&(Fe==="race"||Fe==="countdown")&&Qa(),n.code==="KeyM"&&pd()});window.addEventListener("keyup",n=>{let e=sd[n.code];e&&(bt[e]=!1)});window.addEventListener("blur",()=>{for(let n of["left","right","brake","jump","trick"])bt[n]=!1;(Fe==="race"||Fe==="countdown")&&Ka()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Fe==="race"||Fe==="countdown")&&Ka()});bi("#touch .tbtn").forEach(n=>{let e=n.dataset.k,t=s=>{s.preventDefault(),ze.init(),e==="jump"&&!bt.jump&&(bt.jumpPressed=!0),bt[e]=!0,n.classList.add("on");try{n.setPointerCapture(s.pointerId)}catch{}},i=s=>{s.preventDefault(),bt[e]=!1,n.classList.remove("on")};n.addEventListener("pointerdown",t),n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("lostpointercapture",i),n.addEventListener("contextmenu",s=>s.preventDefault())});var dn=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,pt={ok:!1,raw:0,zero:0,last:0,active:!1,warned:!1};le.control||(le.control=dn?"tilt":"buttons");function Jx(n){if(n.beta==null)return;let e=screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:window.orientation||0;pt.raw=e===90?n.beta:e===270||e===-90?-n.beta:n.gamma,pt.ok=!0,pt.last=performance.now()}async function Lc(){let n=!0;try{typeof DeviceOrientationEvent!="undefined"&&typeof DeviceOrientationEvent.requestPermission=="function"&&await DeviceOrientationEvent.requestPermission()==="denied"&&(n=!1)}catch{}return pt.listening||(window.addEventListener("deviceorientation",Jx),pt.listening=!0),n}function jx(){let n=(pt.raw-pt.zero)*(le.tiltInv?-1:1);return Math.abs(n)<2?0:(n-=Math.sign(n)*2,_t(n/16,-1,1))}var Za=()=>le.control==="tilt"&&dn&&pt.active;function Kx(){if(dn){try{let n=document.documentElement,e=n.requestFullscreen?n.requestFullscreen({navigationUI:"hide"}):null,t=()=>{try{let i=screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape");i&&i.catch&&i.catch(()=>{})}catch{}};e&&e.then?e.then(t).catch(()=>{}):t()}catch{}le.control==="tilt"&&Lc().then(n=>{pt.active=n})}}function rd(){_e("#rotate").classList.toggle("hidden",!(dn&&(Fe==="race"||Fe==="countdown")&&window.innerHeight>window.innerWidth))}window.addEventListener("resize",rd);{let n=_e("#padL"),e=_e("#padR"),t=null,i=(a,o)=>{a.preventDefault(),ze.init(),o==="jump"?(bt.jump||(bt.jumpPressed=!0),bt.jump=!0,t=setTimeout(()=>{bt.trick=!0},220)):bt.brake=!0,a.currentTarget.classList.add("on")},s=(a,o)=>{a.preventDefault(),o==="jump"?(bt.jump=!1,bt.trick=!1,clearTimeout(t)):bt.brake=!1,a.currentTarget.classList.remove("on")};for(let[a,o]of[[n,"brake"],[e,"jump"]])a.addEventListener("pointerdown",l=>i(l,o)),a.addEventListener("pointerup",l=>s(l,o)),a.addEventListener("pointercancel",l=>s(l,o)),a.addEventListener("pointerleave",l=>s(l,o));n.addEventListener("pointerdown",a=>{Wt.on=!0,Wt.x0=a.clientX,Wt.v=0}),n.addEventListener("pointermove",a=>{if(Wt.lastX=a.clientX,!Wt.on)return;let o=a.clientX-Wt.x0;Wt.v=Math.abs(o)<8?0:_t((o-Math.sign(o)*8)/70,-1,1)});let r=()=>{Wt.on=!1,Wt.v=0};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r),n.addEventListener("pointerleave",r)}var Bt={x:0,c:0,seen:!1,inside:!1};le.mouseBar==null&&(le.mouseBar=!0);window.addEventListener("mousemove",n=>{if(Fe!=="race"&&Fe!=="countdown")return;let e=n.clientX/Math.max(1,window.innerWidth)*2-1;if(Bt.c){let t=Math.abs(e-Bt.x)*.35;Bt.c=Math.abs(Bt.c)<=t?0:Bt.c-Math.sign(Bt.c)*t}Bt.x=e,Bt.seen=!0,Bt.inside=!0});document.addEventListener("mouseleave",()=>{Bt.inside=!1});var ad=()=>!dn&&le.mouseBar&&Bt.seen&&Bt.inside;function Qx(){let n=Bt.x-Bt.c;return Math.abs(n)<.06?0:(n-=Math.sign(n)*.06,_t(n/.55,-1,1))}var Wt={on:!1,x0:0,v:0};function e_(){if(Ic)return id(ve);let n=(bt.right?1:0)-(bt.left?1:0);Za()&&pt.ok&&n===0&&(n=jx());let e=null;return ad()?e=Qx():Za()&&Wt.on?e=Wt.v:Za()&&(e=n*.6),{steer:n,bar:e,brake:bt.brake,jump:bt.jump,jumpPressed:bt.jumpPressed,trick:bt.trick}}function Tt(n,e=1.5,t=""){let i=_e("#hMsg");i.textContent=n,i.className="show "+t,Hi=e}function Ja(n,e=1,t=""){let i=_e("#hBig");i.textContent=n,i.className="show "+t,Ya=e}function ku(n){if(n-Ou<66)return;Ou=n;let e=ve;_e("#hPos").innerHTML=In?"\u23F1":_i(e.place)+"<small>/"+Mt.length+"</small>",_e("#hTime").textContent=Si(un),_e("#hSpeed").innerHTML=Math.round(e.v*3.6)+"<small> km/h</small>",_e("#hNuts").textContent=e.nuts+e.trickNuts,_e("#hScore").textContent=e.score;let t=_e("#barInd"),i=ad()||Za()&&Wt.on;t.classList.toggle("hidden",!i),i&&(t.firstElementChild.style.left=50+_t(We.bar||0,-1,1)*46+"%");let s=_e("#hTrick");if(e.air&&e.down<=0){let o=nd(e,!0),l=Math.abs(e.spin)>.6||e.flip>.6||e.grab;o.parts.length||l?(s.innerHTML=(o.parts.length?o.parts.join(" + "):"\u2026")+(e.combo&&un-e.combo.t<3.5&&e.combo.mult>1?"<small>combo x"+e.combo.mult+"</small>":""),s.className="show"):s.className=""}else s.className="";if(In){let o="Contrarreloj \xB7 "+(cn?"r\xE9cord "+Si(cn.t):"primera vez: marca tu tiempo");if(cn&&xn>0&&cn.splits[xn]!=null&&os[xn]!=null){let l=os[xn]-cn.splits[xn];o+=" \xB7 parcial "+(l<=0?"\u2212":"+")+Math.abs(l).toFixed(2)+" s"}_e("#hCup").classList.remove("hidden"),_e("#hCup").textContent=o,_e("#hCup").classList.toggle("ahead",!!(cn&&os[xn]!=null&&cn.splits[xn]!=null&&os[xn]<=cn.splits[xn]))}else Oe?(_e("#hCup").classList.remove("hidden"),_e("#hCup").textContent="Copa "+Oe.diffName+" \xB7 bajada "+(Oe.idx+1)+"/3 \xB7 llevas "+(Oe.table.T\u00FA||0)+" pts"):_e("#hCup").classList.add("hidden");_e("#bHeat").style.width=_t(e.heat,0,1)*100+"%",_e("#bHeat").classList.toggle("hot",e.heat>1),_e("#bDmg").style.width=_t(e.dmg/.4,0,1)*100+"%";let r=ue.secAt(e.s);_e("#balWrap").classList.toggle("hidden",!(r.type==="escalera"&&e.bal<.98)),_e("#bBal").style.width=_t(e.bal,0,1)*100+"%";let a=_e("#hProg");a.children.length||Mt.forEach(o=>{let l=document.createElement("i");l.style.background=o.col,o.isPlayer&&(l.className="me"),a.appendChild(l)}),Mt.forEach((o,l)=>{a.children[l].style.left=_t(o.s/ue.finishS,0,1)*100+"%"})}var X_=performance.now(),Kn=new z,t_=new z;function od(n,e){return ue.frame(n.s,Gn),e.set(Gn.x+Gn.rx*n.u,n.y,Gn.z+Gn.rz*n.u),Gn}function zu(n){let e=ve,t=e.stats,i=od(e,Kn),s=mi[e.veh],r=(ue.ground(e.s+7,e.u)-ue.ground(e.s,e.u))/7,a=e.air?_t(Math.atan(e.vy/Math.max(e.v,4))*.5,-.5,.3)-.08:Math.atan(r)*.85-.07;We.pitch=Mi(We.pitch,a,Math.min(1,n*5));let o=e.uv/Math.max(e.stats.steer,1),l=-(e.lean||0)*(e.veh==="bici"?.5:.9)+(e.wall?-e.wall*.45:0),c=ue.secAt(e.s);We.roll=Mi(We.roll,l,Math.min(1,n*8));let h=Math.atan2(e.uv+e.slide,Math.max(e.v,2))*.6+e.spin,f=t.vib*_t(e.v/20,0,1)*.5;e.air||(c.type==="escalera"?f+=1.1*_t(e.v/10,.2,1.4):c.surf==="tierra"?f+=.45:c.surf==="adoquin"?f+=.3:c.type==="malla"&&(f+=.2)),We.shake=Math.max(0,We.shake-n*2.5);let p=(f*.012+We.shake*.05)*(e.air?.2:1),u=performance.now()/1e3,g=(Math.sin(u*61)+Math.sin(u*37))*p,x=(Math.sin(u*53)+Math.cos(u*29))*p,m=s.eye,d=0;e.down>0?We.crash=Math.min(1,We.crash+n*4):We.crash=Math.max(0,We.crash-n*2.5),m=Mi(m,.35,We.crash),d=We.crash*1.25;let b=(kt.userData.portrait?84:70)+_t(e.v,0,26)*.45;We.fov=Mi(We.fov,b,Math.min(1,n*3)),kt.fov=Tr.fov=We.fov,kt.updateProjectionMatrix(),Tr.updateProjectionMatrix();let w=i.th+h;if(le.view==="tp"){let S=Math.sin(i.th),D=-Math.cos(i.th),L=t_.set(Kn.x-S*5.2,Kn.y+2.4,Kn.z-D*5.2);We.tpInit||(We.tpPos.copy(L),We.tpInit=!0),We.tpPos.lerp(L,Math.min(1,n*6));let U=ue.ground(e.s-5,e.u)+1.2;We.tpPos.y<U&&(We.tpPos.y=U),kt.position.copy(We.tpPos),kt.lookAt(Kn.x+S*4,Kn.y+1,Kn.z+D*4),Vn.visible=!1}else{kt.position.set(Kn.x+Math.cos(i.th)*g,Kn.y+m+x,Kn.z+Math.sin(i.th)*g),kt.rotation.set(We.pitch+(e.flip||0),-w,We.roll+d,"YXZ"),Vn.visible=We.crash<.3;let S=Vn.userData.steer;We.bar=Mi(We.bar||0,e.barIn!=null?e.barIn:o,Math.min(1,n*12)),S.rotation.y=-_t(We.bar,-1,1)*(e.veh==="carreton"?.35:.3),Vn.position.set(g*.5,x*.6+(e.grab?.12:0),0),Vn.rotation.z=e.grab?.25:0,Vn.rotation.x=e.veh==="carreton"?.3:.06}}var Hu=new ht,Vu=new gn,Gu=new z,Wu=new z,Xu=new on;function ld(n){let e=zt.userData.nutMesh;e&&(ue.nuts.forEach((t,i)=>{Xu.set(0,-t.th+n*3+i,0),Vu.setFromEuler(Xu),Gu.set(t.x,t.y+Math.sin(n*3+i)*.08,t.z);let s=t.taken?1e-4:1;Wu.set(s,s,s),Hu.compose(Gu,Vu,Wu),e.setMatrixAt(i,Hu)}),e.instanceMatrix.needsUpdate=!0)}function n_(){let n=ve;if(n.down>0)return;let e=n.y+.9;for(let t of ue.nuts)t.taken||Math.abs(t.s-n.s)>.9||Math.abs(t.u-n.u)<.75&&Math.abs(t.y-e)<1.1&&(t.taken=!0,n.nuts+=1,ze.sfx.nut())}var Cc=performance.now();var Wa=0,Ac=0,cd=60;function hd(n){requestAnimationFrame(hd);let e=Math.max(1,n-Cc);Xa=Mi(Xa,1e3/e,.05);let t=Math.min(.05,e/1e3);Cc=n,Wa+=t,Ac++,Wa>.5&&(cd=Ac/Wa,Wa=0,Ac=0);let i=t*Ku;if(Fe==="race"&&(Sr=Xa<40?Sr+t:Math.max(0,Sr-t),Sr>2.5&&Ys>.7&&(Ys=Math.max(.7,Ys-.25),_n.setPixelRatio(Ys),Pc(),Sr=0)),zt&&(zt.userData.uTime.value=n/1e3),Qu){Yu();return}if(Fe==="menu"||Fe==="paused"&&!ve)l_(t);else if(Fe==="countdown"){let s=Math.ceil($s);$s-=i;let r=Math.ceil($s);r!==s&&r>0&&(Ja(String(r),.9,"count"),ze.sfx.beep(!1)),$s<=0&&(pt.ok&&(pt.zero=pt.raw),Fe="race",Ja("\xA1BAJA, PO!",1.2,"go"),ze.sfx.beep(!0),Mt.forEach(a=>a.v=4.2+Math.random()*.4),ze.music("race"));for(let a of Mt)a.y=ue.ground(a.s,a.u)}else if(Fe==="race"||Fe==="finishing"){let s=Math.max(1,Math.ceil(i/.008333333333333333)),r=i/s;for(let p=0;p<s;p++){un+=r;let u=e_();Bu(ve,r,u),bt.jumpPressed=!1;for(let g=1;g<Mt.length;g++){let x=Mt[g],m=x.s-ve.s;x.rubber=m>45?.95:m<-45?1.05:1,Bu(x,r,id(x))}for(let g=0;g<Mt.length;g++)for(let x=g+1;x<Mt.length;x++){let m=Mt[g],d=Mt[x];if(!(m.down||d.down||m.finished||d.finished)&&Math.abs(m.s-d.s)<1.1&&Math.abs(m.u-d.u)<.6&&Math.abs(m.y-d.y)<1){let b=m.s<d.s?m:d;b.v*=.996;let w=Math.sign(m.u-d.u)||1;m.u+=w*.015,d.u-=w*.015,(m.isPlayer||d.isPlayer)&&Er<=0&&(ze.sfx.clack(),Er=.2,We.shake=Math.max(We.shake,.15))}}}Er-=t,Mt.forEach(p=>s_(p,i)),Mt.forEach(p=>i_(p,i)),[...Mt].sort((p,u)=>p.finished&&u.finished?p.time-u.time:p.finished?-1:u.finished?1:u.s-p.s).forEach((p,u)=>p.place=u+1),n_();let o=n/1e3;for(let p=Math.max(0,ve.obsIdx-2);p<ue.obstacles.length&&ue.obstacles[p].s<ve.s+120;p++){let u=ue.obstacles[p];if(u.fly){let g=u.fly;g.t+=t,g.t<2.5&&(u.mesh.position.x+=g.vx*t*Math.cos(ue.TH[ue.idx(u.s)]),u.mesh.position.y+=g.vy*t,g.vy-=vi*t,u.mesh.rotation.x+=t*8,u.mesh.position.z+=g.vx*t*Math.sin(ue.TH[ue.idx(u.s)]),u.mesh.position.y<ue.ground(u.s,u.u)-2&&(u.mesh.visible=!1))}else u.kind==="perro"&&Ha(ue,u,o)}ld(o);let l=ue.secAt(ve.s);l.type==="salto"&&ve.s-l.s0<8&&ve.v>20&&!ve.air&&Hi<=0&&Tt("\xA1Vas muy r\xE1pido para el salto, frena un poco!",1.2),l!==Rc&&(Rc=l,l.place&&Tt(l.place,2.4,"place"),l.type==="muro"&&setTimeout(()=>Fe==="race"&&Tt("Sube por la rampa al muro pintado: \xA1wallride!",2.2),1400),l.type==="atajo"&&setTimeout(()=>Fe==="race"&&Tt((l.side>0?"Por la derecha":"Por la izquierda")+": atajo con m\xE1s cajones",2),1500)),$a-=t;let c=["calle","salto","meta","atajo","peralte","taller"].includes(l.type);c&&$a<=0&&Hi<=0&&($a=5+Math.random()*5,Tt("\xAB"+Mc[Math.floor(Math.random()*Mc.length)]+"\xBB",1.4,"shout"),Math.random()<.5&&ze.sfx.cheer()),ze.updateRide(ve.down>0?0:ve.v,l.type==="malla"?"metal":l.type==="escalera"?"adoquin":l.type==="peralte"||l.type==="rampa"||l.type==="salto"&&!ve.air&&ue.offset(ve.s,ve.u,l)>.05?"madera":l.surf,!ve.air&&!ve.wall,o_()&&ve.v>1,c?1:.15,l.type==="tunel");let h=zt.userData.lights,f=l.type==="tunel"?Math.min(1,(ve.s-l.s0)/4,(l.s1-ve.s)/4):0;h.hemi.intensity=h.hemiBase*(1-.6*f),h.sun.intensity=h.sunBase*(1-.8*f),ve.finished&&Fe==="race"&&(Fe="finishing",qa=2.2,Ja(In?"\xA1LLEGASTE!":ve.place===1?"\xA1GANASTE, PO!":"\xA1LLEGASTE! "+_i(ve.place),2,"go"),ze.sfx.roar(In?.8:ve.place===1?1.3:ve.place<=3?1:.7,3.2)),Fe==="finishing"&&(qa-=t,qa<=0&&u_()),In&&r_(),qu(t),zu(t),ku(n)}Hi>0&&(Hi-=t,Hi<=0&&(_e("#hMsg").className="")),Ya>0&&(Ya-=t,Ya<=0&&(_e("#hBig").className="")),Fe==="countdown"&&(qu(t),zu(t),ku(n)),Yu()}function i_(n,e){var c;if(n.down>0){n.lean=Mi(n.lean||0,0,Math.min(1,e*4));return}let t=ue.K[ue.idx(n.s)],i=Math.atan2(n.uv+n.slide,Math.max(n.v,2)),s=(i-((c=n.prevYaw)!=null?c:i))/Math.max(e,.001);n.prevYaw=i,n.dyawS=Mi(n.dyawS||0,s,Math.min(1,e*8));let r=n.v*n.v*t+n.v*n.dyawS,a=ue.secAt(n.s).type==="peralte",o=n.veh==="carreton"?a?.8:.45:a?.8:.62,l=Math.atan(r/vi)+(n.steerIn||0)*(n.isPlayer?.28:.12);n.air&&(l*=.35),n.lean=Mi(n.lean||0,_t(l,-o,o),Math.min(1,e*5))}function s_(n,e){if(n.finished||n.down>0||Fe!=="race"){n.stuckT=0,n.stuckS=n.s;return}if(n.stuckS==null||n.s-n.stuckS>1.5){n.stuckS=n.s,n.stuckT=0;return}n.stuckT=(n.stuckT||0)+e,n.stuckT>(n.isPlayer?2.5:3)&&ud(n)}function ud(n,e=!0){let t=ue.secAt(n.s),i=n.s+3;t.type==="salto"&&(i=Math.max(i,t.s0+ss.l1+1)),n.s=Math.min(i,ue.finishS-1),n.u=0,n.uv=0,n.slide=0,n.air=!1,n.wall=0,n.spin=0,n.flip=0,n.grab=0,n.v=Math.max(n.v,5),n.y=ue.ground(n.s,0),n.vy=(ue.ground(n.s+.3,0)-ue.ground(n.s-.3,0))/.6*n.v,n.inv=1.5,n.stuckS=n.s,n.stuckT=0,n.isPlayer&&e&&Tt("Te devolvimos a la pista",1.6)}function r_(){let n=ve;if(!n.finished){for(;Ar<=un;)ja.push(+n.s.toFixed(2),+n.u.toFixed(2),+n.y.toFixed(2)),Ar+=.1;let e=ue.SEC[ue.idx(n.s)];if(e>xn){for(let t=xn+1;t<=e;t++)os[t]=+un.toFixed(2);xn=e}}if(cn&&Cn){let e=cn.path,t=e.length/3,i=Math.min(un/.1,t-1.001),s=Math.max(0,Math.floor(i)),r=i-s,a=Math.min(t-1,s+1),o=e[s*3]+(e[a*3]-e[s*3])*r,l=e[s*3+1]+(e[a*3+1]-e[s*3+1])*r,c=e[s*3+2]+(e[a*3+2]-e[s*3+2])*r;ue.frame(o,yi),Cn.position.set(yi.x+yi.rx*l,c,yi.z+yi.rz*l),Cn.rotation.set(0,-yi.th,0),Cn.visible=un<cn.t+3,Cn.userData.wheels&&Cn.userData.wheels.forEach(h=>h.rotation.x+=.3)}}function a_(n){let e=zt&&zt.userData.crowdS;if(!e||!e.length)return!1;let t=0,i=e.length-1;for(;t<i;){let s=t+i>>1;e[s]<n-25?t=s+1:i=s}return e[t]!=null&&e[t]<n+25}function o_(){return Ic?!1:bt.brake}function qu(n){for(let e of Mt){if(!e.model)continue;let t=od(e,e.model.position),i=-(e.lean||0);e.model.rotation.set(0,0,0),e.model.rotation.order="YXZ",e.model.rotation.y=-(t.th+Math.atan2(e.uv,Math.max(e.v,2))*.6+e.spin),e.model.rotation.z=e.down>0?1.4:i+(e.wall?-e.wall*.9:0),e.model.rotation.x=-Math.atan((ue.ground(e.s+.6,e.u)-ue.ground(e.s-.6,e.u))/1.2)*(e.air?.5:1)+(e.flip||0),e.model.userData.pose&&e.model.userData.pose(e,n),e.model.userData.wheels&&e.model.userData.wheels.forEach(s=>s.rotation.x+=e.v*n/.34),e.model.visible=!(e.isPlayer&&le.view!=="tp")}}function Yu(){_n.info.autoReset=!1,_n.info.reset(),_n.clear(),zt&&_n.render(zt,kt),(Fe==="race"||Fe==="countdown"||Fe==="finishing"||Fe==="paused"&&ve)&&le.view!=="tp"&&Vn&&(_n.clearDepth(),_n.render(wr,Tr))}function l_(n){if(!ue)return;Ga+=n;let e=Ga*11%(ue.finishS-20)+4;ue.frame(e,Gn);let t=(Ga*11+26)%(ue.finishS-20)+4;ue.frame(t,yi);let i=Math.sin(Ga*.15)*6;kt.position.set(Gn.x+Gn.rx*i,ue.baseY(e)+6.5,Gn.z+Gn.rz*i),kt.lookAt(yi.x,ue.baseY(t)+1.5,yi.z),kt.fov=kt.userData.portrait?80:68,kt.updateProjectionMatrix(),zt.userData.uTime.value=performance.now()/1e3}function Pn(n){bi(".screen").forEach(i=>i.classList.remove("active")),n&&_e("#scr-"+n).classList.add("active");let e=n===null;_e("#hud").classList.toggle("hidden",!e);let t=le.control==="tilt"&&dn;_e("#touch").classList.toggle("hidden",!(e&&dn&&!t)),_e("#tiltPad").classList.toggle("hidden",!(e&&t)),rd(),_e("#btnPause").classList.toggle("hidden",!e),_e("#btnCam").classList.toggle("hidden",!e),document.body.classList.toggle("in-menu",!e&&n!=="pause"&&n!=="results")}var $u="menu";function ls(n){if(ze.init(),ze.sfx.click(),n==="back"&&(n=$u),n==="menu"){Fe="menu",ze.music("menu"),Vi(),Pn("menu");return}if(n==="vehicles"){c_(),Pn("vehicles");return}if(n==="routes"){h_(),Pn("routes");return}if(n==="shop"){$u=Fe==="results"?"routes":"menu",Fe==="results"&&(Fe="menu"),fd(),Pn("shop");return}Pn(n)}bi("[data-go]").forEach(n=>n.addEventListener("click",()=>ls(n.dataset.go)));function Vi(){bi(".js-tuercas").forEach(t=>t.textContent=le.tuercas);let n=Object.values(le.best);_e(".js-record").textContent=n.length?"R\xE9cord: "+Si(Math.min(...n)):"R\xE9cord: \u2014";let e=_e("#seasonList");e.innerHTML="",vc.forEach(t=>{let i=document.createElement("div");i.className="season"+(t.available?" current":" locked"),i.innerHTML=`<img src="${t.art}" alt=""><div class="s-body"><b>T${t.n} \xB7 ${t.name}</b><small>${t.blurb}</small></div><span class="stamp">${t.available?"Temporada actual":"Pr\xF3ximamente"}</span>`,e.appendChild(i)}),_e("#btnSound").textContent="Sonido: "+(le.sound?"s\xED":"no"),_e("#btnControl").classList.toggle("hidden",!dn),_e("#btnControl").textContent="Control: "+(le.control==="tilt"?"inclinar el celular":"botones"),_e("#btnInv").classList.toggle("hidden",!(dn&&le.control==="tilt")),_e("#btnInv").textContent="Inclinaci\xF3n: "+(le.tiltInv?"invertida":"normal"),_e("#btnView").textContent="Vista: "+(le.view==="tp"?"tercera persona":"primera persona"),_e("#btnMouse").classList.toggle("hidden",dn),_e("#btnMouse").textContent="Manubrio con mouse: "+(le.mouseBar?"s\xED":"no")}function c_(){let n=_e("#vehList");n.innerHTML="",vc.find(t=>t.id===le.city).vehicles.forEach(t=>{let i=mi[t],s=document.createElement("div");s.className="card veh"+(i.locked?" locked":"")+(le.veh===t?" sel":"");let r={bici:"\u{1F6B5}",carreton:"\u{1F6F7}",patines:"\u26F8\uFE0F",tabla:"\u{1F6F9}"}[t];s.innerHTML=`<div class="veh-icon">${r}</div><div class="c-body"><h3>${i.name}</h3><p>${i.desc}</p>${i.locked?'<span class="stamp2">Pr\xF3ximamente</span>':`<button class="btn">${le.veh===t?"Elegido \u2713":"Elegir"}</button>`}</div>`,i.locked||s.querySelector("button").addEventListener("click",()=>{le.veh=t,Mn(),ze.sfx.click(),ls("routes")}),n.appendChild(s)})}function h_(){let n=_e("#routeList");n.innerHTML="",_e("#routeVeh").textContent=mi[le.veh].name,Oe&&Oe.done&&(Oe=null);let e=document.createElement("div");e.className="card cup-card";let t=le.cups||0;e.innerHTML=`<div class="c-body"><h3>\u{1F3C6} Copa del Cerro \xB7 3 bajadas</h3><p>Tres cerros distintos seguidos. Cada llegada da puntos (1\xBA 15, 2\xBA 12, 3\xBA 10\u2026) y gana quien suma m\xE1s. ${t?"Copas ganadas: "+t+".":""}</p>${Oe?`<button class="btn big js-cont">Seguir la copa ${Oe.diffName.toLowerCase()} (bajada ${Oe.idx+1}/3)</button>`:""}<div class="diffs">${Tn.map(a=>`<button class="btn ${Oe?"":"big"}" data-d="${a.id}">Copa ${a.name}</button>`).join("")}</div></div>`,e.querySelectorAll("[data-d]").forEach(a=>a.addEventListener("click",()=>dd(a.dataset.d))),Oe&&e.querySelector(".js-cont").addEventListener("click",()=>vn(Oe.seeds[Oe.idx],Oe.diff)),n.appendChild(e);let i=le.ghosts||{},s=Object.entries(i).filter(([a])=>a.endsWith(":"+le.veh)).sort((a,o)=>o[1].at-a[1].at).slice(0,4),r=document.createElement("div");if(r.className="card cup-card",r.innerHTML=`<div class="c-body"><h3>\u23F1 Contrarreloj \xB7 solo</h3><p>Bajas sin rivales contra tu fantasma: tu mejor bajada en esa misma pista. Arriba ves si vas adelante o atr\xE1s en cada tramo.</p>
    ${s.length?'<div class="tt-list">'+s.map(([a,o])=>`<button class="btn" data-k="${a}">Mejorar: ${o.name} (${o.diffName.toLowerCase()}) \xB7 ${Si(o.t)}</button>`).join("")+"</div>":""}
    <div class="diffs">${Tn.map(a=>`<button class="btn" data-n="${a.id}">Nueva ${a.name.toLowerCase()}</button>`).join("")}</div></div>`,r.querySelectorAll("[data-k]").forEach(a=>a.addEventListener("click",()=>{let[o,l]=a.dataset.k.split(":");vn(+o,l,{solo:!0})})),r.querySelectorAll("[data-n]").forEach(a=>a.addEventListener("click",()=>vn(Js(),a.dataset.n,{solo:!0}))),n.appendChild(r),Tn.forEach(a=>{let o=le.best[a.id+":"+le.veh],l=document.createElement("div");l.className="card",l.innerHTML=`<div class="c-body"><h3>Bajada suelta ${a.name.toLowerCase()}</h3><p>${a.desc} Cada vez sale un cerro distinto.</p><div class="meta"><span>Dificultad: ${"\u25CF".repeat(Tn.indexOf(a)+1)}${"\u25CB".repeat(2-Tn.indexOf(a))}</span><span>R\xE9cord: ${o?Si(o):"\u2014"}</span></div><button class="btn">Nueva bajada al azar</button></div>`,l.querySelector("button").addEventListener("click",()=>{Oe=null,vn(Js(),a.id)}),n.appendChild(l)}),le.lastSeed){let a=Tn.find(l=>l.id===le.lastDiff)||Tn[1],o=document.createElement("div");o.className="card",o.innerHTML=`<div class="c-body"><h3>Repetir la \xFAltima</h3><p>La misma bajada ${a.name.toLowerCase()} de antes (c\xF3digo ${String(le.lastSeed%1e5).padStart(5,"0")}), para mejorar tu tiempo.</p><button class="btn">Repetir</button></div>`,o.querySelector("button").addEventListener("click",()=>{Oe=null,vn(le.lastSeed,le.lastDiff)}),n.appendChild(o)}}function dd(n){let e=Tn.find(i=>i.id===n)||Tn[1],t=Js();Oe={diff:e.id,diffName:e.name,seeds:Tu(t),starts:Au(t),idx:0,table:{},style:{},places:[]},vn(Oe.seeds[0],e.id)}function fd(){let n=le.veh,e=mi[n],t=le.up[n];_e("#shopVeh").textContent=e.name,bi(".js-tuercas").forEach(r=>r.textContent=le.tuercas);let i=_e("#statBars");i.innerHTML="",bu(n,t).forEach(([r,a])=>{let o=document.createElement("div");o.className="stat",o.innerHTML=`<span>${r}</span><b><i style="width:${_t(a,.05,1)*100}%"></i></b>`,i.appendChild(o)});let s=_e("#partList");s.innerHTML="",vu.forEach(r=>{let a=t[r.id],o=a>=yc,l=o?0:Mu(r,a),c=document.createElement("div");c.className="part",c.innerHTML=`<img src="assets/pieza-${r.id}.svg" alt=""><div class="p-body"><b>${e.parts[r.id]}</b><small>${r.desc}</small><span class="lvl">${"\u25A0".repeat(a)}${"\u25A1".repeat(yc-a)} ${yu[a]}</span></div><button class="btn small" ${o||le.tuercas<l?"disabled":""}>${o?"Al m\xE1ximo":l+" tuercas"}</button>`,c.querySelector("button").addEventListener("click",()=>{o||le.tuercas<l||(le.tuercas-=l,t[r.id]++,Mn(),ze.sfx.buy(),fd())}),s.appendChild(c)})}function vn(n,e,t={}){Bt.seen=!1,Bt.c=0,In=!!t.solo,In&&(Oe=null),ze.init(),_e("#loading").classList.remove("hidden"),le.lastSeed=n,le.lastDiff=e||"brava",Mn(),Kx(),setTimeout(()=>{Xx(Ec(n,e,Oe&&Oe.seeds.includes(n)?{start:Oe.starts[Oe.seeds.indexOf(n)]}:{})),_e("#hProg").innerHTML="",_e("#loading").classList.add("hidden"),Pn(null),Fe="countdown",ze.music("race"),setTimeout(()=>{pt.zero=pt.ok?pt.raw:0},600),setTimeout(()=>{le.control==="tilt"&&dn&&!pt.ok&&Fe!=="menu"&&(le.control="buttons",Mn(),Pn(null),Tt("Tu navegador no entrega la inclinaci\xF3n: usa los botones",3))},2500),Tt(ue.secs[0].place,2.5,"place")},30)}function Ka(){Fe!=="race"&&Fe!=="countdown"||(ju=Fe,Fe="paused",_e("#btnRestart").classList.toggle("hidden",!!Oe),ze.silenceRide(),Pn("pause"),_e("#hud").classList.remove("hidden"))}function Dc(){Fe==="paused"&&(Fe=ju,Pn(null),Cc=performance.now(),pt.ok&&(pt.zero=pt.raw))}_e("#btnPause").addEventListener("click",n=>{n.preventDefault(),Ka()});_e("#btnResume").addEventListener("click",Dc);_e("#btnRestart").addEventListener("click",()=>vn(hn.seed,hn.diff,{solo:In}));_e("#btnQuit").addEventListener("click",()=>{ze.silenceRide(),Oe=null,ls("menu")});function pd(){le.sound=!le.sound,ze.setMuted(!le.sound),Mn(),Vi()}_e("#btnSound").addEventListener("click",pd);function Qa(){le.view=le.view==="tp"?"fp":"tp",Mn(),Vi(),ve&&!ve.model&&(ve.model=Va(ve.veh,ve.col,"#d9a21b",32),zt.add(ve.model)),We.tpInit=!1}_e("#btnView").addEventListener("click",Qa);_e("#btnControl").addEventListener("click",()=>{le.control=le.control==="tilt"?"buttons":"tilt",Mn(),le.control==="tilt"&&Lc().then(n=>{pt.active=n}),Vi()});_e("#btnMouse").addEventListener("click",()=>{le.mouseBar=!le.mouseBar,Mn(),Vi()});_e("#btnInv").addEventListener("click",()=>{le.tiltInv=!le.tiltInv,Mn(),Vi()});_e("#btnBack").addEventListener("click",()=>{ve&&(ud(ve),Dc())});_e("#btnCenter").addEventListener("click",()=>{pt.zero=pt.raw,Tt("Centrado",.8)});_e("#btnCam").addEventListener("click",n=>{n.preventDefault(),Qa()});function u_(){if(In)return d_();Fe="results",ze.silenceRide(),ze.music("menu");let n=ve;Mt.forEach(d=>{d.finished||(d.time=un+(ue.finishS-d.s)/Math.max(d.v,8))});let e=[...Mt].sort((d,b)=>d.time-b.time);e.forEach((d,b)=>d.place=b+1);let t=[120,90,70,50,35,25][n.place-1],i=t+n.nuts+n.trickNuts;le.races++;let s=hn.diff+":"+n.veh,r=le.best[s],a=!r||n.time<r;a&&(le.best[s]=n.time);let o=hn,l="",c=!1,h=0,f=0;if(Oe){e.forEach(b=>{Oe.table[b.name]=(Oe.table[b.name]||0)+wc[b.place-1],Oe.style[b.name]=(Oe.style[b.name]||0)+(b.score||0)}),Oe.places.push(n.place);let d=Mt.map(b=>({name:b.name,col:b.col,me:b.isPlayer,pts:Oe.table[b.name],sty:Oe.style[b.name],got:wc[b.place-1]})).sort((b,w)=>w.pts-b.pts||w.sty-b.sty);h=d.findIndex(b=>b.me)+1,c=Oe.idx>=2,c&&(f=[300,180,110,60,30,20][h-1],i+=f,h===1&&(le.cups=(le.cups||0)+1)),l=`<h3 class="cup-h">${c?"Copa "+Oe.diffName+": final":"Copa "+Oe.diffName+" \xB7 despu\xE9s de la bajada "+(Oe.idx+1)+"/3"}</h3>
      <div class="cup-steps">${[0,1,2].map(b=>`<span class="${b<Oe.places.length?"done":b===Oe.idx+1?"now":""}">${b<Oe.places.length?_i(Oe.places[b]):"Bajada "+(b+1)}</span>`).join("")}</div>
      <table class="res-table cup-table"><tr><th></th><th>Corredor</th><th>Esta</th><th>Total</th></tr>${d.map((b,w)=>`<tr class="${b.me?"me":""}"><td>${_i(w+1)}</td><td><i style="background:${b.col}"></i>${b.name}</td><td>+${b.got}</td><td>${b.pts} pts</td></tr>`).join("")}</table>`}le.tuercas+=i,Mn();let p=c?h:n.place,u=p<=3?`<img class="trophy" src="assets/trofeo-${["oro","plata","bronce"][p-1]}.svg" alt="">`:"",g=c?h===1?"\xA1Ganaste la Copa del Cerro!":h<=3?"\xA1Podio en la copa: "+_i(h)+"!":"Copa terminada: "+_i(h):n.place===1?"\xA1Ganaste, po!":n.place<=3?"\xA1Al podio!":"Llegaste abajo",x=Oe&&!c?`<button class="btn big" id="rNext">Siguiente bajada (${Oe.idx+2}/3)</button><button class="btn" id="rShop">Taller del barrio</button><button class="btn" id="rRoutes">Dejar la copa</button>`:c?`<button class="btn big" id="rCup">Otra copa ${Oe.diffName.toLowerCase()}</button><button class="btn" id="rShop">Taller del barrio</button><button class="btn" id="rRoutes">Men\xFA de bajadas</button>`:'<button class="btn big" id="rAgain">Otra bajada nueva</button><button class="btn" id="rRepeat">Repetir esta</button><button class="btn" id="rShop">Taller del barrio</button><button class="btn" id="rRoutes">Men\xFA de bajadas</button>';_e("#resultsBody").innerHTML=`
    <h2>${g}</h2>
    ${u}
    <p class="lead">${o.name} \xB7 Bajada ${o.diffName.toLowerCase()} \xB7 c\xF3digo ${o.code} \xB7 ${mi[n.veh].name}</p>
    <div class="res-time">${_i(n.place)} lugar \xB7 ${Si(n.time)} ${a?'<span class="rec">\xA1R\xE9cord!</span>':""}</div>
    <div class="res-style">Piruetas: <b>${n.score} pts</b>${n.tricks.length?" \xB7 "+n.tricks.length+" trucos":""}${n.tricks.length?" \xB7 el mejor: "+f_(n):""}</div>
    ${l||`<table class="res-table">${e.map(d=>`<tr class="${d.isPlayer?"me":""}"><td>${_i(d.place)}</td><td><i style="background:${d.col}"></i>${d.name}</td><td>${Si(d.time)}</td></tr>`).join("")}</table>`}
    <div class="res-nuts"><img src="assets/tuerca.svg" alt=""> +${i} tuercas <small>(${t} por llegar ${_i(n.place)}, ${n.nuts} recogidas, ${n.trickNuts} por piruetas${f?", "+f+" por la copa":""}${n.crashes?", "+n.crashes+" ca\xEDdas":""})</small></div>
    <div class="menu-buttons">${x}</div>`;let m=(d,b)=>{let w=_e("#"+d);w&&w.addEventListener("click",b)};m("rNext",()=>{Oe.idx++,vn(Oe.seeds[Oe.idx],Oe.diff)}),m("rCup",()=>dd(Oe.diff)),m("rAgain",()=>vn(Js(),hn.diff)),m("rRepeat",()=>vn(hn.seed,hn.diff)),m("rShop",()=>ls("shop")),m("rRoutes",()=>{Oe=null,Fe="menu",ls("routes")}),c&&(Oe.done=!0),Pn("results"),_e("#hud").classList.remove("hidden")}function d_(){Fe="results",ze.silenceRide(),ze.music("menu");let n=ve,e=ed(),t=cn,i=hn,s=!t||n.time<t.t,r=0;if(s){for(;Ar<=un+.15;)ja.push(+n.s.toFixed(2),+n.u.toFixed(2),+n.y.toFixed(2)),Ar+=.1;le.ghosts=le.ghosts||{},le.ghosts[e]={t:+n.time.toFixed(3),splits:os.slice(),path:ja,at:Date.now(),name:i.name,diffName:i.diffName},Object.keys(le.ghosts).sort((c,h)=>le.ghosts[h].at-le.ghosts[c].at).slice(8).forEach(c=>delete le.ghosts[c]),t&&(r=40)}else le.ghosts[e].at=Date.now();let a=n.nuts+n.trickNuts+r;le.tuercas+=a,le.races++,Mn();let o=t?n.time-t.t:0;_e("#resultsBody").innerHTML=`
    <h2>${t?s?"\xA1Nuevo r\xE9cord!":"Casi\u2026":"\xA1Primera marca!"}</h2>
    <p class="lead">${i.name} \xB7 Bajada ${i.diffName.toLowerCase()} \xB7 c\xF3digo ${i.code} \xB7 ${mi[n.veh].name} \xB7 contrarreloj</p>
    <div class="res-time">${Si(n.time)} ${t?`<span class="rec">${o<=0?"\u2212":"+"}${Math.abs(o).toFixed(2)} s</span>`:""}</div>
    <p>${t?s?"Le ganaste a tu fantasma. Ahora \xE9l corre con tu nueva marca.":"Tu r\xE9cord sigue en "+Si(t.t)+". Repite y busca d\xF3nde perdiste tiempo.":"Desde ahora tu fantasma baja contigo en esta pista."}${n.crashes?" Ca\xEDdas: "+n.crashes+".":""}</p>
    <div class="res-style">Piruetas: <b>${n.score} pts</b></div>
    <div class="res-nuts"><img src="assets/tuerca.svg" alt=""> +${a} tuercas <small>(${n.nuts} recogidas, ${n.trickNuts} por piruetas${r?", "+r+" por el r\xE9cord":""})</small></div>
    <div class="menu-buttons"><button class="btn big" id="rRepeat">Otra vez (misma bajada)</button><button class="btn" id="rAgain">Otra bajada nueva</button><button class="btn" id="rShop">Taller del barrio</button><button class="btn" id="rRoutes">Men\xFA de bajadas</button></div>`,_e("#rRepeat").addEventListener("click",()=>vn(i.seed,i.diff,{solo:!0})),_e("#rAgain").addEventListener("click",()=>vn(Js(),i.diff,{solo:!0})),_e("#rShop").addEventListener("click",()=>ls("shop")),_e("#rRoutes").addEventListener("click",()=>{Fe="menu",ls("routes")}),Pn("results"),_e("#hud").classList.remove("hidden")}function f_(n){let e=n.tricks[0];for(let t of n.tricks)(t.split("+").length>e.split("+").length||t.split("+").length===e.split("+").length&&t.length>e.length)&&(e=t);return e}window.CuestaAbajo={get state(){return Fe},startRace:(n,e,t,i)=>{e&&(le.veh=e),vn(typeof n=="number"?n:20261216,t||"brava",{solo:!!i})},route:()=>hn,setAutopilot:n=>{Ic=!!n},setTimeScale:n=>{Ku=n},setView:n=>{n==="tp"!=(le.view==="tp")&&Qa()},info:()=>ve?{cd:+$s.toFixed(2),st:Fe,s:+ve.s.toFixed(1),finishS:ue.finishS,v:+ve.v.toFixed(1),place:ve.place,time:un,finished:ve.finished,crashes:ve.crashes,nuts:ve.nuts,trick:ve.trickNuts,air:ve.air,imp:ve.lastImpact,score:ve.score,spin:+ve.spin.toFixed(2),flip:+ve.flip.toFixed(2),tricks:ve.tricks.slice(-3),sec:ue.secAt(ve.s).type,fps:Math.round(Xa),pr:Ys,calls:_n.info.render.calls,tris:_n.info.render.triangles,houses:zt.userData.houseCount,rivals:Mt.slice(1).map(n=>+n.s.toFixed(0)),whys:ve.whys,rcr:Mt.slice(1).map(n=>n.crashes)}:{state:Fe,fps:Math.round(cd)},teleport:(n,e)=>{ve&&(ve.s=n,ve.y=ue.ground(n,ve.u),ve.air=!1,e&&(ve.v=e),ve.vy=(ue.ground(n+.3,ve.u)-ue.ground(n-.3,ve.u))/.6*ve.v)},save:()=>le,debug:()=>({camera:kt,T:ue,scene:zt,tilt:pt,control:le.control,freeze:n=>{Qu=n}})};ze.setMuted(!le.sound);le.mus==null&&(le.mus=60);le.sfx==null&&(le.sfx=dn?65:80);ze.setVolume(dn?.7:.85);ze.setMusicVolume(le.mus/100);ze.setSfxVolume(le.sfx/100);var Uc=()=>{bi(".js-mus").forEach(n=>{n.value=le.mus}),bi(".js-sfx").forEach(n=>{n.value=le.sfx})},md=()=>{le.sound||(le.sound=!0,ze.setMuted(!1),Vi())};bi(".js-mus").forEach(n=>n.addEventListener("input",()=>{ze.init(),le.mus=+n.value,le.mus>0&&md(),ze.setMusicVolume(le.mus/100),Uc(),Mn()}));bi(".js-sfx").forEach(n=>n.addEventListener("input",()=>{ze.init(),le.sfx=+n.value,le.sfx>0&&md(),ze.setSfxVolume(le.sfx/100),Uc(),Mn(),ze.sfx.nut()}));Uc();le.control==="tilt"&&dn&&Lc().then(n=>{pt.active=n});try{"serviceWorker"in navigator&&/^https?:$/.test(location.protocol)&&navigator.serviceWorker.register("sw.js").catch(()=>{})}catch{}td(Ec(Js(),"brava"));Vi();Pn("menu");document.addEventListener("pointerdown",()=>{ze.init(),Fe==="menu"&&ze.music("menu")},{once:!0});requestAnimationFrame(hd);})();
