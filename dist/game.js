(()=>{var rc="170";var xd=0,Vc=1,_d=2;var jh=1,vd=2,ri=3,Li=0,qt=1,at=2,Pi=0,ws=1,Gc=2,Wc=3,Xc=4,yd=5,Ji=100,Md=101,bd=102,Sd=103,Ed=104,wd=200,Td=201,Ad=202,Rd=203,Fo=204,Oo=205,Cd=206,Pd=207,Id=208,Ld=209,Dd=210,Ud=211,Nd=212,Fd=213,Od=214,Bo=0,ko=1,zo=2,Cs=3,Ho=4,Vo=5,Go=6,Wo=7,ac=0,Bd=1,kd=2,Ii=0,zd=1,Hd=2,Vd=3,Gd=4,Wd=5,Xd=6,qd=7;var Kh=300,Ps=301,Is=302,Xo=303,qo=304,Ua=306,hr=1e3,oi=1001,Yo=1002,jt=1003,Yd=1004;var Pr=1005;var Wn=1006,eo=1007;var Qi=1008;var hi=1009,Qh=1010,eu=1011,ur=1012,oc=1013,es=1014,Xn=1015,xr=1016,lc=1017,cc=1018,Ls=1020,tu=35902,nu=1021,iu=1022,Un=1023,su=1024,ru=1025,Ts=1026,Ds=1027,hc=1028,uc=1029,au=1030,dc=1031;var fc=1033,na=33776,ia=33777,sa=33778,ra=33779,$o=35840,Zo=35841,Jo=35842,jo=35843,Ko=36196,Qo=37492,el=37496,tl=37808,nl=37809,il=37810,sl=37811,rl=37812,al=37813,ol=37814,ll=37815,cl=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,aa=36492,ml=36494,gl=36495,ou=36283,xl=36284,_l=36285,vl=36286;var oa=2300,yl=2301,to=2302,qc=2400,Yc=2401,$c=2402;var $d=3200,Zd=3201;var lu=0,Jd=1,Ci="",At="srgb",Vs="srgb-linear",Na="linear",dt="srgb";var cs=7680;var Zc=519,jd=512,Kd=513,Qd=514,cu=515,ef=516,tf=517,nf=518,sf=519,Jc=35044;var jc="300 es",li=2e3,la=2001,Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var no=Math.PI/180,Ml=180/Math.PI;function _r(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]).toLowerCase()}function kt(n,e,t){return Math.max(e,Math.min(t,n))}function rf(n,e){return(n%e+e)%e}function io(n,e,t){return(1-t)*n+t*e}function js(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],u=i[5],g=i[8],x=s[0],m=s[3],d=s[6],b=s[1],T=s[4],S=s[7],D=s[2],L=s[5],U=s[8];return r[0]=a*x+o*b+l*D,r[3]=a*m+o*T+l*L,r[6]=a*d+o*S+l*U,r[1]=c*x+h*b+f*D,r[4]=c*m+h*T+f*L,r[7]=c*d+h*S+f*U,r[2]=p*x+u*b+g*D,r[5]=p*m+u*T+g*L,r[8]=p*d+u*S+g*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,p=o*l-h*r,u=c*r-a*l,g=t*f+i*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=p*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=u*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(so.makeScale(e,t)),this}rotate(e){return this.premultiply(so.makeRotation(-e)),this}translate(e,t){return this.premultiply(so.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},so=new qe;function hu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function af(){let n=ca("canvas");return n.style.display="block",n}var Kc={};function rr(n){n in Kc||(Kc[n]=!0,console.warn(n))}function of(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function lf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function cf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var nt={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===dt&&(n.r=ci(n.r),n.g=ci(n.g),n.b=ci(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===dt&&(n.r=As(n.r),n.g=As(n.g),n.b=As(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ci?Na:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function As(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qc=[.64,.33,.3,.6,.15,.06],eh=[.2126,.7152,.0722],th=[.3127,.329],nh=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ih=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[Vs]:{primaries:Qc,whitePoint:th,transfer:Na,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:eh,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:Qc,whitePoint:th,transfer:dt,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:eh,outputColorSpaceConfig:{drawingBufferColorSpace:At}}});var hs,bl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hs===void 0&&(hs=ca("canvas")),hs.width=e.width,hs.height=e.height;let i=hs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ca("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ci(t[i]/255)*255):t[i]=ci(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hf=0,ha=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ro(s[a].image)):r.push(ro(s[a]))}else r=ro(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ro(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var uf=0,sn=class n extends Di{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=oi,s=oi,r=Wn,a=Qi,o=Un,l=hi,c=n.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=_r(),this.name="",this.source=new ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hr:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hr:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Kh;sn.DEFAULT_ANISOTROPY=1;var Rt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(u+1)/2,D=(d+1)/2,L=(h+p)/4,U=(f+x)/4,O=(g+m)/4;return T>S&&T>D?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=L/i,r=U/i):S>D?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=L/s,r=O/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=U/r,s=O/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-x)/b,this.z=(p-h)/b,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends Di{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new sn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ha(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends Sl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ua=class extends sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var El=class extends sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],p=r[a+0],u=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=p,e[t+1]=u,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==p||c!==u||h!==g){let m=1-o,d=l*p+c*u+h*g+f*x,b=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let D=Math.sqrt(T),L=Math.atan2(D,d*b);m=Math.sin(m*L)/D,o=Math.sin(o*L)/D}let S=o*b;if(l=l*m+p*S,c=c*m+u*S,h=h*m+g*S,f=f*m+x*S,m===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=D,c*=D,h*=D,f*=D}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],p=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*u-c*p,e[t+1]=l*g+h*p+c*f-o*u,e[t+2]=c*g+h*u+o*p-l*f,e[t+3]=h*g-o*f-l*p-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),p=l(i/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"YXZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"ZXY":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"ZYX":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"YZX":this._x=p*h*f+c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f-p*u*g;break;case"XZY":this._x=p*h*f-c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],p=i+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ao.copy(this).projectOnVector(e),this.sub(ao)}reflect(e){return this.sub(ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ao=new z,sh=new fn,di=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ir.copy(i.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ks),Lr.subVectors(this.max,Ks),us.subVectors(e.a,Ks),ds.subVectors(e.b,Ks),fs.subVectors(e.c,Ks),Si.subVectors(ds,us),Ei.subVectors(fs,ds),Gi.subVectors(us,fs);let t=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-Gi.z,Gi.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,Gi.z,0,-Gi.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-Gi.y,Gi.x,0];return!oo(t,us,ds,fs,Lr)||(t=[1,0,0,0,1,0,0,0,1],!oo(t,us,ds,fs,Lr))?!1:(Dr.crossVectors(Si,Ei),t=[Dr.x,Dr.y,Dr.z],oo(t,us,ds,fs,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ei=[new z,new z,new z,new z,new z,new z,new z,new z],In=new z,Ir=new di,us=new z,ds=new z,fs=new z,Si=new z,Ei=new z,Gi=new z,Ks=new z,Lr=new z,Dr=new z,Wi=new z;function oo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Wi.fromArray(n,r);let o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),h=i.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var df=new di,Qs=new z,lo=new z,Ui=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):df.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Qs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(lo)),this.expandByPoint(Qs.copy(e.center).sub(lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new z,co=new z,Ur=new z,wi=new z,ho=new z,Nr=new z,uo=new z,da=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){co.copy(e).add(t).multiplyScalar(.5),Ur.copy(t).sub(e).normalize(),wi.copy(this.origin).sub(co);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ur),o=wi.dot(this.direction),l=-wi.dot(Ur),c=wi.lengthSq(),h=Math.abs(1-a*a),f,p,u,g;if(h>0)if(f=a*l-o,p=a*o-l,g=r*h,f>=0)if(p>=-g)if(p<=g){let x=1/h;f*=x,p*=x,u=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(co).addScaledVector(Ur,p),u}intersectSphere(e,t){ti.subVectors(e.center,this.origin);let i=ti.dot(this.direction),s=ti.dot(ti)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,i,s,r){ho.subVectors(t,e),Nr.subVectors(i,e),uo.crossVectors(ho,Nr);let a=this.direction.dot(uo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wi.subVectors(this.origin,e);let l=o*this.direction.dot(Nr.crossVectors(wi,Nr));if(l<0)return null;let c=o*this.direction.dot(ho.cross(wi));if(c<0||l+c>a)return null;let h=-o*wi.dot(uo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class n{constructor(e,t,i,s,r,a,o,l,c,h,f,p,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,p,u,g,x,m)}set(e,t,i,s,r,a,o,l,c,h,f,p,u,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=p,d[3]=u,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=a*h,u=a*f,g=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+g*c,t[5]=p-x*c,t[9]=-o*l,t[2]=x-p*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,u=l*f,g=c*h,x=c*f;t[0]=p+x*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=x+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,u=l*f,g=c*h,x=c*f;t[0]=p-x*o,t[4]=-a*f,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=x-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,u=a*f,g=o*h,x=o*f;t[0]=l*h,t[4]=g*c-u,t[8]=p*c+x,t[1]=l*f,t[5]=x*c+p,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,u=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-p*f,t[8]=g*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*f+g,t[10]=p-x*f}else if(e.order==="XZY"){let p=a*l,u=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=p*f+x,t[5]=a*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=o*h,t[10]=x*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ff,e,pf)}lookAt(e,t,i){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),Ti.crossVectors(i,un),Ti.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ti.crossVectors(i,un)),Ti.normalize(),Fr.crossVectors(un,Ti),s[0]=Ti.x,s[4]=Fr.x,s[8]=un.x,s[1]=Ti.y,s[5]=Fr.y,s[9]=un.y,s[2]=Ti.z,s[6]=Fr.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],u=i[13],g=i[2],x=i[6],m=i[10],d=i[14],b=i[3],T=i[7],S=i[11],D=i[15],L=s[0],U=s[4],O=s[8],v=s[12],y=s[1],_=s[5],A=s[9],C=s[13],P=s[2],I=s[6],E=s[10],F=s[14],N=s[3],B=s[7],H=s[11],k=s[15];return r[0]=a*L+o*y+l*P+c*N,r[4]=a*U+o*_+l*I+c*B,r[8]=a*O+o*A+l*E+c*H,r[12]=a*v+o*C+l*F+c*k,r[1]=h*L+f*y+p*P+u*N,r[5]=h*U+f*_+p*I+u*B,r[9]=h*O+f*A+p*E+u*H,r[13]=h*v+f*C+p*F+u*k,r[2]=g*L+x*y+m*P+d*N,r[6]=g*U+x*_+m*I+d*B,r[10]=g*O+x*A+m*E+d*H,r[14]=g*v+x*C+m*F+d*k,r[3]=b*L+T*y+S*P+D*N,r[7]=b*U+T*_+S*I+D*B,r[11]=b*O+T*A+S*E+D*H,r[15]=b*v+T*C+S*F+D*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],p=e[10],u=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*f-s*c*f-r*o*p+i*c*p+s*o*u-i*l*u)+x*(+t*l*u-t*c*p+r*a*p-s*a*u+s*c*h-r*l*h)+m*(+t*c*f-t*o*u-r*a*f+i*a*u+r*o*h-i*c*h)+d*(-s*o*h-t*l*f+t*o*p+s*a*f-i*a*p+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],p=e[10],u=e[11],g=e[12],x=e[13],m=e[14],d=e[15],b=f*m*c-x*p*c+x*l*u-o*m*u-f*l*d+o*p*d,T=g*p*c-h*m*c-g*l*u+a*m*u+h*l*d-a*p*d,S=h*x*c-g*f*c+g*o*u-a*x*u-h*o*d+a*f*d,D=g*f*l-h*x*l-g*o*p+a*x*p+h*o*m-a*f*m,L=t*b+i*T+s*S+r*D;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return e[0]=b*U,e[1]=(x*p*r-f*m*r-x*s*u+i*m*u+f*s*d-i*p*d)*U,e[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*d+i*l*d)*U,e[3]=(f*l*r-o*p*r-f*s*c+i*p*c+o*s*u-i*l*u)*U,e[4]=T*U,e[5]=(h*m*r-g*p*r+g*s*u-t*m*u-h*s*d+t*p*d)*U,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*d-t*l*d)*U,e[7]=(a*p*r-h*l*r+h*s*c-t*p*c-a*s*u+t*l*u)*U,e[8]=S*U,e[9]=(g*f*r-h*x*r-g*i*u+t*x*u+h*i*d-t*f*d)*U,e[10]=(a*x*r-g*o*r+g*i*c-t*x*c-a*i*d+t*o*d)*U,e[11]=(h*o*r-a*f*r-h*i*c+t*f*c+a*i*u-t*o*u)*U,e[12]=D*U,e[13]=(h*x*s-g*f*s+g*i*p-t*x*p-h*i*m+t*f*m)*U,e[14]=(g*o*s-a*x*s-g*i*l+t*x*l+a*i*m-t*o*m)*U,e[15]=(a*f*s-h*o*s+h*i*l-t*f*l-a*i*p+t*o*p)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,p=r*c,u=r*h,g=r*f,x=a*h,m=a*f,d=o*f,b=l*c,T=l*h,S=l*f,D=i.x,L=i.y,U=i.z;return s[0]=(1-(x+d))*D,s[1]=(u+S)*D,s[2]=(g-T)*D,s[3]=0,s[4]=(u-S)*L,s[5]=(1-(p+d))*L,s[6]=(m+b)*L,s[7]=0,s[8]=(g+T)*U,s[9]=(m-b)*U,s[10]=(1-(p+x))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ps.set(s[0],s[1],s[2]).length(),a=ps.set(s[4],s[5],s[6]).length(),o=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ln.copy(this);let c=1/r,h=1/a,f=1/o;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=f,Ln.elements[9]*=f,Ln.elements[10]*=f,t.setFromRotationMatrix(Ln),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=li){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),u,g;if(o===li)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===la)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=li){let l=this.elements,c=1/(t-e),h=1/(i-s),f=1/(a-r),p=(t+e)*c,u=(i+s)*h,g,x;if(o===li)g=(a+r)*f,x=-2*f;else if(o===la)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ps=new z,Ln=new ht,ff=new z(0,0,0),pf=new z(1,1,1),Ti=new z,Fr=new z,un=new z,rh=new ht,ah=new fn,rn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ah.setFromEuler(this),this.setFromQuaternion(ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mf=0,oh=new z,ms=new fn,ni=new ht,Or=new z,er=new z,gf=new z,xf=new fn,lh=new z(1,0,0),ch=new z(0,1,0),hh=new z(0,0,1),uh={type:"added"},_f={type:"removed"},gs={type:"childadded",child:null},fo={type:"childremoved",child:null},Yt=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new rn,i=new fn,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new qe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(lh,e)}rotateY(e){return this.rotateOnAxis(ch,e)}rotateZ(e){return this.rotateOnAxis(hh,e)}translateOnAxis(e,t){return oh.copy(e).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lh,e)}translateY(e){return this.translateOnAxis(ch,e)}translateZ(e){return this.translateOnAxis(hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Or.copy(e):Or.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(er,Or,this.up):ni.lookAt(Or,er,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(ni),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uh),gs.child=e,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_f),fo.child=e,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uh),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,xf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),p=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Yt.DEFAULT_UP=new z(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new z,ii=new z,po=new z,si=new z,xs=new z,_s=new z,dh=new z,mo=new z,go=new z,xo=new z,_o=new Rt,vo=new Rt,yo=new Rt,ji=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Dn.subVectors(e,t),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Dn.subVectors(s,t),ii.subVectors(i,t),po.subVectors(e,t);let a=Dn.dot(Dn),o=Dn.dot(ii),l=Dn.dot(po),c=ii.dot(ii),h=ii.dot(po),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-u-g,g,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return _o.setScalar(0),vo.setScalar(0),yo.setScalar(0),_o.fromBufferAttribute(e,t),vo.fromBufferAttribute(e,i),yo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_o,r.x),a.addScaledVector(vo,r.y),a.addScaledVector(yo,r.z),a}static isFrontFacing(e,t,i,s){return Dn.subVectors(i,t),ii.subVectors(e,t),Dn.cross(ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Dn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;xs.subVectors(s,i),_s.subVectors(r,i),mo.subVectors(e,i);let l=xs.dot(mo),c=_s.dot(mo);if(l<=0&&c<=0)return t.copy(i);go.subVectors(e,s);let h=xs.dot(go),f=_s.dot(go);if(h>=0&&f<=h)return t.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(xs,a);xo.subVectors(e,r);let u=xs.dot(xo),g=_s.dot(xo);if(g>=0&&u<=g)return t.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(_s,o);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return dh.subVectors(r,s),o=(f-h)/(f-h+(u-g)),t.copy(s).addScaledVector(dh,o);let d=1/(m+x+p);return a=x*d,o=p*d,t.copy(i).addScaledVector(xs,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Br={h:0,s:0,l:0};function Mo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=rf(e,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Mo(a,r,e+1/3),this.g=Mo(a,r,e),this.b=Mo(a,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=At){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let i=uu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return nt.fromWorkingColorSpace(Wt.copy(this),e),Math.round(kt(Wt.r*255,0,255))*65536+Math.round(kt(Wt.g*255,0,255))*256+Math.round(kt(Wt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Wt.copy(this),t);let i=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=At){nt.fromWorkingColorSpace(Wt.copy(this),e);let t=Wt.r,i=Wt.g,s=Wt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Br);let i=io(Ai.h,Br.h,t),s=io(Ai.s,Br.s,t),r=io(Ai.l,Br.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Ve;Ve.NAMES=uu;var vf=0,Ni=class extends Di{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=_r(),this.name="",this.blending=ws,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=Oo,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fo&&(i.blendSrc=this.blendSrc),this.blendDst!==Oo&&(i.blendDst=this.blendDst),this.blendEquation!==Ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Us=class extends Ni{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new z,kr=new Pe,wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jc,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix3(e),this.setXY(t,kr.x,kr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=js(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=js(t,this.array)),t}setX(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=js(t,this.array)),t}setY(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=js(t,this.array)),t}setW(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),s=nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jc&&(e.usage=this.usage),e}};var pa=class extends wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ma=class extends wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var st=class extends wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},yf=0,Mn=new ht,bo=new Yt,vs=new z,dn=new di,tr=new di,Ot=new z,Lt=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hu(e)?ma:pa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,i){return Mn.makeTranslation(e,t,i),this.applyMatrix4(Mn),this}scale(e,t,i){return Mn.makeScale(e,t,i),this.applyMatrix4(Mn),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(dn.min,tr.min),dn.expandByPoint(Ot),Ot.addVectors(dn.max,tr.max),dn.expandByPoint(Ot)):(dn.expandByPoint(tr.min),dn.expandByPoint(tr.max))}dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ot.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(e,c),Ot.add(vs)),s=Math.max(s,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let O=0;O<i.count;O++)o[O]=new z,l[O]=new z;let c=new z,h=new z,f=new z,p=new Pe,u=new Pe,g=new Pe,x=new z,m=new z;function d(O,v,y){c.fromBufferAttribute(i,O),h.fromBufferAttribute(i,v),f.fromBufferAttribute(i,y),p.fromBufferAttribute(r,O),u.fromBufferAttribute(r,v),g.fromBufferAttribute(r,y),h.sub(c),f.sub(c),u.sub(p),g.sub(p);let _=1/(u.x*g.y-g.x*u.y);isFinite(_)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(_),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(_),o[O].add(x),o[v].add(x),o[y].add(x),l[O].add(m),l[v].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let O=0,v=b.length;O<v;++O){let y=b[O],_=y.start,A=y.count;for(let C=_,P=_+A;C<P;C+=3)d(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let T=new z,S=new z,D=new z,L=new z;function U(O){D.fromBufferAttribute(s,O),L.copy(D);let v=o[O];T.copy(v),T.sub(D.multiplyScalar(D.dot(v))).normalize(),S.crossVectors(L,v);let _=S.dot(l[O])<0?-1:1;a.setXYZW(O,T.x,T.y,T.z,_)}for(let O=0,v=b.length;O<v;++O){let y=b[O],_=y.start,A=y.count;for(let C=_,P=_+A;C<P;C+=3)U(e.getX(C+0)),U(e.getX(C+1)),U(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,f=new z;if(e)for(let p=0,u=e.count;p<u;p+=3){let g=e.getX(p+0),x=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=t.count;p<u;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let d=0;d<h;d++)p[g++]=c[u++]}return new wt(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=e(p,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fh=new ht,Xi=new da,zr=new Ui,ph=new z,Hr=new z,Vr=new z,Gr=new z,So=new z,Wr=new z,mh=new z,Xr=new z,he=class extends Yt{constructor(e=new Lt,t=new Us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Wr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(So.fromBufferAttribute(f,e),a?Wr.addScaledVector(So,h):Wr.addScaledVector(So.sub(t),h))}t.add(Wr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zr.copy(i.boundingSphere),zr.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(zr.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(zr,ph)===null||Xi.origin.distanceToSquared(ph)>(e.far-e.near)**2))&&(fh.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(fh),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=a[m.materialIndex],b=Math.max(m.start,u.start),T=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let S=b,D=T;S<D;S+=3){let L=o.getX(S),U=o.getX(S+1),O=o.getX(S+2);s=qr(this,d,e,i,c,h,f,L,U,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let b=o.getX(m),T=o.getX(m+1),S=o.getX(m+2);s=qr(this,a,e,i,c,h,f,b,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=a[m.materialIndex],b=Math.max(m.start,u.start),T=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=b,D=T;S<D;S+=3){let L=S,U=S+1,O=S+2;s=qr(this,d,e,i,c,h,f,L,U,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let b=m,T=m+1,S=m+2;s=qr(this,a,e,i,c,h,f,b,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Mf(n,e,t,i,s,r,a,o){let l;if(e.side===qt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Li,o),l===null)return null;Xr.copy(o),Xr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xr);return c<t.near||c>t.far?null:{distance:c,point:Xr.clone(),object:n}}function qr(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Hr),n.getVertexPosition(l,Vr),n.getVertexPosition(c,Gr);let h=Mf(n,e,t,i,Hr,Vr,Gr,mh);if(h){let f=new z;ji.getBarycoord(mh,Hr,Vr,Gr,f),s&&(h.uv=ji.getInterpolatedAttribute(s,o,l,c,f,new Pe)),r&&(h.uv1=ji.getInterpolatedAttribute(r,o,l,c,f,new Pe)),a&&(h.normal=ji.getInterpolatedAttribute(a,o,l,c,f,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new z,materialIndex:0};ji.getNormal(Hr,Vr,Gr,p.normal),h.face=p,h.barycoord=f}return h}var Je=class n extends Lt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],p=0,u=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(f,2));function g(x,m,d,b,T,S,D,L,U,O,v){let y=S/U,_=D/O,A=S/2,C=D/2,P=L/2,I=U+1,E=O+1,F=0,N=0,B=new z;for(let H=0;H<E;H++){let k=H*_-C;for(let V=0;V<I;V++){let Z=V*y-A;B[x]=Z*b,B[m]=k*T,B[d]=P,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[d]=L>0?1:-1,h.push(B.x,B.y,B.z),f.push(V/U),f.push(1-H/O),F+=1}}for(let H=0;H<O;H++)for(let k=0;k<U;k++){let V=p+k+I*H,Z=p+k+I*(H+1),X=p+(k+1)+I*(H+1),te=p+(k+1)+I*H;l.push(V,Z,te),l.push(Z,X,te),N+=6}o.addGroup(u,N,v),u+=N,p+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Jt(n){let e={};for(let t=0;t<n.length;t++){let i=Ns(n[t]);for(let s in i)e[s]=i[s]}return e}function bf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function du(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Sf={clone:Ns,merge:Jt},Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends Ni{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=bf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ga=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=li}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new z,gh=new Pe,xh=new Pe,Xt=class extends ga{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ml*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,gh,xh),t.subVectors(xh,gh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(no*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ys=-90,Ms=1,wl=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(ys,Ms,e,t);s.layers=this.layers,this.add(s);let r=new Xt(ys,Ms,e,t);r.layers=this.layers,this.add(r);let a=new Xt(ys,Ms,e,t);a.layers=this.layers,this.add(a);let o=new Xt(ys,Ms,e,t);o.layers=this.layers,this.add(o);let l=new Xt(ys,Ms,e,t);l.layers=this.layers,this.add(l);let c=new Xt(ys,Ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===la)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,p,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},xa=class extends sn{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ps,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tl=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new xa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Je(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:Pi});r.uniforms.tEquirect.value=t;let a=new he(s,r),o=t.minFilter;return t.minFilter===Qi&&(t.minFilter=Wn),new wl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Eo=new z,Tf=new z,Af=new qe,ai=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Eo.subVectors(i,t).cross(Tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Eo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Af.getNormalMatrix(e),s=this.coplanarPoint(Eo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Ui,Yr=new z,dr=class{constructor(e=new ai,t=new ai,i=new ai,s=new ai,r=new ai,a=new ai){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],p=s[7],u=s[8],g=s[9],x=s[10],m=s[11],d=s[12],b=s[13],T=s[14],S=s[15];if(i[0].setComponents(l-r,p-c,m-u,S-d).normalize(),i[1].setComponents(l+r,p+c,m+u,S+d).normalize(),i[2].setComponents(l+a,p+h,m+g,S+b).normalize(),i[3].setComponents(l-a,p-h,m-g,S-b).normalize(),i[4].setComponents(l-o,p-f,m-x,S-T).normalize(),t===li)i[5].setComponents(l+o,p+f,m+x,S+T).normalize();else if(t===la)i[5].setComponents(o,f,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Yr.x=s.normal.x>0?e.max.x:e.min.x,Yr.y=s.normal.y>0?e.max.y:e.min.y,Yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fu(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Rf(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<f.length;u++){let g=f[p],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,f[p]=x)}f.length=p+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var pt=class n extends Lt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,p=t/l,u=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let b=d*p-a;for(let T=0;T<c;T++){let S=T*f-r;g.push(S,-b,0),x.push(0,0,1),m.push(T/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<o;b++){let T=b+c*d,S=b+c*(d+1),D=b+1+c*(d+1),L=b+1+c*d;u.push(T,S,L),u.push(S,D,L)}this.setIndex(u),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pf=`#ifdef USE_ALPHAHASH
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
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nf=`#ifdef USE_AOMAP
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
#endif`,Ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Of=`#ifdef USE_BATCHING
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
#endif`,Bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Gf=`#ifdef USE_BUMPMAP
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kf=`#define PI 3.141592653589793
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
} // validated`,Qf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ep=`vec3 transformedNormal = objectNormal;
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
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gp=`#ifdef USE_GRADIENTMAP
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
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tp=`PhysicalMaterial material;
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
#endif`,Ap=`struct PhysicalMaterial {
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
}`,Rp=`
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jp=`#ifdef USE_NORMALMAP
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
#endif`,Kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fm=`float getShadowMask() {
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
}`,pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`#include <common>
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
}`,Nm=`#if DEPTH_PACKING == 3200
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
}`,Fm=`#define DISTANCE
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
}`,Om=`#define DISTANCE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`uniform float scale;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define MATCAP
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
}`,$m=`#define NORMAL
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
}`,Zm=`#define NORMAL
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
}`,Jm=`#define PHONG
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
}`,jm=`#define PHONG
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
}`,Km=`#define STANDARD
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
}`,Qm=`#define STANDARD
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
}`,e0=`#define TOON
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
}`,t0=`#define TOON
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
}`,n0=`uniform float size;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 color;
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
}`,a0=`uniform float rotation;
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
}`,o0=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Cf,alphahash_pars_fragment:Pf,alphamap_fragment:If,alphamap_pars_fragment:Lf,alphatest_fragment:Df,alphatest_pars_fragment:Uf,aomap_fragment:Nf,aomap_pars_fragment:Ff,batching_pars_vertex:Of,batching_vertex:Bf,begin_vertex:kf,beginnormal_vertex:zf,bsdfs:Hf,iridescence_fragment:Vf,bumpmap_pars_fragment:Gf,clipping_planes_fragment:Wf,clipping_planes_pars_fragment:Xf,clipping_planes_pars_vertex:qf,clipping_planes_vertex:Yf,color_fragment:$f,color_pars_fragment:Zf,color_pars_vertex:Jf,color_vertex:jf,common:Kf,cube_uv_reflection_fragment:Qf,defaultnormal_vertex:ep,displacementmap_pars_vertex:tp,displacementmap_vertex:np,emissivemap_fragment:ip,emissivemap_pars_fragment:sp,colorspace_fragment:rp,colorspace_pars_fragment:ap,envmap_fragment:op,envmap_common_pars_fragment:lp,envmap_pars_fragment:cp,envmap_pars_vertex:hp,envmap_physical_pars_fragment:Mp,envmap_vertex:up,fog_vertex:dp,fog_pars_vertex:fp,fog_fragment:pp,fog_pars_fragment:mp,gradientmap_pars_fragment:gp,lightmap_pars_fragment:xp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:vp,lights_pars_begin:yp,lights_toon_fragment:bp,lights_toon_pars_fragment:Sp,lights_phong_fragment:Ep,lights_phong_pars_fragment:wp,lights_physical_fragment:Tp,lights_physical_pars_fragment:Ap,lights_fragment_begin:Rp,lights_fragment_maps:Cp,lights_fragment_end:Pp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Up,map_fragment:Np,map_pars_fragment:Fp,map_particle_fragment:Op,map_particle_pars_fragment:Bp,metalnessmap_fragment:kp,metalnessmap_pars_fragment:zp,morphinstance_vertex:Hp,morphcolor_vertex:Vp,morphnormal_vertex:Gp,morphtarget_pars_vertex:Wp,morphtarget_vertex:Xp,normal_fragment_begin:qp,normal_fragment_maps:Yp,normal_pars_fragment:$p,normal_pars_vertex:Zp,normal_vertex:Jp,normalmap_pars_fragment:jp,clearcoat_normal_fragment_begin:Kp,clearcoat_normal_fragment_maps:Qp,clearcoat_pars_fragment:em,iridescence_pars_fragment:tm,opaque_fragment:nm,packing:im,premultiplied_alpha_fragment:sm,project_vertex:rm,dithering_fragment:am,dithering_pars_fragment:om,roughnessmap_fragment:lm,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:hm,shadowmap_pars_vertex:um,shadowmap_vertex:dm,shadowmask_pars_fragment:fm,skinbase_vertex:pm,skinning_pars_vertex:mm,skinning_vertex:gm,skinnormal_vertex:xm,specularmap_fragment:_m,specularmap_pars_fragment:vm,tonemapping_fragment:ym,tonemapping_pars_fragment:Mm,transmission_fragment:bm,transmission_pars_fragment:Sm,uv_pars_fragment:Em,uv_pars_vertex:wm,uv_vertex:Tm,worldpos_vertex:Am,background_vert:Rm,background_frag:Cm,backgroundCube_vert:Pm,backgroundCube_frag:Im,cube_vert:Lm,cube_frag:Dm,depth_vert:Um,depth_frag:Nm,distanceRGBA_vert:Fm,distanceRGBA_frag:Om,equirect_vert:Bm,equirect_frag:km,linedashed_vert:zm,linedashed_frag:Hm,meshbasic_vert:Vm,meshbasic_frag:Gm,meshlambert_vert:Wm,meshlambert_frag:Xm,meshmatcap_vert:qm,meshmatcap_frag:Ym,meshnormal_vert:$m,meshnormal_frag:Zm,meshphong_vert:Jm,meshphong_frag:jm,meshphysical_vert:Km,meshphysical_frag:Qm,meshtoon_vert:e0,meshtoon_frag:t0,points_vert:n0,points_frag:i0,shadow_vert:s0,shadow_frag:r0,sprite_vert:a0,sprite_frag:o0},ge={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Gn={basic:{uniforms:Jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ve(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Jt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Jt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ve(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Jt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Jt([ge.points,ge.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Jt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Jt([ge.common,ge.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Jt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Jt([ge.sprite,ge.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Jt([ge.common,ge.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Jt([ge.lights,ge.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Gn.physical={uniforms:Jt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var $r={r:0,b:0,g:0},Yi=new rn,l0=new ht;function c0(n,e,t,i,s,r,a){let o=new Ve(0),l=r===!0?0:1,c,h,f=null,p=0,u=null;function g(b){let T=b.isScene===!0?b.background:null;return T&&T.isTexture&&(T=(b.backgroundBlurriness>0?t:e).get(T)),T}function x(b){let T=!1,S=g(b);S===null?d(o,l):S&&S.isColor&&(d(S,1),T=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,T){let S=g(T);S&&(S.isCubeTexture||S.mapping===Ua)?(h===void 0&&(h=new he(new Je(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Ns(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Yi.copy(T.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(l0.makeRotationFromEuler(Yi)),h.material.toneMapped=nt.getTransfer(S.colorSpace)!==dt,(f!==S||p!==S.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=S,p=S.version,u=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new he(new pt(2,2),new qn({name:"BackgroundMaterial",uniforms:Ns(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=nt.getTransfer(S.colorSpace)!==dt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||p!==S.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,p=S.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,T){b.getRGB($r,du(n)),i.buffers.color.setClear($r.r,$r.g,$r.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(b,T=1){o.set(b),l=T,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(o,l)},render:x,addToRenderList:m}}function h0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(y,_,A,C,P){let I=!1,E=f(C,A,_);r!==E&&(r=E,c(r.object)),I=u(y,C,A,P),I&&g(y,C,A,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,S(y,_,A,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function f(y,_,A){let C=A.wireframe===!0,P=i[y.id];P===void 0&&(P={},i[y.id]=P);let I=P[_.id];I===void 0&&(I={},P[_.id]=I);let E=I[C];return E===void 0&&(E=p(l()),I[C]=E),E}function p(y){let _=[],A=[],C=[];for(let P=0;P<t;P++)_[P]=0,A[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:A,attributeDivisors:C,object:y,attributes:{},index:null}}function u(y,_,A,C){let P=r.attributes,I=_.attributes,E=0,F=A.getAttributes();for(let N in F)if(F[N].location>=0){let H=P[N],k=I[N];if(k===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(k=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(k=y.instanceColor)),H===void 0||H.attribute!==k||k&&H.data!==k.data)return!0;E++}return r.attributesNum!==E||r.index!==C}function g(y,_,A,C){let P={},I=_.attributes,E=0,F=A.getAttributes();for(let N in F)if(F[N].location>=0){let H=I[N];H===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(H=y.instanceColor));let k={};k.attribute=H,H&&H.data&&(k.data=H.data),P[N]=k,E++}r.attributes=P,r.attributesNum=E,r.index=C}function x(){let y=r.newAttributes;for(let _=0,A=y.length;_<A;_++)y[_]=0}function m(y){d(y,0)}function d(y,_){let A=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;A[y]=1,C[y]===0&&(n.enableVertexAttribArray(y),C[y]=1),P[y]!==_&&(n.vertexAttribDivisor(y,_),P[y]=_)}function b(){let y=r.newAttributes,_=r.enabledAttributes;for(let A=0,C=_.length;A<C;A++)_[A]!==y[A]&&(n.disableVertexAttribArray(A),_[A]=0)}function T(y,_,A,C,P,I,E){E===!0?n.vertexAttribIPointer(y,_,A,P,I):n.vertexAttribPointer(y,_,A,C,P,I)}function S(y,_,A,C){x();let P=C.attributes,I=A.getAttributes(),E=_.defaultAttributeValues;for(let F in I){let N=I[F];if(N.location>=0){let B=P[F];if(B===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(B=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(B=y.instanceColor)),B!==void 0){let H=B.normalized,k=B.itemSize,V=e.get(B);if(V===void 0)continue;let Z=V.buffer,X=V.type,te=V.bytesPerElement,ce=X===n.INT||X===n.UNSIGNED_INT||B.gpuType===oc;if(B.isInterleavedBufferAttribute){let re=B.data,we=re.stride,Ne=B.offset;if(re.isInstancedInterleavedBuffer){for(let Be=0;Be<N.locationSize;Be++)d(N.location+Be,re.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Be=0;Be<N.locationSize;Be++)m(N.location+Be);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Be=0;Be<N.locationSize;Be++)T(N.location+Be,k/N.locationSize,X,H,we*te,(Ne+k/N.locationSize*Be)*te,ce)}else{if(B.isInstancedBufferAttribute){for(let re=0;re<N.locationSize;re++)d(N.location+re,B.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let re=0;re<N.locationSize;re++)m(N.location+re);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let re=0;re<N.locationSize;re++)T(N.location+re,k/N.locationSize,X,H,k*te,k/N.locationSize*re*te,ce)}}else if(E!==void 0){let H=E[F];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(N.location,H);break;case 3:n.vertexAttrib3fv(N.location,H);break;case 4:n.vertexAttrib4fv(N.location,H);break;default:n.vertexAttrib1fv(N.location,H)}}}}b()}function D(){O();for(let y in i){let _=i[y];for(let A in _){let C=_[A];for(let P in C)h(C[P].object),delete C[P];delete _[A]}delete i[y]}}function L(y){if(i[y.id]===void 0)return;let _=i[y.id];for(let A in _){let C=_[A];for(let P in C)h(C[P].object),delete C[P];delete _[A]}delete i[y.id]}function U(y){for(let _ in i){let A=i[_];if(A[y.id]===void 0)continue;let C=A[y.id];for(let P in C)h(C[P].object),delete C[P];delete A[y.id]}}function O(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:v,dispose:D,releaseStatesOfGeometry:L,releaseStatesOfProgram:U,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function u0(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];t.update(u,i,1)}function l(c,h,f,p){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)a(c[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*p[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function d0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==Un&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let O=U===xr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==hi&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Xn&&!O)}function l(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,L=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:S,vertexTextures:D,maxSamples:L}}function f0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ai,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,T=b*4,S=d.clippingState||null;l.value=S,S=h(g,p,T,u);for(let D=0;D!==T;++D)S[D]=t[D];d.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,p,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=u+x*4,b=p.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,S=u;T!==x;++T,S+=4)a.copy(f[T]).applyMatrix4(b,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function p0(n){let e=new WeakMap;function t(a,o){return o===Xo?a.mapping=Ps:o===qo&&(a.mapping=Is),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Xo||o===qo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Tl(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var _a=class extends ga{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Es=4,_h=[.125,.215,.35,.446,.526,.582],Ki=20,wo=new _a,vh=new Ve,To=null,Ao=0,Ro=0,Co=!1,Zi=(1+Math.sqrt(5))/2,bs=1/Zi,yh=[new z(-Zi,bs,0),new z(Zi,bs,0),new z(-bs,0,Zi),new z(bs,0,Zi),new z(0,Zi,-bs),new z(0,Zi,bs),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],va=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){To=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(To,Ao,Ro),this._renderer.xr.enabled=Co,e.scissorTest=!1,Zr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),To=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:xr,format:Un,colorSpace:Vs,depthBuffer:!1},s=Mh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=m0(r)),this._blurMaterial=g0(r,e,t)}return s}_compileMaterial(e){let t=new he(this._lodPlanes[0],e);this._renderer.compile(t,wo)}_sceneToCubeUV(e,t,i,s){let o=new Xt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(vh),h.toneMapping=Ii,h.autoClear=!1;let u=new Us({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),g=new he(new Je,u),x=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,x=!0):(u.color.copy(vh),x=!0);for(let d=0;d<6;d++){let b=d%3;b===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):b===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let T=this._cubeSize;Zr(s,b*T,d>2?T:0,T,T),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ps||e.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new he(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Zr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,wo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=yh[(s-r-1)%yh.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new he(this._lodPlanes[s],c),p=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ki-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let d=[],b=0;for(let U=0;U<Ki;++U){let O=U/x,v=Math.exp(-O*O/2);d.push(v),U===0?b+=v:U<m&&(b+=2*v)}for(let U=0;U<d.length;U++)d[U]=d[U]/b;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:T}=this;p.dTheta.value=g,p.mipInt.value=T-i;let S=this._sizeLods[s],D=3*S*(s>T-Es?s-T+Es:0),L=4*(this._cubeSize-S);Zr(t,D,L,3*S,2*S),l.setRenderTarget(t),l.render(f,wo)}};function m0(n){let e=[],t=[],i=[],s=n,r=n-Es+1+_h.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Es?l=_h[a-n+Es-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,d=1,b=new Float32Array(x*g*u),T=new Float32Array(m*g*u),S=new Float32Array(d*g*u);for(let L=0;L<u;L++){let U=L%3*2/3-1,O=L>2?0:-1,v=[U,O,0,U+2/3,O,0,U+2/3,O+1,0,U,O,0,U+2/3,O+1,0,U,O+1,0];b.set(v,x*g*L),T.set(p,m*g*L);let y=[L,L,L,L,L,L];S.set(y,d*g*L)}let D=new Lt;D.setAttribute("position",new wt(b,x)),D.setAttribute("uv",new wt(T,m)),D.setAttribute("faceIndex",new wt(S,d)),e.push(D),s>Es&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Mh(n,e,t){let i=new ui(n,e,t);return i.texture.mapping=Ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function g0(n,e,t){let i=new Float32Array(Ki),s=new z(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function bh(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Sh(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function pc(){return`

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
	`}function x0(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Xo||l===qo,h=l===Ps||l===Is;if(c||h){let f=e.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new va(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new va(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function _0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&rr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function v0(n,e,t,i){let s={},r=new WeakMap;function a(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);for(let g in p.morphAttributes){let x=p.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}p.removeEventListener("dispose",a),delete s[p.id];let u=r.get(p);u&&(e.remove(u),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(f){let p=f.attributes;for(let g in p)e.update(p[g],n.ARRAY_BUFFER);let u=f.morphAttributes;for(let g in u){let x=u[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],n.ARRAY_BUFFER)}}function c(f){let p=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let b=u.array;x=u.version;for(let T=0,S=b.length;T<S;T+=3){let D=b[T+0],L=b[T+1],U=b[T+2];p.push(D,L,L,U,U,D)}}else if(g!==void 0){let b=g.array;x=g.version;for(let T=0,S=b.length/3-1;T<S;T+=3){let D=T+0,L=T+1,U=T+2;p.push(D,L,L,U,U,D)}}else return;let m=new(hu(p)?ma:pa)(p,1);m.version=x;let d=r.get(f);d&&e.remove(d),r.set(f,m)}function h(f){let p=r.get(f);if(p){let u=f.index;u!==null&&p.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function y0(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){n.drawElements(i,u,r,p*a),t.update(u,i,1)}function c(p,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,p*a,g),t.update(u,i,g))}function h(p,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=u[d];t.update(m,i,1)}function f(p,u,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/a,u[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,p,0,x,0,g);let d=0;for(let b=0;b<g;b++)d+=u[b]*x[b];t.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function M0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function b0(n,e,t){let i=new WeakMap,s=new Rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==f){let v=function(){U.dispose(),i.delete(o),o.removeEventListener("dispose",v)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],T=0;u===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let S=o.attributes.position.count*T,D=1;S>e.maxTextureSize&&(D=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let L=new Float32Array(S*D*4*f),U=new ua(L,S,D,f);U.type=Xn,U.needsUpdate=!0;let O=T*4;for(let y=0;y<f;y++){let _=m[y],A=d[y],C=b[y],P=S*D*4*y;for(let I=0;I<_.count;I++){let E=I*O;u===!0&&(s.fromBufferAttribute(_,I),L[P+E+0]=s.x,L[P+E+1]=s.y,L[P+E+2]=s.z,L[P+E+3]=0),g===!0&&(s.fromBufferAttribute(A,I),L[P+E+4]=s.x,L[P+E+5]=s.y,L[P+E+6]=s.z,L[P+E+7]=0),x===!0&&(s.fromBufferAttribute(C,I),L[P+E+8]=s.x,L[P+E+9]=s.y,L[P+E+10]=s.z,L[P+E+11]=C.itemSize===4?s.w:1)}}p={count:f,texture:U,size:new Pe(S,D)},i.set(o,p),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function S0(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var ya=class extends sn{constructor(e,t,i,s,r,a,o,l,c,h=Ts){if(h!==Ts&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ts&&(i=es),i===void 0&&h===Ds&&(i=Ls),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jt,this.minFilter=l!==void 0?l:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pu=new sn,Eh=new ya(1,1),mu=new ua,gu=new El,xu=new xa,wh=[],Th=[],Ah=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function Gs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=wh[s];if(r===void 0&&(r=new Float32Array(s),wh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ft(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fa(n,e){let t=Th[e];t===void 0&&(t=new Int32Array(e),Th[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function E0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function w0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Ft(t,e)}}function T0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Ft(t,e)}}function A0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Ft(t,e)}}function R0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Ch.set(i),n.uniformMatrix2fv(this.addr,!1,Ch),Ft(t,i)}}function C0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Rh.set(i),n.uniformMatrix3fv(this.addr,!1,Rh),Ft(t,i)}}function P0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Ah.set(i),n.uniformMatrix4fv(this.addr,!1,Ah),Ft(t,i)}}function I0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function L0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Ft(t,e)}}function D0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Ft(t,e)}}function U0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Ft(t,e)}}function N0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function F0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Ft(t,e)}}function O0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Ft(t,e)}}function B0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Ft(t,e)}}function k0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Eh.compareFunction=cu,r=Eh):r=pu,t.setTexture2D(e||r,s)}function z0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gu,s)}function H0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||xu,s)}function V0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||mu,s)}function G0(n){switch(n){case 5126:return E0;case 35664:return w0;case 35665:return T0;case 35666:return A0;case 35674:return R0;case 35675:return C0;case 35676:return P0;case 5124:case 35670:return I0;case 35667:case 35671:return L0;case 35668:case 35672:return D0;case 35669:case 35673:return U0;case 5125:return N0;case 36294:return F0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return V0}}function W0(n,e){n.uniform1fv(this.addr,e)}function X0(n,e){let t=Gs(e,this.size,2);n.uniform2fv(this.addr,t)}function q0(n,e){let t=Gs(e,this.size,3);n.uniform3fv(this.addr,t)}function Y0(n,e){let t=Gs(e,this.size,4);n.uniform4fv(this.addr,t)}function $0(n,e){let t=Gs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Z0(n,e){let t=Gs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function J0(n,e){let t=Gs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function j0(n,e){n.uniform1iv(this.addr,e)}function K0(n,e){n.uniform2iv(this.addr,e)}function Q0(n,e){n.uniform3iv(this.addr,e)}function eg(n,e){n.uniform4iv(this.addr,e)}function tg(n,e){n.uniform1uiv(this.addr,e)}function ng(n,e){n.uniform2uiv(this.addr,e)}function ig(n,e){n.uniform3uiv(this.addr,e)}function sg(n,e){n.uniform4uiv(this.addr,e)}function rg(n,e,t){let i=this.cache,s=e.length,r=Fa(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||pu,r[a])}function ag(n,e,t){let i=this.cache,s=e.length,r=Fa(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gu,r[a])}function og(n,e,t){let i=this.cache,s=e.length,r=Fa(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||xu,r[a])}function lg(n,e,t){let i=this.cache,s=e.length,r=Fa(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||mu,r[a])}function cg(n){switch(n){case 5126:return W0;case 35664:return X0;case 35665:return q0;case 35666:return Y0;case 35674:return $0;case 35675:return Z0;case 35676:return J0;case 5124:case 35670:return j0;case 35667:case 35671:return K0;case 35668:case 35672:return Q0;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}var Al=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=G0(t.type)}},Rl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cg(t.type)}},Cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Po=/(\w+)(\])?(\[|\.)?/g;function Ph(n,e){n.seq.push(e),n.map[e.id]=e}function hg(n,e,t){let i=n.name,s=i.length;for(Po.lastIndex=0;;){let r=Po.exec(i),a=Po.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ph(t,c===void 0?new Al(o,n,e):new Rl(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Cl(o),Ph(t,f)),t=f}}}var Rs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);hg(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Ih(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ug=37297,dg=0;function fg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Lh=new qe;function pg(n){nt._getMatrix(Lh,nt.workingColorSpace,n);let e=`mat3( ${Lh.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Na:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Dh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+fg(n.getShaderSource(e),a)}else return s}function mg(n,e){let t=pg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gg(n,e){let t;switch(e){case zd:t="Linear";break;case Hd:t="Reinhard";break;case Vd:t="Cineon";break;case Gd:t="ACESFilmic";break;case Xd:t="AgX";break;case qd:t="Neutral";break;case Wd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jr=new z;function xg(){nt.getLuminanceCoefficients(Jr);let n=Jr.x.toFixed(4),e=Jr.y.toFixed(4),t=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _g(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function vg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ar(n){return n!==""}function Uh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(n){return n.replace(Mg,Sg)}var bg=new Map;function Sg(n,e){let t=$e[e];if(t===void 0){let i=bg.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Pl(t)}var Eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(n){return n.replace(Eg,wg)}function wg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Tg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===vd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function Ag(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ps:case Is:e="ENVMAP_TYPE_CUBE";break;case Ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Rg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Is:e="ENVMAP_MODE_REFRACTION";break}return e}function Cg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ac:e="ENVMAP_BLENDING_MULTIPLY";break;case Bd:e="ENVMAP_BLENDING_MIX";break;case kd:e="ENVMAP_BLENDING_ADD";break}return e}function Pg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Ig(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Tg(t),c=Ag(t),h=Rg(t),f=Cg(t),p=Pg(t),u=_g(t),g=vg(r),x=s.createProgram(),m,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ar).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ar).join(`
`),d.length>0&&(d+=`
`)):(m=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),d=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?$e.tonemapping_pars_fragment:"",t.toneMapping!==Ii?gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,mg("linearToOutputTexel",t.outputColorSpace),xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ar).join(`
`)),a=Pl(a),a=Uh(a,t),a=Nh(a,t),o=Pl(o),o=Uh(o,t),o=Nh(o,t),a=Fh(a),o=Fh(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=b+m+a,S=b+d+o,D=Ih(s,s.VERTEX_SHADER,T),L=Ih(s,s.FRAGMENT_SHADER,S);s.attachShader(x,D),s.attachShader(x,L),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function U(_){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(x).trim(),C=s.getShaderInfoLog(D).trim(),P=s.getShaderInfoLog(L).trim(),I=!0,E=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,D,L);else{let F=Dh(s,D,"vertex"),N=Dh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+A+`
`+F+`
`+N)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(C===""||P==="")&&(E=!1);E&&(_.diagnostics={runnable:I,programLog:A,vertexShader:{log:C,prefix:m},fragmentShader:{log:P,prefix:d}})}s.deleteShader(D),s.deleteShader(L),O=new Rs(s,x),v=yg(s,x)}let O;this.getUniforms=function(){return O===void 0&&U(this),O};let v;this.getAttributes=function(){return v===void 0&&U(this),v};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,ug)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=L,this}var Lg=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ll(e),t.set(e,i)),i}},Ll=class{constructor(e){this.id=Lg++,this.code=e,this.usedTimes=0}};function Dg(n,e,t,i,s,r,a){let o=new fa,l=new Il,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,y,_,A,C){let P=A.fog,I=C.geometry,E=v.isMeshStandardMaterial?A.environment:null,F=(v.isMeshStandardMaterial?t:e).get(v.envMap||E),N=F&&F.mapping===Ua?F.image.height:null,B=g[v.type];v.precision!==null&&(u=s.getMaxPrecision(v.precision),u!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let H=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,k=H!==void 0?H.length:0,V=0;I.morphAttributes.position!==void 0&&(V=1),I.morphAttributes.normal!==void 0&&(V=2),I.morphAttributes.color!==void 0&&(V=3);let Z,X,te,ce;if(B){let ut=Gn[B];Z=ut.vertexShader,X=ut.fragmentShader}else Z=v.vertexShader,X=v.fragmentShader,l.update(v),te=l.getVertexShaderID(v),ce=l.getFragmentShaderID(v);let re=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Ne=C.isInstancedMesh===!0,Be=C.isBatchedMesh===!0,ft=!!v.map,je=!!v.matcap,Et=!!F,$=!!v.aoMap,en=!!v.lightMap,Qe=!!v.bumpMap,K=!!v.normalMap,oe=!!v.displacementMap,Se=!!v.emissiveMap,ue=!!v.metalnessMap,R=!!v.roughnessMap,M=v.anisotropy>0,G=v.clearcoat>0,ee=v.dispersion>0,ne=v.iridescence>0,Q=v.sheen>0,Te=v.transmission>0,fe=M&&!!v.anisotropyMap,Ae=G&&!!v.clearcoatMap,tt=G&&!!v.clearcoatNormalMap,pe=G&&!!v.clearcoatRoughnessMap,Re=ne&&!!v.iridescenceMap,ke=ne&&!!v.iridescenceThicknessMap,He=Q&&!!v.sheenColorMap,Ce=Q&&!!v.sheenRoughnessMap,et=!!v.specularMap,Ye=!!v.specularColorMap,mt=!!v.specularIntensityMap,W=Te&&!!v.transmissionMap,_e=Te&&!!v.thicknessMap,ie=!!v.gradientMap,se=!!v.alphaMap,Me=v.alphaTest>0,ve=!!v.alphaHash,We=!!v.extensions,Tt=Ii;v.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Tt=n.toneMapping);let Vt={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:X,defines:v.defines,customVertexShaderID:te,customFragmentShaderID:ce,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Be,batchingColor:Be&&C._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&C.instanceColor!==null,instancingMorph:Ne&&C.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Vs,alphaToCoverage:!!v.alphaToCoverage,map:ft,matcap:je,envMap:Et,envMapMode:Et&&F.mapping,envMapCubeUVHeight:N,aoMap:$,lightMap:en,bumpMap:Qe,normalMap:K,displacementMap:p&&oe,emissiveMap:Se,normalMapObjectSpace:K&&v.normalMapType===Jd,normalMapTangentSpace:K&&v.normalMapType===lu,metalnessMap:ue,roughnessMap:R,anisotropy:M,anisotropyMap:fe,clearcoat:G,clearcoatMap:Ae,clearcoatNormalMap:tt,clearcoatRoughnessMap:pe,dispersion:ee,iridescence:ne,iridescenceMap:Re,iridescenceThicknessMap:ke,sheen:Q,sheenColorMap:He,sheenRoughnessMap:Ce,specularMap:et,specularColorMap:Ye,specularIntensityMap:mt,transmission:Te,transmissionMap:W,thicknessMap:_e,gradientMap:ie,opaque:v.transparent===!1&&v.blending===ws&&v.alphaToCoverage===!1,alphaMap:se,alphaTest:Me,alphaHash:ve,combine:v.combine,mapUv:ft&&x(v.map.channel),aoMapUv:$&&x(v.aoMap.channel),lightMapUv:en&&x(v.lightMap.channel),bumpMapUv:Qe&&x(v.bumpMap.channel),normalMapUv:K&&x(v.normalMap.channel),displacementMapUv:oe&&x(v.displacementMap.channel),emissiveMapUv:Se&&x(v.emissiveMap.channel),metalnessMapUv:ue&&x(v.metalnessMap.channel),roughnessMapUv:R&&x(v.roughnessMap.channel),anisotropyMapUv:fe&&x(v.anisotropyMap.channel),clearcoatMapUv:Ae&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:tt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:He&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&x(v.sheenRoughnessMap.channel),specularMapUv:et&&x(v.specularMap.channel),specularColorMapUv:Ye&&x(v.specularColorMap.channel),specularIntensityMapUv:mt&&x(v.specularIntensityMap.channel),transmissionMapUv:W&&x(v.transmissionMap.channel),thicknessMapUv:_e&&x(v.thicknessMap.channel),alphaMapUv:se&&x(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(K||M),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(ft||se),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:we,skinning:C.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:V,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&_.length>0,shadowMapType:n.shadowMap.type,toneMapping:Tt,decodeVideoTexture:ft&&v.map.isVideoTexture===!0&&nt.getTransfer(v.map.colorSpace)===dt,decodeVideoTextureEmissive:Se&&v.emissiveMap.isVideoTexture===!0&&nt.getTransfer(v.emissiveMap.colorSpace)===dt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===at,flipSided:v.side===qt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:We&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&v.extensions.multiDraw===!0||Be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function d(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let _ in v.defines)y.push(_),y.push(v.defines[_]);return v.isRawShaderMaterial===!1&&(b(y,v),T(y,v),y.push(n.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function b(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function T(v,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),v.push(o.mask)}function S(v){let y=g[v.type],_;if(y){let A=Gn[y];_=Sf.clone(A.uniforms)}else _=v.uniforms;return _}function D(v,y){let _;for(let A=0,C=h.length;A<C;A++){let P=h[A];if(P.cacheKey===y){_=P,++_.usedTimes;break}}return _===void 0&&(_=new Ig(n,y,v,r),h.push(_)),_}function L(v){if(--v.usedTimes===0){let y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function U(v){l.remove(v)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:D,releaseProgram:L,releaseShaderCache:U,programs:h,dispose:O}}function Ug(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ng(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Bh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function kh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,p,u,g,x,m){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:p,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[e]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=u,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),e++,d}function o(f,p,u,g,x,m){let d=a(f,p,u,g,x,m);u.transmission>0?i.push(d):u.transparent===!0?s.push(d):t.push(d)}function l(f,p,u,g,x,m){let d=a(f,p,u,g,x,m);u.transmission>0?i.unshift(d):u.transparent===!0?s.unshift(d):t.unshift(d)}function c(f,p){t.length>1&&t.sort(f||Ng),i.length>1&&i.sort(p||Bh),s.length>1&&s.sort(p||Bh)}function h(){for(let f=e,p=n.length;f<p;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Fg(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new kh,n.set(i,[a])):s>=r.length?(a=new kh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Og(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ve};break;case"SpotLight":t={position:new z,direction:new z,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Bg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var kg=0;function zg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Hg(n){let e=new Og,t=Bg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new ht,a=new ht;function o(c){let h=0,f=0,p=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let u=0,g=0,x=0,m=0,d=0,b=0,T=0,S=0,D=0,L=0,U=0;c.sort(zg);for(let v=0,y=c.length;v<y;v++){let _=c[v],A=_.color,C=_.intensity,P=_.distance,I=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)h+=A.r*C,f+=A.g*C,p+=A.b*C;else if(_.isLightProbe){for(let E=0;E<9;E++)i.probe[E].addScaledVector(_.sh.coefficients[E],C);U++}else if(_.isDirectionalLight){let E=e.get(_);if(E.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let F=_.shadow,N=t.get(_);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,i.directionalShadow[u]=N,i.directionalShadowMap[u]=I,i.directionalShadowMatrix[u]=_.shadow.matrix,b++}i.directional[u]=E,u++}else if(_.isSpotLight){let E=e.get(_);E.position.setFromMatrixPosition(_.matrixWorld),E.color.copy(A).multiplyScalar(C),E.distance=P,E.coneCos=Math.cos(_.angle),E.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),E.decay=_.decay,i.spot[x]=E;let F=_.shadow;if(_.map&&(i.spotLightMap[D]=_.map,D++,F.updateMatrices(_),_.castShadow&&L++),i.spotLightMatrix[x]=F.matrix,_.castShadow){let N=t.get(_);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=I,S++}x++}else if(_.isRectAreaLight){let E=e.get(_);E.color.copy(A).multiplyScalar(C),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),i.rectArea[m]=E,m++}else if(_.isPointLight){let E=e.get(_);if(E.color.copy(_.color).multiplyScalar(_.intensity),E.distance=_.distance,E.decay=_.decay,_.castShadow){let F=_.shadow,N=t.get(_);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,N.shadowCameraNear=F.camera.near,N.shadowCameraFar=F.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=_.shadow.matrix,T++}i.point[g]=E,g++}else if(_.isHemisphereLight){let E=e.get(_);E.skyColor.copy(_.color).multiplyScalar(C),E.groundColor.copy(_.groundColor).multiplyScalar(C),i.hemi[d]=E,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let O=i.hash;(O.directionalLength!==u||O.pointLength!==g||O.spotLength!==x||O.rectAreaLength!==m||O.hemiLength!==d||O.numDirectionalShadows!==b||O.numPointShadows!==T||O.numSpotShadows!==S||O.numSpotMaps!==D||O.numLightProbes!==U)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=S+D-L,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=U,O.directionalLength=u,O.pointLength=g,O.spotLength=x,O.rectAreaLength=m,O.hemiLength=d,O.numDirectionalShadows=b,O.numPointShadows=T,O.numSpotShadows=S,O.numSpotMaps=D,O.numLightProbes=U,i.version=kg++)}function l(c,h){let f=0,p=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,b=c.length;d<b;d++){let T=c[d];if(T.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(T.isSpotLight){let S=i.spot[u];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(T.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),p++}else if(T.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function zh(n){let e=new Hg(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Vg(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new zh(n),e.set(s,[o])):r>=a.length?(o=new zh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Dl=class extends Ni{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ul=class extends Ni{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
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
}`;function Xg(n,e,t){let i=new dr,s=new Pe,r=new Pe,a=new Rt,o=new Dl({depthPacking:Zd}),l=new Ul,c={},h=t.maxTextureSize,f={[Li]:qt,[qt]:Li,[at]:at},p=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Gg,fragmentShader:Wg}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new he(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jh;let d=this.type;this.render=function(L,U,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let v=n.getRenderTarget(),y=n.getActiveCubeFace(),_=n.getActiveMipmapLevel(),A=n.state;A.setBlending(Pi),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let C=d!==ri&&this.type===ri,P=d===ri&&this.type!==ri;for(let I=0,E=L.length;I<E;I++){let F=L[I],N=F.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let B=N.getFrameExtents();if(s.multiply(B),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,N.mapSize.y=r.y)),N.map===null||C===!0||P===!0){let k=this.type!==ri?{minFilter:jt,magFilter:jt}:{};N.map!==null&&N.map.dispose(),N.map=new ui(s.x,s.y,k),N.map.texture.name=F.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let H=N.getViewportCount();for(let k=0;k<H;k++){let V=N.getViewport(k);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),A.viewport(a),N.updateMatrices(F,k),i=N.getFrustum(),S(U,O,N.camera,F,this.type)}N.isPointLightShadow!==!0&&this.type===ri&&b(N,O),N.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(v,y,_)};function b(L,U){let O=e.update(x);p.defines.VSM_SAMPLES!==L.blurSamples&&(p.defines.VSM_SAMPLES=L.blurSamples,u.defines.VSM_SAMPLES=L.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ui(s.x,s.y)),p.uniforms.shadow_pass.value=L.map.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(U,null,O,p,x,null),u.uniforms.shadow_pass.value=L.mapPass.texture,u.uniforms.resolution.value=L.mapSize,u.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(U,null,O,u,x,null)}function T(L,U,O,v){let y=null,_=O.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(_!==void 0)y=_;else if(y=O.isPointLight===!0?l:o,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let A=y.uuid,C=U.uuid,P=c[A];P===void 0&&(P={},c[A]=P);let I=P[C];I===void 0&&(I=y.clone(),P[C]=I,U.addEventListener("dispose",D)),y=I}if(y.visible=U.visible,y.wireframe=U.wireframe,v===ri?y.side=U.shadowSide!==null?U.shadowSide:U.side:y.side=U.shadowSide!==null?U.shadowSide:f[U.side],y.alphaMap=U.alphaMap,y.alphaTest=U.alphaTest,y.map=U.map,y.clipShadows=U.clipShadows,y.clippingPlanes=U.clippingPlanes,y.clipIntersection=U.clipIntersection,y.displacementMap=U.displacementMap,y.displacementScale=U.displacementScale,y.displacementBias=U.displacementBias,y.wireframeLinewidth=U.wireframeLinewidth,y.linewidth=U.linewidth,O.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let A=n.properties.get(y);A.light=O}return y}function S(L,U,O,v,y){if(L.visible===!1)return;if(L.layers.test(U.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&y===ri)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,L.matrixWorld);let C=e.update(L),P=L.material;if(Array.isArray(P)){let I=C.groups;for(let E=0,F=I.length;E<F;E++){let N=I[E],B=P[N.materialIndex];if(B&&B.visible){let H=T(L,B,v,y);L.onBeforeShadow(n,L,U,O,C,H,N),n.renderBufferDirect(O,null,C,H,L,N),L.onAfterShadow(n,L,U,O,C,H,N)}}}else if(P.visible){let I=T(L,P,v,y);L.onBeforeShadow(n,L,U,O,C,I,null),n.renderBufferDirect(O,null,C,I,L,null),L.onAfterShadow(n,L,U,O,C,I,null)}}let A=L.children;for(let C=0,P=A.length;C<P;C++)S(A[C],U,O,v,y)}function D(L){L.target.removeEventListener("dispose",D);for(let O in c){let v=c[O],y=L.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var qg={[Bo]:ko,[zo]:Go,[Ho]:Wo,[Cs]:Vo,[ko]:Bo,[Go]:zo,[Wo]:Ho,[Vo]:Cs};function Yg(n,e){function t(){let W=!1,_e=new Rt,ie=null,se=new Rt(0,0,0,0);return{setMask:function(Me){ie!==Me&&!W&&(n.colorMask(Me,Me,Me,Me),ie=Me)},setLocked:function(Me){W=Me},setClear:function(Me,ve,We,Tt,Vt){Vt===!0&&(Me*=Tt,ve*=Tt,We*=Tt),_e.set(Me,ve,We,Tt),se.equals(_e)===!1&&(n.clearColor(Me,ve,We,Tt),se.copy(_e))},reset:function(){W=!1,ie=null,se.set(-1,0,0,0)}}}function i(){let W=!1,_e=!1,ie=null,se=null,Me=null;return{setReversed:function(ve){if(_e!==ve){let We=e.get("EXT_clip_control");_e?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let Tt=Me;Me=null,this.setClear(Tt)}_e=ve},getReversed:function(){return _e},setTest:function(ve){ve?re(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(ve){ie!==ve&&!W&&(n.depthMask(ve),ie=ve)},setFunc:function(ve){if(_e&&(ve=qg[ve]),se!==ve){switch(ve){case Bo:n.depthFunc(n.NEVER);break;case ko:n.depthFunc(n.ALWAYS);break;case zo:n.depthFunc(n.LESS);break;case Cs:n.depthFunc(n.LEQUAL);break;case Ho:n.depthFunc(n.EQUAL);break;case Vo:n.depthFunc(n.GEQUAL);break;case Go:n.depthFunc(n.GREATER);break;case Wo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=ve}},setLocked:function(ve){W=ve},setClear:function(ve){Me!==ve&&(_e&&(ve=1-ve),n.clearDepth(ve),Me=ve)},reset:function(){W=!1,ie=null,se=null,Me=null,_e=!1}}}function s(){let W=!1,_e=null,ie=null,se=null,Me=null,ve=null,We=null,Tt=null,Vt=null;return{setTest:function(ut){W||(ut?re(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(ut){_e!==ut&&!W&&(n.stencilMask(ut),_e=ut)},setFunc:function(ut,Cn,Kn){(ie!==ut||se!==Cn||Me!==Kn)&&(n.stencilFunc(ut,Cn,Kn),ie=ut,se=Cn,Me=Kn)},setOp:function(ut,Cn,Kn){(ve!==ut||We!==Cn||Tt!==Kn)&&(n.stencilOp(ut,Cn,Kn),ve=ut,We=Cn,Tt=Kn)},setLocked:function(ut){W=ut},setClear:function(ut){Vt!==ut&&(n.clearStencil(ut),Vt=ut)},reset:function(){W=!1,_e=null,ie=null,se=null,Me=null,ve=null,We=null,Tt=null,Vt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,b=null,T=null,S=null,D=null,L=null,U=new Ve(0,0,0),O=0,v=!1,y=null,_=null,A=null,C=null,P=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,F=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),E=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),E=F>=2);let B=null,H={},k=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),Z=new Rt().fromArray(k),X=new Rt().fromArray(V);function te(W,_e,ie,se){let Me=new Uint8Array(4),ve=n.createTexture();n.bindTexture(W,ve),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<ie;We++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(_e+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return ve}let ce={};ce[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(n.DEPTH_TEST),a.setFunc(Cs),Qe(!1),K(Vc),re(n.CULL_FACE),$(Pi);function re(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function we(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function Ne(W,_e){return f[W]!==_e?(n.bindFramebuffer(W,_e),f[W]=_e,W===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=_e),W===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function Be(W,_e){let ie=u,se=!1;if(W){ie=p.get(_e),ie===void 0&&(ie=[],p.set(_e,ie));let Me=W.textures;if(ie.length!==Me.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,We=Me.length;ve<We;ve++)ie[ve]=n.COLOR_ATTACHMENT0+ve;ie.length=Me.length,se=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,se=!0);se&&n.drawBuffers(ie)}function ft(W){return g!==W?(n.useProgram(W),g=W,!0):!1}let je={[Ji]:n.FUNC_ADD,[Md]:n.FUNC_SUBTRACT,[bd]:n.FUNC_REVERSE_SUBTRACT};je[Sd]=n.MIN,je[Ed]=n.MAX;let Et={[wd]:n.ZERO,[Td]:n.ONE,[Ad]:n.SRC_COLOR,[Fo]:n.SRC_ALPHA,[Dd]:n.SRC_ALPHA_SATURATE,[Id]:n.DST_COLOR,[Cd]:n.DST_ALPHA,[Rd]:n.ONE_MINUS_SRC_COLOR,[Oo]:n.ONE_MINUS_SRC_ALPHA,[Ld]:n.ONE_MINUS_DST_COLOR,[Pd]:n.ONE_MINUS_DST_ALPHA,[Ud]:n.CONSTANT_COLOR,[Nd]:n.ONE_MINUS_CONSTANT_COLOR,[Fd]:n.CONSTANT_ALPHA,[Od]:n.ONE_MINUS_CONSTANT_ALPHA};function $(W,_e,ie,se,Me,ve,We,Tt,Vt,ut){if(W===Pi){x===!0&&(we(n.BLEND),x=!1);return}if(x===!1&&(re(n.BLEND),x=!0),W!==yd){if(W!==m||ut!==v){if((d!==Ji||S!==Ji)&&(n.blendEquation(n.FUNC_ADD),d=Ji,S=Ji),ut)switch(W){case ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gc:n.blendFunc(n.ONE,n.ONE);break;case Wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}b=null,T=null,D=null,L=null,U.set(0,0,0),O=0,m=W,v=ut}return}Me=Me||_e,ve=ve||ie,We=We||se,(_e!==d||Me!==S)&&(n.blendEquationSeparate(je[_e],je[Me]),d=_e,S=Me),(ie!==b||se!==T||ve!==D||We!==L)&&(n.blendFuncSeparate(Et[ie],Et[se],Et[ve],Et[We]),b=ie,T=se,D=ve,L=We),(Tt.equals(U)===!1||Vt!==O)&&(n.blendColor(Tt.r,Tt.g,Tt.b,Vt),U.copy(Tt),O=Vt),m=W,v=!1}function en(W,_e){W.side===at?we(n.CULL_FACE):re(n.CULL_FACE);let ie=W.side===qt;_e&&(ie=!ie),Qe(ie),W.blending===ws&&W.transparent===!1?$(Pi):$(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let se=W.stencilWrite;o.setTest(se),se&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Se(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(W){y!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),y=W)}function K(W){W!==xd?(re(n.CULL_FACE),W!==_&&(W===Vc?n.cullFace(n.BACK):W===_d?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),_=W}function oe(W){W!==A&&(E&&n.lineWidth(W),A=W)}function Se(W,_e,ie){W?(re(n.POLYGON_OFFSET_FILL),(C!==_e||P!==ie)&&(n.polygonOffset(_e,ie),C=_e,P=ie)):we(n.POLYGON_OFFSET_FILL)}function ue(W){W?re(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function R(W){W===void 0&&(W=n.TEXTURE0+I-1),B!==W&&(n.activeTexture(W),B=W)}function M(W,_e,ie){ie===void 0&&(B===null?ie=n.TEXTURE0+I-1:ie=B);let se=H[ie];se===void 0&&(se={type:void 0,texture:void 0},H[ie]=se),(se.type!==W||se.texture!==_e)&&(B!==ie&&(n.activeTexture(ie),B=ie),n.bindTexture(W,_e||ce[W]),se.type=W,se.texture=_e)}function G(){let W=H[B];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ee(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ne(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Te(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function fe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function tt(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Re(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ke(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function He(W){Z.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Z.copy(W))}function Ce(W){X.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),X.copy(W))}function et(W,_e){let ie=c.get(_e);ie===void 0&&(ie=new WeakMap,c.set(_e,ie));let se=ie.get(W);se===void 0&&(se=n.getUniformBlockIndex(_e,W.name),ie.set(W,se))}function Ye(W,_e){let se=c.get(_e).get(W);l.get(_e)!==se&&(n.uniformBlockBinding(_e,se,W.__bindingPointIndex),l.set(_e,se))}function mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},B=null,H={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,b=null,T=null,S=null,D=null,L=null,U=new Ve(0,0,0),O=0,v=!1,y=null,_=null,A=null,C=null,P=null,Z.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:we,bindFramebuffer:Ne,drawBuffers:Be,useProgram:ft,setBlending:$,setMaterial:en,setFlipSided:Qe,setCullFace:K,setLineWidth:oe,setPolygonOffset:Se,setScissorTest:ue,activeTexture:R,bindTexture:M,unbindTexture:G,compressedTexImage2D:ee,compressedTexImage3D:ne,texImage2D:Re,texImage3D:ke,updateUBOMapping:et,uniformBlockBinding:Ye,texStorage2D:tt,texStorage3D:pe,texSubImage2D:Q,texSubImage3D:Te,compressedTexSubImage2D:fe,compressedTexSubImage3D:Ae,scissor:He,viewport:Ce,reset:mt}}function Hh(n,e,t,i){let s=$g(i);switch(t){case nu:return n*e;case su:return n*e;case ru:return n*e*2;case hc:return n*e/s.components*s.byteLength;case uc:return n*e/s.components*s.byteLength;case au:return n*e*2/s.components*s.byteLength;case dc:return n*e*2/s.components*s.byteLength;case iu:return n*e*3/s.components*s.byteLength;case Un:return n*e*4/s.components*s.byteLength;case fc:return n*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zo:case jo:return Math.max(n,16)*Math.max(e,8)/4;case $o:case Jo:return Math.max(n,8)*Math.max(e,8)/2;case Ko:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case aa:case ml:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ou:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _l:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $g(n){switch(n){case hi:case Qh:return{byteLength:1,components:1};case ur:case eu:case xr:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case es:case oc:case Xn:return{byteLength:4,components:1};case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Zg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,f,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return u?new OffscreenCanvas(R,M):ca("canvas")}function x(R,M,G){let ee=1,ne=ue(R);if((ne.width>G||ne.height>G)&&(ee=G/Math.max(ne.width,ne.height)),ee<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let Q=Math.floor(ee*ne.width),Te=Math.floor(ee*ne.height);f===void 0&&(f=g(Q,Te));let fe=M?g(Q,Te):f;return fe.width=Q,fe.height=Te,fe.getContext("2d").drawImage(R,0,0,Q,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Q+"x"+Te+")."),fe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,M,G,ee,ne=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=M;if(M===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),M===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),M===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),M===n.RGBA){let Te=ne?Na:nt.getTransfer(ee);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=Te===dt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function S(R,M){let G;return R?M===null||M===es||M===Ls?G=n.DEPTH24_STENCIL8:M===Xn?G=n.DEPTH32F_STENCIL8:M===ur&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===es||M===Ls?G=n.DEPTH_COMPONENT24:M===Xn?G=n.DEPTH_COMPONENT32F:M===ur&&(G=n.DEPTH_COMPONENT16),G}function D(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==jt&&R.minFilter!==Wn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function L(R){let M=R.target;M.removeEventListener("dispose",L),O(M),M.isVideoTexture&&h.delete(M)}function U(R){let M=R.target;M.removeEventListener("dispose",U),y(M)}function O(R){let M=i.get(R);if(M.__webglInit===void 0)return;let G=R.source,ee=p.get(G);if(ee){let ne=ee[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&v(R),Object.keys(ee).length===0&&p.delete(G)}i.remove(R)}function v(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let G=R.source,ee=p.get(G);delete ee[M.__cacheKey],a.memory.textures--}function y(R){let M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let ne=0;ne<M.__webglFramebuffer[ee].length;ne++)n.deleteFramebuffer(M.__webglFramebuffer[ee][ne]);else n.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[ee]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let G=R.textures;for(let ee=0,ne=G.length;ee<ne;ee++){let Q=i.get(G[ee]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(G[ee])}i.remove(R)}let _=0;function A(){_=0}function C(){let R=_;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),_+=1,R}function P(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function I(R,M){let G=i.get(R);if(R.isVideoTexture&&oe(R),R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){let ee=R.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,R,M);return}}t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function E(R,M){let G=i.get(R);if(R.version>0&&G.__version!==R.version){X(G,R,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function F(R,M){let G=i.get(R);if(R.version>0&&G.__version!==R.version){X(G,R,M);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function N(R,M){let G=i.get(R);if(R.version>0&&G.__version!==R.version){te(G,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}let B={[hr]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[Yo]:n.MIRRORED_REPEAT},H={[jt]:n.NEAREST,[Yd]:n.NEAREST_MIPMAP_NEAREST,[Pr]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[eo]:n.LINEAR_MIPMAP_NEAREST,[Qi]:n.LINEAR_MIPMAP_LINEAR},k={[jd]:n.NEVER,[sf]:n.ALWAYS,[Kd]:n.LESS,[cu]:n.LEQUAL,[Qd]:n.EQUAL,[nf]:n.GEQUAL,[ef]:n.GREATER,[tf]:n.NOTEQUAL};function V(R,M){if(M.type===Xn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Wn||M.magFilter===eo||M.magFilter===Pr||M.magFilter===Qi||M.minFilter===Wn||M.minFilter===eo||M.minFilter===Pr||M.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,B[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,B[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,B[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,H[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,H[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,k[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===jt||M.minFilter!==Pr&&M.minFilter!==Qi||M.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Z(R,M){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",L));let ee=M.source,ne=p.get(ee);ne===void 0&&(ne={},p.set(ee,ne));let Q=P(M);if(Q!==R.__cacheKey){ne[Q]===void 0&&(ne[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ne[Q].usedTimes++;let Te=ne[R.__cacheKey];Te!==void 0&&(ne[R.__cacheKey].usedTimes--,Te.usedTimes===0&&v(M)),R.__cacheKey=Q,R.__webglTexture=ne[Q].texture}return G}function X(R,M,G){let ee=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=n.TEXTURE_3D);let ne=Z(R,M),Q=M.source;t.bindTexture(ee,R.__webglTexture,n.TEXTURE0+G);let Te=i.get(Q);if(Q.version!==Te.__version||ne===!0){t.activeTexture(n.TEXTURE0+G);let fe=nt.getPrimaries(nt.workingColorSpace),Ae=M.colorSpace===Ci?null:nt.getPrimaries(M.colorSpace),tt=M.colorSpace===Ci||fe===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let pe=x(M.image,!1,s.maxTextureSize);pe=Se(M,pe);let Re=r.convert(M.format,M.colorSpace),ke=r.convert(M.type),He=T(M.internalFormat,Re,ke,M.colorSpace,M.isVideoTexture);V(ee,M);let Ce,et=M.mipmaps,Ye=M.isVideoTexture!==!0,mt=Te.__version===void 0||ne===!0,W=Q.dataReady,_e=D(M,pe);if(M.isDepthTexture)He=S(M.format===Ds,M.type),mt&&(Ye?t.texStorage2D(n.TEXTURE_2D,1,He,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,He,pe.width,pe.height,0,Re,ke,null));else if(M.isDataTexture)if(et.length>0){Ye&&mt&&t.texStorage2D(n.TEXTURE_2D,_e,He,et[0].width,et[0].height);for(let ie=0,se=et.length;ie<se;ie++)Ce=et[ie],Ye?W&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Ce.width,Ce.height,Re,ke,Ce.data):t.texImage2D(n.TEXTURE_2D,ie,He,Ce.width,Ce.height,0,Re,ke,Ce.data);M.generateMipmaps=!1}else Ye?(mt&&t.texStorage2D(n.TEXTURE_2D,_e,He,pe.width,pe.height),W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,Re,ke,pe.data)):t.texImage2D(n.TEXTURE_2D,0,He,pe.width,pe.height,0,Re,ke,pe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ye&&mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,He,et[0].width,et[0].height,pe.depth);for(let ie=0,se=et.length;ie<se;ie++)if(Ce=et[ie],M.format!==Un)if(Re!==null)if(Ye){if(W)if(M.layerUpdates.size>0){let Me=Hh(Ce.width,Ce.height,M.format,M.type);for(let ve of M.layerUpdates){let We=Ce.data.subarray(ve*Me/Ce.data.BYTES_PER_ELEMENT,(ve+1)*Me/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,ve,Ce.width,Ce.height,1,Re,We)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Ce.width,Ce.height,pe.depth,Re,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,He,Ce.width,Ce.height,pe.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Ce.width,Ce.height,pe.depth,Re,ke,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,He,Ce.width,Ce.height,pe.depth,0,Re,ke,Ce.data)}else{Ye&&mt&&t.texStorage2D(n.TEXTURE_2D,_e,He,et[0].width,et[0].height);for(let ie=0,se=et.length;ie<se;ie++)Ce=et[ie],M.format!==Un?Re!==null?Ye?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Ce.width,Ce.height,Re,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,He,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?W&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Ce.width,Ce.height,Re,ke,Ce.data):t.texImage2D(n.TEXTURE_2D,ie,He,Ce.width,Ce.height,0,Re,ke,Ce.data)}else if(M.isDataArrayTexture)if(Ye){if(mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,He,pe.width,pe.height,pe.depth),W)if(M.layerUpdates.size>0){let ie=Hh(pe.width,pe.height,M.format,M.type);for(let se of M.layerUpdates){let Me=pe.data.subarray(se*ie/pe.data.BYTES_PER_ELEMENT,(se+1)*ie/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,pe.width,pe.height,1,Re,ke,Me)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Re,ke,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,He,pe.width,pe.height,pe.depth,0,Re,ke,pe.data);else if(M.isData3DTexture)Ye?(mt&&t.texStorage3D(n.TEXTURE_3D,_e,He,pe.width,pe.height,pe.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Re,ke,pe.data)):t.texImage3D(n.TEXTURE_3D,0,He,pe.width,pe.height,pe.depth,0,Re,ke,pe.data);else if(M.isFramebufferTexture){if(mt)if(Ye)t.texStorage2D(n.TEXTURE_2D,_e,He,pe.width,pe.height);else{let ie=pe.width,se=pe.height;for(let Me=0;Me<_e;Me++)t.texImage2D(n.TEXTURE_2D,Me,He,ie,se,0,Re,ke,null),ie>>=1,se>>=1}}else if(et.length>0){if(Ye&&mt){let ie=ue(et[0]);t.texStorage2D(n.TEXTURE_2D,_e,He,ie.width,ie.height)}for(let ie=0,se=et.length;ie<se;ie++)Ce=et[ie],Ye?W&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Re,ke,Ce):t.texImage2D(n.TEXTURE_2D,ie,He,Re,ke,Ce);M.generateMipmaps=!1}else if(Ye){if(mt){let ie=ue(pe);t.texStorage2D(n.TEXTURE_2D,_e,He,ie.width,ie.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,ke,pe)}else t.texImage2D(n.TEXTURE_2D,0,He,Re,ke,pe);m(M)&&d(ee),Te.__version=Q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function te(R,M,G){if(M.image.length!==6)return;let ee=Z(R,M),ne=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let Q=i.get(ne);if(ne.version!==Q.__version||ee===!0){t.activeTexture(n.TEXTURE0+G);let Te=nt.getPrimaries(nt.workingColorSpace),fe=M.colorSpace===Ci?null:nt.getPrimaries(M.colorSpace),Ae=M.colorSpace===Ci||Te===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let tt=M.isCompressedTexture||M.image[0].isCompressedTexture,pe=M.image[0]&&M.image[0].isDataTexture,Re=[];for(let se=0;se<6;se++)!tt&&!pe?Re[se]=x(M.image[se],!0,s.maxCubemapSize):Re[se]=pe?M.image[se].image:M.image[se],Re[se]=Se(M,Re[se]);let ke=Re[0],He=r.convert(M.format,M.colorSpace),Ce=r.convert(M.type),et=T(M.internalFormat,He,Ce,M.colorSpace),Ye=M.isVideoTexture!==!0,mt=Q.__version===void 0||ee===!0,W=ne.dataReady,_e=D(M,ke);V(n.TEXTURE_CUBE_MAP,M);let ie;if(tt){Ye&&mt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,et,ke.width,ke.height);for(let se=0;se<6;se++){ie=Re[se].mipmaps;for(let Me=0;Me<ie.length;Me++){let ve=ie[Me];M.format!==Un?He!==null?Ye?W&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,0,0,ve.width,ve.height,He,ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,et,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,0,0,ve.width,ve.height,He,Ce,ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me,et,ve.width,ve.height,0,He,Ce,ve.data)}}}else{if(ie=M.mipmaps,Ye&&mt){ie.length>0&&_e++;let se=ue(Re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,et,se.width,se.height)}for(let se=0;se<6;se++)if(pe){Ye?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Re[se].width,Re[se].height,He,Ce,Re[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,et,Re[se].width,Re[se].height,0,He,Ce,Re[se].data);for(let Me=0;Me<ie.length;Me++){let We=ie[Me].image[se].image;Ye?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,0,0,We.width,We.height,He,Ce,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,et,We.width,We.height,0,He,Ce,We.data)}}else{Ye?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,He,Ce,Re[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,et,He,Ce,Re[se]);for(let Me=0;Me<ie.length;Me++){let ve=ie[Me];Ye?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,0,0,He,Ce,ve.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me+1,et,He,Ce,ve.image[se])}}}m(M)&&d(n.TEXTURE_CUBE_MAP),Q.__version=ne.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ce(R,M,G,ee,ne,Q){let Te=r.convert(G.format,G.colorSpace),fe=r.convert(G.type),Ae=T(G.internalFormat,Te,fe,G.colorSpace),tt=i.get(M),pe=i.get(G);if(pe.__renderTarget=M,!tt.__hasExternalTextures){let Re=Math.max(1,M.width>>Q),ke=Math.max(1,M.height>>Q);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,Q,Ae,Re,ke,M.depth,0,Te,fe,null):t.texImage2D(ne,Q,Ae,Re,ke,0,Te,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),K(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ne,pe.__webglTexture,0,Qe(M)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ne,pe.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(R,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let ee=M.depthTexture,ne=ee&&ee.isDepthTexture?ee.type:null,Q=S(M.stencilBuffer,ne),Te=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=Qe(M);K(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Q,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,R)}else{let ee=M.textures;for(let ne=0;ne<ee.length;ne++){let Q=ee[ne],Te=r.convert(Q.format,Q.colorSpace),fe=r.convert(Q.type),Ae=T(Q.internalFormat,Te,fe,Q.colorSpace),tt=Qe(M);G&&K(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,Ae,M.width,M.height):K(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,Ae,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(M.depthTexture);ee.__renderTarget=M,(!ee.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),I(M.depthTexture,0);let ne=ee.__webglTexture,Q=Qe(M);if(M.depthTexture.format===Ts)K(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(M.depthTexture.format===Ds)K(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ne(R){let M=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ee=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",ne)};ee.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=ee}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");we(M.__webglFramebuffer,R)}else if(G){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=n.createRenderbuffer(),re(M.__webglDepthbuffer[ee],R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),re(M.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ne)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(R,M,G){let ee=i.get(R);M!==void 0&&ce(ee.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ne(R)}function ft(R){let M=R.texture,G=i.get(R),ee=i.get(M);R.addEventListener("dispose",U);let ne=R.textures,Q=R.isWebGLCubeRenderTarget===!0,Te=ne.length>1;if(Te||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=M.version,a.memory.textures++),Q){G.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[fe]=[];for(let Ae=0;Ae<M.mipmaps.length;Ae++)G.__webglFramebuffer[fe][Ae]=n.createFramebuffer()}else G.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let fe=0;fe<M.mipmaps.length;fe++)G.__webglFramebuffer[fe]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Te)for(let fe=0,Ae=ne.length;fe<Ae;fe++){let tt=i.get(ne[fe]);tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&K(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let fe=0;fe<ne.length;fe++){let Ae=ne[fe];G.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[fe]);let tt=r.convert(Ae.format,Ae.colorSpace),pe=r.convert(Ae.type),Re=T(Ae.internalFormat,tt,pe,Ae.colorSpace,R.isXRRenderTarget===!0),ke=Qe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,Re,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,G.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),re(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),V(n.TEXTURE_CUBE_MAP,M);for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ae=0;Ae<M.mipmaps.length;Ae++)ce(G.__webglFramebuffer[fe][Ae],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ae);else ce(G.__webglFramebuffer[fe],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(M)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let fe=0,Ae=ne.length;fe<Ae;fe++){let tt=ne[fe],pe=i.get(tt);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),V(n.TEXTURE_2D,tt),ce(G.__webglFramebuffer,R,tt,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,0),m(tt)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ee.__webglTexture),V(fe,M),M.mipmaps&&M.mipmaps.length>0)for(let Ae=0;Ae<M.mipmaps.length;Ae++)ce(G.__webglFramebuffer[Ae],R,M,n.COLOR_ATTACHMENT0,fe,Ae);else ce(G.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,fe,0);m(M)&&d(fe),t.unbindTexture()}R.depthBuffer&&Ne(R)}function je(R){let M=R.textures;for(let G=0,ee=M.length;G<ee;G++){let ne=M[G];if(m(ne)){let Q=b(R),Te=i.get(ne).__webglTexture;t.bindTexture(Q,Te),d(Q),t.unbindTexture()}}}let Et=[],$=[];function en(R){if(R.samples>0){if(K(R)===!1){let M=R.textures,G=R.width,ee=R.height,ne=n.COLOR_BUFFER_BIT,Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(R),fe=M.length>1;if(fe)for(let Ae=0;Ae<M.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ae=0;Ae<M.length;Ae++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ae]);let tt=i.get(M[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,tt,0)}n.blitFramebuffer(0,0,G,ee,0,0,G,ee,ne,n.NEAREST),l===!0&&(Et.length=0,$.length=0,Et.push(n.COLOR_ATTACHMENT0+Ae),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Et.push(Q),$.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Ae=0;Ae<M.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ae]);let tt=i.get(M[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,tt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Qe(R){return Math.min(s.maxSamples,R.samples)}function K(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function oe(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Se(R,M){let G=R.colorSpace,ee=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Vs&&G!==Ci&&(nt.getTransfer(G)===dt?(ee!==Un||ne!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}function ue(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=A,this.setTexture2D=I,this.setTexture2DArray=E,this.setTexture3D=F,this.setTextureCube=N,this.rebindTextures=Be,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=K}function Jg(n,e){function t(i,s=Ci){let r,a=nt.getTransfer(s);if(i===hi)return n.UNSIGNED_BYTE;if(i===lc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qh)return n.BYTE;if(i===eu)return n.SHORT;if(i===ur)return n.UNSIGNED_SHORT;if(i===oc)return n.INT;if(i===es)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===xr)return n.HALF_FLOAT;if(i===nu)return n.ALPHA;if(i===iu)return n.RGB;if(i===Un)return n.RGBA;if(i===su)return n.LUMINANCE;if(i===ru)return n.LUMINANCE_ALPHA;if(i===Ts)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===hc)return n.RED;if(i===uc)return n.RED_INTEGER;if(i===au)return n.RG;if(i===dc)return n.RG_INTEGER;if(i===fc)return n.RGBA_INTEGER;if(i===na||i===ia||i===sa||i===ra)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$o||i===Zo||i===Jo||i===jo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ko||i===Qo||i===el)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ko||i===Qo)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===el)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tl||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===il)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===al)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ol)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ll)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ul)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===aa||i===ml||i===gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===aa)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ou||i===xl||i===_l||i===vl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===aa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Nl=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ot=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},jg={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qg=`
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

}`,Fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new sn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new qn({vertexShader:Kg,fragmentShader:Qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new he(new pt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Di{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,g=null,x=new Fl,m=t.getContextAttributes(),d=null,b=null,T=[],S=[],D=new Pe,L=null,U=new Xt;U.viewport=new Rt;let O=new Xt;O.viewport=new Rt;let v=[U,O],y=new Nl,_=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=T[X];return te===void 0&&(te=new or,T[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=T[X];return te===void 0&&(te=new or,T[X]=te),te.getGripSpace()},this.getHand=function(X){let te=T[X];return te===void 0&&(te=new or,T[X]=te),te.getHandSpace()};function C(X){let te=S.indexOf(X.inputSource);if(te===-1)return;let ce=T[te];ce!==void 0&&(ce.update(X.inputSource,X.frame,c||a),ce.dispatchEvent({type:X.type,data:X.inputSource}))}function P(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",I);for(let X=0;X<T.length;X++){let te=S[X];te!==null&&(S[X]=null,T[X].disconnect(te))}_=null,A=null,x.reset(),e.setRenderTarget(d),u=null,p=null,f=null,s=null,b=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",P),s.addEventListener("inputsourceschange",I),m.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){let te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new ui(u.framebufferWidth,u.framebufferHeight,{format:Un,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,ce=null,re=null;m.depth&&(re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?Ds:Ts,ce=m.stencil?Ls:es);let we={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};f=new XRWebGLBinding(s,t),p=f.createProjectionLayer(we),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new ui(p.textureWidth,p.textureHeight,{format:Un,type:hi,depthTexture:new ya(p.textureWidth,p.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function I(X){for(let te=0;te<X.removed.length;te++){let ce=X.removed[te],re=S.indexOf(ce);re>=0&&(S[re]=null,T[re].disconnect(ce))}for(let te=0;te<X.added.length;te++){let ce=X.added[te],re=S.indexOf(ce);if(re===-1){for(let Ne=0;Ne<T.length;Ne++)if(Ne>=S.length){S.push(ce),re=Ne;break}else if(S[Ne]===null){S[Ne]=ce,re=Ne;break}if(re===-1)break}let we=T[re];we&&we.connect(ce)}}let E=new z,F=new z;function N(X,te,ce){E.setFromMatrixPosition(te.matrixWorld),F.setFromMatrixPosition(ce.matrixWorld);let re=E.distanceTo(F),we=te.projectionMatrix.elements,Ne=ce.projectionMatrix.elements,Be=we[14]/(we[10]-1),ft=we[14]/(we[10]+1),je=(we[9]+1)/we[5],Et=(we[9]-1)/we[5],$=(we[8]-1)/we[0],en=(Ne[8]+1)/Ne[0],Qe=Be*$,K=Be*en,oe=re/(-$+en),Se=oe*-$;if(te.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Se),X.translateZ(oe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),we[10]===-1)X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let ue=Be+oe,R=ft+oe,M=Qe-Se,G=K+(re-Se),ee=je*ft/R*ue,ne=Et*ft/R*ue;X.projectionMatrix.makePerspective(M,G,ee,ne,ue,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function B(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let te=X.near,ce=X.far;x.texture!==null&&(x.depthNear>0&&(te=x.depthNear),x.depthFar>0&&(ce=x.depthFar)),y.near=O.near=U.near=te,y.far=O.far=U.far=ce,(_!==y.near||A!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),_=y.near,A=y.far),U.layers.mask=X.layers.mask|2,O.layers.mask=X.layers.mask|4,y.layers.mask=U.layers.mask|O.layers.mask;let re=X.parent,we=y.cameras;B(y,re);for(let Ne=0;Ne<we.length;Ne++)B(we[Ne],re);we.length===2?N(y,U,O):y.projectionMatrix.copy(U.projectionMatrix),H(X,y,re)};function H(X,te,ce){ce===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(ce.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ml*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let k=null;function V(X,te){if(h=te.getViewerPose(c||a),g=te,h!==null){let ce=h.views;u!==null&&(e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b));let re=!1;ce.length!==y.cameras.length&&(y.cameras.length=0,re=!0);for(let Ne=0;Ne<ce.length;Ne++){let Be=ce[Ne],ft=null;if(u!==null)ft=u.getViewport(Be);else{let Et=f.getViewSubImage(p,Be);ft=Et.viewport,Ne===0&&(e.setRenderTargetTextures(b,Et.colorTexture,p.ignoreDepthValues?void 0:Et.depthStencilTexture),e.setRenderTarget(b))}let je=v[Ne];je===void 0&&(je=new Xt,je.layers.enable(Ne),je.viewport=new Rt,v[Ne]=je),je.matrix.fromArray(Be.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Be.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ft.x,ft.y,ft.width,ft.height),Ne===0&&(y.matrix.copy(je.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),re===!0&&y.cameras.push(je)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")){let Ne=f.getDepthInformation(ce[0]);Ne&&Ne.isValid&&Ne.texture&&x.init(e,Ne,s.renderState)}}for(let ce=0;ce<T.length;ce++){let re=S[ce],we=T[ce];re!==null&&we!==void 0&&we.update(re,te,c||a)}k&&k(X,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let Z=new fu;Z.setAnimationLoop(V),this.setAnimationLoop=function(X){k=X},this.dispose=function(){}}},$i=new rn,ex=new ht;function tx(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,du(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,T,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&u(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,b,T):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===qt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===qt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=e.get(d),T=b.envMap,S=b.envMapRotation;T&&(m.envMap.value=T,$i.copy(S),$i.x*=-1,$i.y*=-1,$i.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.envMapRotation.value.setFromMatrix4(ex.makeRotationFromEuler($i)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,b,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=T*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===qt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nx(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,T){let S=T.program;i.uniformBlockBinding(b,S)}function c(b,T){let S=s[b.id];S===void 0&&(g(b),S=h(b),s[b.id]=S,b.addEventListener("dispose",m));let D=T.program;i.updateUBOMapping(b,D);let L=e.render.frame;r[b.id]!==L&&(p(b),r[b.id]=L)}function h(b){let T=f();b.__bindingPointIndex=T;let S=n.createBuffer(),D=b.__size,L=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,D,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,S),S}function f(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let T=s[b.id],S=b.uniforms,D=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let L=0,U=S.length;L<U;L++){let O=Array.isArray(S[L])?S[L]:[S[L]];for(let v=0,y=O.length;v<y;v++){let _=O[v];if(u(_,L,v,D)===!0){let A=_.__offset,C=Array.isArray(_.value)?_.value:[_.value],P=0;for(let I=0;I<C.length;I++){let E=C[I],F=x(E);typeof E=="number"||typeof E=="boolean"?(_.__data[0]=E,n.bufferSubData(n.UNIFORM_BUFFER,A+P,_.__data)):E.isMatrix3?(_.__data[0]=E.elements[0],_.__data[1]=E.elements[1],_.__data[2]=E.elements[2],_.__data[3]=0,_.__data[4]=E.elements[3],_.__data[5]=E.elements[4],_.__data[6]=E.elements[5],_.__data[7]=0,_.__data[8]=E.elements[6],_.__data[9]=E.elements[7],_.__data[10]=E.elements[8],_.__data[11]=0):(E.toArray(_.__data,P),P+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,A,_.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,T,S,D){let L=b.value,U=T+"_"+S;if(D[U]===void 0)return typeof L=="number"||typeof L=="boolean"?D[U]=L:D[U]=L.clone(),!0;{let O=D[U];if(typeof L=="number"||typeof L=="boolean"){if(O!==L)return D[U]=L,!0}else if(O.equals(L)===!1)return O.copy(L),!0}return!1}function g(b){let T=b.uniforms,S=0,D=16;for(let U=0,O=T.length;U<O;U++){let v=Array.isArray(T[U])?T[U]:[T[U]];for(let y=0,_=v.length;y<_;y++){let A=v[y],C=Array.isArray(A.value)?A.value:[A.value];for(let P=0,I=C.length;P<I;P++){let E=C[P],F=x(E),N=S%D,B=N%F.boundary,H=N+B;S+=B,H!==0&&D-H<F.storage&&(S+=D-H),A.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=S,S+=F.storage}}}let L=S%D;return L>0&&(S+=D-L),b.__size=S,b.__cache={},this}function x(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){let T=b.target;T.removeEventListener("dispose",m);let S=a.indexOf(T.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Ma=class{constructor(e={}){let{canvas:t=af(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=Ii,this.toneMappingExposure=1;let S=this,D=!1,L=0,U=0,O=null,v=-1,y=null,_=new Rt,A=new Rt,C=null,P=new Ve(0),I=0,E=t.width,F=t.height,N=1,B=null,H=null,k=new Rt(0,0,E,F),V=new Rt(0,0,E,F),Z=!1,X=new dr,te=!1,ce=!1,re=new ht,we=new ht,Ne=new z,Be=new Rt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Et(){return O===null?N:1}let $=i;function en(w,q){return t.getContext(w,q)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rc}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ve,!1),$===null){let q="webgl2";if($=en(q,w),$===null)throw en(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Qe,K,oe,Se,ue,R,M,G,ee,ne,Q,Te,fe,Ae,tt,pe,Re,ke,He,Ce,et,Ye,mt,W;function _e(){Qe=new _0($),Qe.init(),Ye=new Jg($,Qe),K=new d0($,Qe,e,Ye),oe=new Yg($,Qe),K.reverseDepthBuffer&&p&&oe.buffers.depth.setReversed(!0),Se=new M0($),ue=new Ug,R=new Zg($,Qe,oe,ue,K,Ye,Se),M=new p0(S),G=new x0(S),ee=new Rf($),mt=new h0($,ee),ne=new v0($,ee,Se,mt),Q=new S0($,ne,ee,Se),He=new b0($,K,R),pe=new f0(ue),Te=new Dg(S,M,G,Qe,K,mt,pe),fe=new tx(S,ue),Ae=new Fg,tt=new Vg(Qe),ke=new c0(S,M,G,oe,Q,u,l),Re=new Xg(S,Q,K),W=new nx($,Se,K,oe),Ce=new u0($,Qe,Se),et=new y0($,Qe,Se),Se.programs=Te.programs,S.capabilities=K,S.extensions=Qe,S.properties=ue,S.renderLists=Ae,S.shadowMap=Re,S.state=oe,S.info=Se}_e();let ie=new Ol(S,$);this.xr=ie,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let w=Qe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Qe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(w){w!==void 0&&(N=w,this.setSize(E,F,!1))},this.getSize=function(w){return w.set(E,F)},this.setSize=function(w,q,J=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}E=w,F=q,t.width=Math.floor(w*N),t.height=Math.floor(q*N),J===!0&&(t.style.width=w+"px",t.style.height=q+"px"),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(E*N,F*N).floor()},this.setDrawingBufferSize=function(w,q,J){E=w,F=q,N=J,t.width=Math.floor(w*J),t.height=Math.floor(q*J),this.setViewport(0,0,w,q)},this.getCurrentViewport=function(w){return w.copy(_)},this.getViewport=function(w){return w.copy(k)},this.setViewport=function(w,q,J,j){w.isVector4?k.set(w.x,w.y,w.z,w.w):k.set(w,q,J,j),oe.viewport(_.copy(k).multiplyScalar(N).round())},this.getScissor=function(w){return w.copy(V)},this.setScissor=function(w,q,J,j){w.isVector4?V.set(w.x,w.y,w.z,w.w):V.set(w,q,J,j),oe.scissor(A.copy(V).multiplyScalar(N).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(w){oe.setScissorTest(Z=w)},this.setOpaqueSort=function(w){B=w},this.setTransparentSort=function(w){H=w},this.getClearColor=function(w){return w.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(w=!0,q=!0,J=!0){let j=0;if(w){let Y=!1;if(O!==null){let me=O.texture.format;Y=me===fc||me===dc||me===uc}if(Y){let me=O.texture.type,ye=me===hi||me===es||me===ur||me===Ls||me===lc||me===cc,Ie=ke.getClearColor(),Le=ke.getClearAlpha(),Ge=Ie.r,Xe=Ie.g,De=Ie.b;ye?(g[0]=Ge,g[1]=Xe,g[2]=De,g[3]=Le,$.clearBufferuiv($.COLOR,0,g)):(x[0]=Ge,x[1]=Xe,x[2]=De,x[3]=Le,$.clearBufferiv($.COLOR,0,x))}else j|=$.COLOR_BUFFER_BIT}q&&(j|=$.DEPTH_BUFFER_BIT),J&&(j|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ae.dispose(),tt.dispose(),ue.dispose(),M.dispose(),G.dispose(),Q.dispose(),mt.dispose(),W.dispose(),Te.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Uc),ie.removeEventListener("sessionend",Nc),Vi.stop()};function se(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let w=Se.autoReset,q=Re.enabled,J=Re.autoUpdate,j=Re.needsUpdate,Y=Re.type;_e(),Se.autoReset=w,Re.enabled=q,Re.autoUpdate=J,Re.needsUpdate=j,Re.type=Y}function ve(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function We(w){let q=w.target;q.removeEventListener("dispose",We),Tt(q)}function Tt(w){Vt(w),ue.remove(w)}function Vt(w){let q=ue.get(w).programs;q!==void 0&&(q.forEach(function(J){Te.releaseProgram(J)}),w.isShaderMaterial&&Te.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,J,j,Y,me){q===null&&(q=ft);let ye=Y.isMesh&&Y.matrixWorld.determinant()<0,Ie=pd(w,q,J,j,Y);oe.setMaterial(j,ye);let Le=J.index,Ge=1;if(j.wireframe===!0){if(Le=ne.getWireframeAttribute(J),Le===void 0)return;Ge=2}let Xe=J.drawRange,De=J.attributes.position,it=Xe.start*Ge,gt=(Xe.start+Xe.count)*Ge;me!==null&&(it=Math.max(it,me.start*Ge),gt=Math.min(gt,(me.start+me.count)*Ge)),Le!==null?(it=Math.max(it,0),gt=Math.min(gt,Le.count)):De!=null&&(it=Math.max(it,0),gt=Math.min(gt,De.count));let xt=gt-it;if(xt<0||xt===1/0)return;mt.setup(Y,j,Ie,J,Le);let tn,lt=Ce;if(Le!==null&&(tn=ee.get(Le),lt=et,lt.setIndex(tn)),Y.isMesh)j.wireframe===!0?(oe.setLineWidth(j.wireframeLinewidth*Et()),lt.setMode($.LINES)):lt.setMode($.TRIANGLES);else if(Y.isLine){let Ue=j.linewidth;Ue===void 0&&(Ue=1),oe.setLineWidth(Ue*Et()),Y.isLineSegments?lt.setMode($.LINES):Y.isLineLoop?lt.setMode($.LINE_LOOP):lt.setMode($.LINE_STRIP)}else Y.isPoints?lt.setMode($.POINTS):Y.isSprite&&lt.setMode($.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)lt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))lt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ue=Y._multiDrawStarts,Qn=Y._multiDrawCounts,ct=Y._multiDrawCount,Pn=Le?ee.get(Le).bytesPerElement:1,ls=ue.get(j).currentProgram.getUniforms();for(let hn=0;hn<ct;hn++)ls.setValue($,"_gl_DrawID",hn),lt.render(Ue[hn]/Pn,Qn[hn])}else if(Y.isInstancedMesh)lt.renderInstances(it,xt,Y.count);else if(J.isInstancedBufferGeometry){let Ue=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Qn=Math.min(J.instanceCount,Ue);lt.renderInstances(it,xt,Qn)}else lt.render(it,xt)};function ut(w,q,J){w.transparent===!0&&w.side===at&&w.forceSinglePass===!1?(w.side=qt,w.needsUpdate=!0,Cr(w,q,J),w.side=Li,w.needsUpdate=!0,Cr(w,q,J),w.side=at):Cr(w,q,J)}this.compile=function(w,q,J=null){J===null&&(J=w),d=tt.get(J),d.init(q),T.push(d),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),w!==J&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),d.setupLights();let j=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let me=Y.material;if(me)if(Array.isArray(me))for(let ye=0;ye<me.length;ye++){let Ie=me[ye];ut(Ie,J,Y),j.add(Ie)}else ut(me,J,Y),j.add(me)}),T.pop(),d=null,j},this.compileAsync=function(w,q,J=null){let j=this.compile(w,q,J);return new Promise(Y=>{function me(){if(j.forEach(function(ye){ue.get(ye).currentProgram.isReady()&&j.delete(ye)}),j.size===0){Y(w);return}setTimeout(me,10)}Qe.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Cn=null;function Kn(w){Cn&&Cn(w)}function Uc(){Vi.stop()}function Nc(){Vi.start()}let Vi=new fu;Vi.setAnimationLoop(Kn),typeof self!="undefined"&&Vi.setContext(self),this.setAnimationLoop=function(w){Cn=w,ie.setAnimationLoop(w),w===null?Vi.stop():Vi.start()},ie.addEventListener("sessionstart",Uc),ie.addEventListener("sessionend",Nc),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(q),q=ie.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,q,O),d=tt.get(w,T.length),d.init(q),T.push(d),we.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),X.setFromProjectionMatrix(we),ce=this.localClippingEnabled,te=pe.init(this.clippingPlanes,ce),m=Ae.get(w,b.length),m.init(),b.push(m),ie.enabled===!0&&ie.isPresenting===!0){let me=S.xr.getDepthSensingMesh();me!==null&&Qa(me,q,-1/0,S.sortObjects)}Qa(w,q,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(B,H),je=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,je&&ke.addToRenderList(m,w),this.info.render.frame++,te===!0&&pe.beginShadows();let J=d.state.shadowsArray;Re.render(J,w,q),te===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,Y=m.transmissive;if(d.setupLights(),q.isArrayCamera){let me=q.cameras;if(Y.length>0)for(let ye=0,Ie=me.length;ye<Ie;ye++){let Le=me[ye];Oc(j,Y,w,Le)}je&&ke.render(w);for(let ye=0,Ie=me.length;ye<Ie;ye++){let Le=me[ye];Fc(m,w,Le,Le.viewport)}}else Y.length>0&&Oc(j,Y,w,q),je&&ke.render(w),Fc(m,w,q);O!==null&&(R.updateMultisampleRenderTarget(O),R.updateRenderTargetMipmap(O)),w.isScene===!0&&w.onAfterRender(S,w,q),mt.resetDefaultState(),v=-1,y=null,T.pop(),T.length>0?(d=T[T.length-1],te===!0&&pe.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Qa(w,q,J,j){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){j&&Be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(we);let ye=Q.update(w),Ie=w.material;Ie.visible&&m.push(w,ye,Ie,J,Be.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){let ye=Q.update(w),Ie=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Be.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Be.copy(ye.boundingSphere.center)),Be.applyMatrix4(w.matrixWorld).applyMatrix4(we)),Array.isArray(Ie)){let Le=ye.groups;for(let Ge=0,Xe=Le.length;Ge<Xe;Ge++){let De=Le[Ge],it=Ie[De.materialIndex];it&&it.visible&&m.push(w,ye,it,J,Be.z,De)}}else Ie.visible&&m.push(w,ye,Ie,J,Be.z,null)}}let me=w.children;for(let ye=0,Ie=me.length;ye<Ie;ye++)Qa(me[ye],q,J,j)}function Fc(w,q,J,j){let Y=w.opaque,me=w.transmissive,ye=w.transparent;d.setupLightsView(J),te===!0&&pe.setGlobalState(S.clippingPlanes,J),j&&oe.viewport(_.copy(j)),Y.length>0&&Rr(Y,q,J),me.length>0&&Rr(me,q,J),ye.length>0&&Rr(ye,q,J),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Oc(w,q,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[j.id]===void 0&&(d.state.transmissionRenderTarget[j.id]=new ui(1,1,{generateMipmaps:!0,type:Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float")?xr:hi,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let me=d.state.transmissionRenderTarget[j.id],ye=j.viewport||_;me.setSize(ye.z,ye.w);let Ie=S.getRenderTarget();S.setRenderTarget(me),S.getClearColor(P),I=S.getClearAlpha(),I<1&&S.setClearColor(16777215,.5),S.clear(),je&&ke.render(J);let Le=S.toneMapping;S.toneMapping=Ii;let Ge=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),d.setupLightsView(j),te===!0&&pe.setGlobalState(S.clippingPlanes,j),Rr(w,J,j),R.updateMultisampleRenderTarget(me),R.updateRenderTargetMipmap(me),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let De=0,it=q.length;De<it;De++){let gt=q[De],xt=gt.object,tn=gt.geometry,lt=gt.material,Ue=gt.group;if(lt.side===at&&xt.layers.test(j.layers)){let Qn=lt.side;lt.side=qt,lt.needsUpdate=!0,Bc(xt,J,j,tn,lt,Ue),lt.side=Qn,lt.needsUpdate=!0,Xe=!0}}Xe===!0&&(R.updateMultisampleRenderTarget(me),R.updateRenderTargetMipmap(me))}S.setRenderTarget(Ie),S.setClearColor(P,I),Ge!==void 0&&(j.viewport=Ge),S.toneMapping=Le}function Rr(w,q,J){let j=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,me=w.length;Y<me;Y++){let ye=w[Y],Ie=ye.object,Le=ye.geometry,Ge=j===null?ye.material:j,Xe=ye.group;Ie.layers.test(J.layers)&&Bc(Ie,q,J,Le,Ge,Xe)}}function Bc(w,q,J,j,Y,me){w.onBeforeRender(S,q,J,j,Y,me),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(S,q,J,j,w,me),Y.transparent===!0&&Y.side===at&&Y.forceSinglePass===!1?(Y.side=qt,Y.needsUpdate=!0,S.renderBufferDirect(J,q,j,Y,w,me),Y.side=Li,Y.needsUpdate=!0,S.renderBufferDirect(J,q,j,Y,w,me),Y.side=at):S.renderBufferDirect(J,q,j,Y,w,me),w.onAfterRender(S,q,J,j,Y,me)}function Cr(w,q,J){q.isScene!==!0&&(q=ft);let j=ue.get(w),Y=d.state.lights,me=d.state.shadowsArray,ye=Y.state.version,Ie=Te.getParameters(w,Y.state,me,q,J),Le=Te.getProgramCacheKey(Ie),Ge=j.programs;j.environment=w.isMeshStandardMaterial?q.environment:null,j.fog=q.fog,j.envMap=(w.isMeshStandardMaterial?G:M).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,Ge===void 0&&(w.addEventListener("dispose",We),Ge=new Map,j.programs=Ge);let Xe=Ge.get(Le);if(Xe!==void 0){if(j.currentProgram===Xe&&j.lightsStateVersion===ye)return zc(w,Ie),Xe}else Ie.uniforms=Te.getUniforms(w),w.onBeforeCompile(Ie,S),Xe=Te.acquireProgram(Ie,Le),Ge.set(Le,Xe),j.uniforms=Ie.uniforms;let De=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(De.clippingPlanes=pe.uniform),zc(w,Ie),j.needsLights=gd(w),j.lightsStateVersion=ye,j.needsLights&&(De.ambientLightColor.value=Y.state.ambient,De.lightProbe.value=Y.state.probe,De.directionalLights.value=Y.state.directional,De.directionalLightShadows.value=Y.state.directionalShadow,De.spotLights.value=Y.state.spot,De.spotLightShadows.value=Y.state.spotShadow,De.rectAreaLights.value=Y.state.rectArea,De.ltc_1.value=Y.state.rectAreaLTC1,De.ltc_2.value=Y.state.rectAreaLTC2,De.pointLights.value=Y.state.point,De.pointLightShadows.value=Y.state.pointShadow,De.hemisphereLights.value=Y.state.hemi,De.directionalShadowMap.value=Y.state.directionalShadowMap,De.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,De.spotShadowMap.value=Y.state.spotShadowMap,De.spotLightMatrix.value=Y.state.spotLightMatrix,De.spotLightMap.value=Y.state.spotLightMap,De.pointShadowMap.value=Y.state.pointShadowMap,De.pointShadowMatrix.value=Y.state.pointShadowMatrix),j.currentProgram=Xe,j.uniformsList=null,Xe}function kc(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=Rs.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function zc(w,q){let J=ue.get(w);J.outputColorSpace=q.outputColorSpace,J.batching=q.batching,J.batchingColor=q.batchingColor,J.instancing=q.instancing,J.instancingColor=q.instancingColor,J.instancingMorph=q.instancingMorph,J.skinning=q.skinning,J.morphTargets=q.morphTargets,J.morphNormals=q.morphNormals,J.morphColors=q.morphColors,J.morphTargetsCount=q.morphTargetsCount,J.numClippingPlanes=q.numClippingPlanes,J.numIntersection=q.numClipIntersection,J.vertexAlphas=q.vertexAlphas,J.vertexTangents=q.vertexTangents,J.toneMapping=q.toneMapping}function pd(w,q,J,j,Y){q.isScene!==!0&&(q=ft),R.resetTextureUnits();let me=q.fog,ye=j.isMeshStandardMaterial?q.environment:null,Ie=O===null?S.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Vs,Le=(j.isMeshStandardMaterial?G:M).get(j.envMap||ye),Ge=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Xe=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),De=!!J.morphAttributes.position,it=!!J.morphAttributes.normal,gt=!!J.morphAttributes.color,xt=Ii;j.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(xt=S.toneMapping);let tn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,lt=tn!==void 0?tn.length:0,Ue=ue.get(j),Qn=d.state.lights;if(te===!0&&(ce===!0||w!==y)){let yn=w===y&&j.id===v;pe.setState(j,w,yn)}let ct=!1;j.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Qn.state.version||Ue.outputColorSpace!==Ie||Y.isBatchedMesh&&Ue.batching===!1||!Y.isBatchedMesh&&Ue.batching===!0||Y.isBatchedMesh&&Ue.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ue.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ue.instancing===!1||!Y.isInstancedMesh&&Ue.instancing===!0||Y.isSkinnedMesh&&Ue.skinning===!1||!Y.isSkinnedMesh&&Ue.skinning===!0||Y.isInstancedMesh&&Ue.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ue.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ue.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ue.instancingMorph===!1&&Y.morphTexture!==null||Ue.envMap!==Le||j.fog===!0&&Ue.fog!==me||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==pe.numPlanes||Ue.numIntersection!==pe.numIntersection)||Ue.vertexAlphas!==Ge||Ue.vertexTangents!==Xe||Ue.morphTargets!==De||Ue.morphNormals!==it||Ue.morphColors!==gt||Ue.toneMapping!==xt||Ue.morphTargetsCount!==lt)&&(ct=!0):(ct=!0,Ue.__version=j.version);let Pn=Ue.currentProgram;ct===!0&&(Pn=Cr(j,q,Y));let ls=!1,hn=!1,Zs=!1,_t=Pn.getUniforms(),Vn=Ue.uniforms;if(oe.useProgram(Pn.program)&&(ls=!0,hn=!0,Zs=!0),j.id!==v&&(v=j.id,hn=!0),ls||y!==w){oe.buffers.depth.getReversed()?(re.copy(w.projectionMatrix),lf(re),cf(re),_t.setValue($,"projectionMatrix",re)):_t.setValue($,"projectionMatrix",w.projectionMatrix),_t.setValue($,"viewMatrix",w.matrixWorldInverse);let Mi=_t.map.cameraPosition;Mi!==void 0&&Mi.setValue($,Ne.setFromMatrixPosition(w.matrixWorld)),K.logarithmicDepthBuffer&&_t.setValue($,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&_t.setValue($,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,hn=!0,Zs=!0)}if(Y.isSkinnedMesh){_t.setOptional($,Y,"bindMatrix"),_t.setOptional($,Y,"bindMatrixInverse");let yn=Y.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),_t.setValue($,"boneTexture",yn.boneTexture,R))}Y.isBatchedMesh&&(_t.setOptional($,Y,"batchingTexture"),_t.setValue($,"batchingTexture",Y._matricesTexture,R),_t.setOptional($,Y,"batchingIdTexture"),_t.setValue($,"batchingIdTexture",Y._indirectTexture,R),_t.setOptional($,Y,"batchingColorTexture"),Y._colorsTexture!==null&&_t.setValue($,"batchingColorTexture",Y._colorsTexture,R));let Js=J.morphAttributes;if((Js.position!==void 0||Js.normal!==void 0||Js.color!==void 0)&&He.update(Y,J,Pn),(hn||Ue.receiveShadow!==Y.receiveShadow)&&(Ue.receiveShadow=Y.receiveShadow,_t.setValue($,"receiveShadow",Y.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Vn.envMap.value=Le,Vn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&q.environment!==null&&(Vn.envMapIntensity.value=q.environmentIntensity),hn&&(_t.setValue($,"toneMappingExposure",S.toneMappingExposure),Ue.needsLights&&md(Vn,Zs),me&&j.fog===!0&&fe.refreshFogUniforms(Vn,me),fe.refreshMaterialUniforms(Vn,j,N,F,d.state.transmissionRenderTarget[w.id]),Rs.upload($,kc(Ue),Vn,R)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Rs.upload($,kc(Ue),Vn,R),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&_t.setValue($,"center",Y.center),_t.setValue($,"modelViewMatrix",Y.modelViewMatrix),_t.setValue($,"normalMatrix",Y.normalMatrix),_t.setValue($,"modelMatrix",Y.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let yn=j.uniformsGroups;for(let Mi=0,bi=yn.length;Mi<bi;Mi++){let Hc=yn[Mi];W.update(Hc,Pn),W.bind(Hc,Pn)}}return Pn}function md(w,q){w.ambientLightColor.needsUpdate=q,w.lightProbe.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function gd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(w,q,J){ue.get(w.texture).__webglTexture=q,ue.get(w.depthTexture).__webglTexture=J;let j=ue.get(w);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||Qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,q){let J=ue.get(w);J.__webglFramebuffer=q,J.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(w,q=0,J=0){O=w,L=q,U=J;let j=!0,Y=null,me=!1,ye=!1;if(w){let Le=ue.get(w);if(Le.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer($.FRAMEBUFFER,null),j=!1;else if(Le.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(Le.__hasExternalTextures)R.rebindTextures(w,ue.get(w.texture).__webglTexture,ue.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let De=w.depthTexture;if(Le.__boundDepthTexture!==De){if(De!==null&&ue.has(De)&&(w.width!==De.image.width||w.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let Ge=w.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(ye=!0);let Xe=ue.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xe[q])?Y=Xe[q][J]:Y=Xe[q],me=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?Y=ue.get(w).__webglMultisampledFramebuffer:Array.isArray(Xe)?Y=Xe[J]:Y=Xe,_.copy(w.viewport),A.copy(w.scissor),C=w.scissorTest}else _.copy(k).multiplyScalar(N).floor(),A.copy(V).multiplyScalar(N).floor(),C=Z;if(oe.bindFramebuffer($.FRAMEBUFFER,Y)&&j&&oe.drawBuffers(w,Y),oe.viewport(_),oe.scissor(A),oe.setScissorTest(C),me){let Le=ue.get(w.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+q,Le.__webglTexture,J)}else if(ye){let Le=ue.get(w.texture),Ge=q||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,Le.__webglTexture,J||0,Ge)}v=-1},this.readRenderTargetPixels=function(w,q,J,j,Y,me,ye){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(Ie=Ie[ye]),Ie){oe.bindFramebuffer($.FRAMEBUFFER,Ie);try{let Le=w.texture,Ge=Le.format,Xe=Le.type;if(!K.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-j&&J>=0&&J<=w.height-Y&&$.readPixels(q,J,j,Y,Ye.convert(Ge),Ye.convert(Xe),me)}finally{let Le=O!==null?ue.get(O).__webglFramebuffer:null;oe.bindFramebuffer($.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(w,q,J,j,Y,me,ye){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(Ie=Ie[ye]),Ie){let Le=w.texture,Ge=Le.format,Xe=Le.type;if(!K.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=w.width-j&&J>=0&&J<=w.height-Y){oe.bindFramebuffer($.FRAMEBUFFER,Ie);let De=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,De),$.bufferData($.PIXEL_PACK_BUFFER,me.byteLength,$.STREAM_READ),$.readPixels(q,J,j,Y,Ye.convert(Ge),Ye.convert(Xe),0);let it=O!==null?ue.get(O).__webglFramebuffer:null;oe.bindFramebuffer($.FRAMEBUFFER,it);let gt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await of($,gt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,De),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,me),$.deleteBuffer(De),$.deleteSync(gt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,q=null,J=0){w.isTexture!==!0&&(rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,w=arguments[1]);let j=Math.pow(2,-J),Y=Math.floor(w.image.width*j),me=Math.floor(w.image.height*j),ye=q!==null?q.x:0,Ie=q!==null?q.y:0;R.setTexture2D(w,0),$.copyTexSubImage2D($.TEXTURE_2D,J,0,0,ye,Ie,Y,me),oe.unbindTexture()},this.copyTextureToTexture=function(w,q,J=null,j=null,Y=0){w.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,w=arguments[1],q=arguments[2],Y=arguments[3]||0,J=null);let me,ye,Ie,Le,Ge,Xe,De,it,gt,xt=w.isCompressedTexture?w.mipmaps[Y]:w.image;J!==null?(me=J.max.x-J.min.x,ye=J.max.y-J.min.y,Ie=J.isBox3?J.max.z-J.min.z:1,Le=J.min.x,Ge=J.min.y,Xe=J.isBox3?J.min.z:0):(me=xt.width,ye=xt.height,Ie=xt.depth||1,Le=0,Ge=0,Xe=0),j!==null?(De=j.x,it=j.y,gt=j.z):(De=0,it=0,gt=0);let tn=Ye.convert(q.format),lt=Ye.convert(q.type),Ue;q.isData3DTexture?(R.setTexture3D(q,0),Ue=$.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(R.setTexture2DArray(q,0),Ue=$.TEXTURE_2D_ARRAY):(R.setTexture2D(q,0),Ue=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,q.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,q.unpackAlignment);let Qn=$.getParameter($.UNPACK_ROW_LENGTH),ct=$.getParameter($.UNPACK_IMAGE_HEIGHT),Pn=$.getParameter($.UNPACK_SKIP_PIXELS),ls=$.getParameter($.UNPACK_SKIP_ROWS),hn=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,xt.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,xt.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,Le),$.pixelStorei($.UNPACK_SKIP_ROWS,Ge),$.pixelStorei($.UNPACK_SKIP_IMAGES,Xe);let Zs=w.isDataArrayTexture||w.isData3DTexture,_t=q.isDataArrayTexture||q.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Vn=ue.get(w),Js=ue.get(q),yn=ue.get(Vn.__renderTarget),Mi=ue.get(Js.__renderTarget);oe.bindFramebuffer($.READ_FRAMEBUFFER,yn.__webglFramebuffer),oe.bindFramebuffer($.DRAW_FRAMEBUFFER,Mi.__webglFramebuffer);for(let bi=0;bi<Ie;bi++)Zs&&$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ue.get(w).__webglTexture,Y,Xe+bi),w.isDepthTexture?(_t&&$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ue.get(q).__webglTexture,Y,gt+bi),$.blitFramebuffer(Le,Ge,me,ye,De,it,me,ye,$.DEPTH_BUFFER_BIT,$.NEAREST)):_t?$.copyTexSubImage3D(Ue,Y,De,it,gt+bi,Le,Ge,me,ye):$.copyTexSubImage2D(Ue,Y,De,it,gt+bi,Le,Ge,me,ye);oe.bindFramebuffer($.READ_FRAMEBUFFER,null),oe.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else _t?w.isDataTexture||w.isData3DTexture?$.texSubImage3D(Ue,Y,De,it,gt,me,ye,Ie,tn,lt,xt.data):q.isCompressedArrayTexture?$.compressedTexSubImage3D(Ue,Y,De,it,gt,me,ye,Ie,tn,xt.data):$.texSubImage3D(Ue,Y,De,it,gt,me,ye,Ie,tn,lt,xt):w.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Y,De,it,me,ye,tn,lt,xt.data):w.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Y,De,it,xt.width,xt.height,tn,xt.data):$.texSubImage2D($.TEXTURE_2D,Y,De,it,me,ye,tn,lt,xt);$.pixelStorei($.UNPACK_ROW_LENGTH,Qn),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,ct),$.pixelStorei($.UNPACK_SKIP_PIXELS,Pn),$.pixelStorei($.UNPACK_SKIP_ROWS,ls),$.pixelStorei($.UNPACK_SKIP_IMAGES,hn),Y===0&&q.generateMipmaps&&$.generateMipmap(Ue),oe.unbindTexture()},this.copyTextureToTexture3D=function(w,q,J=null,j=null,Y=0){return w.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,j=arguments[1]||null,w=arguments[2],q=arguments[3],Y=arguments[4]||0),rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,q,J,j,Y)},this.initRenderTarget=function(w){ue.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),oe.unbindTexture()},this.resetState=function(){L=0,U=0,O=null,oe.reset(),mt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var ba=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fs=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Bl=class extends sn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=jt,h=jt,f,p){super(null,a,o,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends wt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ss=new ht,Vh=new ht,jr=[],Gh=new di,ix=new ht,nr=new he,ir=new Ui,Kt=class extends he{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ix)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ss),Gh.copy(e.boundingBox).applyMatrix4(Ss),this.boundingBox.union(Gh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ss),ir.copy(e.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(i),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),Vh.multiplyMatrices(i,Ss),nr.matrixWorld=Vh,nr.raycast(e,jr);for(let a=0,o=jr.length;a<o;a++){let l=jr[a];l.instanceId=r,l.object=this,t.push(l)}jr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bl(new Float32Array(s*this.count),s,this.count,hc,Xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var pr=class extends Ni{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sa=new z,Ea=new z,Wh=new ht,sr=new da,Kr=new Ui,Io=new z,Xh=new z,kl=class extends Yt{constructor(e=new Lt,t=new pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Sa.fromBufferAttribute(t,s-1),Ea.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Sa.distanceTo(Ea);e.setAttribute("lineDistance",new st(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kr.copy(i.boundingSphere),Kr.applyMatrix4(s),Kr.radius+=r,e.ray.intersectsSphere(Kr)===!1)return;Wh.copy(s).invert(),sr.copy(e.ray).applyMatrix4(Wh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=c){let d=h.getX(x),b=h.getX(x+1),T=Qr(this,e,sr,l,d,b);T&&t.push(T)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(u),d=Qr(this,e,sr,l,x,m);d&&t.push(d)}}else{let u=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=c){let d=Qr(this,e,sr,l,x,x+1);d&&t.push(d)}if(this.isLineLoop){let x=Qr(this,e,sr,l,g-1,u);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qr(n,e,t,i,s,r){let a=n.geometry.attributes.position;if(Sa.fromBufferAttribute(a,s),Ea.fromBufferAttribute(a,r),t.distanceSqToSegment(Sa,Ea,Io,Xh)>i)return;Io.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Io);if(!(l<e.near||l>e.far))return{distance:l,point:Xh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var qh=new z,Yh=new z,wa=class extends kl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)qh.fromBufferAttribute(t,s),Yh.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+qh.distanceTo(Yh);e.setAttribute("lineDistance",new st(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Yn=class extends sn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],p=i[s+1]-h,u=(a-h)/p;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Pe:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new z,s=[],r=[],a=[],o=new z,l=new ht;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(kt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(kt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mr=class extends bn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Pe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*f+this.aX,c=p*f+u*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zl=class extends mr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,u*=h,s(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var ea=new z,Lo=new mc,Do=new mc,Uo=new mc,Os=class extends bn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ea.subVectors(s[0],s[1]).add(s[0]),c=ea);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ea.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ea),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Lo.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,g,x,m),Do.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,g,x,m),Uo.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Lo.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Do.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Uo.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return i.set(Lo.calc(l),Do.calc(l),Uo.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $h(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function sx(n,e){let t=1-n;return t*t*e}function rx(n,e){return 2*(1-n)*n*e}function ax(n,e){return n*n*e}function lr(n,e,t,i){return sx(n,e)+rx(n,t)+ax(n,i)}function ox(n,e){let t=1-n;return t*t*t*e}function lx(n,e){let t=1-n;return 3*t*t*n*e}function cx(n,e){return 3*(1-n)*n*n*e}function hx(n,e){return n*n*n*e}function cr(n,e,t,i,s){return ox(n,e)+lx(n,t)+cx(n,i)+hx(n,s)}var Ta=class extends bn{constructor(e=new Pe,t=new Pe,i=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Pe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(cr(e,s.x,r.x,a.x,o.x),cr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hl=class extends bn{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(cr(e,s.x,r.x,a.x,o.x),cr(e,s.y,r.y,a.y,o.y),cr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Aa=class extends bn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends bn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends bn{constructor(e=new Pe,t=new Pe,i=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Pe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(lr(e,s.x,r.x,a.x),lr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends bn{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(lr(e,s.x,r.x,a.x),lr(e,s.y,r.y,a.y),lr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set($h(o,l.x,c.x,h.x,f.x),$h(o,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},Gl=Object.freeze({__proto__:null,ArcCurve:zl,CatmullRomCurve3:Os,CubicBezierCurve:Ta,CubicBezierCurve3:Hl,EllipseCurve:mr,LineCurve:Aa,LineCurve3:Vl,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Ca,SplineCurve:Pa}),Wl=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Gl[s.type]().fromJSON(s))}return this}},Xl=class extends Wl{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Aa(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ra(this.currentPoint.clone(),new Pe(e,t),new Pe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ta(this.currentPoint.clone(),new Pe(e,t),new Pe(i,s),new Pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Pa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new mr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ql=class n extends Lt{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=kt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new z,p=new Pe,u=new z,g=new z,x=new z,m=0,d=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,u.x=d*1,u.y=-m,u.z=d*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,u.x=d*1,u.y=-m,u.z=d*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(g)}for(let b=0;b<=t;b++){let T=i+b*h*s,S=Math.sin(T),D=Math.cos(T);for(let L=0;L<=e.length-1;L++){f.x=e[L].x*S,f.y=e[L].y,f.z=e[L].x*D,a.push(f.x,f.y,f.z),p.x=b/t,p.y=L/(e.length-1),o.push(p.x,p.y);let U=l[3*L+0]*S,O=l[3*L+1],v=l[3*L+0]*D;c.push(U,O,v)}}for(let b=0;b<t;b++)for(let T=0;T<e.length-1;T++){let S=T+b*e.length,D=S,L=S+e.length,U=S+e.length+1,O=S+1;r.push(D,L,O),r.push(U,O,L)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ia=class n extends ql{constructor(e=1,t=1,i=4,s=8){let r=new Xl;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var zt=class n extends Lt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],g=0,x=[],m=i/2,d=0;b(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(p,3)),this.setAttribute("uv",new st(u,2));function b(){let S=new z,D=new z,L=0,U=(t-e)/i;for(let O=0;O<=r;O++){let v=[],y=O/r,_=y*(t-e)+e;for(let A=0;A<=s;A++){let C=A/s,P=C*l+o,I=Math.sin(P),E=Math.cos(P);D.x=_*I,D.y=-y*i+m,D.z=_*E,f.push(D.x,D.y,D.z),S.set(I,U,E).normalize(),p.push(S.x,S.y,S.z),u.push(C,1-y),v.push(g++)}x.push(v)}for(let O=0;O<s;O++)for(let v=0;v<r;v++){let y=x[v][O],_=x[v+1][O],A=x[v+1][O+1],C=x[v][O+1];(e>0||v!==0)&&(h.push(y,_,C),L+=3),(t>0||v!==r-1)&&(h.push(_,A,C),L+=3)}c.addGroup(d,L,0),d+=L}function T(S){let D=g,L=new Pe,U=new z,O=0,v=S===!0?e:t,y=S===!0?1:-1;for(let A=1;A<=s;A++)f.push(0,m*y,0),p.push(0,y,0),u.push(.5,.5),g++;let _=g;for(let A=0;A<=s;A++){let P=A/s*l+o,I=Math.cos(P),E=Math.sin(P);U.x=v*E,U.y=m*y,U.z=v*I,f.push(U.x,U.y,U.z),p.push(0,y,0),L.x=I*.5+.5,L.y=E*.5*y+.5,u.push(L.x,L.y),g++}for(let A=0;A<s;A++){let C=D+A,P=_+A;S===!0?h.push(P,P+1,C):h.push(P+1,P,C),O+=3}c.addGroup(d,O,S===!0?1:2),d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bs=class n extends zt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qt=class n extends Lt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new z,p=new z,u=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let b=[],T=d/i,S=0;d===0&&a===0?S=.5/t:d===i&&l===Math.PI&&(S=-.5/t);for(let D=0;D<=t;D++){let L=D/t;f.x=-e*Math.cos(s+L*r)*Math.sin(a+T*o),f.y=e*Math.cos(a+T*o),f.z=e*Math.sin(s+L*r)*Math.sin(a+T*o),g.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),m.push(L+S,1-T),b.push(c++)}h.push(b)}for(let d=0;d<i;d++)for(let b=0;b<t;b++){let T=h[d][b+1],S=h[d][b],D=h[d+1][b],L=h[d+1][b+1];(d!==0||a>0)&&u.push(T,S,L),(d!==i-1||l<Math.PI)&&u.push(S,D,L)}this.setIndex(u),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Sn=class n extends Lt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new z,f=new z,p=new z;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){let x=g/s*r,m=u/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),p.subVectors(f,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){let x=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,d=(s+1)*(u-1)+g,b=(s+1)*u+g;a.push(x,m,b),a.push(m,d,b)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var gr=class n extends Lt{constructor(e=new Ca(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new Pe,h=new z,f=[],p=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(p,3)),this.setAttribute("uv",new st(u,2));function x(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),b(),d()}function m(T){h=e.getPointAt(T/t,h);let S=a.normals[T],D=a.binormals[T];for(let L=0;L<=s;L++){let U=L/s*Math.PI*2,O=Math.sin(U),v=-Math.cos(U);l.x=v*S.x+O*D.x,l.y=v*S.y+O*D.y,l.z=v*S.z+O*D.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function d(){for(let T=1;T<=t;T++)for(let S=1;S<=s;S++){let D=(s+1)*(T-1)+(S-1),L=(s+1)*T+(S-1),U=(s+1)*T+S,O=(s+1)*(T-1)+S;g.push(D,L,O),g.push(L,U,O)}}function b(){for(let T=0;T<=t;T++)for(let S=0;S<=s;S++)c.x=T/t,c.y=S/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Gl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Fi=class extends Ni{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ta(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ux(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ks=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yl=class extends ks{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yc:r=e,o=2*t-i;break;case $c:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yc:a=e,l=2*i-t;break;case $c:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,b=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,T=(-1-u)*m+(1.5+u)*x+.5*g,S=u*m-u*x;for(let D=0;D!==o;++D)r[D]=d*a[h+D]+b*a[c+D]+T*a[l+D]+S*a[f+D];return r}},$l=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*h;return r}},Zl=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ta(t,this.TimeBufferType),this.values=ta(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ta(e.times,Array),values:ta(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case yl:t=this.InterpolantFactoryMethodLinear;break;case to:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return to}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&ux(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===to,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,p=f-i,u=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[p+g]||x!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,p=a*i;for(let u=0;u!==i;++u)t[p+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=yl;var ts=class extends Nn{constructor(e,t,i){super(e,t,i)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=oa;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Nn{};Jl.prototype.ValueTypeName="color";var jl=class extends Nn{};jl.prototype.ValueTypeName="number";var Kl=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},La=class extends Nn{InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Nn{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=oa;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends Nn{};Ql.prototype.ValueTypeName="vector";var ec=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},dx=new ec,tc=class{constructor(e){this.manager=e!==void 0?e:dx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Da=class extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zs=class extends Da{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},No=new ht,Zh=new z,Jh=new z,nc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),Jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jh),t.updateMatrixWorld(),No.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(No),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(No)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ic=class extends nc{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new ic}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gc="\\[\\]\\.:\\/",fx=new RegExp("["+gc+"]","g"),xc="[^"+gc+"]",px="[^"+gc.replace("\\.","")+"]",mx=/((?:WC+[\/:])*)/.source.replace("WC",xc),gx=/(WCOD+)?/.source.replace("WCOD",px),xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),_x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),vx=new RegExp("^"+mx+gx+xx+_x+"$"),yx=["material","materials","bones","map"],sc=class{constructor(e,t,i){let s=i||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fx,"")}static parseTrackName(e){let t=vx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);yx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=sc;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c_=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rc);var _c=(n,e,t)=>n<e?e:n>t?t:n,Mx=(()=>{let n=null,e,t,i,s,r,a,o,l,c,h,f,p,u=!1,g=.8,x=.7,m=null,d=null,b=0,T=0,S=null,D=null,L=new Map;function U(){if(n){n.state==="suspended"&&n.resume();return}let K=window.AudioContext||window.webkitAudioContext;if(!K)return;let oe=matchMedia("(pointer: coarse)").matches;try{n=new K({latencyHint:oe?"playback":"interactive"})}catch{n=new K}m=n.createDynamicsCompressor(),m.threshold.value=-16,m.knee.value=8,m.ratio.value=12,m.attack.value=.003,m.release.value=.25;let Se=n.createGain();Se.gain.value=.85,e=n.createGain(),e.gain.value=u?0:g,e.connect(m),m.connect(Se),Se.connect(n.destination),t=n.createGain(),t.gain.value=.3*x,t.connect(e),i=n.createGain(),i.gain.value=.6,i.connect(e),D=n.createGain(),D.gain.value=0;let ue=n.createDelay(.5);ue.delayTime.value=.13;let R=n.createGain();R.gain.value=.35,D.connect(ue),ue.connect(R),R.connect(ue),ue.connect(i),s=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let M=s.getChannelData(0);for(let fe=0;fe<M.length;fe++)M[fe]=Math.random()*2-1;let G=()=>{let fe=n.createBufferSource();return fe.buffer=s,fe.loop=!0,fe.start(),fe};r=G(),a=n.createBiquadFilter(),a.type="bandpass",a.frequency.value=700,a.Q.value=.8,o=n.createGain(),o.gain.value=0,r.connect(a),a.connect(o),o.connect(i),o.connect(D);let ee=G();c=n.createBiquadFilter(),c.type="highpass",c.frequency.value=900,l=n.createGain(),l.gain.value=0,ee.connect(c),c.connect(l),l.connect(i);let ne=G(),Q=n.createBiquadFilter();Q.type="bandpass",Q.frequency.value=2600,Q.Q.value=2.5,h=n.createGain(),h.gain.value=0,ne.connect(Q),Q.connect(h),h.connect(i);let Te=G();p=n.createBiquadFilter(),p.type="bandpass",p.frequency.value=900,p.Q.value=.6,f=n.createGain(),f.gain.value=0,Te.connect(p),p.connect(f),f.connect(i),S=setInterval(en,30)}let O=()=>n&&n.state==="running";function v(K){u=K,n&&e.gain.setTargetAtTime(K?0:g,n.currentTime,.05)}function y(K){g=_c(K,0,1),n&&!u&&e.gain.setTargetAtTime(g,n.currentTime,.05)}function _(K){x=_c(K,0,1),n&&t.gain.setTargetAtTime(.3*x,n.currentTime,.05)}let A={},C=K=>{let oe=n.currentTime;return A[K]&&oe-A[K]<.045?!1:(A[K]=oe,!0)};function P(K,oe,Se){if(!n)return;let ue=K._last;if(ue!=null&&Math.abs(oe-ue)<Math.max(.004,Math.abs(ue)*.03))return;K._last=oe;let R=n.currentTime;K.cancelScheduledValues(R),K.setTargetAtTime(oe,R,Se)}function I(K,oe,Se=.06){P(K.gain,oe,Se)}let E={tierra:260,cemento:900,adoquin:620,madera:420,metal:1900};function F(K,oe,Se,ue,R,M){if(!O())return;let G=_c(K/26,0,1.2);I(o,Se?.04+G*.2:0,.04),P(a.frequency,(E[oe]||700)*(.8+G*.6),.08),I(l,G*G*.15,.1),P(c.frequency,700+G*1500,.1),I(h,ue&&Se?.06+G*.14:0,.03),I(f,R*.15,.25),I(D,M?.45:0,.2)}function N(){n&&[o,l,h,f].forEach(K=>I(K,0,.08))}function B(K,oe,Se,ue,R){K.gain.setValueAtTime(1e-4,oe),K.gain.linearRampToValueAtTime(ue,oe+Se),K.gain.exponentialRampToValueAtTime(1e-4,oe+Se+R)}function H(K,oe,Se,ue,R,M="bandpass",G=i){let ee=n.createBufferSource();ee.buffer=s;let ne=n.createBiquadFilter();ne.type=M,ne.frequency.value=oe,ne.Q.value=Se;let Q=n.createGain();B(Q,K,.004,ue,R),ee.connect(ne),ne.connect(Q),Q.connect(G),ee.start(K,Math.random()*1.5),ee.stop(K+R+.05)}function k(K,oe,Se,ue,R,M,G=i){let ee=n.createOscillator();ee.type=oe,ee.frequency.setValueAtTime(Se,K),ue&&ee.frequency.exponentialRampToValueAtTime(ue,K+M);let ne=n.createGain();B(ne,K,.006,R,M),ee.connect(ne),ne.connect(G),ee.start(K),ee.stop(K+M+.05)}let V={jump(){if(!O())return;let K=n.currentTime;k(K,"triangle",180,420,.25,.18),H(K,1200,1,.2,.12)},boost(){if(!O())return;let K=n.currentTime;k(K,"sawtooth",220,880,.12,.25)},land(K){if(!O()||!C("land"))return;let oe=n.currentTime;k(oe,"sine",120,45,.35*K,.22),H(oe,500,.8,.3*K,.15)},clack(){!O()||!C("clack")||H(n.currentTime,1500,2,.12,.035)},crash(){if(!O())return;let K=n.currentTime;H(K,400,.6,.7,.5),k(K,"square",90,40,.25,.3);for(let oe=0;oe<6;oe++)H(K+.08+oe*.06+Math.random()*.03,2500+Math.random()*2500,6,.18,.05)},nut(){if(!O()||!C("nut"))return;let K=n.currentTime;k(K,"square",1320,0,.07,.07),k(K+.06,"square",1760,0,.07,.1)},trick(){if(!O()||!C("trick"))return;let K=n.currentTime;H(K,2e3,.7,.25,.3,"bandpass")},cheer(){if(!O()||!C("cheer"))return;let K=n.currentTime;for(let oe=0;oe<5;oe++)H(K+oe*.05,700+Math.random()*900,1.2,.25,.6)},bark(){if(!O())return;let K=n.currentTime;for(let oe=0;oe<2;oe++)k(K+oe*.16,"sawtooth",520,300,.18,.09),H(K+oe*.16,900,2,.12,.08)},beep(K){O()&&k(n.currentTime,"square",K?880:440,0,.18,K?.55:.18)},buy(){if(!O())return;let K=n.currentTime;for(let oe=0;oe<3;oe++)H(K+oe*.09,3200,8,.22,.06);k(K+.28,"triangle",660,0,.2,.25)},click(){O()&&H(n.currentTime,2400,4,.12,.03)},cable(){if(!O())return;let K=n.currentTime;k(K,"sawtooth",70,60,.12,.35),H(K,5e3,1,.12,.3,"highpass")},cone(){if(!O()||!C("cone"))return;let K=n.currentTime;k(K,"triangle",300,200,.18,.12)}};function Z(K){let oe=Math.round(K*10);if(L.has(oe))return L.get(oe);let Se=n.sampleRate,ue=Math.max(2,Math.round(Se/K)),R=Math.floor(Se*1.3),M=n.createBuffer(1,R,Se),G=M.getChannelData(0),ee=new Float32Array(ue);for(let Q=0;Q<ue;Q++)ee[Q]=Math.random()*2-1;let ne=0;for(let Q=0;Q<R;Q++){let Te=ee[ne],fe=ee[(ne+1)%ue];ee[ne]=(Te+fe)*.4985,G[Q]=Te,ne=(ne+1)%ue}return L.set(oe,M),M}let X=K=>440*Math.pow(2,(K-69)/12);function te(K,oe,Se){let ue=n.createBufferSource();ue.buffer=Z(X(oe));let R=n.createGain();R.gain.value=Se;let M=n.createBiquadFilter();M.type="lowpass",M.frequency.value=3200,ue.connect(M),M.connect(R),R.connect(t),ue.start(K),ue.stop(K+1.25)}function ce(K,oe,Se,ue){let R=X(oe),M=n.createOscillator(),G=n.createOscillator();M.type="sawtooth",G.type="square",M.frequency.value=R,G.frequency.value=R*1.0045;let ee=n.createBiquadFilter();ee.type="lowpass",ee.frequency.value=1700,ee.Q.value=1.2;let ne=n.createGain();ne.gain.setValueAtTime(1e-4,K),ne.gain.linearRampToValueAtTime(ue,K+.03),ne.gain.setValueAtTime(ue,K+Se-.05),ne.gain.linearRampToValueAtTime(1e-4,K+Se);let Q=n.createOscillator();Q.frequency.value=5.6;let Te=n.createGain();Te.gain.value=ue*.18,Q.connect(Te),Te.connect(ne.gain),M.connect(ee),G.connect(ee),ee.connect(ne),ne.connect(t),[M,G,Q].forEach(fe=>{fe.start(K),fe.stop(K+Se+.02)})}function re(K,oe,Se,ue){let R=n.createOscillator();R.type="triangle",R.frequency.value=X(oe);let M=n.createGain();B(M,K,.01,ue,Se),R.connect(M),M.connect(t),R.start(K),R.stop(K+Se+.05)}function we(K,oe){for(let Se=0;Se<4;Se++)H(K+Se*.012,4200,3,oe,.02,"bandpass",t)}let Ne={D:[50,57,62,66,69],A:[45,52,57,61,64],G:[43,50,55,59,62],E:[40,47,52,56,59],Am:[45,52,57,60,64],Dm:[50,57,62,65,69],C:[48,52,55,60,64],F:[41,48,53,57,60]},Be=["D","D","A","A","A","A","D","D","G","G","D","D","A","A","D","D"],ft=[[0,69,2],[2,66,1],[3,69,2],[5,74,1],[6,78,3],[9,76,1],[10,74,1],[11,73,1],[12,71,2],[14,73,1],[15,76,2],[17,73,1],[18,69,5],[24,76,2],[26,73,1],[27,76,2],[29,79,1],[30,78,2],[32,76,1],[33,74,2],[35,73,1],[36,74,3],[39,69,3],[42,74,5],[48,71,2],[50,74,1],[51,79,2],[53,78,1],[54,76,2],[56,74,1],[57,71,3],[60,69,2],[62,74,1],[63,78,2],[65,76,1],[66,74,5],[72,73,2],[74,76,1],[75,81,2],[77,79,1],[78,78,2],[80,76,1],[81,73,3],[84,74,2],[86,78,1],[87,76,2],[89,73,1],[90,74,5]],je=new Map(ft.map(K=>[K[0],K])),Et=["Am","Dm","G","C","F","Dm","E","E"],$=[[0,76,2],[2,77,2],[4,76,2],[6,74,2],[8,72,4],[12,71,2],[14,69,2]];function en(){if(!n||!d||n.state!=="running")return;let K=n.currentTime;for(b<K&&(b=K+.05);b<K+.15;){if(d==="menu"){let Se=T%96,ue=Math.floor(Se/6),R=Se%6,M=Ne[Be[ue]];if(R===0||R===2||R===3||R===5){let ee=R===0||R===3?.22:.13;M.forEach((ne,Q)=>te(b+Q*.012,ne+12,ee*(Q===0?1:.75)))}R===0&&re(b,M[0]-12+12,.475,.28),R===3&&re(b,M[1]-12+12,.475,.22);let G=je.get(Se);G&&ce(b,G[1],G[2]*.19*.95,.09),b+=.19}else if(d==="race"){let Se=T%128,ue=Math.floor(Se/16),R=Se%16,M=Ne[Et[ue]];if(R%4===0?we(b,.13):R%2===0&&we(b,.07),R===0&&re(b,M[0]-12,.44999999999999996,.3),R===6&&re(b,M[1]-12,.22499999999999998,.22),R===8&&re(b,M[1]-12,.44999999999999996,.26),R===14&&re(b,M[0]-12,.22499999999999998,.22),R%4===2&&M.slice(2).forEach(G=>ce(b,G+12,.135,.035)),(R===0||R===8)&&H(b,180,1,.22,.12,"lowpass",t),ue%4===3){let G=$.find(ee=>ee[0]===R);G&&ce(b,G[1],G[2]*.15*.95,.075)}b+=.15}T++}}function Qe(K){d!==K&&(d=K,T=0,n&&(b=n.currentTime+.08))}return{init:U,setMuted:v,setVolume:y,setMusicVolume:_,updateRide:F,silenceRide:N,sfx:V,music:Qe,get ready(){return O()}}})(),ze=Mx;var Ws={ink:"#151515",paper:"#f1e8d4",oxido:"#b5432a",mostaza:"#d9a21b",petroleo:"#1f5c6b",menta:"#8fcfb5",rosa:"#e58fa6",naranja:"#e0752d",blanco:"#efe6d2",azul:"#2e6fd1",madera:"#9a6a3c",maderaOsc:"#6b4424",fierro:"#5b5f63",fierroCl:"#9aa0a4"},Ba=["#b5432a","#d9a21b","#1f5c6b","#8fcfb5","#e58fa6","#e0752d","#efe6d2","#c9d7e0","#e8c547","#6f9a4a"],fi={bici:{name:"Bici de descenso",short:"Bici",view:"bici",eye:1.55,locked:!1,desc:"Como en la carrera de verdad: suspensi\xF3n, frenos de disco y manubrio ancho.",base:{vmax:21,crr:.016,cd:.0021,steer:5.2,brake:7.5,heat:.22,grip:1.15,hop:4.6,spin:6.2,flip:5.6},parts:{rodamientos:"Bujes",direccion:"Manubrio",freno:"Frenos",chasis:"Cuadro",ruedas:"Neum\xE1ticos",casco:"Casco"}},carreton:{name:"Carret\xF3n de rodamientos",short:"Carret\xF3n",view:"carreton",eye:1,locked:!1,desc:"Tabla, rodamientos de taller y un zapato de freno. Ingenio porte\xF1o puro.",base:{vmax:20,crr:.021,cd:.0024,steer:4.2,brake:6.2,heat:.34,grip:.95,hop:3.9,spin:5,flip:4.8},parts:{rodamientos:"Rodamientos",direccion:"Direcci\xF3n",freno:"Freno de zapato",chasis:"Tabla / chasis",ruedas:"Ruedas",casco:"Casco"}},patines:{name:"Patines",short:"Patines",view:"patines",eye:1.6,locked:!0,desc:"Pr\xF3ximamente.",base:null,parts:{}},tabla:{name:"Tabla / skate",short:"Tabla",view:"tabla",eye:1.6,locked:!0,desc:"Pr\xF3ximamente.",base:null,parts:{}}},vc=[{id:"valpo",n:1,name:"Valpara\xEDso",country:"Chile",available:!0,art:"assets/temporada-valpo.svg",blurb:"Cerros, escaleras de baranda azul, callejones con murales y la bah\xEDa.",vehicles:["bici","carreton","patines","tabla"]},{id:"sanfrancisco",n:2,name:"San Francisco",country:"EE.UU.",available:!1,art:"assets/temporada-sf.svg",blurb:"Calles empinadas y tranv\xEDa.",vehicles:["bici"]},{id:"rio",n:3,name:"R\xEDo de Janeiro",country:"Brasil",available:!1,art:"assets/temporada-rio.svg",blurb:"Favela, escaleras y playa.",vehicles:["tabla"]}],_u=[{id:"rodamientos",base:60,desc:"Menos vibraci\xF3n y m\xE1s velocidad punta."},{id:"direccion",base:90,desc:"M\xE1s control en curvas y giros y mortales m\xE1s r\xE1pidos en el aire."},{id:"freno",base:120,desc:"Frena m\xE1s y se calienta menos."},{id:"chasis",base:160,desc:"Aguanta m\xE1s golpes y aterrizajes duros."},{id:"ruedas",base:200,desc:"Mejor agarre en curvas y escaleras."},{id:"casco",base:250,desc:"Te caes menos tiempo: te levantai al toque."}],vu=["De segunda mano","Del taller del barrio","Buenas buenas","De competencia"],bx=[1,2.2,4],yc=3,yu=(n,e)=>Math.round(n.base*bx[e]);function vr(n,e,t=0){let i=fi[n].base;return{vmax:(i.vmax+2.4*e.rodamientos+.5*e.ruedas)*(1-t),crr:i.crr-.003*e.rodamientos,cd:i.cd-18e-5*e.rodamientos,vib:[1,.6,.3,.08][e.rodamientos],steer:i.steer+.8*e.direccion,spin:i.spin+.7*e.direccion,flip:i.flip+.45*e.direccion,brake:i.brake+1.7*e.freno,heat:i.heat*(1-.2*e.freno),landTol:.55+.07*e.chasis,hitTol:6+2.2*e.chasis,dmgPerCrash:.07*(1-.22*e.chasis),grip:i.grip+.12*e.ruedas+.04*e.direccion,downTime:3-.45*e.casco,hop:i.hop}}function Mu(n,e){let t=vr(n,e);return[["Velocidad",(t.vmax-17)/14],["Control",(t.steer-3)/5],["Freno",(t.brake-5)/8],["Aguante",(t.hitTol-4)/9],["Agarre",(t.grip-.7)/.9],["Te levantai",(3.4-t.downTime)/1.9]]}var bu=[{name:"Nacho Mostaza",col:"#d9a21b",skill:.85,vmax:22.4},{name:"La Jose",col:"#e58fa6",skill:.75,vmax:22},{name:"Tito Gr\xFAa",col:"#1f5c6b",skill:.6,vmax:21.6},{name:"El Rucio",col:"#efe6d2",skill:.5,vmax:21},{name:"Vale Gaviota",col:"#8fcfb5",skill:.68,vmax:21.8}],Mc=["\xA1Dale, dale!","\xA1Cuidado, cabro!","\xA1Baja, po!","\xA1Qu\xE9 terrible la pendiente!","\xA1Er\xEDs seco!","\xA1Vamos, que se puede!","\xA1Frena, frena!","\xA1Aguante el cerro!","\xA1Bien ah\xED!","\xA1Vuela, cabro!"],bc=["Te ca\xEDste, pero te levantai","\xA1Uy! Pero te levantai","Se soltaron unas tuercas\u2026","Al suelo\u2026 \xA1arriba de nuevo!"];function pi(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var yr=(n,e,t)=>n<e?e:n>t?t:n,is=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Sx={rampa:{len:36,grade:0,hw:4.2,surf:"madera"},tierra:{len:60,grade:.18,hw:3,surf:"tierra"},calle:{len:60,grade:.14,hw:3.6,surf:"cemento"},callejon:{len:70,grade:.13,hw:2.4,surf:"adoquin"},escalera:{len:50,grade:.48,hw:1.9,surf:"escalera"},malla:{len:60,grade:.32,hw:1.8,surf:"metal"},peralte:{len:50,grade:.08,hw:3,surf:"madera"},salto:{len:46,grade:.1,hw:2.9,surf:"cemento"},tunel:{len:45,grade:.12,hw:2.6,surf:"cemento"},muro:{len:60,grade:.11,hw:3.2,surf:"cemento"},taller:{len:26,grade:.05,hw:3.6,surf:"cemento"},atajo:{len:110,grade:.14,hw:5,surf:"adoquin"},meta:{len:90,grade:.015,hw:5.5,surf:"adoquin"}},Mr={k0:10,lip:16,o0:19,o1:26,l1:35,H:1.5},Ex={caja:0,camioneta:.15,contenedor:.5,cabina:.6};function Su(n){var O,v,y,_;let e=pi(n.seed),t=[],i=0;for(let[A,C]of n.sections){let P=Sx[A],I=Object.assign({type:A,idx:t.length,turn:0},P,C);I.len=C.len||P.len,I.grade=C.grade!=null?C.grade:P.grade,I.surf=C.surf||P.surf,I.s0=i,I.s1=i+I.len,i=I.s1,A==="salto"&&(I.kind=C.kind||"caja"),A==="muro"&&(I.side=(C.turn||0)>0?-1:1),A==="atajo"&&(I.side=(C.turn||0)>=0?1:-1),t.push(I)}let s=i,r=Math.ceil(s/.5)+1,a=new Float32Array(r),o=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r),h=new Float32Array(r),f=new Float32Array(r),p=new Float32Array(r),u=new Uint8Array(r),g=0,x=0,m=0,d=0,b=.1,T=4.2,S=0;for(let A=0;A<r;A++){let C=A*.5;for(;S<t.length-1&&C>=t[S].s1;)b=(O=t[S].gradeEnd)!=null?O:t[S].grade,T=t[S].hw,S++;let P=t[S],I=C-P.s0,E=P.grade,F=P.hw,N=(v=P.flat)!=null?v:12,B=(y=P.rampG)!=null?y:.36,H=(_=P.hwEnd)!=null?_:2.8;P.type==="rampa"?E=I<N?0:B*is((I-N)/3):E=b+(E-b)*is(I/(P.type==="escalera"||P.type==="malla"?3:7)),P.type==="rampa"?(F=I<N?P.hw:P.hw-(P.hw-H)*is((I-N)/6),P.gradeEnd=B):F=T+(F-T)*is(I/5);let k=yr(I/P.len,0,1),V=P.zig||1,Z=(P.turn||0)*Math.PI/180*(Math.PI/2)*V*Math.sin(Math.PI*V*k)*.5/P.len;a[A]=g,o[A]=x,l[A]=m,c[A]=d,h[A]=F,p[A]=E,u[A]=S,f[A]=Z/.5,d+=Z,g+=Math.sin(d)*.5,m-=Math.cos(d)*.5,x-=E*.5}let L=t[t.length-1].s0+32,U={route:n,secs:t,total:s,n:r,X:a,Y:o,Z:l,TH:c,HW:h,K:f,G:p,SEC:u,finishS:L,rng:e,idx(A){return yr(Math.floor(A/.5),0,r-2)},secAt(A){return t[u[this.idx(A)]]},baseY(A){let C=this.idx(A),P=yr(A/.5-C,0,1);return o[C]+(o[C+1]-o[C])*P},hwAt(A){return h[this.idx(A)]},offset(A,C,P){P=P||this.secAt(A);let I=A-P.s0;if(P.type==="salto")return wx(P,I);if(P.bumps&&I>6&&I<P.len-6){let E=(I-6)/P.bumps.w;return P.bumps.h*(.5-.5*Math.cos(E*Math.PI*2))*(.85+.15*Math.sin(C*1.7+E))}if(P.type==="peralte"){let E=is(I/8)*is((P.len-I)/8);return-Math.sign(P.turn)*.62*E*C+.62*E*P.hw*0}return 0},ground(A,C){return this.baseY(A)+this.offset(A,C)},frame(A,C){let P=this.idx(A),I=yr(A/.5-P,0,1),E=c[P]+(c[P+1]-c[P])*I;return C.x=a[P]+(a[P+1]-a[P])*I,C.z=l[P]+(l[P+1]-l[P])*I,C.y=o[P]+(o[P+1]-o[P])*I,C.th=E,C.fx=Math.sin(E),C.fz=-Math.cos(E),C.rx=Math.cos(E),C.rz=Math.sin(E),C}};return U.obstacles=[],U.nuts=[],U.cables=[],Tx(U,e),U}function wx(n,e){let t=Mr,i=t.H,s=Ex[n.kind]||0;if(e<t.k0)return 0;if(e<t.lip){let r=(e-t.k0)/(t.lip-t.k0);return i*r*r}if(n.kind==="caja"){if(e<t.o1)return i}else{if(e<t.o0)return 0;if(e<t.o1)return i+s}if(e<t.l1){let r=(e-t.o1)/(t.l1-t.o1);return i*(1-is(r))}return 0}function Tx(n,e){let t=n.obstacles,i=n.nuts,s=a=>{a.hit=!1,t.push(a)},r=(a,o,l=5,c=2.2,h=.9)=>{for(let f=0;f<l;f++)i.push({s:a+f*c,u:o,h,taken:!1})};for(let a of n.secs){let o=a.len,l=a.hw,c=()=>(e()*2-1)*(l-.9);switch(a.type){case"tierra":if(!a.bumps)for(let h=0;h<3;h++)s({kind:e()<.5?"caja":"barril",s:a.s0+14+h*(o-20)/3+e()*6,u:c(),hw:.45,hl:.45,h:.8});r(a.s0+8,c());break;case"calle":{let h=Math.max(2,Math.round(o/22));for(let f=0;f<h;f++){let p=a.s0+10+f*(o-14)/h+e()*5,u=e();if(u<.3){let g=c();for(let x=0;x<3;x++)s({kind:"cono",s:p+x*1.6,u:yr(g+(x-1)*.9,-l+.4,l-.4),hw:.22,hl:.22,h:.6,soft:!0})}else u<.55?s({kind:"caja",s:p,u:c(),hw:.5,hl:.5,h:.9}):u<.8?s({kind:"barril",s:p,u:c(),hw:.38,hl:.38,h:.95}):s({kind:"perro",s:p,u:0,u0:c()*.6,hw:.45,hl:.3,h:.6,ph:e()*6})}o>45&&n.cables.push({s:a.s0+o*.55,hc:2.35,kind:"cable"}),r(a.s0+6+e()*10,c());break}case"callejon":for(let h=0;h<2;h++)s({kind:"barril",s:a.s0+18+h*30+e()*8,u:c(),hw:.38,hl:.38,h:.95});n.cables.push({s:a.s0+o*.35,hc:2.7,kind:"ropa"}),n.cables.push({s:a.s0+o*.75,hc:2.5,kind:"cable"}),r(a.s0+10,0,6,2);break;case"atajo":{for(let h=0;h<4;h++)s({kind:e()<.5?"caja":"barril",s:a.s0+18+h*20+e()*6,u:a.side*(1.4+e()*(l-2.2)),hw:.45,hl:.45,h:.9});for(let h=0;h<2;h++)s({kind:"cono",s:a.s0+30+h*34,u:-a.side*(1.2+e()*(l-2)),hw:.22,hl:.22,h:.6,soft:!0});r(a.s0+26,a.side*(l*.55),6,2);break}case"meta":r(a.s0+4,0,5,2.4);break;case"salto":{let h=Mr,f=h.H+(a.kind==="caja"?0:.6);for(let p=0;p<4;p++){let u=p/3;i.push({s:a.s0+h.lip+2+u*9,u:0,h:.9+f+1.4*Math.sin(Math.PI*(.2+.6*u)),air:!0,taken:!1})}break}case"muro":for(let h=0;h<5;h++)i.push({s:a.s0+18+h*3.5,u:a.side*(l-.5),h:2.6,air:!0,taken:!1});break;case"peralte":r(a.s0+14,-Math.sign(a.turn)*(l-.8),6,2.6);break;case"tunel":r(a.s0+12,0,5,2.2);break;default:break}}t.sort((a,o)=>a.s-o.s),i.sort((a,o)=>a.s-o.s)}var Ax=["Pasaje de los Gatos","Escalera del Farol","Callej\xF3n de los Volantines","Bajada del Organillero","Pasaje de las Gaviotas","Escalera de los Pintores","Calle del Ancla","Pasaje del Tendedero","Callej\xF3n del Acorde\xF3n","Bajada de la Neblina","Pasaje del Remolcador","Escalera del Faro Viejo","Calle de los Botes","Pasaje de la Lavandera","Callej\xF3n del Loro","Bajada del Carretonero","Pasaje Sin Salida (casi)","Escalera de las T\xEDas","Calle del Pescador","Pasaje de la Banda","Bajada del Muelle","Callej\xF3n de los Cables","Escalera de la Ola"],Rx=["Cerro del Viento","Cerro de las Gaviotas","Cerro del Farol","Cerro Colorado","Cerro de la Neblina","Cerro del Ancla","Cerro de los Volantines","Cerro Mirador"],Cx=["Plaza del Puerto","Avenida del Plan","La feria del plan","Plaza de los Pescadores","Muelle de la bah\xEDa"],Px=["Taller del T\xEDo Lucho","Taller de la Se\xF1ora Rosa","Taller de Don Hugo","Taller del Flaco","Taller de la Chica Vero"],Eu=["Ascensor Las Gaviotas","Ascensor Mirador","Ascensor del Farol","Ascensor La Neblina","Ascensor del Ancla"],En=[{id:"suave",name:"Suave",n:[11,13],steep:.75,desc:"M\xE1s corta y tranquila: para agarrarle la mano."},{id:"brava",name:"Brava",n:[15,18],steep:1,desc:"La bajada normal del barrio, con todo."},{id:"extrema",name:"Extrema",n:[19,23],steep:1.25,desc:"Larga, m\xE1s empinada y con m\xE1s curvas. Pa' valientes."}],Sc=n=>(n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),(n^n>>>16)>>>0);function Ec(n,e="brava",t={}){let i=pi(Sc(n));for(let v=0;v<5;v++)i();let s=En.find(v=>v.id===e)||En[1],r=v=>v[Math.floor(i()*v.length)],a=(v,y)=>v+(y-v)*i(),o=new Set,l=()=>{let v;for(let y=0;y<10&&(v=r(Ax),!!o.has(v));y++);return o.add(v),v},c=s.steep,h=r(Rx),f=r(Cx),p=i()<.5?-1:1,u=v=>(p=i()<.7?-p:p,Math.round(p*a(v*.3,v))),g=Math.round(a(s.n[0],s.n[1])),x=(v,y,_,A)=>{let C=Math.round(a(_,A)),P=y*v*2/(Math.PI*Math.PI*C)*180/Math.PI;return{zig:C,turn:(i()<.5?-1:1)*Math.round(P)}},m=["escalera","angosta","malla","peralte","callejon","muro","atajo","tunel","salto:camioneta","salto:contenedor","salto:cabina","salto:caja","bajada","lomos","sendero","zigzag"],d=["zigzag","calle","callejon","escalera","angosta","tierra","lomos","sendero","bajada","bajada","salto:caja","peralte","malla","salto:camioneta","callejon"],b=m.slice();for(;b.length<g;)b.push(r(d));for(let v=b.length-1;v>0;v--){let y=Math.floor(i()*(v+1));[b[v],b[y]]=[b[y],b[v]]}for(let v=1;v<b.length;v++){let y=b[v-1].split(":")[0],_=b[v].split(":")[0],A=C=>C==="angosta"?"escalera":C==="sendero"||C==="lomos"?"tierra":C;if(A(y)===A(_)&&(A(y)==="salto"||A(y)==="escalera"||y==="malla"||A(y)==="tierra")){let C=(v+3)%b.length;[b[v],b[C]]=[b[C],b[v]]}}let T=new Set(["bajada","sendero","lomos","angosta","escalera","malla"]);for(let v=1;v<b.length;v++)if(b[v].startsWith("salto")&&T.has(b[v-1])){let y=b.findIndex((_,A)=>A>0&&!_.startsWith("salto")&&!T.has(_)&&!b[A-1].startsWith("salto")&&!T.has(b[A-1])&&A!==v);if(y>0){let[_]=b.splice(v,1);b.splice(y>v?y-1:y,0,_)}}b.splice(Math.floor(b.length/2),0,"taller");let S=r(["rampa","rampa","plaza","mirador"]);t.start&&(S=t.start);let D=[];S==="rampa"?D.push(["rampa",{len:36,hw:4.2,flat:12,rampG:+a(.34,.44).toFixed(3),hwEnd:a(2.6,3.2),surf:"madera",place:h+" \xB7 la rampa de salida"}]):S==="plaza"?D.push(["rampa",{len:34,hw:5,flat:10,rampG:+a(.14,.2).toFixed(3),hwEnd:a(3.2,3.8),surf:"adoquin",place:h+" \xB7 partida en la plaza"}]):D.push(["rampa",{len:30,hw:3.8,flat:8,rampG:+a(.46,.52).toFixed(3),hwEnd:2.2,surf:"madera",place:h+" \xB7 partida del mirador"}]);let L=r(["tierra","calle","callejon","lomos"]);L==="calle"?D.push(["calle",{len:Math.round(a(45,65)),grade:+(a(.14,.22)*c).toFixed(3),turn:u(70),surf:"adoquin",place:h+" \xB7 primera curva"}]):L==="callejon"?D.push(["callejon",{len:Math.round(a(50,70)),grade:+(a(.12,.18)*c).toFixed(3),turn:u(30),mural:!0,place:h+" \xB7 callej\xF3n de salida"}]):L==="lomos"?D.push(["tierra",{len:Math.round(a(50,70)),grade:+(a(.12,.18)*c).toFixed(3),turn:u(25),bumps:{w:a(8,11),h:a(.28,.38)},place:h+" \xB7 lomos de tierra"}]):D.push(["tierra",{len:Math.round(a(40,70)),grade:+(a(.16,.26)*c).toFixed(3),turn:u(25),place:h+" \xB7 bajada de tierra"}]);for(let v of b){let[y,_]=v.split(":");switch(y){case"calle":D.push(["calle",{len:Math.round(a(40,75)),grade:+(a(.11,.24)*c).toFixed(3),turn:u(45),surf:i()<.5?"cemento":"adoquin",place:l()}]);break;case"bajada":D.push(["calle",{len:Math.round(a(35,55)),grade:+(a(.28,.4)*c).toFixed(3),turn:u(14),surf:i()<.6?"cemento":"adoquin",place:"\xA1Bajada empinada! "+l()}]);break;case"angosta":D.push(["escalera",{...i()<.4?x(40,.08,2,3):{},len:40,hw:+a(1.05,1.3).toFixed(2),grade:+Math.min(.62,a(.46,.58)*(.9+.1*c)).toFixed(3),place:"Escalera angosta \xB7 "+l()}]);break;case"lomos":D.push(["tierra",{len:Math.round(a(50,75)),grade:+(a(.12,.18)*c).toFixed(3),turn:u(25),bumps:{w:a(8,11),h:a(.3,.42)},place:"Lomos de tierra \xB7 \xA1a volar!"}]);break;case"sendero":D.push(["tierra",{...x(56,a(.07,.1),3,4),len:56,hw:+a(1.5,1.9).toFixed(2),grade:+(a(.24,.34)*c).toFixed(3),place:"Sendero de quebrada \xB7 tierra suelta"}]);break;case"callejon":{let A=Math.round(a(55,90));D.push(["callejon",Object.assign({len:A,grade:+(a(.11,.2)*c).toFixed(3),turn:u(30),mural:!0,place:l()+" \xB7 murales"},i()<.5?x(A,a(.07,.1)*(.85+.15*c),3,5):{})]);break}case"escalera":{let A=Math.round(a(35,65)),C=i()<.6;D.push(["escalera",Object.assign({len:A,grade:+Math.min(.62,a(.42,.56)*(.9+.1*c)).toFixed(3),place:(C?"Escalera en zigzag \xB7 ":"")+l()},C?x(A,a(.08,.12),3,5):{})]);break}case"zigzag":{let A=Math.round(a(60,90));D.push(["calle",Object.assign({len:A,grade:+(a(.16,.24)*c).toFixed(3),surf:i()<.5?"adoquin":"cemento",place:"Bajada en zigzag \xB7 "+l()},x(A,a(.07,.1)*(.85+.15*c),3,4))]);break}case"malla":D.push(["malla",{len:Math.round(a(45,75)),grade:+(a(.28,.38)*(.9+.1*c)).toFixed(3),place:"Rampa de malla \xB7 "+l()}]);break;case"peralte":D.push(["peralte",{len:Math.round(a(40,60)),grade:+a(.06,.1).toFixed(3),turn:(i()<.5?-1:1)*Math.round(a(95,150)),place:"Peralte de madera"}]);break;case"muro":D.push(["muro",{len:Math.round(a(50,65)),grade:+a(.09,.13).toFixed(3),turn:u(12),place:"Muro pintado \xB7 wallride"}]);break;case"atajo":D.push(["atajo",{len:Math.round(a(95,125)),grade:+(a(.12,.16)*c).toFixed(3),turn:u(24),place:"Bifurcaci\xF3n: atajo por el pasaje"}]);break;case"tunel":D.push(["tunel",{len:Math.round(a(40,55)),grade:+a(.1,.14).toFixed(3),place:"T\xFAnel de piedra"}]);break;case"taller":D.push(["taller",{len:26,grade:.05,place:r(Px)}]);break;case"tierra":D.push(["tierra",{len:Math.round(a(40,60)),grade:+(a(.2,.32)*c).toFixed(3),turn:u(30),place:"Quebrada \xB7 tierra suelta"}]);break;case"salto":{let A={camioneta:"\xA1Salto de la camioneta!",contenedor:"\xA1Salto del contenedor!",cabina:"Ascensor en reparaci\xF3n: \xA1salta!",caja:"Caj\xF3n de mosaico"};D.push(["salto",{kind:_,place:A[_]}]);break}}}D.push(["calle",{len:Math.round(a(40,60)),grade:+a(.07,.11).toFixed(3),turn:u(20),surf:"adoquin",place:"Llegando al plan"}]),D.push(["meta",{len:90,grade:.015,place:f}]);let U=r(["tarde","manana","atardecer"]),O=String(n%1e5).padStart(5,"0");return{start:S,id:"azar-"+n+"-"+s.id,city:"valpo",seed:n,diff:s.id,diffName:s.name,code:O,sky:U,name:h+" \u2192 "+f,hill:a(.7,1.35),ascensores:[r(Eu),r(Eu.filter(v=>!0))],sections:D}}var wc=[15,12,10,8,6,4];function wu(n){let e=pi(Sc(n^1540483477));return[0,1,2].map(()=>Math.floor(e()*2147483e3)+1)}function Tu(n){let e=["rampa","plaza","mirador"],t=pi(Sc(n));for(let i=2;i>0;i--){let s=Math.floor(t()*(i+1));[e[i],e[s]]=[e[s],e[i]]}return e}function Oi(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Lt,c=0;for(let h=0;h<n.length;++h){let f=n[h],p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(t){let h=0,f=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=n[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Au(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][p]);let g=Au(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Au(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new wt(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<t;g++){let x=h.getComponent(p,g);o.setComponent(p+f,g,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Tc=new Map;function Ix(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function an(n,e,t,i,s={}){if(Tc.has(n))return Tc.get(n);let r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d");i(a,e,t,Ix(n.length*977+e));let o=new Yn(r);return o.colorSpace=At,o.wrapS=o.wrapT=s.clamp?oi:hr,o.anisotropy=4,s.nearest&&(o.magFilter=jt),Tc.set(n,o),o}var br='"Arial Black", "Arial Bold", Impact, sans-serif',Ke={cemento:()=>an("cemento",256,256,(n,e,t,i)=>{n.fillStyle="#b9b2a6",n.fillRect(0,0,e,t);for(let s=0;s<2200;s++)n.fillStyle=`rgba(${i()<.5?"60,55,50":"230,225,215"},${.05+i()*.12})`,n.fillRect(i()*e,i()*t,1+i()*3,1+i()*3);n.strokeStyle="rgba(40,36,32,.35)",n.lineWidth=2,n.beginPath(),n.moveTo(0,2),n.lineTo(e,2),n.stroke(),n.lineWidth=1;for(let s=0;s<4;s++){n.beginPath();let r=i()*e,a=i()*t;n.moveTo(r,a);for(let o=0;o<6;o++)r+=(i()-.5)*40,a+=(i()-.5)*40,n.lineTo(r,a);n.stroke()}for(let s=0;s<3;s++)n.fillStyle=`rgba(90,85,75,${.1+i()*.15})`,n.beginPath(),n.ellipse(i()*e,i()*t,10+i()*30,6+i()*20,i()*3,0,7),n.fill()}),adoquin:()=>an("adoquin",256,256,(n,e,t,i)=>{n.fillStyle="#4a4540",n.fillRect(0,0,e,t);for(let s=0;s<t;s+=16)for(let r=-(s/16%2)*9;r<e;r+=18){let a=140+i()*60|0,o=i();n.fillStyle=`rgb(${a},${a-8-o*20|0},${a-20-o*30|0})`,n.beginPath(),n.ellipse(r+9,s+8,7.5+i()*1.5,6+i(),i()*.4,0,7),n.fill()}}),tierra:()=>an("tierra",256,256,(n,e,t,i)=>{n.fillStyle="#8f6a45",n.fillRect(0,0,e,t);for(let s=0;s<3e3;s++){let r=i();n.fillStyle=r<.4?"rgba(60,40,25,.25)":r<.8?"rgba(190,150,105,.25)":"rgba(120,120,110,.5)",n.fillRect(i()*e,i()*t,1+i()*4,1+i()*3)}n.strokeStyle="rgba(55,38,22,.35)",n.lineWidth=5;for(let s of[e*.35,e*.62])n.beginPath(),n.moveTo(s,0),n.bezierCurveTo(s+15,t*.3,s-15,t*.7,s,t),n.stroke()}),madera:()=>an("madera",256,256,(n,e,t,i)=>{for(let s=0;s<t;s+=32){let r=i();n.fillStyle=`rgb(${150+r*40|0},${100+r*30|0},${55+r*20|0})`,n.fillRect(0,s,e,30),n.strokeStyle="rgba(70,40,15,.35)",n.lineWidth=1;for(let a=0;a<4;a++){n.beginPath();let o=s+4+i()*22;n.moveTo(0,o),n.bezierCurveTo(e*.3,o+4,e*.6,o-4,e,o),n.stroke()}n.fillStyle="#3b2412",n.fillRect(0,s+30,e,2),n.fillStyle="#222",n.fillRect(20,s+13,4,4),n.fillRect(e-24,s+13,4,4)}}),malla:()=>an("malla",128,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.strokeStyle="#1b1b1d",n.lineWidth=7;for(let i=-1;i<3;i++)n.beginPath(),n.moveTo(i*64,0),n.lineTo(i*64+128,t),n.stroke(),n.beginPath(),n.moveTo(i*64+128,0),n.lineTo(i*64,t),n.stroke();n.lineWidth=10,n.strokeRect(0,0,e,t)}),piedra:()=>an("piedra",256,256,(n,e,t,i)=>{n.fillStyle="#3d3834",n.fillRect(0,0,e,t);for(let s=0;s<t;s+=32)for(let r=-(s/32%2)*24;r<e;r+=48){let a=90+i()*50|0;n.fillStyle=`rgb(${a},${a-6},${a-14})`,n.fillRect(r+2,s+2,44,28),n.fillStyle="rgba(255,255,255,.07)",n.fillRect(r+4,s+4,40,6)}}),fachada:()=>an("fachada",256,256,(n,e,t,i)=>{n.fillStyle="#ffffff",n.fillRect(0,0,e,t),n.strokeStyle="rgba(0,0,0,.13)",n.lineWidth=2;for(let s=3;s<e;s+=7)n.beginPath(),n.moveTo(s,0),n.lineTo(s,t),n.stroke();for(let s=0;s<2;s++)for(let r=0;r<2;r++){let a=34+r*128,o=30+s*128;n.fillStyle="#efe9dd",n.fillRect(a-6,o-6,64,82),n.fillStyle=i()<.3?"#3a3020":"#1c2226",n.fillRect(a,o,52,70),n.fillStyle="rgba(255,255,255,.15)",n.fillRect(a+4,o+4,18,62),n.fillStyle="#efe9dd",n.fillRect(a+24,o,4,70),n.fillRect(a,o+33,52,4)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(0,t-6,e,6)}),techo:()=>an("techo",128,128,(n,e,t)=>{n.fillStyle="#ffffff",n.fillRect(0,0,e,t),n.strokeStyle="rgba(0,0,0,.3)",n.lineWidth=3;for(let i=2;i<e;i+=8)n.beginPath(),n.moveTo(i,0),n.lineTo(i,t),n.stroke()}),mosaico:()=>an("mosaico",256,256,(n,e,t,i)=>{n.fillStyle="#f4f1ea",n.fillRect(0,0,e,t);let s=["#5b6ee1","#9b6bd6","#e58fa6","#8fcfb5","#d9a21b","#e0752d","#2e6fd1","#b5432a","#6fc3df"];for(let r=0;r<260;r++){n.fillStyle=s[r%s.length];let a=i()*e,o=i()*t,l=6+i()*14;n.beginPath();for(let c=0;c<5;c++){let h=c/5*6.28+i();n.lineTo(a+Math.cos(h)*l,o+Math.sin(h)*l)}n.closePath(),n.fill(),n.strokeStyle="#f4f1ea",n.lineWidth=2,n.stroke()}}),valla:()=>an("valla",128,64,(n,e,t)=>{n.clearRect(0,0,e,t),n.strokeStyle="#c7cbce",n.lineWidth=5,n.strokeRect(3,3,e-6,t-10),n.lineWidth=3;for(let i=14;i<e;i+=12)n.beginPath(),n.moveTo(i,4),n.lineTo(i,t-8),n.stroke();n.lineWidth=4,n.beginPath(),n.moveTo(4,t-4),n.lineTo(14,t-8),n.moveTo(e-4,t-4),n.lineTo(e-14,t-8),n.stroke()}),agua:()=>an("agua",256,256,(n,e,t,i)=>{n.fillStyle="#2f6577",n.fillRect(0,0,e,t),n.strokeStyle="rgba(200,230,235,.25)",n.lineWidth=2;for(let s=0;s<70;s++){let r=i()*e,a=i()*t;n.beginPath(),n.moveTo(r,a),n.quadraticCurveTo(r+6,a-3,r+14,a),n.stroke()}}),banderines:()=>an("banderines",256,64,(n,e,t)=>{n.clearRect(0,0,e,t);let i=["#b5432a","#d9a21b","#1f5c6b","#e58fa6","#8fcfb5","#2e6fd1","#e0752d","#efe6d2"];for(let s=0;s<8;s++)n.fillStyle=i[s],n.beginPath(),n.moveTo(s*32+2,4),n.lineTo(s*32+30,4),n.lineTo(s*32+16,56),n.closePath(),n.fill()},{clamp:!1}),mural:n=>an("mural"+n,512,256,(e,t,i,s)=>Lx(e,t,i,s,n)),sign:(n,e=Ws.mostaza,t=Ws.ink,i=512,s=128)=>an("sign:"+n+e+t+i,i,s,r=>{r.fillStyle=e,r.fillRect(0,0,i,s),r.strokeStyle=Ws.ink,r.lineWidth=12,r.strokeRect(6,6,i-12,s-12),r.fillStyle=t;let a=s*.5;for(r.font="bold "+a+"px "+br;r.measureText(n).width>i-50&&a>10;)a-=2,r.font="bold "+a+"px "+br;r.textAlign="center",r.textBaseline="middle",r.fillText(n,i/2,s/2+2)},{clamp:!0})},Ru=8,ka=Ru;function Lx(n,e,t,i,s){let r=[["#1f5c6b","#d9a21b","#e0752d","#8fcfb5"],["#e58fa6","#2e6fd1","#d9a21b","#151515"],["#8fcfb5","#b5432a","#efe6d2","#1f5c6b"],["#d9a21b","#b5432a","#1f5c6b","#e58fa6"],["#6b3fa0","#e0752d","#8fcfb5","#efe6d2"],["#2e6fd1","#efe6d2","#e58fa6","#d9a21b"]][s%6];n.fillStyle=r[0],n.fillRect(0,0,e,t);for(let o=0;o<30;o++)n.fillStyle=r[1+o%3]+"55",n.beginPath(),n.arc(i()*e,i()*t,20+i()*60,0,7),n.fill();n.lineWidth=6,n.strokeStyle="#151515",n.lineJoin="round";let a=s%Ru;if(a===0)for(let o=0;o<6;o++){let l=50+o*80,c=70+o%2*110;n.fillStyle=r[1+o%3],n.beginPath(),n.ellipse(l,c,40,20,0,0,7),n.fill(),n.stroke(),n.beginPath(),n.moveTo(l+38,c),n.lineTo(l+62,c-20),n.lineTo(l+62,c+20),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#151515",n.beginPath(),n.arc(l-22,c-4,5,0,7),n.fill()}else if(a===1){n.fillStyle=r[2],n.beginPath(),n.ellipse(e/2,t/2+20,110,130,0,0,7),n.fill(),n.stroke(),n.fillStyle="#151515",n.beginPath(),n.ellipse(e/2,t/2-70,120,60,0,3.14,6.28),n.fill(),n.fillStyle="#fff";for(let o of[-40,40])n.beginPath(),n.ellipse(e/2+o,t/2,20,12,0,0,7),n.fill(),n.stroke(),n.fillStyle="#151515",n.beginPath(),n.arc(e/2+o,t/2,6,0,7),n.fill(),n.fillStyle="#fff";n.beginPath(),n.moveTo(e/2-30,t/2+60),n.quadraticCurveTo(e/2,t/2+80,e/2+30,t/2+60),n.stroke()}else if(a===2)n.font="bold 110px "+br,n.textAlign="center",n.textBaseline="middle",n.save(),n.translate(e/2,t/2),n.rotate(-.08),n.lineWidth=14,n.strokeText("VALPO",0,-10),n.fillStyle=r[2],n.fillText("VALPO",0,-10),n.font="bold 34px "+br,n.lineWidth=8,n.strokeText("PUERTO DE CERROS",0,80),n.fillStyle=r[3],n.fillText("PUERTO DE CERROS",0,80),n.restore();else if(a===3)n.fillStyle=r[2],n.fillRect(0,t*.62,e,t*.4),n.fillStyle=r[1],n.beginPath(),n.moveTo(130,160),n.lineTo(380,160),n.lineTo(340,210),n.lineTo(170,210),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#efe6d2",n.beginPath(),n.moveTo(260,150),n.lineTo(260,30),n.lineTo(350,140),n.closePath(),n.fill(),n.stroke(),n.fillStyle=r[3],n.beginPath(),n.arc(430,60,34,0,7),n.fill(),n.stroke();else if(a===4)n.fillStyle="#7ccf6a",n.beginPath(),n.ellipse(e/2,t/2+20,70,100,-.3,0,7),n.fill(),n.stroke(),n.fillStyle=r[1],n.beginPath(),n.ellipse(e/2+30,t/2-60,45,38,0,0,7),n.fill(),n.stroke(),n.fillStyle="#d9a21b",n.beginPath(),n.moveTo(e/2+70,t/2-70),n.quadraticCurveTo(e/2+110,t/2-50,e/2+70,t/2-30),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#fff",n.beginPath(),n.arc(e/2+40,t/2-70,10,0,7),n.fill(),n.stroke();else if(a===5)n.strokeStyle="#151515",n.lineWidth=12,n.beginPath(),n.moveTo(60,t),n.lineTo(e-80,0),n.moveTo(100,t),n.lineTo(e-40,0),n.stroke(),n.save(),n.translate(e/2,t/2),n.rotate(-.45),n.fillStyle="#b5432a",n.fillRect(-60,-40,120,70),n.lineWidth=6,n.strokeRect(-60,-40,120,70),n.fillStyle="#efe6d2",n.fillRect(-45,-28,35,28),n.fillRect(10,-28,35,28),n.restore();else if(a===6){for(let o=0;o<9;o++){n.strokeStyle=r[1+o%3],n.lineWidth=16,n.beginPath(),n.moveTo(0,20+o*28);for(let l=0;l<=e;l+=32)n.lineTo(l,20+o*28+Math.sin(l/40+o)*12);n.stroke()}n.strokeStyle="#151515",n.lineWidth=6,n.fillStyle="#fff",n.beginPath(),n.ellipse(e/2,t/2,90,50,0,0,7),n.fill(),n.stroke(),n.fillStyle=r[3],n.beginPath(),n.arc(e/2,t/2,30,0,7),n.fill(),n.stroke()}else{n.fillStyle=r[3],n.beginPath(),n.arc(e*.7,t*.4,60,0,7),n.fill(),n.stroke(),n.lineWidth=8;for(let o=0;o<7;o++){let l=40+i()*(e-80),c=30+i()*(t-60),h=18+i()*20;n.beginPath(),n.moveTo(l-h,c),n.quadraticCurveTo(l-h/2,c-h*.7,l,c),n.quadraticCurveTo(l+h/2,c-h*.7,l+h,c),n.stroke()}}n.font="bold 22px "+br,n.fillStyle="#151515",n.textAlign="right",n.fillText(["puerto","cerro","valpo","barrio","muelle","ola"][s%6],e-16,t-14)}var Ux=(n,e,t)=>n<e?e:n>t?t:n,Cu=n=>n<=0?0:n>=1?1:n*n*(3-2*n),ae={};var Ct=new z,$t=new fn,$n=new rn,Pt=new ht,It=new z,Fn=new Ve,Pu={tarde:{top:"#6fa6cf",bot:"#f2dcae",fog:"#e9dcc0",sun:[.4,.8,.45],sunCol:"#fff1d6",hemi:1},manana:{top:"#86bde3",bot:"#e3ecef",fog:"#dfe7ea",sun:[-.5,.75,.4],sunCol:"#ffffff",hemi:1.05},atardecer:{top:"#4f63a0",bot:"#f0a25e",fog:"#e8b789",sun:[.7,.35,.5],sunCol:"#ffd2a0",hemi:.85}};function Bi(n,e,t,i,s,r={}){let a=r.step||1,o=Math.max(2,Math.ceil((t-e)/a)+1),l=i.length,c=new Float32Array(o*l*3),h=new Float32Array(o*l*2),f=[];for(let u=0;u<o;u++){let g=e+(t-e)*u/(o-1);n.frame(g,ae);for(let x=0;x<l;x++){let m=typeof i[x]=="function"?i[x](g):i[x],d=u*l+x;c[d*3]=ae.x+ae.rx*m,c[d*3+1]=s(g,m),c[d*3+2]=ae.z+ae.rz*m,h[d*2]=r.uA!=null?m*r.uA:x/(l-1),h[d*2+1]=r.vL!=null?(g-(r.vOrigin||0))*r.vL:u/(o-1)}}for(let u=0;u<o-1;u++)for(let g=0;g<l-1;g++){let x=u*l+g,m=x+1,d=x+l,b=d+1;f.push(x,m,d,m,b,d)}let p=new Lt;return p.setAttribute("position",new wt(c,3)),p.setAttribute("uv",new wt(h,2)),p.setIndex(f),p.computeVertexNormals(),p}function ss(n,e,t,i,s,r,a={}){let o=a.step||1,l=Math.max(2,Math.ceil((t-e)/o)+1),c=new Float32Array(l*2*3),h=new Float32Array(l*2*2),f=[];for(let u=0;u<l;u++){let g=e+(t-e)*u/(l-1);n.frame(g,ae);let x=ae.x+ae.rx*i,m=ae.z+ae.rz*i,d=s(g),b=r(g);c.set([x,d,m,x,b,m],u*6);let T=a.repeat?(g-e)*a.repeat:u/(l-1),S=a.flip?1-T:T;h.set([S,0,S,a.vTop!=null?a.vTop:1],u*4)}for(let u=0;u<l-1;u++){let g=u*2;f.push(g,g+2,g+1,g+1,g+2,g+3)}let p=new Lt;return p.setAttribute("position",new wt(c,3)),p.setAttribute("uv",new wt(h,2)),p.setIndex(f),p.computeVertexNormals(),p}function Ee(n){return new Fi(n)}function On(n,e,t,i,s=0,r=!0){return e.frame(t,ae),n.position.set(ae.x+ae.rx*i,e.baseY(t)+s,ae.z+ae.rz*i),n.rotation.set(0,0,0),n.rotation.order="YXZ",n.rotation.y=-ae.th,r&&(n.rotation.x=-Math.atan(e.G[e.idx(t)])),n}function Nx(n){let t=[];for(let i=0;i<n.n;i+=16)t.push(i);return function(s,r){let a=1e18,o=0;for(let x of t){let m=s-n.X[x],d=r-n.Z[x],b=m*m+d*d;b<a&&(a=b,o=x)}let l=Math.max(0,o-16*2),c=Math.min(n.n-1,o+16*2);for(let x=l;x<=c;x+=2){let m=s-n.X[x],d=r-n.Z[x],b=m*m+d*d;b<a&&(a=b,o=x)}let h=n.TH[o],f=s-n.X[o],p=r-n.Z[o],u=f*Math.cos(h)+p*Math.sin(h),g=f*Math.sin(h)-p*Math.cos(h);return{i:o,d:Math.sqrt(a),lat:u,along:g}}}function Iu(n,e="tarde"){let t=pi(n.route.seed*7+3),i=Pu[e]||Pu.tarde,s=new Fs,r=new ot;s.add(r);let a=_=>(r.add(_),_);s.fog=new ba(i.fog,140,1500),s.background=new Ve(i.fog);{let _=new Qt(4e3,24,12),A=new Ve(i.top),C=new Ve(i.bot),P=[],I=_.attributes.position;for(let F=0;F<I.count;F++){let N=Ux(I.getY(F)/4e3*2.2,0,1),B=C.clone().lerp(A,Math.pow(N,.7));P.push(B.r,B.g,B.b)}_.setAttribute("color",new st(P,3));let E=new he(_,new Us({vertexColors:!0,side:qt,fog:!1,depthWrite:!1}));E.renderOrder=-10,s.add(E),s.userData.sky=E}let o=new zs("#fff8ec","#6b5a48",1.25*i.hemi);s.add(o);let l=new Hs(i.sunCol,1.6);l.position.set(...i.sun).multiplyScalar(100),s.add(l),s.userData.lights={hemi:o,sun:l,hemiBase:o.intensity,sunBase:l.intensity};let c=n.n,h=c-1,f=new Pe(n.X[h]-n.X[0],n.Z[h]-n.Z[0]).normalize(),p={x:n.X[h],z:n.Z[h],y:n.Y[h]},u=p.y-4,g=Nx(n);function x(_,A,C){C=C||g(_,A);let P=C.i,I=n.secs[n.SEC[P]],E=n.HW[P],F=n.Y[P],N=Math.abs(C.lat)-E,B=Math.sin(_*.045)*Math.cos(A*.05)*2.2+Math.sin(_*.013+A*.017)*5,H=F-.35;if(I.type==="peralte"&&(H=F-2.6),I.type==="rampa"&&(H=I.surf==="madera"?F-3.5:F-.35),(I.type==="escalera"||I.type==="malla")&&(H=F-.9),I.type==="tunel"&&(H=F-.35),N<.6)return H;let k=I.type==="meta"?.06:I.type==="rampa"?.12:1,V=(C.lat<0?.36:.2)*(n.route.hill||1),Z=(I.type==="peralte"?F-2.6-Math.min(N,4)*.1+Math.max(0,N-4)*.5*V:F-.35)+Math.min(N-.6,60)*V*k*(I.type==="peralte"?.3:1)+Math.max(0,N-60)*.12+B*Cu((N-4)/30),X=(_-p.x)*f.x+(A-p.z)*f.y;return X>10&&C.d>22&&(Z=Z+(u-6-Z)*Cu((X-10)/60)),Z}s.userData.terrainH=x;let m=1e9,d=-1e9,b=1e9,T=-1e9;for(let _=0;_<c;_+=4)m=Math.min(m,n.X[_]),d=Math.max(d,n.X[_]),b=Math.min(b,n.Z[_]),T=Math.max(T,n.Z[_]);let S=340;m-=S,d+=S,b-=S,T+=S;{let A=Math.ceil((d-m)/6)+1,C=Math.ceil((T-b)/6)+1,P=new Float32Array(A*C*3),I=new Float32Array(A*C*3),E=[],F=new Ve("#9c8f5e"),N=new Ve("#5f7a3f"),B=new Ve("#7d5f43"),H=new Ve("#9b9183");for(let V=0;V<C;V++)for(let Z=0;Z<A;Z++){let X=m+Z*6,te=b+V*6,ce=g(X,te),re=x(X,te,ce),we=V*A+Z;P[we*3]=X,P[we*3+1]=re,P[we*3+2]=te;let Ne=Math.sin(X*.21+te*.13)*.5+.5,Be=Math.abs(ce.lat)-n.HW[ce.i];Fn.copy(F).lerp(N,.35+Ne*.5).lerp(B,Be<6?.6:.1).lerp(H,re<u+1?.8:0),I[we*3]=Fn.r,I[we*3+1]=Fn.g,I[we*3+2]=Fn.b}for(let V=0;V<C-1;V++)for(let Z=0;Z<A-1;Z++){let X=V*A+Z,te=X+1,ce=X+A,re=ce+1;E.push(X,ce,te,te,ce,re)}let k=new Lt;k.setAttribute("position",new wt(P,3)),k.setAttribute("color",new wt(I,3)),k.setIndex(E),k.computeVertexNormals(),a(new he(k,Ee({vertexColors:!0})))}{let _=Ke.agua();_.repeat.set(220,220);let A=new he(new pt(9e3,9e3),Ee({map:_,color:"#7fb0bd"}));A.rotation.x=-Math.PI/2,A.position.set(p.x,u,p.z),a(A);let C=Math.atan2(f.x,-f.y),P=[Ee({color:"#c94a2e"}),Ee({color:"#2b3e4f"}),Ee({color:"#efe6d2"}),Ee({color:"#d9a21b"})];for(let E=0;E<9;E++){let F=260+t()*700,N=C+(t()-.5)*1.4,B=new ot,H=30+t()*60,k=new he(new Je(H,7,H*.18),P[E%2]);k.position.y=2,B.add(k);let V=new he(new Je(H*.18,9,H*.15),P[2]);V.position.set(-H*.35,9,0),B.add(V);for(let Z=0;Z<4;Z++){let X=new he(new Je(H*.12,4,H*.15),P[(Z+E)%4]);X.position.set(-H*.1+Z*H*.13,7.5,0),B.add(X)}B.position.set(p.x+Math.sin(N)*F,u,p.z-Math.cos(N)*F),B.rotation.y=t()*3,a(B)}for(let E=0;E<4;E++){let F=new ot,N=Ee({color:E%2?"#d9a21b":"#b5432a"}),B=new he(new Je(1.5,40,1.5),N);B.position.set(-6,20,0),F.add(B);let H=B.clone();H.position.x=6,F.add(H);let k=new he(new Je(2,2,55),N);k.position.set(0,40,14),F.add(k);let V=C+(E-1.5)*.18,Z=150+E*18;F.position.set(p.x+Math.sin(V)*Z,u,p.z-Math.cos(V)*Z),F.rotation.y=-V,a(F)}let I=Ee({color:"#8a96a0",flatShading:!0});for(let E=0;E<9;E++){let F=C+(E-4)*.28,N=1500+t()*300,B=new he(new Bs(260+t()*200,120+t()*120,7),I);B.position.set(p.x+Math.sin(F)*N,u+30,p.z-Math.cos(F)*N),a(B)}}let D={cemento:Ee({map:Ke.cemento()}),adoquin:Ee({map:Ke.adoquin()}),tierra:Ee({map:Ke.tierra()}),madera:Ee({map:Ke.madera()}),piedra:Ee({map:Ke.piedra(),side:at}),malla:Ee({map:Ke.malla(),alphaTest:.5,side:at,color:"#5a5d60"}),mosaico:Ee({map:Ke.mosaico()}),black:Ee({color:"#1d1d1f"}),azul:Ee({color:Ws.azul}),skirt:Ee({map:Ke.madera(),side:at,color:"#b48a5c"})},L=new Map,U=(_,A)=>{L.has(_)||L.set(_,[]),L.get(_).push(A)};for(let _ of n.secs){let{s0:A,s1:C,hw:P}=_,I=(B,H)=>n.baseY(B)+n.offset(B,H,_)+.01,E=B=>n.hwAt(B),F=B=>-E(B),N=B=>E(B);switch(_.type){case"escalera":break;case"malla":U(D.malla,Bi(n,A,C,[F,N],(B,H)=>n.baseY(B)+.02,{step:1,uA:.5,vL:.5}));break;case"peralte":{let B=[0,1,2,3,4,5,6].map(k=>V=>-E(V)+2*E(V)*k/6);U(D.madera,Bi(n,A,C,B,I,{step:.7,uA:.25,vL:.25}));let H=-Math.sign(_.turn);U(D.skirt,ss(n,A,C,H*P,k=>n.baseY(k)-2.6,k=>I(k,H*P)+.35,{repeat:.25})),U(D.skirt,ss(n,A,C,-H*P,k=>n.baseY(k)-2.6,k=>I(k,-H*P),{repeat:.25}));break}case"rampa":{U(D[_.surf]||D.madera,Bi(n,A,C+.5,[B=>-E(B)-(_.surf==="madera"?0:1.2),B=>E(B)+(_.surf==="madera"?0:1.2)],I,{step:.5,uA:.25,vL:.25})),_.surf==="madera"&&(U(D.skirt,ss(n,A,C,-P,B=>n.baseY(B)-3.6,B=>n.baseY(B)+.9,{repeat:.25})),U(D.skirt,ss(n,A,C,P,B=>n.baseY(B)-3.6,B=>n.baseY(B)+.9,{repeat:.25})));break}case"salto":{let B=Mr,H=_.s0;U(D.cemento,Bi(n,A,C,[V=>-E(V)-.6,V=>E(V)+.6],V=>n.baseY(V)+.01,{step:1,uA:.25,vL:.25}));let k=(V,Z,X)=>{U(X,Bi(n,V,Z,[F,N],(te,ce)=>n.baseY(te)+n.offset(te,ce,_)+.03,{step:.4,uA:.25,vL:.25}));for(let te of[-1,1])U(D.skirt,ss(n,V,Z,te*E(V),ce=>n.baseY(ce),ce=>n.baseY(ce)+n.offset(ce,0,_)+.03,{step:.4,repeat:.25}))};if(k(H+B.k0,H+B.lip,D.madera),_.kind==="caja"){U(D.madera,Bi(n,H+B.lip,H+B.o1,[F,N],V=>n.baseY(V)+B.H+.03,{step:1,uA:.25,vL:.25}));for(let V of[-1,1])U(D.mosaico,ss(n,H+B.lip,H+B.o1,V*E(H+B.lip),Z=>n.baseY(Z),Z=>n.baseY(Z)+B.H+.03,{step:1,repeat:.2}))}k(H+B.o1,H+B.l1,D.madera);break}case"atajo":{let B=_.side;U(D.adoquin,Bi(n,A,C,[F,0,N],I,{step:1,uA:.25,vL:.25}));break}default:{let B=D[_.surf]||D.cemento,H=_.type==="calle"||_.type==="meta"||_.type==="taller"?1.2:.3;U(B,Bi(n,A,C+.5,[k=>-E(k)-H,k=>E(k)+H],I,{step:1,uA:.25,vL:.25}))}}}{let _=[],A=[];for(let E of n.secs){if(E.type!=="escalera"&&E.type!=="malla")continue;let F=.34,N=E.type==="malla"?.55:0;for(let B=E.s0+1.5;B<E.s1-.5;B+=F)_.push({s:B,hw:n.hwAt(B),drop:N,sec:E})}let C=new Je(1,1,1),P=new Kt(C,Ee({map:Ke.cemento(),color:"#c9c2b6"}),_.length),I=new Kt(C,Ee({color:"#ffffff"}),_.length);_.forEach((E,F)=>{n.frame(E.s,ae);let N=n.baseY(E.s)-E.drop;$n.set(0,-ae.th,0,"YXZ"),$t.setFromEuler($n),Ct.set(ae.x-ae.fx*.17,N-.6,ae.z-ae.fz*.17),It.set(E.hw*2+.2,1.2,.36),Pt.compose(Ct,$t,It),P.setMatrixAt(F,Pt),Ct.set(ae.x,N+.005,ae.z),It.set(E.hw*2+.22,.05,.08),Pt.compose(Ct,$t,It),I.setMatrixAt(F,Pt),I.setColorAt(F,Fn.set(F%2?"#e8c22a":"#2e6fd1"))}),a(P),a(I);for(let E of n.secs){if(E.type!=="escalera"&&E.type!=="malla")continue;let F=E.type==="escalera"?"#2e6fd1":"#202224",N=Ee({color:F});for(let B of[-1,1]){let H=[];for(let Z=E.s0;Z<=E.s1;Z+=2){n.frame(Z,ae);let X=B*(n.hwAt(Z)+.05);H.push(new z(ae.x+ae.rx*X,n.baseY(Z)+.95,ae.z+ae.rz*X))}if(H.length<2)continue;a(new he(new gr(new Os(H),H.length*2,.045,6),N));let k=[];for(let Z=E.s0;Z<=E.s1;Z+=1.6)k.push(Z);let V=new Kt(new zt(.035,.035,1,6),N,k.length);k.forEach((Z,X)=>{n.frame(Z,ae);let te=B*(n.hwAt(Z)+.05);Ct.set(ae.x+ae.rx*te,n.baseY(Z)+.45,ae.z+ae.rz*te),It.set(1,1,1),Pt.compose(Ct,$t.identity(),It),V.setMatrixAt(X,Pt)}),a(V)}}}{let _=[];for(let P=0;P<ka;P++)_.push(Ee({map:Ke.mural(P),side:at}));let A=Ba.map(P=>Ee({map:Ke.fachada(),color:P,side:at})),C=Math.floor(t()*ka);for(let P of n.secs){let I=P.type;if(!(I!=="callejon"&&I!=="escalera"&&I!=="muro"))for(let E of[-1,1]){if(I==="muro"&&E!==P.side)continue;let F=I==="muro"?10:8;for(let N=P.s0+(I==="escalera"?3:0);N<P.s1-1;N+=F){let B=Math.min(P.s1,N+F),H=I==="escalera"?.9:.25,k=I==="muro"?6.5:4.5+t()*3.5,V=I!=="escalera"&&(P.mural||I==="muro"||t()<.5),Z=V?_[C++%ka]:A[Math.floor(t()*A.length)];U(Z,ss(n,N,B,E*(n.hwAt(N)+H),X=>n.baseY(X)-1.2,X=>n.baseY(X)+k,{step:1,vTop:V?1:k/5,repeat:V?1/(B-N):.2,flip:V&&E>0}))}}}}for(let _ of n.secs){if(_.type!=="tunel")continue;let A=_.hw+.7,C=[];for(let H=0;H<=10;H++)C.push(H);let P=H=>Math.PI*H/10,I=[],E=[],F=[],N=Math.ceil(_.len)+1;for(let H=0;H<N;H++){let k=_.s0+_.len*H/(N-1);n.frame(k,ae);let V=n.baseY(k);for(let Z=0;Z<=10;Z++){let X=P(Z),te=-Math.cos(X)*A,ce=V-.3+Math.sin(X)*(A+.6)+.3;I.push(ae.x+ae.rx*te,ce,ae.z+ae.rz*te),E.push(Z/10*3,k*.25)}}for(let H=0;H<N-1;H++)for(let k=0;k<10;k++){let V=H*11+k,Z=V+1,X=V+11,te=X+1;F.push(V,X,Z,Z,X,te)}let B=new Lt;B.setAttribute("position",new st(I,3)),B.setAttribute("uv",new st(E,2)),B.setIndex(F),B.computeVertexNormals(),U(D.piedra,B);for(let H of[_.s0,_.s1]){let k=new he(new Sn(A+.4,.7,6,16,Math.PI),Ee({map:Ke.piedra()}));On(k,n,H,0,0,!1),a(k);let V=new he(new Je(2*A+6,4,2),Ee({map:Ke.piedra()}));On(V,n,H,0,A+2.4,!1),a(V)}}for(let[_,A]of L){let C=Oi(A,!1);C&&a(new he(C,_))}for(let _ of n.secs){if(_.type!=="salto"||_.kind==="caja")continue;let A=Mr,C=_.s0+(A.o0+A.o1)/2,P=A.o1-A.o0,I=A.H+{camioneta:.15,contenedor:.5,cabina:.6}[_.kind],E=new ot;if(_.kind==="camioneta"){let F=Ee({color:"#1b1c1f"}),N=Ee({color:"#3d5866"}),B=Ee({color:"#0d0d0d"}),H=Ee({color:"#9aa0a4"}),k=new he(new Je(2.2,I-.5,P),F);k.position.y=.5+(I-.5)/2,E.add(k);let V=new he(new Je(2.1,.9,2.2),N);V.position.set(0,I+.45,-P/2+1.6),E.add(V);let Z=new he(new Je(2.15,.12,2),F);Z.position.set(0,I+.95,-P/2+1.6),E.add(Z);for(let X of[-P/2+1.3,P/2-1.3])for(let te of[-1.05,1.05]){let ce=new he(new zt(.42,.42,.3,14),B);ce.rotation.z=Math.PI/2,ce.position.set(te,.42,X),E.add(ce);let re=new he(new zt(.2,.2,.32,8),H);re.rotation.z=Math.PI/2,re.position.copy(ce.position),E.add(re)}}else if(_.kind==="contenedor"){let F=Ke.techo().clone();F.needsUpdate=!0,F.repeat.set(6,1);let N=new he(new Je(2.5,I,P),Ee({map:F,color:"#b5432a"}));N.position.y=I/2,E.add(N);let B=new he(new pt(P*.8,.8),Ee({map:Ke.sign("PUERTO DE VALPARA\xCDSO","#b5432a","#efe6d2"),side:at}));B.rotation.y=Math.PI/2,B.position.set(1.26,I*.6,0),E.add(B);let H=B.clone();H.position.x=-1.26,E.add(H)}else if(_.kind==="cabina"){let F=new he(new Je(2.4,I,P),Ee({color:"#b5432a"}));F.position.y=I/2,E.add(F);let N=Ee({map:Ke.fachada(),color:"#e3d9c4"});for(let V of[-1.21,1.21]){let Z=new he(new pt(P*.9,I*.5),N);Z.rotation.y=V>0?Math.PI/2:-Math.PI/2,Z.position.set(V,I*.6,0),E.add(Z)}let B=new he(new pt(3.4,.85),Ee({map:Ke.sign("EN REPARACI\xD3N","#d9a21b","#151515"),side:at}));B.position.set(0,I+.6,-P/2),E.add(B);let H=new he(new Je(.1,.6,.1),D.black);H.position.set(0,I+.15,-P/2),E.add(H);let k=new he(new Je(.25,.25,40),D.black);k.position.set(-6,12,0),k.rotation.x=0,E.add(k)}if(On(E,n,C,0,0,!0),a(E),_.kind==="cabina"){n.frame(C,ae);let F=new ot;for(let B of[-.8,.8]){let H=new he(new Je(.22,.22,60),D.black);H.position.x=B,F.add(H)}let N=n.baseY(C);F.position.set(ae.x+ae.rx*-12,N+14,ae.z+ae.rz*-12),F.rotation.order="YXZ",F.rotation.y=-ae.th+Math.PI/2,F.rotation.x=.5,a(F)}}{let _=[],A=[];for(let V of n.secs){let Z=V.type;if(!(Z==="rampa"&&V.surf!=="madera"||Z==="calle"||Z==="salto"||Z==="meta"||Z==="atajo"||Z==="taller"||Z==="tierra"&&V.idx<3||Z==="peralte"))continue;let te=Z==="meta"?1.6:Z==="salto"?1.3:.75;for(let ce of[-1,1])if(!(Z==="peralte"&&ce!==-Math.sign(V.turn)))for(let re=V.s0+1;re<V.s1;re+=2.5){let we=n.hwAt(re)+(Z==="calle"||Z==="meta"||Z==="taller"||Z==="rampa"?1.25:.35);_.push({s:re,u:ce*we,sd:ce,sec:V});for(let Ne=0;Ne<2.5*te;Ne++)t()<.8&&A.push({s:re+t()*2.5,u:ce*(we+.6+t()*1.8),sec:V})}}let C=new Kt(new pt(2.5,1.1),Ee({map:Ke.valla(),alphaTest:.5,side:at,color:"#d0d4d6"}),_.length);_.forEach((V,Z)=>{n.frame(V.s+1.25,ae);let X=V.sec.type==="peralte"?n.baseY(V.s)+n.offset(V.s,V.u-V.sd*.35,V.sec):(V.sec.type==="salto",n.baseY(V.s));Ct.set(ae.x+ae.rx*V.u,X+.55,ae.z+ae.rz*V.u),$n.set(0,-ae.th+Math.PI/2,0,"YXZ"),$t.setFromEuler($n),It.set(1,1,1),Pt.compose(Ct,$t,It),C.setMatrixAt(Z,Pt)}),a(C);let P=Fx(),I=Math.min(A.length,2200);s.userData.uTime=s.userData.uTime||{value:0};let E=(V={})=>{let Z=Ee(Object.assign({color:"#ffffff"},V));return Z.onBeforeCompile=X=>{X.uniforms.uTime=s.userData.uTime;let te=`uniform float uTime;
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
          float jump = abs(sin(uTime * 5.0 + ph)) * (hId > 0.3 ? 0.14 : 0.03);`;X.vertexShader=te+X.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          {`+ce+`
            if (aArm != 0.0) objectNormal.xy = vec2(cs * objectNormal.x - sn * objectNormal.y, sn * objectNormal.x + cs * objectNormal.y);
          }`).replace("#include <begin_vertex>",`#include <begin_vertex>
          {`+ce+`
            if (aArm != 0.0) { vec2 q = transformed.xy - pv; transformed.xy = pv + vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y); }
            transformed.y += jump;
          }`)},Z},F=["clothes","legs","skin","hair"].map(V=>{let Z=new Kt(P[V],E(),I);return Z.frustumCulled=!1,Z}),N=["#b5432a","#d9a21b","#1f5c6b","#8fcfb5","#e58fa6","#e0752d","#efe6d2","#2e6fd1","#151515","#6f9a4a","#ffffff","#7a2f5a","#c94040"],B=["#2b3a55","#1d1f24","#3d4f6e","#5a4a3a","#6b6b6b","#24324a","#8a7a5a"],H=["#e0b48f","#c99a76","#a87855","#7d5638","#f0c9a5","#b98a66"],k=["#1a1410","#2b1d14","#3d2a1c","#6b4a2a","#9a7b4f","#bdb6ad","#1a1410","#b5432a","#d9a21b","#1f5c6b"];for(let V=0;V<I;V++){let Z=A[V];n.frame(Z.s,ae);let X=Z.sec.type==="peralte"?n.baseY(Z.s)+.6*n.hwAt(Z.s)+.4:n.baseY(Z.s)+.1;Ct.set(ae.x+ae.rx*Z.u,X,ae.z+ae.rz*Z.u),$n.set(0,-ae.th+(Z.u>0?-Math.PI/2:Math.PI/2)+(t()-.5)*.9,0,"YXZ"),$t.setFromEuler($n);let te=t()<.12,ce=te?.62+t()*.12:.9+t()*.2,re=ce*(.92+t()*.18);It.set(re,ce,re),Pt.compose(Ct,$t,It),F.forEach(we=>we.setMatrixAt(V,Pt)),F[0].setColorAt(V,Fn.set(N[Math.floor(t()*N.length)])),F[1].setColorAt(V,Fn.set(B[Math.floor(t()*B.length)])),F[2].setColorAt(V,Fn.set(H[Math.floor(t()*H.length)])),F[3].setColorAt(V,Fn.set(k[Math.floor(t()*k.length)]))}F.forEach(V=>a(V)),s.userData.crowdS=A.map(V=>V.s)}{let _=[],A=(k,V,Z)=>{let X=g(k,V);return X.d>n.HW[X.i]+Z},C=(k,V,Z,X,te,ce,re)=>{let we=Math.hypot(Z,X)/2;if(!A(k,V,we+re))return!1;let Ne=g(k,V),Be=x(k,V,Ne);return Be<u+1.5?!1:(_.push({x:k,z:V,y:Be-1.2,w:Z,d:X,h:te+1.2,rot:ce,c:Ba[Math.floor(t()*Ba.length)]}),!0)};for(let k=0;k<n.n;k+=9){let V=n.secs[n.SEC[k]];if(!(V.type==="rampa"&&k*.5<20))for(let Z of[-1,1]){let X=V.type==="tunel"?2.2:V.type==="meta"?7:V.type==="calle"||V.type==="taller"?4.2:V.type==="callejon"||V.type==="escalera"||V.type==="muro"?1.1:2.6;for(let te=0;te<3;te++){let ce=4+t()*4,re=4+t()*3.5,we=3.5+t()*5+te*1.5,Ne=Z*(n.HW[k]+X+re/2),Be=n.TH[k],ft=n.X[k]+Math.cos(Be)*Ne+Math.sin(Be)*(t()-.5)*2,je=n.Z[k]+Math.sin(Be)*Ne-Math.cos(Be)*(t()-.5)*2;C(ft,je,ce,re,we,-Be+(t()-.5)*.15,.5),X+=re+.6+t()*2.5}}}let P=Math.atan2(f.x,-f.y),I=[];for(let k=m+20;k<d-20;k+=12)for(let V=b+20;V<T-20;V+=12)I.push([k+(t()-.5)*8,V+(t()-.5)*8]);for(let k=I.length-1;k>0;k--){let V=Math.floor(t()*(k+1)),Z=I[k];I[k]=I[V],I[V]=Z}for(let[k,V]of I){if(_.length>5400)break;C(k,V,4+t()*3.5,4+t()*3,3+t()*5,-P+(t()-.5)*.6,7)}let E=new Je(1,1,1);E.translate(0,.5,0);let F=new Kt(E,Ee({map:Ke.fachada()}),_.length),N=new Je(1,1,1);N.translate(0,.5,0);let B=new Kt(N,Ee({map:Ke.techo()}),_.length),H=["#8e3b24","#5b5f63","#9aa0a4","#b5432a","#6b4424","#2f4f57"];_.forEach((k,V)=>{Ct.set(k.x,k.y,k.z),$n.set(0,k.rot,0),$t.setFromEuler($n),It.set(k.w,k.h,k.d),Pt.compose(Ct,$t,It),F.setMatrixAt(V,Pt),F.setColorAt(V,Fn.set(k.c)),Ct.set(k.x,k.y+k.h,k.z),It.set(k.w+.4,.25,k.d+.4),Pt.compose(Ct,$t,It),B.setMatrixAt(V,Pt),B.setColorAt(V,Fn.set(H[V%H.length]))}),a(F),a(B),s.userData.houseCount=_.length}{let _=[],A=[];for(let E of n.secs){if(!["calle","callejon","escalera","tierra","muro","atajo","malla","taller"].includes(E.type))continue;let F=t()<.5?-1:1;for(let N=E.s0+5;N<E.s1;N+=18+t()*10){n.frame(N,ae);let B=F*(n.hwAt(N)+(E.type==="calle"?1:.5)),H=ae.x+ae.rx*B,k=ae.z+ae.rz*B,V=n.baseY(N);_.push({x:H,y:V,z:k,h:7.5+t()*1.5,sd:F,s:N}),F=t()<.6?-F:F}}let C=(E,F,N)=>{let H=E.x,k=E.y,V=E.z;for(let Z=1;Z<=10;Z++){let X=Z/10,te=E.x+(F.x-E.x)*X,ce=E.z+(F.z-E.z)*X,re=E.y+(F.y-E.y)*X-N*4*X*(1-X);A.push(H,k,V,te,re,ce),H=te,k=re,V=ce}};for(let E=0;E<_.length;E++){let F=_[E];for(let N=0;N<3;N++){let B={x:F.x,y:F.y+F.h-N*.35,z:F.z};if(E+1<_.length&&Math.abs(_[E+1].s-F.s)<40){let k=_[E+1];C(B,{x:k.x,y:k.y+k.h-N*.35,z:k.z},.6+N*.3)}n.frame(F.s+3+N*3,ae);let H=-F.sd*(n.hwAt(F.s)+4+t()*3);C(B,{x:ae.x+ae.rx*H,y:n.baseY(F.s)+5.5+t()*2,z:ae.z+ae.rz*H},.8+t()*.8)}}let P=new Kt(new zt(.11,.14,1,6),Ee({color:"#5a4a3a"}),_.length);_.forEach((E,F)=>{Ct.set(E.x,E.y+E.h/2,E.z),It.set(1,E.h,1),Pt.compose(Ct,$t.identity(),It),P.setMatrixAt(F,Pt)}),a(P);let I=new Lt;I.setAttribute("position",new st(A,3)),a(new wa(I,new pr({color:"#1a1a1a"})))}for(let _ of n.cables){n.frame(_.s,ae);let A=n.ground(_.s,0),C=n.hwAt(_.s)+1.2,P=[];for(let I=0;I<=16;I++){let E=I/16,F=-C+2*C*E;P.push(new z(ae.x+ae.rx*F,A+_.hc+1.4-1.4*Math.sin(Math.PI*E),ae.z+ae.rz*F))}if(a(new he(new gr(new Os(P),24,_.kind==="cable"?.03:.02,4),Ee({color:_.kind==="cable"?"#111":"#ddd"}))),_.kind==="cable"){let I=new he(new pt(1.4,.35),Ee({map:Ke.sign("\xA1NO TOCAR!","#e0752d","#151515",256,64),side:at}));On(I,n,_.s,0,_.hc-.2+(n.ground(_.s,0)-n.baseY(_.s)),!1),a(I)}else{let I=["#e58fa6","#efe6d2","#2e6fd1","#d9a21b","#8fcfb5","#b5432a"];for(let E=1;E<15;E+=1.5){let F=P[Math.round(E)],N=new he(new pt(.5+t()*.3,.6+t()*.4),Ee({color:I[Math.floor(t()*I.length)],side:at}));N.position.copy(F),N.position.y-=.35,N.rotation.y=-ae.th,a(N)}}}let O={caja:Ee({map:Ke.madera(),color:"#c49a6c"}),barril:[Ee({color:"#b5432a"}),Ee({color:"#1f5c6b"}),Ee({color:"#5b5f63"})],cono:Ee({color:"#e0752d"}),conoB:Ee({color:"#f4f1ea"}),perro:Ee({color:"#8a6a48"}),perroO:Ee({color:"#3b2a1c"})};for(let _ of n.obstacles){let A;if(_.kind==="caja")A=new he(new Je(_.hw*2,_.h,_.hl*2),O.caja),A.geometry.translate(0,_.h/2,0);else if(_.kind==="barril")A=new he(new zt(_.hw,_.hw,_.h,12),O.barril[Math.floor(t()*3)]),A.geometry.translate(0,_.h/2,0);else if(_.kind==="cono"){A=new ot;let C=new he(new Bs(.2,.6,10),O.cono);C.position.y=.3,A.add(C);let P=new he(new zt(.125,.15,.1,10),O.conoB);P.position.y=.3,A.add(P);let I=new he(new Je(.42,.04,.42),O.cono);I.position.y=.02,A.add(I)}else if(_.kind==="perro"){A=new ot;let C=new he(new Je(.3,.3,.75),O.perro);C.position.y=.45,A.add(C);let P=new he(new Je(.24,.24,.28),O.perro);P.position.set(0,.68,-.45),A.add(P);let I=new he(new Je(.26,.08,.08),O.perroO);I.position.set(0,.8,-.42),A.add(I);for(let[F,N]of[[-.1,-.28],[.1,-.28],[-.1,.28],[.1,.28]]){let B=new he(new Je(.07,.32,.07),O.perroO);B.position.set(F,.16,N),A.add(B)}let E=new he(new Je(.05,.05,.3),O.perro);E.position.set(0,.6,.48),E.rotation.x=-.6,A.add(E)}_.mesh=A,a(A),za(n,_,0)}{let _=new zt(.2,.2,.08,6);_.rotateX(Math.PI/2);let A=new Kt(_,new Fi({color:"#e2c66a",emissive:"#3a2a00"}),n.nuts.length);A.frustumCulled=!1,a(A),s.userData.nutMesh=A,n.nuts.forEach(C=>{n.frame(C.s,ae),C.x=ae.x+ae.rx*C.u,C.z=ae.z+ae.rz*C.u,C.y=n.ground(C.s,C.u)+C.h,C.th=ae.th})}let v=(_,A,C,P)=>{let I=n.hwAt(_)+1.2,E=new ot,F=Ee({color:C}),N=Ee({color:"#151515"}),B=new he(new Sn(I,.7,10,28,Math.PI),F);B.position.y=0,E.add(B);let H=new he(new pt(I*1.5,I*.38),Ee({map:Ke.sign(A,C,"#151515",1024,256),side:at}));H.position.set(0,I+.1,.75),E.add(H);let k=H.clone();if(k.position.z=-.75,k.rotation.y=Math.PI,E.add(k),P){let V=new he(new pt(I*1.2,I*.16),Ee({map:Ke.sign(P,"#efe6d2","#151515",1024,128),side:at}));V.position.set(0,I-.9,.76),E.add(V)}return On(E,n,_,0,0,!1),a(E),E};v(9,"CERRO ABAJO","#d9a21b",n.route.name.split("\u2192")[0].trim().toUpperCase());let y=n.secs[n.secs.length-1];v(n.finishS,"META","#b5432a",(y.place||"").toUpperCase());{let _=document.createElement("canvas");_.width=128,_.height=16;let A=_.getContext("2d");for(let P=0;P<16;P++)for(let I=0;I<2;I++)A.fillStyle=(P+I)%2?"#111":"#f4f1ea",A.fillRect(P*8,I*8,8,8);let C=new Yn(_);C.colorSpace=At;for(let P of[7.2,n.finishS]){let I=new he(new pt(n.hwAt(P)*2,.6),Ee({map:C}));On(I,n,P,0,.04,!1),I.rotation.x=-Math.PI/2,I.rotation.order="YXZ",a(I)}}{let _=Ke.banderines(),A=Ee({map:_,alphaTest:.5,side:at}),C=[];for(let P=y.s0+8;P<y.s1;P+=9)C.push(P);C.push(3,14);for(let P of C){let I=n.hwAt(P)+2,E=new he(new pt(I*2,.5),A);E.material.map.repeat.set(I*2/4,1),On(E,n,P,0,5.6,!1),a(E)}}for(let _ of n.secs){if(!_.place||["rampa","meta","salto"].includes(_.type))continue;let A=_.s0+4,C=n.hwAt(A)+.8,P=_.place.split("\xB7")[0].trim().toUpperCase(),I=new he(new pt(Math.min(C*1.6,6),.9),Ee({map:Ke.sign(P,"#efe6d2","#1f5c6b",1024,160),side:at}));if(On(I,n,A,0,(_.type==="tunel"?4.6:5)+(_.type==="escalera"||_.type==="malla"?.5:0),!1),a(I),_.type!=="tunel")for(let E of[-1,1]){let F=new he(new zt(.06,.06,5.6,6),D.black);On(F,n,A,E*C,2.8,!1),a(F)}}for(let _ of n.secs){if(_.type!=="taller")continue;let A=_.s0+_.len/2,C=-1,P=n.hwAt(A)+2.6,I=new ot,E=document.createElement("canvas");E.width=64,E.height=8;let F=E.getContext("2d");for(let Z=0;Z<8;Z++)F.fillStyle=Z%2?"#efe6d2":"#1f5c6b",F.fillRect(Z*8,0,8,8);let N=new Yn(E);N.colorSpace=At;let B=new he(new Bs(4,1.6,4,1,!0),Ee({map:N,side:at}));B.rotation.y=Math.PI/4,B.position.y=3.4,I.add(B);for(let[Z,X]of[[-2.6,-2.6],[2.6,-2.6],[-2.6,2.6],[2.6,2.6]]){let te=new he(new zt(.06,.06,2.6,6),D.black);te.position.set(Z,1.3,X),I.add(te)}let H=new he(new Je(3,.9,1),Ee({map:Ke.madera()}));H.position.set(0,.45,1.6),I.add(H);let k=new he(new Sn(.4,.1,6,16),D.black);k.position.set(1.4,1.1,1.6),I.add(k);let V=new he(new pt(4.8,.9),Ee({map:Ke.sign((_.place||"TALLER").toUpperCase(),"#d9a21b","#151515",1024,192),side:at}));V.position.set(0,2.75,-2.7),I.add(V),On(I,n,A,C*P,0,!1),I.rotation.y+=Math.PI/2,a(I),_.tallerS=A}n.route.ascensores.forEach((_,A)=>{let C=n.total*(.2+.28*A)+t()*20,P=A%2?1:-1;n.frame(C,ae);let I=n.baseY(C),E=new ot,F=Ee({color:A%2?"#1f5c6b":"#b5432a"}),N=D.black;for(let Z of[-.7,.7]){let X=new he(new Je(.2,.2,46),N);X.position.set(Z,0,0),E.add(X)}let B=new he(new Je(2,2.2,3),F);B.position.set(0,1.4,-4),E.add(B);let H=new he(new pt(2.6,.9),Ee({map:Ke.fachada(),color:"#ddd"}));H.position.set(1.01,1.7,-4),H.rotation.y=Math.PI/2,E.add(H);let k=new he(new pt(5,.8),Ee({map:Ke.sign(_.toUpperCase(),"#efe6d2","#151515",1024,160),side:at}));k.position.set(0,3.2,21),k.rotation.x=.6,E.add(k);let V=P*(n.hwAt(C)+24);E.position.set(ae.x+ae.rx*V,0,ae.z+ae.rz*V),E.position.y=x(E.position.x,E.position.z)+12,E.rotation.order="YXZ",E.rotation.y=-ae.th+(P>0?-Math.PI/2:Math.PI/2),E.rotation.x=.52,a(E)});{let _=[];if(n.secs[0].surf==="madera")for(let C=0;C<n.secs[0].len;C+=3)for(let P of[-1,1])_.push([C,P*(n.hwAt(C)-.2)]);let A=new Kt(new Je(.25,1,.25),Ee({color:"#6b4424"}),_.length);_.forEach(([C,P],I)=>{n.frame(C,ae);let E=n.baseY(C),F=E-4.5;Ct.set(ae.x+ae.rx*P,(E+F)/2,ae.z+ae.rz*P),It.set(1,E-F,1),Pt.compose(Ct,$t.identity(),It),A.setMatrixAt(I,Pt)}),a(A)}for(let _ of n.secs){if(_.type!=="peralte")continue;let A=[];for(let I=_.s0;I<_.s1;I+=2.5)A.push(I);let C=-Math.sign(_.turn),P=new Kt(new Je(.2,1,.2),Ee({color:"#6b4424"}),A.length);A.forEach((I,E)=>{n.frame(I,ae);let F=C*(n.hwAt(I)+.15),N=n.ground(I,C*n.hwAt(I))+.9,B=n.baseY(I)-2.6;Ct.set(ae.x+ae.rx*F,(N+B)/2,ae.z+ae.rz*F),It.set(1,N-B,1),Pt.compose(Ct,$t.identity(),It),P.setMatrixAt(E,Pt)}),a(P)}for(let _ of n.secs){if(_.type!=="atajo")continue;let A=[];for(let I=_.s0+8;I<_.s1-8;I+=2.5)A.push(I);let C=new Kt(new pt(2.5,1),Ee({map:Ke.valla(),alphaTest:.5,side:at,color:"#d9a21b"}),A.length);A.forEach((I,E)=>{n.frame(I+1.25,ae),Ct.set(ae.x,n.baseY(I)+.5,ae.z),$n.set(0,-ae.th+Math.PI/2,0,"YXZ"),$t.setFromEuler($n),It.set(1,1,1),Pt.compose(Ct,$t,It),C.setMatrixAt(E,Pt)}),a(C);let P=new he(new pt(2.6,.9),Ee({map:Ke.sign(_.side>0?"ATAJO \u2192":"\u2190 ATAJO","#e0752d","#151515",512,160),side:at}));On(P,n,_.s0+6,0,1.8,!1),a(P),_.dividerA=_.s0+8,_.dividerB=_.s1-8}return s.userData.bay=f,s.userData.seaY=u,s}function za(n,e,t){let i=e.u;e.kind==="perro"&&!e.hit&&(i=e.u0+Math.sin(t*1.3+e.ph)*(n.hwAt(e.s)-.8),e.u=i),n.frame(e.s,ae);let s=e.mesh;s&&(e.fly||(s.position.set(ae.x+ae.rx*i,n.ground(e.s,i),ae.z+ae.rz*i),s.rotation.set(0,-ae.th+(e.kind==="perro"?Math.cos(t*1.3+e.ph)>0?Math.PI/2:-Math.PI/2:0),0)))}function Fx(){let n=(l,c)=>{l=l.index?l.toNonIndexed():l;let h=l.attributes.position.count;return l.setAttribute("aArm",new wt(new Float32Array(h).fill(c),1)),l},e=(l,c,h,f,p=6)=>{let u=new z(...l),g=new z(...c),x=g.clone().sub(u),m=x.length(),d=new zt(f,h,m,p,1,!1),b=new fn().setFromUnitVectors(new z(0,1,0),x.normalize());return d.applyQuaternion(b),d.translate((u.x+g.x)/2,(u.y+g.y)/2,(u.z+g.z)/2),d},t=(l,c,h,f,p=1,u=1,g=1,x=8,m=6,d=0,b=Math.PI)=>{let T=new Qt(l,x,m,0,Math.PI*2,d,b);return T.scale(p,u,g),T.translate(c,h,f),T},i=[],s=[],r=[],a=[];for(let l of[-.09,.09]){s.push(n(e([l,.06,.02],[l*1.1,.92,0],.06,.085,5),0));let c=new Je(.1,.07,.22);c.translate(l,.035,.05),s.push(n(c,0))}let o=new zt(.21,.16,.6,7,1);o.scale(1,1,.7),o.translate(0,1.17,0),i.push(n(o,0));for(let l of[-1,1]){let c=.2*l;i.push(n(e([c,1.42,0],[c*1.12,1.12,0],.055,.065,5),l)),r.push(n(e([c*1.12,1.12,0],[c*1.15,.8,.03],.04,.05,5),l))}return r.push(n(e([0,1.46,0],[0,1.56,0],.05,.05,5),0)),r.push(n(t(.11,0,1.66,0,.92,1.12,1,7,5),0)),a.push(n(t(.118,0,1.69,-.015,.95,1.05,1.03,7,3,0,Math.PI*.55),0)),{clothes:Oi(i),legs:Oi(s),skin:Oi(r),hair:Oi(a)}}var rs=(n,e,t)=>n+(e-n)*t,rt=(n,e={})=>new Fi(Object.assign({color:n},e));function Bn(n,e,t,i,s=8){return new he(new zt(n,e,t,s),i)}function Ht(n,e,t,i){return new he(new Je(n,e,t),i)}function Tn(n,e,t,i){let s=new z(...n),r=new z(...e),a=r.clone().sub(s),o=a.length(),l=Bn(t,t*.9,o,i,7);return l.position.copy(s).add(r).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new z(0,1,0),a.normalize()),l}var wn=(n,e,t,i,s=8)=>{let r=new z(...n),a=new z(...e),o=a.clone().sub(r),l=Math.max(.001,o.length()),c=new he(new Ia(t,l,3,s),i);return c.position.copy(r).add(a).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new z(0,1,0),o.normalize()),c};function Lu(n,e){let t=document.createElement("canvas");t.width=128,t.height=128;let i=t.getContext("2d");i.fillStyle=e,i.fillRect(0,0,128,128),i.fillStyle="rgba(0,0,0,.18)",i.fillRect(0,96,128,32),i.fillStyle="#efe6d2",i.beginPath(),i.arc(64,54,36,0,Math.PI*2),i.fill(),i.fillStyle="#151515",i.font='bold 46px "Arial Black", Impact, sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(String(n),64,56);let s=new Yn(t);return s.colorSpace=At,s}function Du(n,e,t){let i=new ot,s=rt("#1b1b1d"),r=rt(n),a=new he(new Qt(.105,12,10),e);if(a.scale.set(.9,1.08,1),i.add(a),t){let o=new he(new Qt(.15,14,10),r);o.scale.set(.95,1,1.12),o.position.set(0,.03,.01),i.add(o);let l=new he(new Sn(.1,.03,6,12,Math.PI),r);l.rotation.set(Math.PI/2,0,Math.PI),l.position.set(0,-.07,-.06),i.add(l);let c=Ht(.2,.015,.1,r);c.position.set(0,.11,-.15),c.rotation.x=.25,i.add(c);let h=Ht(.2,.05,.04,rt("#e0752d",{emissive:"#3a1a00"}));h.position.set(0,.01,-.145),i.add(h);let f=new he(new Sn(.148,.012,4,16),s);f.rotation.x=Math.PI/2,f.position.y=.01,f.scale.set(1,1.15,1),i.add(f)}else{let o=new he(new Qt(.135,12,8,0,Math.PI*2,0,Math.PI*.55),r);o.position.y=.02,i.add(o);let l=new he(new Qt(.02,6,4),e);l.position.set(0,-.01,-.1),i.add(l);let c=Ht(.2,.012,.012,s);c.position.set(0,-.08,-.02),i.add(c)}return i}function Ha(n,e,t="#efe6d2",i=7){let s=new ot,r=new ot;s.add(r);let a=["#e0b48f","#c99a76","#a87855","#7d5638"],o=rt(e),l=rt("#ffffff",{map:Lu(i,e)}),c=rt("#1b1b1d"),h=rt(a[i%a.length]),f=rt("#2a2a2e"),p=rt("#30343a"),u=rt("#3c3f44"),g=rt("#151515"),x={};if(n==="carreton"){let m=rt("#9a6a3c",{map:Ke.madera()}),d=rt("#9aa0a4"),b=Ht(.5,.06,1.25,m);b.position.y=.2,r.add(b);for(let v of[-.55,.55])for(let y of[-.3,.3]){let _=Bn(.09,.09,.06,d,12);_.rotation.z=Math.PI/2,_.position.set(y,.09,v),r.add(_)}let T=Ht(.66,.05,.06,c);T.position.set(0,.14,-.55),r.add(T);let S=rt("#d8c9a0"),D=new ot;D.position.set(0,.32,.28),r.add(D),x.torso=D;let L=wn([0,.02,0],[0,.42,-.1],.15,o,10);L.scale.set(1,1,.75),D.add(L);let U=new he(new pt(.24,.24),l);U.position.set(0,.26,.075),U.rotation.x=-.25,D.add(U);let O=Du(t,h,!1);O.position.set(0,.66,-.15),D.add(O);for(let v of[-1,1]){let y=.1*v;r.add(wn([y,.32,.25],[y*1.4,.62,-.12],.075,f)),r.add(wn([y*1.4,.62,-.12],[y*1.6,.26,-.5],.06,f));let _=new he(new Qt(.07,8,6),u);_.position.set(y*1.4,.63,-.14),r.add(_);let A=Ht(.1,.08,.22,g);A.position.set(y*1.6,.22,-.56),r.add(A);let C=new ot;C.position.set(.17*v,.38,-.08),D.add(C),x["arm"+v]=C,C.add(wn([0,0,0],[.04*v,-.2,-.16],.05,o)),C.add(wn([.04*v,-.2,-.16],[.02*v,-.2,-.42],.042,h));let P=new he(new Qt(.05,8,6),p);P.position.set(.02*v,-.2,-.45),C.add(P)}r.add(wn([-.15,.48,-.25],[-.3,.16,-.55],.01,S,4)),r.add(wn([.15,.48,-.25],[.3,.16,-.55],.01,S,4)),s.userData.pose=v=>{let y=v.grab?1:0;D.rotation.x=rs(D.rotation.x,y?.55:-.05-Math.min(v.v,25)*.01,.2),x["arm-1"].rotation.x=rs(x["arm-1"].rotation.x,y?.9:0,.2)}}else{let m=rt(e),d=rt("#141414"),b=rt("#9aa0a4"),T=rt("#d9a21b"),S=[];for(let E of[-.56,.56]){let F=new ot;F.position.set(0,.36,E),r.add(F),S.push(F);let N=new he(new Sn(.33,.055,8,22),d);N.rotation.y=Math.PI/2,F.add(N);let B=new he(new Sn(.28,.015,4,22),b);B.rotation.y=Math.PI/2,F.add(B);for(let k=0;k<4;k++){let V=Ht(.008,.56,.008,b);V.rotation.x=k*Math.PI/4,F.add(V)}let H=Bn(.09,.09,.01,b,12);H.rotation.z=Math.PI/2,H.position.x=.05,F.add(H)}r.add(Tn([0,.36,.56],[0,.6,.05],.035,m)),r.add(Tn([0,.6,.05],[0,.86,-.42],.045,m)),r.add(Tn([0,.48,0],[0,.86,-.42],.045,m)),r.add(Tn([0,.6,.05],[0,.78,.12],.03,m));let D=Ht(.1,.04,.24,c);D.position.set(0,.8,.14),r.add(D);let L=Bn(.03,.03,.22,T);L.rotation.x=1.2,L.position.set(0,.62,.15),r.add(L);for(let E of[-.07,.07])r.add(Tn([E,.36,-.56],[E,.98,-.44],.026,T));let U=Bn(.016,.016,.78,c);U.rotation.z=Math.PI/2,U.position.set(0,1.02,-.42),r.add(U);let O=new he(new pt(.2,.15),rt("#efe6d2",{map:Lu(i,"#efe6d2"),side:at}));O.position.set(0,.92,-.52),O.rotation.y=Math.PI,r.add(O);let v=Bn(.07,.07,.02,b,10);v.rotation.z=Math.PI/2,v.position.set(.05,.42,.02),r.add(v);let y=new ot;r.add(y),x.rider=y;let _=new ot;_.position.set(0,.98,.16),y.add(_),x.hips=_;let A=new ot;_.add(A),x.torso=A;let C=wn([0,0,0],[0,.34,-.3],.155,o,10);C.scale.set(1.05,1,.78),A.add(C);let P=new he(new pt(.26,.26),l);P.position.set(0,.26,-.05),P.rotation.x=-.72,A.add(P);let I=Du(t,h,!0);I.position.set(0,.52,-.42),A.add(I),x.head=I;for(let E of[-1,1]){let F=.1*E,N=new ot;N.position.set(F,0,0),_.add(N),x["leg"+E]=N,N.add(wn([0,0,0],[.03*E,-.3,-.2],.075,f)),N.add(wn([.03*E,-.3,-.2],[.04*E,-.6,-.06],.06,f));let B=new he(new Qt(.072,8,6),u);B.scale.set(1,1.2,1),B.position.set(.03*E,-.3,-.23),N.add(B);let H=Ht(.1,.08,.24,g);H.position.set(.05*E,-.64,-.08),N.add(H);let k=new ot;k.position.set(.18*E,.3,-.26),A.add(k),x["arm"+E]=k,k.add(wn([0,0,0],[.12*E,-.14,-.14],.055,o)),k.add(wn([.12*E,-.14,-.14],[.2*E,-.26,-.3],.045,o));let V=new he(new Qt(.05,8,6),p);V.position.set(.2*E,-.27,-.33),k.add(V)}s.userData.wheels=S,s.userData.pose=(E,F)=>{let N=E.grab&&(E.grabT||0)>.8,B=E.grab&&!N,H=Math.min(1,(F||.016)*10);x.hips.rotation.x=rs(x.hips.rotation.x,N?.5:0,H);for(let k of[-1,1])x["leg"+k].rotation.x=rs(x["leg"+k].rotation.x,N?1.3:0,H),x["arm"+k].rotation.z=rs(x["arm"+k].rotation.z,B?k*1.2:0,H),x["arm"+k].rotation.x=rs(x["arm"+k].rotation.x,B?-.5:0,H);x.rider.position.y=rs(x.rider.position.y,N?.25:E.air?.06:-.02*Math.min(E.v,20)/20,H)}}return s.userData.body=r,Ox(s),s}function Ox(n){let e=[];n.traverse(t=>{(t.isGroup||t===n)&&e.push(t)});for(let t of e){let i=new Map;for(let s of t.children)s.isMesh&&!s.children.length&&(i.has(s.material)||i.set(s.material,[]),i.get(s.material).push(s));for(let[s,r]of i){if(r.length<2)continue;let a=r.map(l=>{l.updateMatrix();let c=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();c.applyMatrix4(l.matrix);for(let h of Object.keys(c.attributes))["position","normal","uv"].includes(h)||c.deleteAttribute(h);return c}),o=Oi(a);o&&(r.forEach(l=>{t.remove(l),l.geometry.dispose()}),t.add(new he(o,s)))}}}function Uu(n){let e=new ot,t=new ot;e.add(t);let i=rt("#1b1b1d"),s=rt("#30343a"),r=rt("#8e3420"),a=rt("#d9a21b"),o=rt("#141414"),l=rt("#8c9296");if(n==="carreton"){let c=rt("#a77a4a",{map:Ke.madera()}),h=Ht(.52,.05,1.3,c);h.position.set(0,-.86,-.55),e.add(h),t.position.set(0,-.86,-1.12);let f=Ht(.74,.06,.08,c);t.add(f);for(let g of[-.36,.36]){let x=Bn(.085,.085,.07,l,14);x.rotation.z=Math.PI/2,x.position.set(g,-.06,0),t.add(x);let m=Bn(.04,.04,.075,i,10);m.rotation.z=Math.PI/2,m.position.copy(x.position),t.add(m)}for(let g of[-.24,.24]){let x=Ht(.12,.07,.24,rt("#3a3a3e"));x.position.set(g,.06,.05),t.add(x)}e.add(Tn([-.2,-1.2,.1],[-.24,-.82,-1.08],.07,rt("#2a2a2e"))),e.add(Tn([.2,-1.2,.1],[.24,-.82,-1.08],.07,rt("#2a2a2e")));let p=rt("#d8c9a0"),u=[[-.2,-.52,-.5],[.2,-.52,-.5]];u.forEach((g,x)=>{let m=Ht(.1,.08,.12,s);m.position.set(...g),e.add(m),e.add(Tn([g[0]*1.6,-.85,.2],g,.045,r))}),e.userData.rope=[];for(let g of[0,1]){let x=Tn([u[g][0],u[g][1],u[g][2]],[g?.34:-.34,-.82,-1.1],.012,p);e.add(x),e.userData.rope.push(x)}e.userData.hands=u}else{t.position.set(0,-.27,-.52);let c=Bn(.017,.017,.8,i,10);c.rotation.z=Math.PI/2,t.add(c);let h=Ht(.05,.05,.12,i);h.position.set(0,-.02,-.02),t.add(h);for(let d of[-.37,.37]){let b=Bn(.023,.023,.12,rt("#2b2b2b"),10);b.rotation.z=Math.PI/2,b.position.set(d,0,0),t.add(b);let T=new he(new Qt(.05,12,8),s);T.scale.set(1.25,.85,1.1),T.position.set(d,.012,.004),t.add(T);let S=Bn(.04,.045,.05,rt("#d9a21b"),10);S.rotation.x=Math.PI/2,S.position.set(d*1.02,0,.06),t.add(S);let D=Ht(.12,.012,.02,l);D.position.set(d*.72,.01,-.06),D.rotation.y=d>0?.3:-.3,t.add(D);let L=Ht(.03,.03,.05,i);L.position.set(d*.62,0,0),t.add(L)}for(let d of[-.085,.085])t.add(Tn([d,-.06,-.06],[d,-.48,-.36],.024,a)),t.add(Tn([d,-.48,-.36],[d,-.72,-.53],.02,i));let f=Ht(.22,.04,.06,i);f.position.set(0,-.08,-.07),t.add(f);let p=new he(new Sn(.34,.06,8,28),o);p.rotation.y=Math.PI/2,p.position.set(0,-.72,-.53),t.add(p);let u=document.createElement("canvas");u.width=128,u.height=96;let g=u.getContext("2d");g.fillStyle="#efe6d2",g.fillRect(0,0,128,96),g.strokeStyle="#151515",g.lineWidth=8,g.strokeRect(4,4,120,88),g.fillStyle="#151515",g.font='bold 64px "Arial Black", Impact, sans-serif',g.textAlign="center",g.textBaseline="middle",g.fillText("32",64,52);let x=new Yn(u);x.colorSpace=At;let m=new he(new pt(.2,.15),new Fi({map:x}));m.position.set(0,-.1,-.1),m.rotation.x=-.25,t.add(m),e.userData.arms=[];for(let d of[-.37,.37]){let b=Tn([d*1.15,-.75,.15],[d*1.02,-.29,-.46],.038,r);e.add(b),e.userData.arms.push(b)}}return e.userData.steer=t,e}var gi=9.81,St=(n,e,t)=>n<e?e:n>t?t:n,_i=(n,e,t)=>n+(e-n)*t,xe=n=>document.querySelector(n),vi=n=>[...document.querySelectorAll(n)],yi=n=>{if(!isFinite(n))return"\u2014";let e=Math.floor(n/60),t=n-e*60;return e+":"+(t<10?"0":"")+t.toFixed(2)},mi=n=>n+"\xBA",xn=Math.PI*2,$u="cuestaAbajoValpo3D.v1",Nu=()=>({rodamientos:0,direccion:0,freno:0,chasis:0,ruedas:0,casco:0}),le={tuercas:0,up:{bici:Nu(),carreton:Nu()},best:{},veh:"bici",city:"valpo",sound:!0,view:"fp",races:0};try{let n=JSON.parse(localStorage.getItem($u)||"null");n&&(le=Object.assign(le,n,{up:Object.assign(le.up,n.up||{})}))}catch{}var vn=()=>{try{localStorage.setItem($u,JSON.stringify(le))}catch{}},Bx=xe("#game"),mn=new Ma({canvas:Bx,antialias:!0,powerPreference:"high-performance"}),Xs=Math.min(window.devicePixelRatio||1,matchMedia("(pointer: coarse)").matches?1.25:1.5);mn.setPixelRatio(Xs);var Sr=0,Wa=60;mn.outputColorSpace=At;mn.autoClear=!1;var Bt=new Xt(72,1,.08,6e3);Bt.rotation.order="YXZ";var wr=new Fs;wr.add(new zs("#ffffff","#55483a",1.5));var Zu=new Hs("#ffffff",1.2);Zu.position.set(.3,1,.5);wr.add(Zu);var Tr=new Xt(72,1,.01,10);function Pc(){let n=window.innerWidth,e=window.innerHeight;mn.setSize(n,e,!1),Bt.aspect=Tr.aspect=n/e,Bt.userData.portrait=e>n,Bt.updateProjectionMatrix(),Tr.updateProjectionMatrix()}window.addEventListener("resize",Pc);Pc();var de=null,Zt=null,kx=null,Oe="menu",Ju="menu",cn=0,qs=0,ju=1,Ic=!1,bt=[],be=null,zn=null,zx=null,Xa=0,Ku=!1,Va=0,Fu=0,ki=0,qa=0,Ya=3,Er=0,Rc=null,Ze={pitch:0,roll:0,shake:0,fov:72,crash:0,tpPos:new z,tpInit:!1},vt={left:!1,right:!1,brake:!1,jump:!1,trick:!1,jumpPressed:!1},Hn={},xi={};function Hx(n){n&&n.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose())})}var ln=null,Fe=null,jn=!1,on=null,An=null,Ja=[],Ar=0,as=[],pn=0,Qu=()=>ln.seed+":"+ln.diff+":"+le.veh,$s=()=>(Math.floor(Math.random()*1e9)+Date.now()%1e5)%2147483647;function ed(n){ln&&n.id===ln.id&&de||(ln=n,Hx(Zt),de=Su(n),Zt=Iu(de,n.sky),kx=n.id,bt=[],be=null)}function Vx(n,e,t,i=n){let s=e?null:bu[n-1],r=e?le.up[t]:(()=>{let l=Math.round(s.skill*2);return{rodamientos:l,direccion:l,freno:l,chasis:l,ruedas:l,casco:l}})(),a=[-.6,-3,-1.8,.6,1.8,3],o={i:n,isPlayer:e,veh:t,name:e?"T\xFA":s.name,col:e?"#b5432a":s.col,skill:e?1:s.skill,ups:r,s:i<3?5:2.5,u:a[i]*Math.min(1,(de.secs[0].hw-.6)/3),y:0,v:0,vy:0,uv:0,slide:0,air:!1,airT:0,spin:0,flip:0,grab:0,grabT:0,score:0,down:0,inv:0,dmg:0,heat:0,bal:1,wall:0,wallT:0,finished:!1,time:1/0,obsIdx:0,cabIdx:0,nutIdx:0,lane:a[i]*.4,laneT:0,steerIn:0,place:n+1,atajo:!1,tallerDone:new Set,stepAcc:0,lastSec:-1,crashes:0};return o.stats=vr(t,r,0),e||(o.aiV=s.vmax*fi[t].base.vmax/21),o.y=de.ground(o.s,o.u),(!e||le.view==="tp")&&(o.model=Ha(t,o.col,e?"#d9a21b":["#efe6d2","#151515","#e58fa6","#2e6fd1","#d9a21b"][n-1],e?32:[11,23,47,5,68][n-1]),Zt.add(o.model)),o}function Gx(n){ed(n),de.obstacles.forEach(s=>{s.hit=!1,s.fly=null,s.mesh&&(s.mesh.visible=!0,s.mesh.rotation.set(0,0,0)),za(de,s,0)}),de.nuts.forEach(s=>s.taken=!1),bt.forEach(s=>s.model&&Zt.remove(s.model));let e=le.veh;bt=[];let t=pi((n.seed^625341585)>>>0),i=[0,1,2,3,4,5];for(let s=5;s>0;s--){let r=Math.floor(t()*(s+1));[i[s],i[r]]=[i[r],i[s]]}for(let s=0;s<(jn?1:6);s++)bt.push(Vx(s,s===0,e,jn?0:i[s]));An&&(Zt.remove(An),An=null),on=jn&&le.ghosts&&le.ghosts[Qu()]||null,Ja=[],Ar=0,as=[],pn=0,on&&(An=Ha(e,"#efe6d2","#efe6d2",0),An.traverse(s=>{s.material&&(s.material=s.material.clone(),s.material.transparent=!0,s.material.opacity=.38,s.material.depthWrite=!1)}),Zt.add(An)),be=bt[0],zn&&wr.remove(zn),zn=Uu(e),wr.add(zn),cn=0,qs=3.999,Xa=0,zx=null,Ya=4,Rc=null,be.nuts=0,be.trickNuts=0,be.tricks=[],be.atajoBonus=0,be.combo=null,Ze={pitch:0,roll:0,shake:0,fov:72,crash:0,tpPos:new z,tpInit:!1},od(0)}function Jn(n,e){n.down>0||n.inv>0||(n.down=n.stats.downTime,n.v*=.2,n.air=!1,n.vy=0,n.spin=0,n.flip=0,n.grab=0,n.grabT=0,n.airT=0,n.wall=0,n.uv=0,n.slide=0,n.bal=1,n.y=de.ground(n.s,n.u),n.crashes++,(n.whys=n.whys||[]).push((e||"?")+"@"+Math.round(n.s)),n.dmg=Math.min(.4,n.dmg+n.stats.dmgPerCrash),n.stats=vr(n.veh,n.ups,n.dmg),n.isPlayer&&(ze.sfx.crash(),Ze.crash=.001,Za(bc[Math.floor(Math.random()*bc.length)],1.8,"fall"),e&&Dt(e+(n.combo&&n.combo.mult>1?" \xB7 se cort\xF3 el combo":""),2.2),n.combo=null))}function Ys(n,e,t){if(!n.isPlayer){n.score+=t;return}n.combo&&cn-n.combo.t<3.5?n.combo.mult=Math.min(3,n.combo.mult+.5):n.combo={mult:1},n.combo.t=cn;let i=Math.round(t*n.combo.mult/10)*10;n.score+=i,n.trickNuts+=Math.max(1,Math.round(i/15)),n.tricks.push(e),Dt(e+"  +"+i+(n.combo.mult>1?"  \xB7 combo x"+n.combo.mult:""),1.8,"trick"),ze.sfx.trick()}var Wx=["","360","720","1080","1440"],Xx=[0,150,400,800,1300];function td(n,e){let t=e?Math.floor(Math.abs(n.spin)/xn+.12):Math.round(Math.abs(n.spin)/xn),i=e?Math.floor(n.flip/xn+.12):Math.round(n.flip/xn),s=[],r=0;return t>=1&&(s.push(Wx[Math.min(4,t)]),r+=Xx[Math.min(4,t)]),i>=1&&(s.push(i===1?"Backflip":i===2?"Doble backflip":i+"x backflip"),r+=350*i*(i+1)/2),n.grabT>.3&&(s.push(n.veh==="carreton"?"Agarre de tabla":n.grabT>.8?"Superman":"Sin manos"),r+=Math.round(60+Math.min(n.grabT,2)*180)),s.length>1&&(r*=1.5),{parts:s,pts:r}}function qx(n,e,t){let i=n.vy-t*n.v;n.lastImpact=[+n.vy.toFixed(2),+t.toFixed(2),+n.v.toFixed(1),+(n.s-de.secAt(n.s).s0).toFixed(1)];let s=n.stats,r=Math.abs(n.spin)/xn,a=Math.round(r),o=Math.abs(r-a)*xn,l=n.flip/xn,c=Math.abs(l-Math.round(l))*xn;if(n.air=!1,n.y=e,n.vy=t*n.v,n.grab>0){n.grab=0,Jn(n,"\xA1Suelta el agarre antes de aterrizar!");return}if(c>s.landTol+.2){Jn(n,"\xA1Te falt\xF3 vuelta en el mortal!");return}if(o>s.landTol+.1){Jn(n,"\xA1Aterrizaste chueco!");return}if(i<-(9.5+s.landTol*6)){Jn(n,"\xA1Aterrizaje muy duro! Frena un poco antes del salto");return}let h=td(n,!1);n.isPlayer?(ze.sfx.land(St(-i/8,.2,1)),Ze.shake=Math.max(Ze.shake,St(-i/10,.1,.8)),h.parts.length?Ys(n,"\xA1"+h.parts.join(" + ")+"!",h.pts):n.airT>1.1&&Ys(n,"\xA1Volaste!",Math.round(n.airT*60))):h.pts&&Ys(n,"",h.pts),n.spin=0,n.flip=0,n.grabT=0,n.airT=0,n.aiSpin=0}function Ou(n,e,t){let i=n.stats;if(n.steerIn=t.steer,n.inv>0&&(n.inv-=e),n.finished){n.v=Math.max(0,n.v-7*e),n.s+=n.v*e,n.u*=1-e,n.s>de.total-2&&(n.s=de.total-2,n.v=0),n.y=de.ground(n.s,n.u),n.air=!1;return}if(n.down>0){n.down-=e,n.v=Math.max(0,n.v-9*e),n.s+=n.v*e,n.y=de.ground(n.s,n.u),n.down<=0&&(n.down=0,n.v=3.5,n.inv=1.6,n.isPlayer&&Dt("\xA1Arriba de nuevo!",1.2));return}let s=de.idx(n.s),r=de.secs[de.SEC[s]],a=de.HW[s],o=de.K[s],l=i.steer*St(n.v/8,.4,1.05),c=t.steer;if(t.bar!=null){let v=St(1-(n.v-4)/10,.15,1),y=St((n.v-3)/8,.35,1);c=St(t.steer*y+t.bar*(.45+.9*v),-1.3,1.3)}n.barIn=t.bar!=null?t.bar:t.steer;let h=t.brake&&t.steer!==0&&!n.air&&n.v>9&&Math.abs(o)>.008;!n.air&&!n.wall&&(n.uv+=(c*l-n.uv)*Math.min(1,e*7));let f=i.grip*gi*.55;if(r.type==="peralte"&&(f*=3.2),Math.abs(o)>.004&&n.isPlayer){let v=t.steer*Math.sign(o);f*=v>0?1+.35*v:1+.25*v}h&&(f*=1.35);let p=n.v*n.v*Math.abs(o);!n.air&&!n.wall&&p>f?(n.slide+=-Math.sign(o)*(p-f)*e*.9,n.isPlayer&&p>f*1.25&&ki<=0&&Dt("\xA1Curva cerrada! Frena o derrapa",1.2)):n.slide*=Math.max(0,1-e*3),h&&n.isPlayer?(n.driftT=(n.driftT||0)+e,n.driftT>.9&&!n.driftAward&&(n.driftAward=!0,Ys(n,"\xA1Derrape!",80))):h||(n.driftT=0,n.driftAward=!1);let u=n.u;n.wall?n.u=n.wall*(a-.45):n.u+=(n.uv+n.slide)*e,r.type==="atajo"&&r.dividerA&&n.s>r.dividerA&&n.s<r.dividerB&&u*n.u<0&&(n.u=Math.sign(u)*.35,n.uv=0,n.slide=0,n.v*=.85,n.isPlayer&&(ze.sfx.cone(),Dt("\xA1Ojo con la valla!",1))),r.type==="atajo"&&!n.atajo&&r.dividerA&&n.s>r.dividerA+10&&Math.sign(n.u)===r.side&&Math.abs(n.u)>.6&&(n.atajo=!0,n.isPlayer&&Ys(n,"\xA1Atajo!",120));let g=a-.35;if(Math.abs(n.u)>g){let v=Math.sign(n.u),y=(n.uv+n.slide)*v;if(r.type==="muro"&&v===r.side&&n.air&&n.v>8&&!n.wall)n.wall=v,n.wallT=0,n.vy=Math.max(n.vy,1.6),n.uv=0,n.slide=0,n.u=v*(a-.45),n.isPlayer&&Dt("\xA1WALLRIDE!",1.2,"trick");else{if(y>3.4&&n.v>9&&!n.air){n.u=v*g,Jn(n,r.type==="callejon"||r.type==="escalera"?"\xA1Te comiste la pared!":"\xA1Te fuiste a las vallas!");return}n.u=v*g,y>0&&(n.uv=0,n.slide=0),y>1.5&&(n.v*=1-.35*e*4,n.isPlayer&&(Ze.shake=Math.max(Ze.shake,.25),ze.sfx.clack()))}}let x=n.s,m=de.ground(x,n.u),d=i.crr;if(r.type==="escalera"?d+=.03:r.surf==="tierra"?d+=.012:r.surf==="adoquin"&&(d+=.005),!n.air&&!n.wall){let v=(de.ground(x+.3,n.u)-de.ground(x-.3,n.u))/.6,y=-gi*v/Math.sqrt(1+v*v)-d*gi-i.cd*n.v*n.v,_=n.isPlayer?i.vmax:n.aiV*(1-n.dmg)*(n.rubber||1);if(n.v>_&&(y-=(n.v-_)*.9),!t.brake&&n.v<6.5&&(y+=(n.veh==="carreton"?1.3:2.2)*(1-n.v/6.5)),t.brake&&n.v>.5){let A=n.heat>1?.35:1-n.heat*.45;y-=i.brake*A*(h?.45:1),n.heat=Math.min(1.25,n.heat+i.heat*e*(n.v>3?1:.3)),n.isPlayer&&n.heat>1&&!n.heatWarn&&(n.heatWarn=!0,Dt("\xA1Freno caliente! Suelta un poco",1.6))}else n.heat=Math.max(0,n.heat-.22*e),n.heat<.6&&(n.heatWarn=!1);n.v=Math.max(0,n.v+y*e)}else n.wall||(n.v=Math.max(0,n.v-i.cd*n.v*n.v*e));let b=1;r.type==="atajo"&&r.dividerA&&n.s>r.dividerA&&n.s<r.dividerB&&Math.sign(n.u)===r.side&&Math.abs(n.u)>.5&&(b=1.24);let T=n.v*e*b,S=x+T,D=de.ground(S,n.u);if(n.wall){n.wallT+=e,n.vy-=gi*.28*e,n.y+=n.vy*e,n.s=S;let v=de.ground(S,n.u);if(n.wallT>1.5||t.jumpPressed||de.secAt(S).type!=="muro"||n.y<v+.15){let y=n.wallT;n.wall=0,n.air=!0,n.flipArm=!1,n.uv=-r.side*3.2,n.vy=Math.max(n.vy,t.jumpPressed?3.2:1.5),y>.45&&Ys(n,"\xA1Wallride en el muro pintado!",220)}return}if(n.air){n.airT+=e,n.vy-=gi*e,n.y+=n.vy*e,n.s=S;let v=Math.abs(t.steer)>.55?(t.steer-Math.sign(t.steer)*.55)/.45:0;if(v!==0)n.spin+=v*i.spin*e;else{let _=Math.round(n.spin/xn)*xn-n.spin;Math.abs(_)<1.3&&(n.spin+=Math.sign(_)*Math.min(Math.abs(_),e*5.5))}if(t.trick?(n.grab=1,n.grabT+=e):n.grab=0,t.brake||(n.flipArm=!0),n.isPlayer&&n.flipArm&&t.brake)n.flip+=i.flip*e;else{let y=Math.round(n.flip/xn)*xn,_=y-n.flip;_!==0&&Math.abs(_)<.95&&(n.flip+=Math.sign(_)*Math.min(Math.abs(_),e*4.5))}if(n.y<=D){if(D-m>.45&&n.y<D-.3&&n.inv<=0){Jn(n,r.type==="salto"?"\xA1No llegaste! M\xE1s velocidad para el salto":"\xA1Pum!"),n.s=x-.5,n.y=de.ground(n.s,n.u),n.v=0;return}let y=St((de.ground(S+.3,n.u)-de.ground(S-.3,n.u))/.6,-1,1);qx(n,D,y)}}else{let v=D-m;if(v>Math.max(.28,T*.9)){if(n.v>4&&n.inv<=0){Jn(n,r.type==="salto"?"\xA1No llegaste! M\xE1s velocidad para el salto":"\xA1Pum!"),n.s=x-.5,n.y=de.ground(n.s,n.u),n.v=0;return}n.v=0,n.s=x-.3,n.y=de.ground(n.s,n.u);return}let y=v/Math.max(e,1e-4);y<n.vy-gi*e*1.15&&n.v>3?(n.air=!0,n.airT=0,n.y=m+n.vy*e,n.s=S,n.flipArm=!t.brake,!n.isPlayer&&r.type==="salto"&&Math.random()<n.skill*.45&&(n.aiSpin=1),t.jump&&(n.vy+=1.4,n.isPlayer&&Dt("\xA1Impulso!",.8)),n.isPlayer&&ze.sfx.jump()):(n.vy=y,n.y=D,n.s=S,t.jumpPressed&&!n.wall&&(n.air=!0,n.airT=0,n.flipArm=!t.brake,n.vy=y+i.hop,n.isPlayer&&ze.sfx.jump()))}if(r.type==="escalera"&&!n.air){let v=11.5+i.grip*1.6;if(n.v>v?(n.bal-=(n.v-v)*.07*e*(n.isPlayer?1:.5),n.isPlayer&&n.bal<.45&&ki<=0&&Dt("\xA1Frena en la escalera o te vai al suelo!",1.2)):n.bal=Math.min(1,n.bal+.25*e),n.bal<=0){Jn(n,"Perdiste el equilibrio en la escalera");return}n.stepAcc+=T,n.stepAcc>.34&&(n.stepAcc=0,n.isPlayer&&Er<=0&&(ze.sfx.clack(),Er=.05))}else n.bal=Math.min(1,n.bal+.4*e);let L=de.obstacles;for(;n.obsIdx<L.length&&L[n.obsIdx].s<n.s-3;)n.obsIdx++;let U=n.y-de.ground(n.s,n.u);for(let v=n.obsIdx;v<L.length&&L[v].s<n.s+3;v++){let y=L[v];if(y.fly||Math.abs(y.s-n.s)>y.hl+.45||Math.abs(y.u-n.u)>y.hw+.32||U>y.h-.05||n.inv>0)continue;if(y.soft){y.fly={vx:(n.u>y.u?-1:1)*2,vy:4,vz:n.v*.6,t:0,rot:0},n.v*=.93,n.isPlayer&&(ze.sfx.cone(),Dt("\xA1Cono volando!",.8));continue}let _={caja:"\xA1Te comiste un caj\xF3n!",barril:"\xA1Barril en la cara!",perro:"\xA1El perro! Te esquiv\xF3 a medias"};y.kind==="perro"&&n.isPlayer&&ze.sfx.bark(),Jn(n,_[y.kind]);return}let O=de.cables;for(let v of O){if(Math.abs(v.s-n.s)>.35)continue;if(U+(n.veh==="carreton"?1.15:1.8)>v.hc&&n.inv<=0&&n.lastCable!==v){if(n.lastCable=v,v.kind==="cable"){n.isPlayer&&ze.sfx.cable(),Jn(n,"\xA1Los cables no se tocan, cabro!");return}n.v*=.85,n.isPlayer&&Dt("\xA1Te llevaste la ropa tendida de la vecina!",1.6)}}r.type==="taller"&&r.tallerS&&n.s>r.tallerS&&!n.tallerDone.has(r.idx)&&(n.tallerDone.add(r.idx),n.dmg>.001?(n.dmg*=.5,n.stats=vr(n.veh,n.ups,n.dmg),n.isPlayer&&(Dt(r.place.split("\xB7")[0].trim()+": te arreglaron a la r\xE1pida (\u221250% da\xF1o)",2.4),ze.sfx.buy())):n.isPlayer&&Dt(r.place.split("\xB7")[0].trim()+": \xA1pasa no m\xE1s, vai impeque!",1.6)),n.s>=de.finishS&&(n.finished=!0,n.time=cn-(n.s-de.finishS)/Math.max(n.v,1))}function nd(n){let e={steer:0,brake:!1,jump:!1,jumpPressed:!1,trick:!1};if(n.down>0||n.finished)return e;let t=de.secAt(n.s),i=de.hwAt(n.s);n.laneT-=1/60,n.laneT<=0&&(n.laneT=2+Math.random()*3,n.lane=(Math.random()*2-1)*.45);let s=n.lane*i,r=de.secAt(n.s+12);r.type==="atajo"&&n.skill>=.6&&(s=r.side*r.hw*.55),t.type==="atajo"&&t.dividerA&&n.s>t.dividerA-6&&n.s<t.dividerB&&(s=(Math.sign(n.u)||1)*Math.max(Math.abs(s),t.hw*.5));let a=de.obstacles;for(let l=n.obsIdx;l<a.length&&a[l].s<n.s+30;l++){let c=a[l];if(c.s<n.s-.5||c.fly)continue;let h=de.hwAt(c.s);if(Math.abs(c.u-s)<c.hw+1||Math.abs(c.u-n.u)<c.hw+.7&&c.s-n.s<8){let f=c.u-(c.hw+1.15),p=c.u+(c.hw+1.15),u=f>-h+.5,g=p<h-.5;s=u&&g?Math.abs(f-n.u)<Math.abs(p-n.u)?f:p:u?f:p;break}}t.type==="atajo"&&t.dividerA&&n.s>t.dividerA-3&&n.s<t.dividerB&&(s=Math.sign(n.u||1)*Math.max(.8,Math.abs(s))),s=St(s,-i+.6,i-.6),e.steer=St((s-n.u)*1.8,-1,1),(Math.abs(e.steer)<.08||n.air)&&(e.steer=0),n.air&&n.aiSpin&&(e.steer=Math.abs(n.spin)<xn-.45?1:0);let o=99;for(let l=0;l<34;l+=2){let c=n.s+l,h=Math.abs(de.K[de.idx(c)]),f=de.secAt(c),p=n.stats.grip*gi*.55*(f.type==="peralte"?3.2:1);h>.002&&(o=Math.min(o,Math.sqrt(p/h)+l*.25)),f.type==="escalera"&&l<14&&(o=Math.min(o,11.5+n.stats.grip*1.6-.6+l*.2))}return n.v>o+.4&&(e.brake=!0),(t.type==="salto"||n.air)&&(e.brake=!1),t.type==="salto"&&n.s-t.s0<9&&n.v>19.5&&(e.brake=!0),e}var id={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"brake",ArrowDown:"brake",KeyS:"brake",ArrowUp:"jump",KeyW:"jump",KeyZ:"jump",KeyJ:"jump",KeyX:"trick",KeyK:"trick"};window.addEventListener("keydown",n=>{ze.init();let e=id[n.code];e&&(Oe==="race"||Oe==="countdown")&&(n.preventDefault(),e==="jump"&&!vt.jump&&(vt.jumpPressed=!0),vt[e]=!0),(n.code==="KeyP"||n.code==="Escape")&&(Oe==="race"||Oe==="countdown"?ja():Oe==="paused"&&dd()),n.code==="KeyC"&&(Oe==="race"||Oe==="countdown")&&Ka(),n.code==="KeyM"&&fd()});window.addEventListener("keyup",n=>{let e=id[n.code];e&&(vt[e]=!1)});window.addEventListener("blur",()=>{for(let n of["left","right","brake","jump","trick"])vt[n]=!1;(Oe==="race"||Oe==="countdown")&&ja()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Oe==="race"||Oe==="countdown")&&ja()});vi("#touch .tbtn").forEach(n=>{let e=n.dataset.k,t=s=>{s.preventDefault(),ze.init(),e==="jump"&&!vt.jump&&(vt.jumpPressed=!0),vt[e]=!0,n.classList.add("on");try{n.setPointerCapture(s.pointerId)}catch{}},i=s=>{s.preventDefault(),vt[e]=!1,n.classList.remove("on")};n.addEventListener("pointerdown",t),n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("lostpointercapture",i),n.addEventListener("contextmenu",s=>s.preventDefault())});var _n=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,yt={ok:!1,raw:0,zero:0,last:0,active:!1,warned:!1};le.control||(le.control=_n?"tilt":"buttons");function Yx(n){if(n.beta==null)return;let e=screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:window.orientation||0;yt.raw=e===90?n.beta:e===270||e===-90?-n.beta:n.gamma,yt.ok=!0,yt.last=performance.now()}async function Lc(){let n=!0;try{typeof DeviceOrientationEvent!="undefined"&&typeof DeviceOrientationEvent.requestPermission=="function"&&await DeviceOrientationEvent.requestPermission()==="denied"&&(n=!1)}catch{}return yt.listening||(window.addEventListener("deviceorientation",Yx),yt.listening=!0),n}function $x(){let n=(yt.raw-yt.zero)*(le.tiltInv?-1:1);return Math.abs(n)<2?0:(n-=Math.sign(n)*2,St(n/16,-1,1))}var $a=()=>le.control==="tilt"&&_n&&yt.active;function Zx(){if(_n){try{let n=document.documentElement,e=n.requestFullscreen?n.requestFullscreen({navigationUI:"hide"}):null,t=()=>{try{let i=screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape");i&&i.catch&&i.catch(()=>{})}catch{}};e&&e.then?e.then(t).catch(()=>{}):t()}catch{}le.control==="tilt"&&Lc().then(n=>{yt.active=n})}}function sd(){xe("#rotate").classList.toggle("hidden",!(_n&&(Oe==="race"||Oe==="countdown")&&window.innerHeight>window.innerWidth))}window.addEventListener("resize",sd);{let n=xe("#padL"),e=xe("#padR"),t=null,i=(a,o)=>{a.preventDefault(),ze.init(),o==="jump"?(vt.jump||(vt.jumpPressed=!0),vt.jump=!0,t=setTimeout(()=>{vt.trick=!0},220)):vt.brake=!0,a.currentTarget.classList.add("on")},s=(a,o)=>{a.preventDefault(),o==="jump"?(vt.jump=!1,vt.trick=!1,clearTimeout(t)):vt.brake=!1,a.currentTarget.classList.remove("on")};for(let[a,o]of[[n,"brake"],[e,"jump"]])a.addEventListener("pointerdown",l=>i(l,o)),a.addEventListener("pointerup",l=>s(l,o)),a.addEventListener("pointercancel",l=>s(l,o)),a.addEventListener("pointerleave",l=>s(l,o));n.addEventListener("pointerdown",a=>{kn.on=!0,kn.x0=a.clientX,kn.v=0}),n.addEventListener("pointermove",a=>{if(!kn.on)return;let o=a.clientX-kn.x0;kn.v=Math.abs(o)<8?0:St((o-Math.sign(o)*8)/70,-1,1)});let r=()=>{kn.on=!1,kn.v=0};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r),n.addEventListener("pointerleave",r)}var zi={x:0,seen:!1,inside:!1};le.mouseBar==null&&(le.mouseBar=!0);window.addEventListener("mousemove",n=>{Oe!=="race"&&Oe!=="countdown"||(zi.x=n.clientX/Math.max(1,window.innerWidth)*2-1,zi.seen=!0,zi.inside=!0)});document.addEventListener("mouseleave",()=>{zi.inside=!1});var rd=()=>!_n&&le.mouseBar&&zi.seen&&zi.inside;function Jx(){let n=zi.x;return Math.abs(n)<.06?0:(n-=Math.sign(n)*.06,St(n/.55,-1,1))}var kn={on:!1,x0:0,v:0};function jx(){if(Ic)return nd(be);let n=(vt.right?1:0)-(vt.left?1:0);$a()&&yt.ok&&n===0&&(n=$x());let e=null;return rd()?e=Jx():$a()&&kn.on?e=kn.v:$a()&&(e=n*.6),{steer:n,bar:e,brake:vt.brake,jump:vt.jump,jumpPressed:vt.jumpPressed,trick:vt.trick}}function Dt(n,e=1.5,t=""){let i=xe("#hMsg");i.textContent=n,i.className="show "+t,ki=e}function Za(n,e=1,t=""){let i=xe("#hBig");i.textContent=n,i.className="show "+t,qa=e}function Bu(n){if(n-Fu<66)return;Fu=n;let e=be;xe("#hPos").innerHTML=jn?"\u23F1":mi(e.place)+"<small>/"+bt.length+"</small>",xe("#hTime").textContent=yi(cn),xe("#hSpeed").innerHTML=Math.round(e.v*3.6)+"<small> km/h</small>",xe("#hNuts").textContent=e.nuts+e.trickNuts,xe("#hScore").textContent=e.score;let t=xe("#barInd"),i=rd()||$a()&&kn.on;t.classList.toggle("hidden",!i),i&&(t.firstElementChild.style.left=50+St(Ze.bar||0,-1,1)*46+"%");let s=xe("#hTrick");if(e.air&&e.down<=0){let o=td(e,!0),l=Math.abs(e.spin)>.6||e.flip>.6||e.grab;o.parts.length||l?(s.innerHTML=(o.parts.length?o.parts.join(" + "):"\u2026")+(e.combo&&cn-e.combo.t<3.5&&e.combo.mult>1?"<small>combo x"+e.combo.mult+"</small>":""),s.className="show"):s.className=""}else s.className="";if(jn){let o="Contrarreloj \xB7 "+(on?"r\xE9cord "+yi(on.t):"primera vez: marca tu tiempo");if(on&&pn>0&&on.splits[pn]!=null&&as[pn]!=null){let l=as[pn]-on.splits[pn];o+=" \xB7 parcial "+(l<=0?"\u2212":"+")+Math.abs(l).toFixed(2)+" s"}xe("#hCup").classList.remove("hidden"),xe("#hCup").textContent=o,xe("#hCup").classList.toggle("ahead",!!(on&&as[pn]!=null&&on.splits[pn]!=null&&as[pn]<=on.splits[pn]))}else Fe?(xe("#hCup").classList.remove("hidden"),xe("#hCup").textContent="Copa "+Fe.diffName+" \xB7 bajada "+(Fe.idx+1)+"/3 \xB7 llevas "+(Fe.table.T\u00FA||0)+" pts"):xe("#hCup").classList.add("hidden");xe("#bHeat").style.width=St(e.heat,0,1)*100+"%",xe("#bHeat").classList.toggle("hot",e.heat>1),xe("#bDmg").style.width=St(e.dmg/.4,0,1)*100+"%";let r=de.secAt(e.s);xe("#balWrap").classList.toggle("hidden",!(r.type==="escalera"&&e.bal<.98)),xe("#bBal").style.width=St(e.bal,0,1)*100+"%";let a=xe("#hProg");a.children.length||bt.forEach(o=>{let l=document.createElement("i");l.style.background=o.col,o.isPlayer&&(l.className="me"),a.appendChild(l)}),bt.forEach((o,l)=>{a.children[l].style.left=St(o.s/de.finishS,0,1)*100+"%"})}var H_=performance.now(),Zn=new z,Kx=new z;function ad(n,e){return de.frame(n.s,Hn),e.set(Hn.x+Hn.rx*n.u,n.y,Hn.z+Hn.rz*n.u),Hn}function ku(n){let e=be,t=e.stats,i=ad(e,Zn),s=fi[e.veh],r=(de.ground(e.s+7,e.u)-de.ground(e.s,e.u))/7,a=e.air?St(Math.atan(e.vy/Math.max(e.v,4))*.5,-.5,.3)-.08:Math.atan(r)*.85-.07;Ze.pitch=_i(Ze.pitch,a,Math.min(1,n*5));let o=e.uv/Math.max(e.stats.steer,1),l=-(e.lean||0)*.9+(e.wall?-e.wall*.45:0),c=de.secAt(e.s);Ze.roll=_i(Ze.roll,l,Math.min(1,n*8));let h=Math.atan2(e.uv+e.slide,Math.max(e.v,2))*.6+e.spin,f=t.vib*St(e.v/20,0,1)*.5;e.air||(c.type==="escalera"?f+=1.1*St(e.v/10,.2,1.4):c.surf==="tierra"?f+=.45:c.surf==="adoquin"?f+=.3:c.type==="malla"&&(f+=.2)),Ze.shake=Math.max(0,Ze.shake-n*2.5);let p=(f*.012+Ze.shake*.05)*(e.air?.2:1),u=performance.now()/1e3,g=(Math.sin(u*61)+Math.sin(u*37))*p,x=(Math.sin(u*53)+Math.cos(u*29))*p,m=s.eye,d=0;e.down>0?Ze.crash=Math.min(1,Ze.crash+n*4):Ze.crash=Math.max(0,Ze.crash-n*2.5),m=_i(m,.35,Ze.crash),d=Ze.crash*1.25;let b=(Bt.userData.portrait?84:70)+St(e.v,0,26)*.45;Ze.fov=_i(Ze.fov,b,Math.min(1,n*3)),Bt.fov=Tr.fov=Ze.fov,Bt.updateProjectionMatrix(),Tr.updateProjectionMatrix();let T=i.th+h;if(le.view==="tp"){let S=Math.sin(i.th),D=-Math.cos(i.th),L=Kx.set(Zn.x-S*5.2,Zn.y+2.4,Zn.z-D*5.2);Ze.tpInit||(Ze.tpPos.copy(L),Ze.tpInit=!0),Ze.tpPos.lerp(L,Math.min(1,n*6));let U=de.ground(e.s-5,e.u)+1.2;Ze.tpPos.y<U&&(Ze.tpPos.y=U),Bt.position.copy(Ze.tpPos),Bt.lookAt(Zn.x+S*4,Zn.y+1,Zn.z+D*4),zn.visible=!1}else{Bt.position.set(Zn.x+Math.cos(i.th)*g,Zn.y+m+x,Zn.z+Math.sin(i.th)*g),Bt.rotation.set(Ze.pitch+(e.flip||0),-T,Ze.roll+d,"YXZ"),zn.visible=Ze.crash<.3;let S=zn.userData.steer;Ze.bar=_i(Ze.bar||0,e.barIn!=null?e.barIn:o,Math.min(1,n*12)),S.rotation.y=-St(Ze.bar,-1,1)*(e.veh==="carreton"?.35:.3),zn.position.set(g*.5,x*.6+(e.grab?.12:0),0),zn.rotation.z=e.grab?.25:0,zn.rotation.x=e.veh==="carreton"?.3:.06}}var zu=new ht,Hu=new fn,Vu=new z,Gu=new z,Wu=new rn;function od(n){let e=Zt.userData.nutMesh;e&&(de.nuts.forEach((t,i)=>{Wu.set(0,-t.th+n*3+i,0),Hu.setFromEuler(Wu),Vu.set(t.x,t.y+Math.sin(n*3+i)*.08,t.z);let s=t.taken?1e-4:1;Gu.set(s,s,s),zu.compose(Vu,Hu,Gu),e.setMatrixAt(i,zu)}),e.instanceMatrix.needsUpdate=!0)}function Qx(){let n=be;if(n.down>0)return;let e=n.y+.9;for(let t of de.nuts)t.taken||Math.abs(t.s-n.s)>.9||Math.abs(t.u-n.u)<.75&&Math.abs(t.y-e)<1.1&&(t.taken=!0,n.nuts+=1,ze.sfx.nut())}var Cc=performance.now();var Ga=0,Ac=0,ld=60;function cd(n){requestAnimationFrame(cd);let e=Math.max(1,n-Cc);Wa=_i(Wa,1e3/e,.05);let t=Math.min(.05,e/1e3);Cc=n,Ga+=t,Ac++,Ga>.5&&(ld=Ac/Ga,Ga=0,Ac=0);let i=t*ju;if(Oe==="race"&&(Sr=Wa<40?Sr+t:Math.max(0,Sr-t),Sr>2.5&&Xs>.7&&(Xs=Math.max(.7,Xs-.25),mn.setPixelRatio(Xs),Pc(),Sr=0)),Zt&&(Zt.userData.uTime.value=n/1e3),Ku){qu();return}if(Oe==="menu"||Oe==="paused"&&!be)i_(t);else if(Oe==="countdown"){let s=Math.ceil(qs);qs-=i;let r=Math.ceil(qs);r!==s&&r>0&&(Za(String(r),.9,"count"),ze.sfx.beep(!1)),qs<=0&&(yt.ok&&(yt.zero=yt.raw),Oe="race",Za("\xA1BAJA, PO!",1.2,"go"),ze.sfx.beep(!0),bt.forEach(a=>a.v=4.2+Math.random()*.4),ze.music("race"));for(let a of bt)a.y=de.ground(a.s,a.u)}else if(Oe==="race"||Oe==="finishing"){let s=Math.max(1,Math.ceil(i/.008333333333333333)),r=i/s;for(let p=0;p<s;p++){cn+=r;let u=jx();Ou(be,r,u),vt.jumpPressed=!1;for(let g=1;g<bt.length;g++){let x=bt[g],m=x.s-be.s;x.rubber=m>45?.95:m<-45?1.05:1,Ou(x,r,nd(x))}for(let g=0;g<bt.length;g++)for(let x=g+1;x<bt.length;x++){let m=bt[g],d=bt[x];if(!(m.down||d.down||m.finished||d.finished)&&Math.abs(m.s-d.s)<1.1&&Math.abs(m.u-d.u)<.6&&Math.abs(m.y-d.y)<1){let b=m.s<d.s?m:d;b.v*=.996;let T=Math.sign(m.u-d.u)||1;m.u+=T*.015,d.u-=T*.015,(m.isPlayer||d.isPlayer)&&Er<=0&&(ze.sfx.clack(),Er=.2,Ze.shake=Math.max(Ze.shake,.15))}}}Er-=t,bt.forEach(p=>e_(p,i)),[...bt].sort((p,u)=>p.finished&&u.finished?p.time-u.time:p.finished?-1:u.finished?1:u.s-p.s).forEach((p,u)=>p.place=u+1),Qx();let o=n/1e3;for(let p=Math.max(0,be.obsIdx-2);p<de.obstacles.length&&de.obstacles[p].s<be.s+120;p++){let u=de.obstacles[p];if(u.fly){let g=u.fly;g.t+=t,g.t<2.5&&(u.mesh.position.x+=g.vx*t*Math.cos(de.TH[de.idx(u.s)]),u.mesh.position.y+=g.vy*t,g.vy-=gi*t,u.mesh.rotation.x+=t*8,u.mesh.position.z+=g.vx*t*Math.sin(de.TH[de.idx(u.s)]),u.mesh.position.y<de.ground(u.s,u.u)-2&&(u.mesh.visible=!1))}else u.kind==="perro"&&za(de,u,o)}od(o);let l=de.secAt(be.s);l.type==="salto"&&be.s-l.s0<8&&be.v>20&&!be.air&&ki<=0&&Dt("\xA1Vas muy r\xE1pido para el salto, frena un poco!",1.2),l!==Rc&&(Rc=l,l.place&&Dt(l.place,2.4,"place"),l.type==="muro"&&setTimeout(()=>Oe==="race"&&Dt("P\xE9gate al muro pintado y salta: \xA1wallride!",2.2),1400),l.type==="atajo"&&setTimeout(()=>Oe==="race"&&Dt((l.side>0?"Por la derecha":"Por la izquierda")+": atajo con m\xE1s cajones",2),1500)),Ya-=t;let c=["calle","salto","meta","atajo","peralte","taller"].includes(l.type);c&&Ya<=0&&ki<=0&&(Ya=5+Math.random()*5,Dt("\xAB"+Mc[Math.floor(Math.random()*Mc.length)]+"\xBB",1.4,"shout"),Math.random()<.5&&ze.sfx.cheer()),ze.updateRide(be.down>0?0:be.v,l.type==="malla"?"metal":l.type==="escalera"?"adoquin":l.type==="peralte"||l.type==="rampa"||l.type==="salto"&&!be.air&&de.offset(be.s,be.u,l)>.05?"madera":l.surf,!be.air&&!be.wall,n_()&&be.v>1,c?1:.15,l.type==="tunel");let h=Zt.userData.lights,f=l.type==="tunel"?Math.min(1,(be.s-l.s0)/4,(l.s1-be.s)/4):0;h.hemi.intensity=h.hemiBase*(1-.6*f),h.sun.intensity=h.sunBase*(1-.8*f),be.finished&&Oe==="race"&&(Oe="finishing",Xa=2.2,Za(be.place===1?"\xA1GANASTE, PO!":"\xA1LLEGASTE! "+mi(be.place),2,"go"),ze.sfx.cheer()),Oe==="finishing"&&(Xa-=t,Xa<=0&&a_()),jn&&t_(),Xu(t),ku(t),Bu(n)}ki>0&&(ki-=t,ki<=0&&(xe("#hMsg").className="")),qa>0&&(qa-=t,qa<=0&&(xe("#hBig").className="")),Oe==="countdown"&&(Xu(t),ku(t),Bu(n)),qu()}function e_(n,e){var c;if(n.down>0){n.lean=_i(n.lean||0,0,Math.min(1,e*4));return}let t=de.K[de.idx(n.s)],i=Math.atan2(n.uv+n.slide,Math.max(n.v,2)),s=(i-((c=n.prevYaw)!=null?c:i))/Math.max(e,.001);n.prevYaw=i,n.dyawS=_i(n.dyawS||0,s,Math.min(1,e*8));let r=n.v*n.v*t+n.v*n.dyawS,a=de.secAt(n.s).type==="peralte",o=n.veh==="carreton"?a?.8:.45:.9,l=Math.atan(r/gi)+(n.steerIn||0)*(n.isPlayer?.28:.12);n.air&&(l*=.35),n.lean=_i(n.lean||0,St(l,-o,o),Math.min(1,e*5))}function t_(){let n=be;if(!n.finished){for(;Ar<=cn;)Ja.push(+n.s.toFixed(2),+n.u.toFixed(2),+n.y.toFixed(2)),Ar+=.1;let e=de.SEC[de.idx(n.s)];if(e>pn){for(let t=pn+1;t<=e;t++)as[t]=+cn.toFixed(2);pn=e}}if(on&&An){let e=on.path,t=e.length/3,i=Math.min(cn/.1,t-1.001),s=Math.max(0,Math.floor(i)),r=i-s,a=Math.min(t-1,s+1),o=e[s*3]+(e[a*3]-e[s*3])*r,l=e[s*3+1]+(e[a*3+1]-e[s*3+1])*r,c=e[s*3+2]+(e[a*3+2]-e[s*3+2])*r;de.frame(o,xi),An.position.set(xi.x+xi.rx*l,c,xi.z+xi.rz*l),An.rotation.set(0,-xi.th,0),An.visible=cn<on.t+3,An.userData.wheels&&An.userData.wheels.forEach(h=>h.rotation.x+=.3)}}function n_(){return Ic?!1:vt.brake}function Xu(n){for(let e of bt){if(!e.model)continue;let t=ad(e,e.model.position),i=-(e.lean||0);e.model.rotation.set(0,0,0),e.model.rotation.order="YXZ",e.model.rotation.y=-(t.th+Math.atan2(e.uv,Math.max(e.v,2))*.6+e.spin),e.model.rotation.z=e.down>0?1.4:i+(e.wall?-e.wall*.9:0),e.model.rotation.x=-Math.atan((de.ground(e.s+.6,e.u)-de.ground(e.s-.6,e.u))/1.2)*(e.air?.5:1)+(e.flip||0),e.model.userData.pose&&e.model.userData.pose(e,n),e.model.userData.wheels&&e.model.userData.wheels.forEach(s=>s.rotation.x+=e.v*n/.34),e.model.visible=!(e.isPlayer&&le.view!=="tp")}}function qu(){mn.info.autoReset=!1,mn.info.reset(),mn.clear(),Zt&&mn.render(Zt,Bt),(Oe==="race"||Oe==="countdown"||Oe==="finishing"||Oe==="paused"&&be)&&le.view!=="tp"&&zn&&(mn.clearDepth(),mn.render(wr,Tr))}function i_(n){if(!de)return;Va+=n;let e=Va*11%(de.finishS-20)+4;de.frame(e,Hn);let t=(Va*11+26)%(de.finishS-20)+4;de.frame(t,xi);let i=Math.sin(Va*.15)*6;Bt.position.set(Hn.x+Hn.rx*i,de.baseY(e)+6.5,Hn.z+Hn.rz*i),Bt.lookAt(xi.x,de.baseY(t)+1.5,xi.z),Bt.fov=Bt.userData.portrait?80:68,Bt.updateProjectionMatrix(),Zt.userData.uTime.value=performance.now()/1e3}function Rn(n){vi(".screen").forEach(i=>i.classList.remove("active")),n&&xe("#scr-"+n).classList.add("active");let e=n===null;xe("#hud").classList.toggle("hidden",!e);let t=le.control==="tilt"&&_n;xe("#touch").classList.toggle("hidden",!(e&&_n&&!t)),xe("#tiltPad").classList.toggle("hidden",!(e&&t)),sd(),xe("#btnPause").classList.toggle("hidden",!e),xe("#btnCam").classList.toggle("hidden",!e),document.body.classList.toggle("in-menu",!e&&n!=="pause"&&n!=="results")}var Yu="menu";function os(n){if(ze.init(),ze.sfx.click(),n==="back"&&(n=Yu),n==="menu"){Oe="menu",ze.music("menu"),Hi(),Rn("menu");return}if(n==="vehicles"){s_(),Rn("vehicles");return}if(n==="routes"){r_(),Rn("routes");return}if(n==="shop"){Yu=Oe==="results"?"routes":"menu",Oe==="results"&&(Oe="menu"),ud(),Rn("shop");return}Rn(n)}vi("[data-go]").forEach(n=>n.addEventListener("click",()=>os(n.dataset.go)));function Hi(){vi(".js-tuercas").forEach(t=>t.textContent=le.tuercas);let n=Object.values(le.best);xe(".js-record").textContent=n.length?"R\xE9cord: "+yi(Math.min(...n)):"R\xE9cord: \u2014";let e=xe("#seasonList");e.innerHTML="",vc.forEach(t=>{let i=document.createElement("div");i.className="season"+(t.available?" current":" locked"),i.innerHTML=`<img src="${t.art}" alt=""><div class="s-body"><b>T${t.n} \xB7 ${t.name}</b><small>${t.blurb}</small></div><span class="stamp">${t.available?"Temporada actual":"Pr\xF3ximamente"}</span>`,e.appendChild(i)}),xe("#btnSound").textContent="Sonido: "+(le.sound?"s\xED":"no"),xe("#btnControl").classList.toggle("hidden",!_n),xe("#btnControl").textContent="Control: "+(le.control==="tilt"?"inclinar el celular":"botones"),xe("#btnInv").classList.toggle("hidden",!(_n&&le.control==="tilt")),xe("#btnInv").textContent="Inclinaci\xF3n: "+(le.tiltInv?"invertida":"normal"),xe("#btnView").textContent="Vista: "+(le.view==="tp"?"tercera persona":"primera persona"),xe("#btnMouse").classList.toggle("hidden",_n),xe("#btnMouse").textContent="Manubrio con mouse: "+(le.mouseBar?"s\xED":"no")}function s_(){let n=xe("#vehList");n.innerHTML="",vc.find(t=>t.id===le.city).vehicles.forEach(t=>{let i=fi[t],s=document.createElement("div");s.className="card veh"+(i.locked?" locked":"")+(le.veh===t?" sel":"");let r={bici:"\u{1F6B5}",carreton:"\u{1F6F7}",patines:"\u26F8\uFE0F",tabla:"\u{1F6F9}"}[t];s.innerHTML=`<div class="veh-icon">${r}</div><div class="c-body"><h3>${i.name}</h3><p>${i.desc}</p>${i.locked?'<span class="stamp2">Pr\xF3ximamente</span>':`<button class="btn">${le.veh===t?"Elegido \u2713":"Elegir"}</button>`}</div>`,i.locked||s.querySelector("button").addEventListener("click",()=>{le.veh=t,vn(),ze.sfx.click(),os("routes")}),n.appendChild(s)})}function r_(){let n=xe("#routeList");n.innerHTML="",xe("#routeVeh").textContent=fi[le.veh].name,Fe&&Fe.done&&(Fe=null);let e=document.createElement("div");e.className="card cup-card";let t=le.cups||0;e.innerHTML=`<div class="c-body"><h3>\u{1F3C6} Copa del Cerro \xB7 3 bajadas</h3><p>Tres cerros distintos seguidos. Cada llegada da puntos (1\xBA 15, 2\xBA 12, 3\xBA 10\u2026) y gana quien suma m\xE1s. ${t?"Copas ganadas: "+t+".":""}</p>${Fe?`<button class="btn big js-cont">Seguir la copa ${Fe.diffName.toLowerCase()} (bajada ${Fe.idx+1}/3)</button>`:""}<div class="diffs">${En.map(a=>`<button class="btn ${Fe?"":"big"}" data-d="${a.id}">Copa ${a.name}</button>`).join("")}</div></div>`,e.querySelectorAll("[data-d]").forEach(a=>a.addEventListener("click",()=>hd(a.dataset.d))),Fe&&e.querySelector(".js-cont").addEventListener("click",()=>gn(Fe.seeds[Fe.idx],Fe.diff)),n.appendChild(e);let i=le.ghosts||{},s=Object.entries(i).filter(([a])=>a.endsWith(":"+le.veh)).sort((a,o)=>o[1].at-a[1].at).slice(0,4),r=document.createElement("div");if(r.className="card cup-card",r.innerHTML=`<div class="c-body"><h3>\u23F1 Contrarreloj \xB7 solo</h3><p>Bajas sin rivales contra tu fantasma: tu mejor bajada en esa misma pista. Arriba ves si vas adelante o atr\xE1s en cada tramo.</p>
    ${s.length?'<div class="tt-list">'+s.map(([a,o])=>`<button class="btn" data-k="${a}">Mejorar: ${o.name} (${o.diffName.toLowerCase()}) \xB7 ${yi(o.t)}</button>`).join("")+"</div>":""}
    <div class="diffs">${En.map(a=>`<button class="btn" data-n="${a.id}">Nueva ${a.name.toLowerCase()}</button>`).join("")}</div></div>`,r.querySelectorAll("[data-k]").forEach(a=>a.addEventListener("click",()=>{let[o,l]=a.dataset.k.split(":");gn(+o,l,{solo:!0})})),r.querySelectorAll("[data-n]").forEach(a=>a.addEventListener("click",()=>gn($s(),a.dataset.n,{solo:!0}))),n.appendChild(r),En.forEach(a=>{let o=le.best[a.id+":"+le.veh],l=document.createElement("div");l.className="card",l.innerHTML=`<div class="c-body"><h3>Bajada suelta ${a.name.toLowerCase()}</h3><p>${a.desc} Cada vez sale un cerro distinto.</p><div class="meta"><span>Dificultad: ${"\u25CF".repeat(En.indexOf(a)+1)}${"\u25CB".repeat(2-En.indexOf(a))}</span><span>R\xE9cord: ${o?yi(o):"\u2014"}</span></div><button class="btn">Nueva bajada al azar</button></div>`,l.querySelector("button").addEventListener("click",()=>{Fe=null,gn($s(),a.id)}),n.appendChild(l)}),le.lastSeed){let a=En.find(l=>l.id===le.lastDiff)||En[1],o=document.createElement("div");o.className="card",o.innerHTML=`<div class="c-body"><h3>Repetir la \xFAltima</h3><p>La misma bajada ${a.name.toLowerCase()} de antes (c\xF3digo ${String(le.lastSeed%1e5).padStart(5,"0")}), para mejorar tu tiempo.</p><button class="btn">Repetir</button></div>`,o.querySelector("button").addEventListener("click",()=>{Fe=null,gn(le.lastSeed,le.lastDiff)}),n.appendChild(o)}}function hd(n){let e=En.find(i=>i.id===n)||En[1],t=$s();Fe={diff:e.id,diffName:e.name,seeds:wu(t),starts:Tu(t),idx:0,table:{},style:{},places:[]},gn(Fe.seeds[0],e.id)}function ud(){let n=le.veh,e=fi[n],t=le.up[n];xe("#shopVeh").textContent=e.name,vi(".js-tuercas").forEach(r=>r.textContent=le.tuercas);let i=xe("#statBars");i.innerHTML="",Mu(n,t).forEach(([r,a])=>{let o=document.createElement("div");o.className="stat",o.innerHTML=`<span>${r}</span><b><i style="width:${St(a,.05,1)*100}%"></i></b>`,i.appendChild(o)});let s=xe("#partList");s.innerHTML="",_u.forEach(r=>{let a=t[r.id],o=a>=yc,l=o?0:yu(r,a),c=document.createElement("div");c.className="part",c.innerHTML=`<img src="assets/pieza-${r.id}.svg" alt=""><div class="p-body"><b>${e.parts[r.id]}</b><small>${r.desc}</small><span class="lvl">${"\u25A0".repeat(a)}${"\u25A1".repeat(yc-a)} ${vu[a]}</span></div><button class="btn small" ${o||le.tuercas<l?"disabled":""}>${o?"Al m\xE1ximo":l+" tuercas"}</button>`,c.querySelector("button").addEventListener("click",()=>{o||le.tuercas<l||(le.tuercas-=l,t[r.id]++,vn(),ze.sfx.buy(),ud())}),s.appendChild(c)})}function gn(n,e,t={}){zi.seen=!1,jn=!!t.solo,jn&&(Fe=null),ze.init(),xe("#loading").classList.remove("hidden"),le.lastSeed=n,le.lastDiff=e||"brava",vn(),Zx(),setTimeout(()=>{Gx(Ec(n,e,Fe&&Fe.seeds.includes(n)?{start:Fe.starts[Fe.seeds.indexOf(n)]}:{})),xe("#hProg").innerHTML="",xe("#loading").classList.add("hidden"),Rn(null),Oe="countdown",ze.music("race"),setTimeout(()=>{yt.zero=yt.ok?yt.raw:0},600),setTimeout(()=>{le.control==="tilt"&&_n&&!yt.ok&&Oe!=="menu"&&(le.control="buttons",vn(),Rn(null),Dt("Tu navegador no entrega la inclinaci\xF3n: usa los botones",3))},2500),Dt(de.secs[0].place,2.5,"place")},30)}function ja(){Oe!=="race"&&Oe!=="countdown"||(Ju=Oe,Oe="paused",xe("#btnRestart").classList.toggle("hidden",!!Fe),ze.silenceRide(),Rn("pause"),xe("#hud").classList.remove("hidden"))}function dd(){Oe==="paused"&&(Oe=Ju,Rn(null),Cc=performance.now(),yt.ok&&(yt.zero=yt.raw))}xe("#btnPause").addEventListener("click",n=>{n.preventDefault(),ja()});xe("#btnResume").addEventListener("click",dd);xe("#btnRestart").addEventListener("click",()=>gn(ln.seed,ln.diff,{solo:jn}));xe("#btnQuit").addEventListener("click",()=>{ze.silenceRide(),Fe=null,os("menu")});function fd(){le.sound=!le.sound,ze.setMuted(!le.sound),vn(),Hi()}xe("#btnSound").addEventListener("click",fd);function Ka(){le.view=le.view==="tp"?"fp":"tp",vn(),Hi(),be&&!be.model&&(be.model=Ha(be.veh,be.col,"#d9a21b",32),Zt.add(be.model)),Ze.tpInit=!1}xe("#btnView").addEventListener("click",Ka);xe("#btnControl").addEventListener("click",()=>{le.control=le.control==="tilt"?"buttons":"tilt",vn(),le.control==="tilt"&&Lc().then(n=>{yt.active=n}),Hi()});xe("#btnMouse").addEventListener("click",()=>{le.mouseBar=!le.mouseBar,vn(),Hi()});xe("#btnInv").addEventListener("click",()=>{le.tiltInv=!le.tiltInv,vn(),Hi()});xe("#btnCenter").addEventListener("click",()=>{yt.zero=yt.raw,Dt("Centrado",.8)});xe("#btnCam").addEventListener("click",n=>{n.preventDefault(),Ka()});function a_(){if(jn)return o_();Oe="results",ze.silenceRide(),ze.music("menu");let n=be;bt.forEach(d=>{d.finished||(d.time=cn+(de.finishS-d.s)/Math.max(d.v,8))});let e=[...bt].sort((d,b)=>d.time-b.time);e.forEach((d,b)=>d.place=b+1);let t=[120,90,70,50,35,25][n.place-1],i=t+n.nuts+n.trickNuts;le.races++;let s=ln.diff+":"+n.veh,r=le.best[s],a=!r||n.time<r;a&&(le.best[s]=n.time);let o=ln,l="",c=!1,h=0,f=0;if(Fe){e.forEach(b=>{Fe.table[b.name]=(Fe.table[b.name]||0)+wc[b.place-1],Fe.style[b.name]=(Fe.style[b.name]||0)+(b.score||0)}),Fe.places.push(n.place);let d=bt.map(b=>({name:b.name,col:b.col,me:b.isPlayer,pts:Fe.table[b.name],sty:Fe.style[b.name],got:wc[b.place-1]})).sort((b,T)=>T.pts-b.pts||T.sty-b.sty);h=d.findIndex(b=>b.me)+1,c=Fe.idx>=2,c&&(f=[300,180,110,60,30,20][h-1],i+=f,h===1&&(le.cups=(le.cups||0)+1)),l=`<h3 class="cup-h">${c?"Copa "+Fe.diffName+": final":"Copa "+Fe.diffName+" \xB7 despu\xE9s de la bajada "+(Fe.idx+1)+"/3"}</h3>
      <div class="cup-steps">${[0,1,2].map(b=>`<span class="${b<Fe.places.length?"done":b===Fe.idx+1?"now":""}">${b<Fe.places.length?mi(Fe.places[b]):"Bajada "+(b+1)}</span>`).join("")}</div>
      <table class="res-table cup-table"><tr><th></th><th>Corredor</th><th>Esta</th><th>Total</th></tr>${d.map((b,T)=>`<tr class="${b.me?"me":""}"><td>${mi(T+1)}</td><td><i style="background:${b.col}"></i>${b.name}</td><td>+${b.got}</td><td>${b.pts} pts</td></tr>`).join("")}</table>`}le.tuercas+=i,vn();let p=c?h:n.place,u=p<=3?`<img class="trophy" src="assets/trofeo-${["oro","plata","bronce"][p-1]}.svg" alt="">`:"",g=c?h===1?"\xA1Ganaste la Copa del Cerro!":h<=3?"\xA1Podio en la copa: "+mi(h)+"!":"Copa terminada: "+mi(h):n.place===1?"\xA1Ganaste, po!":n.place<=3?"\xA1Al podio!":"Llegaste abajo",x=Fe&&!c?`<button class="btn big" id="rNext">Siguiente bajada (${Fe.idx+2}/3)</button><button class="btn" id="rShop">Taller del barrio</button><button class="btn" id="rRoutes">Dejar la copa</button>`:c?`<button class="btn big" id="rCup">Otra copa ${Fe.diffName.toLowerCase()}</button><button class="btn" id="rShop">Taller del barrio</button><button class="btn" id="rRoutes">Men\xFA de bajadas</button>`:'<button class="btn big" id="rAgain">Otra bajada nueva</button><button class="btn" id="rRepeat">Repetir esta</button><button class="btn" id="rShop">Taller del barrio</button><button class="btn" id="rRoutes">Men\xFA de bajadas</button>';xe("#resultsBody").innerHTML=`
    <h2>${g}</h2>
    ${u}
    <p class="lead">${o.name} \xB7 Bajada ${o.diffName.toLowerCase()} \xB7 c\xF3digo ${o.code} \xB7 ${fi[n.veh].name}</p>
    <div class="res-time">${mi(n.place)} lugar \xB7 ${yi(n.time)} ${a?'<span class="rec">\xA1R\xE9cord!</span>':""}</div>
    <div class="res-style">Piruetas: <b>${n.score} pts</b>${n.tricks.length?" \xB7 "+n.tricks.length+" trucos":""}${n.tricks.length?" \xB7 el mejor: "+l_(n):""}</div>
    ${l||`<table class="res-table">${e.map(d=>`<tr class="${d.isPlayer?"me":""}"><td>${mi(d.place)}</td><td><i style="background:${d.col}"></i>${d.name}</td><td>${yi(d.time)}</td></tr>`).join("")}</table>`}
    <div class="res-nuts"><img src="assets/tuerca.svg" alt=""> +${i} tuercas <small>(${t} por llegar ${mi(n.place)}, ${n.nuts} recogidas, ${n.trickNuts} por piruetas${f?", "+f+" por la copa":""}${n.crashes?", "+n.crashes+" ca\xEDdas":""})</small></div>
    <div class="menu-buttons">${x}</div>`;let m=(d,b)=>{let T=xe("#"+d);T&&T.addEventListener("click",b)};m("rNext",()=>{Fe.idx++,gn(Fe.seeds[Fe.idx],Fe.diff)}),m("rCup",()=>hd(Fe.diff)),m("rAgain",()=>gn($s(),ln.diff)),m("rRepeat",()=>gn(ln.seed,ln.diff)),m("rShop",()=>os("shop")),m("rRoutes",()=>{Fe=null,Oe="menu",os("routes")}),c&&(Fe.done=!0),Rn("results"),xe("#hud").classList.remove("hidden")}function o_(){Oe="results",ze.silenceRide(),ze.music("menu");let n=be,e=Qu(),t=on,i=ln,s=!t||n.time<t.t,r=0;if(s){for(;Ar<=cn+.15;)Ja.push(+n.s.toFixed(2),+n.u.toFixed(2),+n.y.toFixed(2)),Ar+=.1;le.ghosts=le.ghosts||{},le.ghosts[e]={t:+n.time.toFixed(3),splits:as.slice(),path:Ja,at:Date.now(),name:i.name,diffName:i.diffName},Object.keys(le.ghosts).sort((c,h)=>le.ghosts[h].at-le.ghosts[c].at).slice(8).forEach(c=>delete le.ghosts[c]),t&&(r=40)}else le.ghosts[e].at=Date.now();let a=n.nuts+n.trickNuts+r;le.tuercas+=a,le.races++,vn();let o=t?n.time-t.t:0;xe("#resultsBody").innerHTML=`
    <h2>${t?s?"\xA1Nuevo r\xE9cord!":"Casi\u2026":"\xA1Primera marca!"}</h2>
    <p class="lead">${i.name} \xB7 Bajada ${i.diffName.toLowerCase()} \xB7 c\xF3digo ${i.code} \xB7 ${fi[n.veh].name} \xB7 contrarreloj</p>
    <div class="res-time">${yi(n.time)} ${t?`<span class="rec">${o<=0?"\u2212":"+"}${Math.abs(o).toFixed(2)} s</span>`:""}</div>
    <p>${t?s?"Le ganaste a tu fantasma. Ahora \xE9l corre con tu nueva marca.":"Tu r\xE9cord sigue en "+yi(t.t)+". Repite y busca d\xF3nde perdiste tiempo.":"Desde ahora tu fantasma baja contigo en esta pista."}${n.crashes?" Ca\xEDdas: "+n.crashes+".":""}</p>
    <div class="res-style">Piruetas: <b>${n.score} pts</b></div>
    <div class="res-nuts"><img src="assets/tuerca.svg" alt=""> +${a} tuercas <small>(${n.nuts} recogidas, ${n.trickNuts} por piruetas${r?", "+r+" por el r\xE9cord":""})</small></div>
    <div class="menu-buttons"><button class="btn big" id="rRepeat">Otra vez (misma bajada)</button><button class="btn" id="rAgain">Otra bajada nueva</button><button class="btn" id="rShop">Taller del barrio</button><button class="btn" id="rRoutes">Men\xFA de bajadas</button></div>`,xe("#rRepeat").addEventListener("click",()=>gn(i.seed,i.diff,{solo:!0})),xe("#rAgain").addEventListener("click",()=>gn($s(),i.diff,{solo:!0})),xe("#rShop").addEventListener("click",()=>os("shop")),xe("#rRoutes").addEventListener("click",()=>{Oe="menu",os("routes")}),Rn("results"),xe("#hud").classList.remove("hidden")}function l_(n){let e=n.tricks[0];for(let t of n.tricks)(t.split("+").length>e.split("+").length||t.split("+").length===e.split("+").length&&t.length>e.length)&&(e=t);return e}window.CuestaAbajo={get state(){return Oe},startRace:(n,e,t,i)=>{e&&(le.veh=e),gn(typeof n=="number"?n:20261216,t||"brava",{solo:!!i})},route:()=>ln,setAutopilot:n=>{Ic=!!n},setTimeScale:n=>{ju=n},setView:n=>{n==="tp"!=(le.view==="tp")&&Ka()},info:()=>be?{cd:+qs.toFixed(2),st:Oe,s:+be.s.toFixed(1),finishS:de.finishS,v:+be.v.toFixed(1),place:be.place,time:cn,finished:be.finished,crashes:be.crashes,nuts:be.nuts,trick:be.trickNuts,air:be.air,imp:be.lastImpact,score:be.score,spin:+be.spin.toFixed(2),flip:+be.flip.toFixed(2),tricks:be.tricks.slice(-3),sec:de.secAt(be.s).type,fps:Math.round(Wa),pr:Xs,calls:mn.info.render.calls,tris:mn.info.render.triangles,houses:Zt.userData.houseCount,rivals:bt.slice(1).map(n=>+n.s.toFixed(0)),whys:be.whys,rcr:bt.slice(1).map(n=>n.crashes)}:{state:Oe,fps:Math.round(ld)},teleport:(n,e)=>{be&&(be.s=n,be.y=de.ground(n,be.u),be.air=!1,e&&(be.v=e),be.vy=(de.ground(n+.3,be.u)-de.ground(n-.3,be.u))/.6*be.v)},save:()=>le,debug:()=>({camera:Bt,T:de,scene:Zt,tilt:yt,control:le.control,freeze:n=>{Ku=n}})};ze.setMuted(!le.sound);le.vol==null&&(le.vol=_n?60:80);le.mus==null&&(le.mus=70);ze.setVolume(le.vol/100);ze.setMusicVolume(le.mus/100);var Dc=()=>{vi(".js-vol").forEach(n=>{n.value=le.vol}),vi(".js-mus").forEach(n=>{n.value=le.mus})};vi(".js-vol").forEach(n=>n.addEventListener("input",()=>{ze.init(),le.vol=+n.value,le.vol>0&&!le.sound&&(le.sound=!0,ze.setMuted(!1),Hi()),ze.setVolume(le.vol/100),Dc(),vn()}));vi(".js-mus").forEach(n=>n.addEventListener("input",()=>{ze.init(),le.mus=+n.value,ze.setMusicVolume(le.mus/100),Dc(),vn()}));Dc();le.control==="tilt"&&_n&&Lc().then(n=>{yt.active=n});try{"serviceWorker"in navigator&&/^https?:$/.test(location.protocol)&&navigator.serviceWorker.register("sw.js").catch(()=>{})}catch{}ed(Ec($s(),"brava"));Hi();Rn("menu");document.addEventListener("pointerdown",()=>{ze.init(),Oe==="menu"&&ze.music("menu")},{once:!0});requestAnimationFrame(cd);})();
