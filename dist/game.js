(()=>{var Yl="170";var td=0,Cc=1,nd=2;var Bh=1,id=2,jn=3,Mi=0,Yt=1,ct=2,vi=0,fs=1,Pc=2,Ic=3,Lc=4,sd=5,ki=100,rd=101,ad=102,od=103,ld=104,cd=200,hd=201,ud=202,dd=203,Eo=204,wo=205,fd=206,pd=207,md=208,gd=209,xd=210,_d=211,vd=212,yd=213,Md=214,To=0,Ao=1,Ro=2,xs=3,Co=4,Po=5,Io=6,Lo=7,$l=0,bd=1,Sd=2,yi=0,Ed=1,wd=2,Td=3,Ad=4,Rd=5,Cd=6,Pd=7;var kh=300,_s=301,vs=302,Do=303,Uo=304,Ea=306,Ks=1e3,Qn=1001,No=1002,jt=1003,Id=1004;var yr=1005;var Fn=1006,Va=1007;var Vi=1008;var ni=1009,zh=1010,Hh=1011,Qs=1012,Zl=1013,Gi=1014,On=1015,rr=1016,Jl=1017,jl=1018,ys=1020,Vh=35902,Gh=1021,Wh=1022,Sn=1023,Xh=1024,qh=1025,ps=1026,Ms=1027,Kl=1028,Ql=1029,Yh=1030,ec=1031;var tc=1033,qr=33776,Yr=33777,$r=33778,Zr=33779,Fo=35840,Oo=35841,Bo=35842,ko=35843,zo=36196,Ho=37492,Vo=37496,Go=37808,Wo=37809,Xo=37810,qo=37811,Yo=37812,$o=37813,Zo=37814,Jo=37815,jo=37816,Ko=37817,Qo=37818,el=37819,tl=37820,nl=37821,Jr=36492,il=36494,sl=36495,$h=36283,rl=36284,al=36285,ol=36286;var jr=2300,ll=2301,Ga=2302,Dc=2400,Uc=2401,Nc=2402;var Ld=3200,Dd=3201;var Zh=0,Ud=1,_i="",At="srgb",Ps="srgb-linear",wa="linear",mt="srgb";var ji=7680;var Fc=519,Nd=512,Fd=513,Od=514,Jh=515,Bd=516,kd=517,zd=518,Hd=519,Oc=35044;var Bc="300 es",ei=2e3,Kr=2001,bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wa=Math.PI/180,cl=180/Math.PI;function ar(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function kt(n,e,t){return Math.max(e,Math.min(t,n))}function Vd(n,e){return(n%e+e)%e}function Xa(n,e,t){return(1-t)*n+t*e}function ks(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],f=i[2],u=i[5],g=i[8],x=s[0],m=s[3],d=s[6],v=s[1],w=s[4],b=s[7],F=s[2],I=s[5],D=s[8];return r[0]=a*x+o*v+l*F,r[3]=a*m+o*w+l*I,r[6]=a*d+o*b+l*D,r[1]=c*x+h*v+p*F,r[4]=c*m+h*w+p*I,r[7]=c*d+h*b+p*D,r[2]=f*x+u*v+g*F,r[5]=f*m+u*w+g*I,r[8]=f*d+u*b+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,f=o*l-h*r,u=c*r-a*l,g=t*p+i*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=p*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=u*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(qa.makeScale(e,t)),this}rotate(e){return this.premultiply(qa.makeRotation(-e)),this}translate(e,t){return this.premultiply(qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qa=new Ze;function jh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gd(){let n=Qr("canvas");return n.style.display="block",n}var kc={};function Ys(n){n in kc||(kc[n]=!0,console.warn(n))}function Wd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Xd(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qd(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var st={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===mt&&(n.r=ti(n.r),n.g=ti(n.g),n.b=ti(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(n.r=ms(n.r),n.g=ms(n.g),n.b=ms(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_i?wa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zc=[.64,.33,.3,.6,.15,.06],Hc=[.2126,.7152,.0722],Vc=[.3127,.329],Gc=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[Ps]:{primaries:zc,whitePoint:Vc,transfer:wa,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:Hc,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:zc,whitePoint:Vc,transfer:mt,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:Hc,outputColorSpaceConfig:{drawingBufferColorSpace:At}}});var Ki,hl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ki===void 0&&(Ki=Qr("canvas")),Ki.width=e.width,Ki.height=e.height;let i=Ki.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ki}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Qr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ti(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ti(t[i]/255)*255):t[i]=ti(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yd=0,ea=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ya(s[a].image)):r.push(Ya(s[a]))}else r=Ya(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ya(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $d=0,nn=class n extends bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Qn,s=Qn,r=Fn,a=Vi,o=Sn,l=ni,c=n.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=ar(),this.name="",this.source=new ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ks:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case No:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ks:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case No:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=kh;nn.DEFAULT_ANISOTROPY=1;var Rt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],f=l[1],u=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,b=(u+1)/2,F=(d+1)/2,I=(h+f)/4,D=(p+x)/4,U=(g+m)/4;return w>b&&w>F?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=I/i,r=D/i):b>F?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=I/s,r=U/s):F<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),i=D/r,s=U/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(p-x)*(p-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(p-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends bi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new nn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ea(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends ul{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ta=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],f=r[a+0],u=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p;return}if(o===1){e[t+0]=f,e[t+1]=u,e[t+2]=g,e[t+3]=x;return}if(p!==x||l!==f||c!==u||h!==g){let m=1-o,d=l*f+c*u+h*g+p*x,v=d>=0?1:-1,w=1-d*d;if(w>Number.EPSILON){let F=Math.sqrt(w),I=Math.atan2(F,d*v);m=Math.sin(m*I)/F,o=Math.sin(o*I)/F}let b=o*v;if(l=l*m+f*b,c=c*m+u*b,h=h*m+g*b,p=p*m+x*b,m===1-o){let F=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=F,c*=F,h*=F,p*=F}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*p+l*u-c*f,e[t+1]=l*g+h*f+c*p-o*u,e[t+2]=c*g+h*u+o*f-l*p,e[t+3]=h*g-o*p-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),p=o(r/2),f=l(i/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*p+c*u*g,this._y=c*u*p-f*h*g,this._z=c*h*g+f*u*p,this._w=c*h*p-f*u*g;break;case"YXZ":this._x=f*h*p+c*u*g,this._y=c*u*p-f*h*g,this._z=c*h*g-f*u*p,this._w=c*h*p+f*u*g;break;case"ZXY":this._x=f*h*p-c*u*g,this._y=c*u*p+f*h*g,this._z=c*h*g+f*u*p,this._w=c*h*p-f*u*g;break;case"ZYX":this._x=f*h*p-c*u*g,this._y=c*u*p+f*h*g,this._z=c*h*g-f*u*p,this._w=c*h*p+f*u*g;break;case"YZX":this._x=f*h*p+c*u*g,this._y=c*u*p+f*h*g,this._z=c*h*g-f*u*p,this._w=c*h*p-f*u*g;break;case"XZY":this._x=f*h*p-c*u*g,this._y=c*u*p-f*h*g,this._z=c*h*g+f*u*p,this._w=c*h*p+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],f=i+o+p;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>p){let u=2*Math.sqrt(1+i-o-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>p){let u=2*Math.sqrt(1+o-i-p);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*p+this._w*f,this._x=i*p+this._x*f,this._y=s*p+this._y*f,this._z=r*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $a.copy(this).projectOnVector(e),this.sub($a)}reflect(e){return this.sub($a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$a=new z,Xc=new hn,si=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mr.copy(i.boundingBox)),Mr.applyMatrix4(e.matrixWorld),this.union(Mr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),br.subVectors(this.max,zs),Qi.subVectors(e.a,zs),es.subVectors(e.b,zs),ts.subVectors(e.c,zs),di.subVectors(es,Qi),fi.subVectors(ts,es),Li.subVectors(Qi,ts);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Li.z,Li.y,di.z,0,-di.x,fi.z,0,-fi.x,Li.z,0,-Li.x,-di.y,di.x,0,-fi.y,fi.x,0,-Li.y,Li.x,0];return!Za(t,Qi,es,ts,br)||(t=[1,0,0,0,1,0,0,0,1],!Za(t,Qi,es,ts,br))?!1:(Sr.crossVectors(di,fi),t=[Sr.x,Sr.y,Sr.z],Za(t,Qi,es,ts,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},qn=[new z,new z,new z,new z,new z,new z,new z,new z],yn=new z,Mr=new si,Qi=new z,es=new z,ts=new z,di=new z,fi=new z,Li=new z,zs=new z,br=new z,Sr=new z,Di=new z;function Za(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Di.fromArray(n,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=e.dot(Di),c=t.dot(Di),h=i.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Zd=new si,Hs=new z,Ja=new z,Si=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Zd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hs.subVectors(e,this.center);let t=Hs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Hs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hs.copy(e.center).add(Ja)),this.expandByPoint(Hs.copy(e.center).sub(Ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new z,ja=new z,Er=new z,pi=new z,Ka=new z,wr=new z,Qa=new z,na=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ja.copy(e).add(t).multiplyScalar(.5),Er.copy(t).sub(e).normalize(),pi.copy(this.origin).sub(ja);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Er),o=pi.dot(this.direction),l=-pi.dot(Er),c=pi.lengthSq(),h=Math.abs(1-a*a),p,f,u,g;if(h>0)if(p=a*l-o,f=a*o-l,g=r*h,p>=0)if(f>=-g)if(f<=g){let x=1/h;p*=x,f*=x,u=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),u=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),u=-p*p+f*(f+2*l)+c;else f<=-g?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c):f<=g?(p=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),u=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ja).addScaledVector(Er,f),u}intersectSphere(e,t){Yn.subVectors(e.center,this.origin);let i=Yn.dot(this.direction),s=Yn.dot(Yn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,i,s,r){Ka.subVectors(t,e),wr.subVectors(i,e),Qa.crossVectors(Ka,wr);let a=this.direction.dot(Qa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;pi.subVectors(this.origin,e);let l=o*this.direction.dot(wr.crossVectors(pi,wr));if(l<0)return null;let c=o*this.direction.dot(Ka.cross(pi));if(c<0||l+c>a)return null;let h=-o*pi.dot(Qa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class n{constructor(e,t,i,s,r,a,o,l,c,h,p,f,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,p,f,u,g,x,m)}set(e,t,i,s,r,a,o,l,c,h,p,f,u,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=p,d[14]=f,d[3]=u,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),a=1/ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*h,u=a*p,g=o*h,x=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=u+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,u=l*p,g=c*h,x=c*p;t[0]=f+x*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,u=l*p,g=c*h,x=c*p;t[0]=f-x*o,t[4]=-a*p,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,u=a*p,g=o*h,x=o*p;t[0]=l*h,t[4]=g*c-u,t[8]=f*c+x,t[1]=l*p,t[5]=x*c+f,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,u=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-f*p,t[8]=g*p+u,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*p+g,t[10]=f-x*p}else if(e.order==="XZY"){let f=a*l,u=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=f*p+x,t[5]=a*h,t[9]=u*p-g,t[2]=g*p-u,t[6]=o*h,t[10]=x*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jd,e,jd)}lookAt(e,t,i){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),mi.crossVectors(i,ln),mi.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),mi.crossVectors(i,ln)),mi.normalize(),Tr.crossVectors(ln,mi),s[0]=mi.x,s[4]=Tr.x,s[8]=ln.x,s[1]=mi.y,s[5]=Tr.y,s[9]=ln.y,s[2]=mi.z,s[6]=Tr.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],f=i[9],u=i[13],g=i[2],x=i[6],m=i[10],d=i[14],v=i[3],w=i[7],b=i[11],F=i[15],I=s[0],D=s[4],U=s[8],y=s[12],M=s[1],_=s[5],A=s[9],R=s[13],C=s[2],P=s[6],E=s[10],O=s[14],N=s[3],B=s[7],G=s[11],H=s[15];return r[0]=a*I+o*M+l*C+c*N,r[4]=a*D+o*_+l*P+c*B,r[8]=a*U+o*A+l*E+c*G,r[12]=a*y+o*R+l*O+c*H,r[1]=h*I+p*M+f*C+u*N,r[5]=h*D+p*_+f*P+u*B,r[9]=h*U+p*A+f*E+u*G,r[13]=h*y+p*R+f*O+u*H,r[2]=g*I+x*M+m*C+d*N,r[6]=g*D+x*_+m*P+d*B,r[10]=g*U+x*A+m*E+d*G,r[14]=g*y+x*R+m*O+d*H,r[3]=v*I+w*M+b*C+F*N,r[7]=v*D+w*_+b*P+F*B,r[11]=v*U+w*A+b*E+F*G,r[15]=v*y+w*R+b*O+F*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],f=e[10],u=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*p-s*c*p-r*o*f+i*c*f+s*o*u-i*l*u)+x*(+t*l*u-t*c*f+r*a*f-s*a*u+s*c*h-r*l*h)+m*(+t*c*p-t*o*u-r*a*p+i*a*u+r*o*h-i*c*h)+d*(-s*o*h-t*l*p+t*o*f+s*a*p-i*a*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],f=e[10],u=e[11],g=e[12],x=e[13],m=e[14],d=e[15],v=p*m*c-x*f*c+x*l*u-o*m*u-p*l*d+o*f*d,w=g*f*c-h*m*c-g*l*u+a*m*u+h*l*d-a*f*d,b=h*x*c-g*p*c+g*o*u-a*x*u-h*o*d+a*p*d,F=g*p*l-h*x*l-g*o*f+a*x*f+h*o*m-a*p*m,I=t*v+i*w+s*b+r*F;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return e[0]=v*D,e[1]=(x*f*r-p*m*r-x*s*u+i*m*u+p*s*d-i*f*d)*D,e[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*d+i*l*d)*D,e[3]=(p*l*r-o*f*r-p*s*c+i*f*c+o*s*u-i*l*u)*D,e[4]=w*D,e[5]=(h*m*r-g*f*r+g*s*u-t*m*u-h*s*d+t*f*d)*D,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*d-t*l*d)*D,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*u+t*l*u)*D,e[8]=b*D,e[9]=(g*p*r-h*x*r-g*i*u+t*x*u+h*i*d-t*p*d)*D,e[10]=(a*x*r-g*o*r+g*i*c-t*x*c-a*i*d+t*o*d)*D,e[11]=(h*o*r-a*p*r-h*i*c+t*p*c+a*i*u-t*o*u)*D,e[12]=F*D,e[13]=(h*x*s-g*p*s+g*i*f-t*x*f-h*i*m+t*p*m)*D,e[14]=(g*o*s-a*x*s-g*i*l+t*x*l+a*i*m-t*o*m)*D,e[15]=(a*p*s-h*o*s+h*i*l-t*p*l-a*i*f+t*o*f)*D,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,f=r*c,u=r*h,g=r*p,x=a*h,m=a*p,d=o*p,v=l*c,w=l*h,b=l*p,F=i.x,I=i.y,D=i.z;return s[0]=(1-(x+d))*F,s[1]=(u+b)*F,s[2]=(g-w)*F,s[3]=0,s[4]=(u-b)*I,s[5]=(1-(f+d))*I,s[6]=(m+v)*I,s[7]=0,s[8]=(g+w)*D,s[9]=(m-v)*D,s[10]=(1-(f+x))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ns.set(s[0],s[1],s[2]).length(),a=ns.set(s[4],s[5],s[6]).length(),o=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Mn.copy(this);let c=1/r,h=1/a,p=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=p,Mn.elements[9]*=p,Mn.elements[10]*=p,t.setFromRotationMatrix(Mn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ei){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),p=(t+e)/(t-e),f=(i+s)/(i-s),u,g;if(o===ei)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Kr)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ei){let l=this.elements,c=1/(t-e),h=1/(i-s),p=1/(a-r),f=(t+e)*c,u=(i+s)*h,g,x;if(o===ei)g=(a+r)*p,x=-2*p;else if(o===Kr)g=r*p,x=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ns=new z,Mn=new ft,Jd=new z(0,0,0),jd=new z(1,1,1),mi=new z,Tr=new z,ln=new z,qc=new ft,Yc=new hn,sn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kd=0,$c=new z,is=new hn,$n=new ft,Ar=new z,Vs=new z,Qd=new z,ef=new hn,Zc=new z(1,0,0),Jc=new z(0,1,0),jc=new z(0,0,1),Kc={type:"added"},tf={type:"removed"},ss={type:"childadded",child:null},eo={type:"childremoved",child:null},$t=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new sn,i=new hn,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ze}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis(Jc,e)}rotateZ(e){return this.rotateOnAxis(jc,e)}translateOnAxis(e,t){return $c.copy(e).applyQuaternion(this.quaternion),this.position.add($c.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis(Jc,e)}translateZ(e){return this.translateOnAxis(jc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ar.copy(e):Ar.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Vs,Ar,this.up):$n.lookAt(Ar,Vs,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),is.setFromRotationMatrix($n),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kc),ss.child=e,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tf),eo.child=e,this.dispatchEvent(eo),eo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kc),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,ef,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),f=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};$t.DEFAULT_UP=new z(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new z,Zn=new z,to=new z,Jn=new z,rs=new z,as=new z,Qc=new z,no=new z,io=new z,so=new z,ro=new Rt,ao=new Rt,oo=new Rt,zi=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bn.subVectors(e,t),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bn.subVectors(s,t),Zn.subVectors(i,t),to.subVectors(e,t);let a=bn.dot(bn),o=bn.dot(Zn),l=bn.dot(to),c=Zn.dot(Zn),h=Zn.dot(to),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ro.setScalar(0),ao.setScalar(0),oo.setScalar(0),ro.fromBufferAttribute(e,t),ao.fromBufferAttribute(e,i),oo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ro,r.x),a.addScaledVector(ao,r.y),a.addScaledVector(oo,r.z),a}static isFrontFacing(e,t,i,s){return bn.subVectors(i,t),Zn.subVectors(e,t),bn.cross(Zn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),bn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,i),as.subVectors(r,i),no.subVectors(e,i);let l=rs.dot(no),c=as.dot(no);if(l<=0&&c<=0)return t.copy(i);io.subVectors(e,s);let h=rs.dot(io),p=as.dot(io);if(h>=0&&p<=h)return t.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(rs,a);so.subVectors(e,r);let u=rs.dot(so),g=as.dot(so);if(g>=0&&u<=g)return t.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(as,o);let m=h*g-u*p;if(m<=0&&p-h>=0&&u-g>=0)return Qc.subVectors(r,s),o=(p-h)/(p-h+(u-g)),t.copy(s).addScaledVector(Qc,o);let d=1/(m+x+f);return a=x*d,o=f*d,t.copy(i).addScaledVector(rs,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function lo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=Vd(e,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=lo(a,r,e+1/3),this.g=lo(a,r,e),this.b=lo(a,r,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=At){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let i=Kh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return st.fromWorkingColorSpace(Xt.copy(this),e),Math.round(kt(Xt.r*255,0,255))*65536+Math.round(kt(Xt.g*255,0,255))*256+Math.round(kt(Xt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Xt.copy(this),t);let i=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=At){st.fromWorkingColorSpace(Xt.copy(this),e);let t=Xt.r,i=Xt.g,s=Xt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Rr);let i=Xa(gi.h,Rr.h,t),s=Xa(gi.s,Rr.s,t),r=Xa(gi.l,Rr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new We;We.NAMES=Kh;var nf=0,Ei=class extends bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=ar(),this.name="",this.blending=fs,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eo,this.blendDst=wo,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Eo&&(i.blendSrc=this.blendSrc),this.blendDst!==wo&&(i.blendDst=this.blendDst),this.blendEquation!==ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bs=class extends Ei{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new z,Cr=new Le,wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Oc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix3(e),this.setXY(t,Cr.x,Cr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ks(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ks(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ks(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ks(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ks(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oc&&(e.usage=this.usage),e}};var sa=class extends wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ra=class extends wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},sf=0,fn=new ft,co=new $t,os=new z,cn=new si,Gs=new si,Ot=new z,Lt=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jh(e)?ra:sa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,i){return fn.makeTranslation(e,t,i),this.applyMatrix4(fn),this}scale(e,t,i){return fn.makeScale(e,t,i),this.applyMatrix4(fn),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(cn.min,Gs.min),cn.expandByPoint(Ot),Ot.addVectors(cn.max,Gs.max),cn.expandByPoint(Ot)):(cn.expandByPoint(Gs.min),cn.expandByPoint(Gs.max))}cn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ot.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(e,c),Ot.add(os)),s=Math.max(s,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new z,l[U]=new z;let c=new z,h=new z,p=new z,f=new Le,u=new Le,g=new Le,x=new z,m=new z;function d(U,y,M){c.fromBufferAttribute(i,U),h.fromBufferAttribute(i,y),p.fromBufferAttribute(i,M),f.fromBufferAttribute(r,U),u.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),h.sub(c),p.sub(c),u.sub(f),g.sub(f);let _=1/(u.x*g.y-g.x*u.y);isFinite(_)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(p,-u.y).multiplyScalar(_),m.copy(p).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(_),o[U].add(x),o[y].add(x),o[M].add(x),l[U].add(m),l[y].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let U=0,y=v.length;U<y;++U){let M=v[U],_=M.start,A=M.count;for(let R=_,C=_+A;R<C;R+=3)d(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let w=new z,b=new z,F=new z,I=new z;function D(U){F.fromBufferAttribute(s,U),I.copy(F);let y=o[U];w.copy(y),w.sub(F.multiplyScalar(F.dot(y))).normalize(),b.crossVectors(I,y);let _=b.dot(l[U])<0?-1:1;a.setXYZW(U,w.x,w.y,w.z,_)}for(let U=0,y=v.length;U<y;++U){let M=v[U],_=M.start,A=M.count;for(let R=_,C=_+A;R<C;R+=3)D(e.getX(R+0)),D(e.getX(R+1)),D(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,p=new z;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[u++]}return new wt(f,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let f=c[h],u=e(f,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let u=c[p];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eh=new ft,Ui=new na,Pr=new Si,th=new z,Ir=new z,Lr=new z,Dr=new z,ho=new z,Ur=new z,nh=new z,Nr=new z,ce=class extends $t{constructor(e=new Lt,t=new bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(ho.fromBufferAttribute(p,e),a?Ur.addScaledVector(ho,h):Ur.addScaledVector(ho.sub(t),h))}t.add(Ur)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(r),Ui.copy(e.ray).recast(e.near),!(Pr.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Pr,th)===null||Ui.origin.distanceToSquared(th)>(e.far-e.near)**2))&&(eh.copy(r).invert(),Ui.copy(e.ray).applyMatrix4(eh),!(i.boundingBox!==null&&Ui.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],v=Math.max(m.start,u.start),w=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let b=v,F=w;b<F;b+=3){let I=o.getX(b),D=o.getX(b+1),U=o.getX(b+2);s=Fr(this,d,e,i,c,h,p,I,D,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let v=o.getX(m),w=o.getX(m+1),b=o.getX(m+2);s=Fr(this,a,e,i,c,h,p,v,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],v=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let b=v,F=w;b<F;b+=3){let I=b,D=b+1,U=b+2;s=Fr(this,d,e,i,c,h,p,I,D,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let v=m,w=m+1,b=m+2;s=Fr(this,a,e,i,c,h,p,v,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function rf(n,e,t,i,s,r,a,o){let l;if(e.side===Yt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Mi,o),l===null)return null;Nr.copy(o),Nr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Nr);return c<t.near||c>t.far?null:{distance:c,point:Nr.clone(),object:n}}function Fr(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ir),n.getVertexPosition(l,Lr),n.getVertexPosition(c,Dr);let h=rf(n,e,t,i,Ir,Lr,Dr,nh);if(h){let p=new z;zi.getBarycoord(nh,Ir,Lr,Dr,p),s&&(h.uv=zi.getInterpolatedAttribute(s,o,l,c,p,new Le)),r&&(h.uv1=zi.getInterpolatedAttribute(r,o,l,c,p,new Le)),a&&(h.normal=zi.getInterpolatedAttribute(a,o,l,c,p,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new z,materialIndex:0};zi.getNormal(Ir,Lr,Dr,f.normal),h.face=f,h.barycoord=p}return h}var Qe=class n extends Lt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],f=0,u=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(p,2));function g(x,m,d,v,w,b,F,I,D,U,y){let M=b/D,_=F/U,A=b/2,R=F/2,C=I/2,P=D+1,E=U+1,O=0,N=0,B=new z;for(let G=0;G<E;G++){let H=G*_-R;for(let V=0;V<P;V++){let Z=V*M-A;B[x]=Z*v,B[m]=H*w,B[d]=C,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[d]=I>0?1:-1,h.push(B.x,B.y,B.z),p.push(V/D),p.push(1-G/U),O+=1}}for(let G=0;G<U;G++)for(let H=0;H<D;H++){let V=f+H+P*G,Z=f+H+P*(G+1),X=f+(H+1)+P*(G+1),Q=f+(H+1)+P*G;l.push(V,Z,Q),l.push(Z,X,Q),N+=6}o.addGroup(u,N,y),u+=N,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ss(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Jt(n){let e={};for(let t=0;t<n.length;t++){let i=Ss(n[t]);for(let s in i)e[s]=i[s]}return e}function af(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var of={clone:Ss,merge:Jt},lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends Ei{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},aa=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new z,ih=new Le,sh=new Le,qt=class extends aa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cl*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,ih,sh),t.subVectors(sh,ih)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ls=-90,cs=1,fl=class extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(ls,cs,e,t);s.layers=this.layers,this.add(s);let r=new qt(ls,cs,e,t);r.layers=this.layers,this.add(r);let a=new qt(ls,cs,e,t);a.layers=this.layers,this.add(a);let o=new qt(ls,cs,e,t);o.layers=this.layers,this.add(o);let l=new qt(ls,cs,e,t);l.layers=this.layers,this.add(l);let c=new qt(ls,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(p,f,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},oa=class extends nn{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:_s,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pl=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new oa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:vi});r.uniforms.tEquirect.value=t;let a=new ce(s,r),o=t.minFilter;return t.minFilter===Vi&&(t.minFilter=Fn),new fl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},uo=new z,hf=new z,uf=new Ze,Kn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=uo.subVectors(i,t).cross(hf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(uo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||uf.getNormalMatrix(e),s=this.coplanarPoint(uo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new Si,Or=new z,er=class{constructor(e=new Kn,t=new Kn,i=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ei){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],p=s[6],f=s[7],u=s[8],g=s[9],x=s[10],m=s[11],d=s[12],v=s[13],w=s[14],b=s[15];if(i[0].setComponents(l-r,f-c,m-u,b-d).normalize(),i[1].setComponents(l+r,f+c,m+u,b+d).normalize(),i[2].setComponents(l+a,f+h,m+g,b+v).normalize(),i[3].setComponents(l-a,f-h,m-g,b-v).normalize(),i[4].setComponents(l-o,f-p,m-x,b-w).normalize(),t===ei)i[5].setComponents(l+o,f+p,m+x,b+w).normalize();else if(t===Kr)i[5].setComponents(o,p,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Or.x=s.normal.x>0?e.max.x:e.min.x,Or.y=s.normal.y>0?e.max.y:e.min.y,Or.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function eu(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function df(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,h);else{p.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<p.length;u++){let g=p[f],x=p[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,p[f]=x)}p.length=f+1;for(let u=0,g=p.length;u<g;u++){let x=p[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var gt=class n extends Lt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,p=e/o,f=t/l,u=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let v=d*f-a;for(let w=0;w<c;w++){let b=w*p-r;g.push(b,-v,0),x.push(0,0,1),m.push(w/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let w=v+c*d,b=v+c*(d+1),F=v+1+c*(d+1),I=v+1+c*d;u.push(w,b,I),u.push(b,F,I)}this.setIndex(u),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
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
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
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
#endif`,bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tf=`#ifdef USE_IRIDESCENCE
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
#endif`,Af=`#ifdef USE_BUMPMAP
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ff=`#define PI 3.141592653589793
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
} // validated`,Of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bf=`vec3 transformedNormal = objectNormal;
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
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,up=`struct PhysicalMaterial {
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
}`,dp=`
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Np=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jp=`float getShadowMask() {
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
}`,Kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,ym=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`uniform float scale;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Pm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,km=`#define TOON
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
}`,zm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Gm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:ff,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:gf,alphatest_fragment:xf,alphatest_pars_fragment:_f,aomap_fragment:vf,aomap_pars_fragment:yf,batching_pars_vertex:Mf,batching_vertex:bf,begin_vertex:Sf,beginnormal_vertex:Ef,bsdfs:wf,iridescence_fragment:Tf,bumpmap_pars_fragment:Af,clipping_planes_fragment:Rf,clipping_planes_pars_fragment:Cf,clipping_planes_pars_vertex:Pf,clipping_planes_vertex:If,color_fragment:Lf,color_pars_fragment:Df,color_pars_vertex:Uf,color_vertex:Nf,common:Ff,cube_uv_reflection_fragment:Of,defaultnormal_vertex:Bf,displacementmap_pars_vertex:kf,displacementmap_vertex:zf,emissivemap_fragment:Hf,emissivemap_pars_fragment:Vf,colorspace_fragment:Gf,colorspace_pars_fragment:Wf,envmap_fragment:Xf,envmap_common_pars_fragment:qf,envmap_pars_fragment:Yf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:rp,envmap_vertex:Zf,fog_vertex:Jf,fog_pars_vertex:jf,fog_fragment:Kf,fog_pars_fragment:Qf,gradientmap_pars_fragment:ep,lightmap_pars_fragment:tp,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:ap,lights_toon_pars_fragment:op,lights_phong_fragment:lp,lights_phong_pars_fragment:cp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:dp,lights_fragment_maps:fp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:_p,map_fragment:vp,map_pars_fragment:yp,map_particle_fragment:Mp,map_particle_pars_fragment:bp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:Ep,morphinstance_vertex:wp,morphcolor_vertex:Tp,morphnormal_vertex:Ap,morphtarget_pars_vertex:Rp,morphtarget_vertex:Cp,normal_fragment_begin:Pp,normal_fragment_maps:Ip,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:Up,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:kp,opaque_fragment:zp,packing:Hp,premultiplied_alpha_fragment:Vp,project_vertex:Gp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:$p,shadowmap_pars_vertex:Zp,shadowmap_vertex:Jp,shadowmask_pars_fragment:jp,skinbase_vertex:Kp,skinning_pars_vertex:Qp,skinning_vertex:em,skinnormal_vertex:tm,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:dm,background_frag:fm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:xm,depth_vert:_m,depth_frag:vm,distanceRGBA_vert:ym,distanceRGBA_frag:Mm,equirect_vert:bm,equirect_frag:Sm,linedashed_vert:Em,linedashed_frag:wm,meshbasic_vert:Tm,meshbasic_frag:Am,meshlambert_vert:Rm,meshlambert_frag:Cm,meshmatcap_vert:Pm,meshmatcap_frag:Im,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Um,meshphong_frag:Nm,meshphysical_vert:Fm,meshphysical_frag:Om,meshtoon_vert:Bm,meshtoon_frag:km,points_vert:zm,points_frag:Hm,shadow_vert:Vm,shadow_frag:Gm,sprite_vert:Wm,sprite_frag:Xm},pe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Nn={basic:{uniforms:Jt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Jt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new We(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Jt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Jt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Jt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new We(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Jt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Jt([pe.points,pe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Jt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Jt([pe.common,pe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Jt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Jt([pe.sprite,pe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Jt([pe.common,pe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Jt([pe.lights,pe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Nn.physical={uniforms:Jt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Br={r:0,b:0,g:0},Fi=new sn,qm=new ft;function Ym(n,e,t,i,s,r,a){let o=new We(0),l=r===!0?0:1,c,h,p=null,f=0,u=null;function g(v){let w=v.isScene===!0?v.background:null;return w&&w.isTexture&&(w=(v.backgroundBlurriness>0?t:e).get(w)),w}function x(v){let w=!1,b=g(v);b===null?d(o,l):b&&b.isColor&&(d(b,1),w=!0);let F=n.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,w){let b=g(w);b&&(b.isCubeTexture||b.mapping===Ea)?(h===void 0&&(h=new ce(new Qe(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Ss(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(w.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(Fi)),h.material.toneMapped=st.getTransfer(b.colorSpace)!==mt,(p!==b||f!==b.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,p=b,f=b.version,u=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ce(new gt(2,2),new Bn({name:"BackgroundMaterial",uniforms:Ss(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=st.getTransfer(b.colorSpace)!==mt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(p!==b||f!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,p=b,f=b.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,w){v.getRGB(Br,Qh(n)),i.buffers.color.setClear(Br.r,Br.g,Br.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(v,w=1){o.set(v),l=w,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(o,l)},render:x,addToRenderList:m}}function $m(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(M,_,A,R,C){let P=!1,E=p(R,A,_);r!==E&&(r=E,c(r.object)),P=u(M,R,A,C),P&&g(M,R,A,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,b(M,_,A,R),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function p(M,_,A){let R=A.wireframe===!0,C=i[M.id];C===void 0&&(C={},i[M.id]=C);let P=C[_.id];P===void 0&&(P={},C[_.id]=P);let E=P[R];return E===void 0&&(E=f(l()),P[R]=E),E}function f(M){let _=[],A=[],R=[];for(let C=0;C<t;C++)_[C]=0,A[C]=0,R[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:A,attributeDivisors:R,object:M,attributes:{},index:null}}function u(M,_,A,R){let C=r.attributes,P=_.attributes,E=0,O=A.getAttributes();for(let N in O)if(O[N].location>=0){let G=C[N],H=P[N];if(H===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),G===void 0||G.attribute!==H||H&&G.data!==H.data)return!0;E++}return r.attributesNum!==E||r.index!==R}function g(M,_,A,R){let C={},P=_.attributes,E=0,O=A.getAttributes();for(let N in O)if(O[N].location>=0){let G=P[N];G===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(G=M.instanceColor));let H={};H.attribute=G,G&&G.data&&(H.data=G.data),C[N]=H,E++}r.attributes=C,r.attributesNum=E,r.index=R}function x(){let M=r.newAttributes;for(let _=0,A=M.length;_<A;_++)M[_]=0}function m(M){d(M,0)}function d(M,_){let A=r.newAttributes,R=r.enabledAttributes,C=r.attributeDivisors;A[M]=1,R[M]===0&&(n.enableVertexAttribArray(M),R[M]=1),C[M]!==_&&(n.vertexAttribDivisor(M,_),C[M]=_)}function v(){let M=r.newAttributes,_=r.enabledAttributes;for(let A=0,R=_.length;A<R;A++)_[A]!==M[A]&&(n.disableVertexAttribArray(A),_[A]=0)}function w(M,_,A,R,C,P,E){E===!0?n.vertexAttribIPointer(M,_,A,C,P):n.vertexAttribPointer(M,_,A,R,C,P)}function b(M,_,A,R){x();let C=R.attributes,P=A.getAttributes(),E=_.defaultAttributeValues;for(let O in P){let N=P[O];if(N.location>=0){let B=C[O];if(B===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(B=M.instanceColor)),B!==void 0){let G=B.normalized,H=B.itemSize,V=e.get(B);if(V===void 0)continue;let Z=V.buffer,X=V.type,Q=V.bytesPerElement,oe=X===n.INT||X===n.UNSIGNED_INT||B.gpuType===Zl;if(B.isInterleavedBufferAttribute){let re=B.data,we=re.stride,J=B.offset;if(re.isInstancedInterleavedBuffer){for(let ae=0;ae<N.locationSize;ae++)d(N.location+ae,re.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ae=0;ae<N.locationSize;ae++)m(N.location+ae);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ae=0;ae<N.locationSize;ae++)w(N.location+ae,H/N.locationSize,X,G,we*Q,(J+H/N.locationSize*ae)*Q,oe)}else{if(B.isInstancedBufferAttribute){for(let re=0;re<N.locationSize;re++)d(N.location+re,B.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let re=0;re<N.locationSize;re++)m(N.location+re);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let re=0;re<N.locationSize;re++)w(N.location+re,H/N.locationSize,X,G,H*Q,H/N.locationSize*re*Q,oe)}}else if(E!==void 0){let G=E[O];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(N.location,G);break;case 3:n.vertexAttrib3fv(N.location,G);break;case 4:n.vertexAttrib4fv(N.location,G);break;default:n.vertexAttrib1fv(N.location,G)}}}}v()}function F(){U();for(let M in i){let _=i[M];for(let A in _){let R=_[A];for(let C in R)h(R[C].object),delete R[C];delete _[A]}delete i[M]}}function I(M){if(i[M.id]===void 0)return;let _=i[M.id];for(let A in _){let R=_[A];for(let C in R)h(R[C].object),delete R[C];delete _[A]}delete i[M.id]}function D(M){for(let _ in i){let A=i[_];if(A[M.id]===void 0)continue;let R=A[M.id];for(let C in R)h(R[C].object),delete R[C];delete A[M.id]}}function U(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:y,dispose:F,releaseStatesOfGeometry:I,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Zm(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,p){p!==0&&(n.drawArraysInstanced(i,c,h,p),t.update(h,i,p))}function o(c,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,p);let u=0;for(let g=0;g<p;g++)u+=h[g];t.update(u,i,1)}function l(c,h,p,f){if(p===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,p);let g=0;for(let x=0;x<p;x++)g+=h[x]*f[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==Sn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let U=D===rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==ni&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==On&&!U)}function l(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:F,maxSamples:I}}function jm(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Kn,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let u=p.length!==0||f||i!==0||s;return s=f,i=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=h(p,f,0)},this.setState=function(p,f,u){let g=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,d=n.get(p);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,w=v*4,b=d.clippingState||null;l.value=b,b=h(g,f,w,u);for(let F=0;F!==w;++F)b[F]=t[F];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,f,u,g){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=u+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let w=0,b=u;w!==x;++w,b+=4)a.copy(p[w]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Km(n){let e=new WeakMap;function t(a,o){return o===Do?a.mapping=_s:o===Uo&&(a.mapping=vs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Do||o===Uo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new pl(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var la=class extends aa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ds=4,rh=[.125,.215,.35,.446,.526,.582],Hi=20,fo=new la,ah=new We,po=null,mo=0,go=0,xo=!1,Bi=(1+Math.sqrt(5))/2,hs=1/Bi,oh=[new z(-Bi,hs,0),new z(Bi,hs,0),new z(-hs,0,Bi),new z(hs,0,Bi),new z(0,Bi,-hs),new z(0,Bi,hs),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],ca=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){po=this._renderer.getRenderTarget(),mo=this._renderer.getActiveCubeFace(),go=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(po,mo,go),this._renderer.xr.enabled=xo,e.scissorTest=!1,kr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_s||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),po=this._renderer.getRenderTarget(),mo=this._renderer.getActiveCubeFace(),go=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:rr,format:Sn,colorSpace:Ps,depthBuffer:!1},s=lh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qm(r)),this._blurMaterial=e0(r,e,t)}return s}_compileMaterial(e){let t=new ce(this._lodPlanes[0],e);this._renderer.compile(t,fo)}_sceneToCubeUV(e,t,i,s){let o=new qt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,f=h.toneMapping;h.getClearColor(ah),h.toneMapping=yi,h.autoClear=!1;let u=new bs({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),g=new ce(new Qe,u),x=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,x=!0):(u.color.copy(ah),x=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):v===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let w=this._cubeSize;kr(s,v*w,d>2?w:0,w,w),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=p,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===_s||e.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ch());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;kr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,fo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=oh[(s-r-1)%oh.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new ce(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Hi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Hi;m>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);let d=[],v=0;for(let D=0;D<Hi;++D){let U=D/x,y=Math.exp(-U*U/2);d.push(y),D===0?v+=y:D<m&&(v+=2*y)}for(let D=0;D<d.length;D++)d[D]=d[D]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-i;let b=this._sizeLods[s],F=3*b*(s>w-ds?s-w+ds:0),I=4*(this._cubeSize-b);kr(t,F,I,3*b,2*b),l.setRenderTarget(t),l.render(p,fo)}};function Qm(n){let e=[],t=[],i=[],s=n,r=n-ds+1+rh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-ds?l=rh[a-n+ds-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,p=1+c,f=[h,h,p,h,p,p,h,h,p,p,h,p],u=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*u),w=new Float32Array(m*g*u),b=new Float32Array(d*g*u);for(let I=0;I<u;I++){let D=I%3*2/3-1,U=I>2?0:-1,y=[D,U,0,D+2/3,U,0,D+2/3,U+1,0,D,U,0,D+2/3,U+1,0,D,U+1,0];v.set(y,x*g*I),w.set(f,m*g*I);let M=[I,I,I,I,I,I];b.set(M,d*g*I)}let F=new Lt;F.setAttribute("position",new wt(v,x)),F.setAttribute("uv",new wt(w,m)),F.setAttribute("faceIndex",new wt(b,d)),e.push(F),s>ds&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function lh(n,e,t){let i=new ii(n,e,t);return i.texture.mapping=Ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function e0(n,e,t){let i=new Float32Array(Hi),s=new z(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function ch(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function hh(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function nc(){return`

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
	`}function t0(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Do||l===Uo,h=l===_s||l===vs;if(c||h){let p=e.get(o),f=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new ca(n)),p=c?t.fromEquirectangular(o,p):t.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{let u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new ca(n)),p=c?t.fromEquirectangular(o):t.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",r),p.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function n0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ys("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function i0(n,e,t,i){let s={},r=new WeakMap;function a(p){let f=p.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let u=r.get(f);u&&(e.remove(u),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(p,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(p){let f=p.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let u=p.morphAttributes;for(let g in u){let x=u[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],n.ARRAY_BUFFER)}}function c(p){let f=[],u=p.index,g=p.attributes.position,x=0;if(u!==null){let v=u.array;x=u.version;for(let w=0,b=v.length;w<b;w+=3){let F=v[w+0],I=v[w+1],D=v[w+2];f.push(F,I,I,D,D,F)}}else if(g!==void 0){let v=g.array;x=g.version;for(let w=0,b=v.length/3-1;w<b;w+=3){let F=w+0,I=w+1,D=w+2;f.push(F,I,I,D,D,F)}}else return;let m=new(jh(f)?ra:sa)(f,1);m.version=x;let d=r.get(p);d&&e.remove(d),r.set(p,m)}function h(p){let f=r.get(p);if(f){let u=p.index;u!==null&&f.version<u.version&&c(p)}else c(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function s0(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),t.update(u,i,1)}function c(f,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,f*a,g),t.update(u,i,g))}function h(f,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=u[d];t.update(m,i,1)}function p(f,u,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,u[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,f,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=u[v]*x[v];t.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function r0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function a0(n,e,t){let i=new WeakMap,s=new Rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==p){let y=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;u===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let b=o.attributes.position.count*w,F=1;b>e.maxTextureSize&&(F=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let I=new Float32Array(b*F*4*p),D=new ta(I,b,F,p);D.type=On,D.needsUpdate=!0;let U=w*4;for(let M=0;M<p;M++){let _=m[M],A=d[M],R=v[M],C=b*F*4*M;for(let P=0;P<_.count;P++){let E=P*U;u===!0&&(s.fromBufferAttribute(_,P),I[C+E+0]=s.x,I[C+E+1]=s.y,I[C+E+2]=s.z,I[C+E+3]=0),g===!0&&(s.fromBufferAttribute(A,P),I[C+E+4]=s.x,I[C+E+5]=s.y,I[C+E+6]=s.z,I[C+E+7]=0),x===!0&&(s.fromBufferAttribute(R,P),I[C+E+8]=s.x,I[C+E+9]=s.y,I[C+E+10]=s.z,I[C+E+11]=R.itemSize===4?s.w:1)}}f={count:p,texture:D,size:new Le(b,F)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function o0(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,p=e.get(l,h);if(s.get(p)!==c&&(e.update(p),s.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return p}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var ha=class extends nn{constructor(e,t,i,s,r,a,o,l,c,h=ps){if(h!==ps&&h!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ps&&(i=Gi),i===void 0&&h===Ms&&(i=ys),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jt,this.minFilter=l!==void 0?l:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tu=new nn,uh=new ha(1,1),nu=new ta,iu=new dl,su=new oa,dh=[],fh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function Is(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=dh[s];if(r===void 0&&(r=new Float32Array(s),dh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ft(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ta(n,e){let t=fh[e];t===void 0&&(t=new Int32Array(e),fh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function l0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function c0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Ft(t,e)}}function h0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Ft(t,e)}}function u0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Ft(t,e)}}function d0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;gh.set(i),n.uniformMatrix2fv(this.addr,!1,gh),Ft(t,i)}}function f0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;mh.set(i),n.uniformMatrix3fv(this.addr,!1,mh),Ft(t,i)}}function p0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;ph.set(i),n.uniformMatrix4fv(this.addr,!1,ph),Ft(t,i)}}function m0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function g0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Ft(t,e)}}function x0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Ft(t,e)}}function _0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Ft(t,e)}}function v0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function y0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Ft(t,e)}}function M0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Ft(t,e)}}function b0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Ft(t,e)}}function S0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(uh.compareFunction=Jh,r=uh):r=tu,t.setTexture2D(e||r,s)}function E0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||iu,s)}function w0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||su,s)}function T0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||nu,s)}function A0(n){switch(n){case 5126:return l0;case 35664:return c0;case 35665:return h0;case 35666:return u0;case 35674:return d0;case 35675:return f0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return x0;case 35669:case 35673:return _0;case 5125:return v0;case 36294:return y0;case 36295:return M0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return T0}}function R0(n,e){n.uniform1fv(this.addr,e)}function C0(n,e){let t=Is(e,this.size,2);n.uniform2fv(this.addr,t)}function P0(n,e){let t=Is(e,this.size,3);n.uniform3fv(this.addr,t)}function I0(n,e){let t=Is(e,this.size,4);n.uniform4fv(this.addr,t)}function L0(n,e){let t=Is(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function D0(n,e){let t=Is(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function U0(n,e){let t=Is(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function N0(n,e){n.uniform1iv(this.addr,e)}function F0(n,e){n.uniform2iv(this.addr,e)}function O0(n,e){n.uniform3iv(this.addr,e)}function B0(n,e){n.uniform4iv(this.addr,e)}function k0(n,e){n.uniform1uiv(this.addr,e)}function z0(n,e){n.uniform2uiv(this.addr,e)}function H0(n,e){n.uniform3uiv(this.addr,e)}function V0(n,e){n.uniform4uiv(this.addr,e)}function G0(n,e,t){let i=this.cache,s=e.length,r=Ta(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||tu,r[a])}function W0(n,e,t){let i=this.cache,s=e.length,r=Ta(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||iu,r[a])}function X0(n,e,t){let i=this.cache,s=e.length,r=Ta(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||su,r[a])}function q0(n,e,t){let i=this.cache,s=e.length,r=Ta(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nu,r[a])}function Y0(n){switch(n){case 5126:return R0;case 35664:return C0;case 35665:return P0;case 35666:return I0;case 35674:return L0;case 35675:return D0;case 35676:return U0;case 5124:case 35670:return N0;case 35667:case 35671:return F0;case 35668:case 35672:return O0;case 35669:case 35673:return B0;case 5125:return k0;case 36294:return z0;case 36295:return H0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}var ml=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=A0(t.type)}},gl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y0(t.type)}},xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},_o=/(\w+)(\])?(\[|\.)?/g;function xh(n,e){n.seq.push(e),n.map[e.id]=e}function $0(n,e,t){let i=n.name,s=i.length;for(_o.lastIndex=0;;){let r=_o.exec(i),a=_o.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xh(t,c===void 0?new ml(o,n,e):new gl(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new xl(o),xh(t,p)),t=p}}}var gs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);$0(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function _h(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Z0=37297,J0=0;function j0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var vh=new Ze;function K0(n){st._getMatrix(vh,st.workingColorSpace,n);let e=`mat3( ${vh.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case wa:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+j0(n.getShaderSource(e),a)}else return s}function Q0(n,e){let t=K0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function eg(n,e){let t;switch(e){case Ed:t="Linear";break;case wd:t="Reinhard";break;case Td:t="Cineon";break;case Ad:t="ACESFilmic";break;case Cd:t="AgX";break;case Pd:t="Neutral";break;case Rd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zr=new z;function tg(){st.getLuminanceCoefficients(zr);let n=zr.x.toFixed(4),e=zr.y.toFixed(4),t=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ng(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function ig(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function $s(n){return n!==""}function Mh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(n){return n.replace(rg,og)}var ag=new Map;function og(n,e){let t=je[e];if(t===void 0){let i=ag.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return _l(t)}var lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sh(n){return n.replace(lg,cg)}function cg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function hg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===id?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function ug(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _s:case vs:e="ENVMAP_TYPE_CUBE";break;case Ea:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case vs:e="ENVMAP_MODE_REFRACTION";break}return e}function fg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $l:e="ENVMAP_BLENDING_MULTIPLY";break;case bd:e="ENVMAP_BLENDING_MIX";break;case Sd:e="ENVMAP_BLENDING_ADD";break}return e}function pg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function mg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=hg(t),c=ug(t),h=dg(t),p=fg(t),f=pg(t),u=ng(t),g=ig(r),x=s.createProgram(),m,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($s).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($s).join(`
`),d.length>0&&(d+=`
`)):(m=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),d=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?je.tonemapping_pars_fragment:"",t.toneMapping!==yi?eg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Q0("linearToOutputTexel",t.outputColorSpace),tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($s).join(`
`)),a=_l(a),a=Mh(a,t),a=bh(a,t),o=_l(o),o=Mh(o,t),o=bh(o,t),a=Sh(a),o=Sh(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let w=v+m+a,b=v+d+o,F=_h(s,s.VERTEX_SHADER,w),I=_h(s,s.FRAGMENT_SHADER,b);s.attachShader(x,F),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(_){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(x).trim(),R=s.getShaderInfoLog(F).trim(),C=s.getShaderInfoLog(I).trim(),P=!0,E=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,F,I);else{let O=yh(s,F,"vertex"),N=yh(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+A+`
`+O+`
`+N)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(R===""||C==="")&&(E=!1);E&&(_.diagnostics={runnable:P,programLog:A,vertexShader:{log:R,prefix:m},fragmentShader:{log:C,prefix:d}})}s.deleteShader(F),s.deleteShader(I),U=new gs(s,x),y=sg(s,x)}let U;this.getUniforms=function(){return U===void 0&&D(this),U};let y;this.getAttributes=function(){return y===void 0&&D(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Z0)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=F,this.fragmentShader=I,this}var gg=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yl(e),t.set(e,i)),i}},yl=class{constructor(e){this.id=gg++,this.code=e,this.usedTimes=0}};function xg(n,e,t,i,s,r,a){let o=new ia,l=new vl,c=new Set,h=[],p=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,_,A,R){let C=A.fog,P=R.geometry,E=y.isMeshStandardMaterial?A.environment:null,O=(y.isMeshStandardMaterial?t:e).get(y.envMap||E),N=O&&O.mapping===Ea?O.image.height:null,B=g[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let G=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,H=G!==void 0?G.length:0,V=0;P.morphAttributes.position!==void 0&&(V=1),P.morphAttributes.normal!==void 0&&(V=2),P.morphAttributes.color!==void 0&&(V=3);let Z,X,Q,oe;if(B){let pt=Nn[B];Z=pt.vertexShader,X=pt.fragmentShader}else Z=y.vertexShader,X=y.fragmentShader,l.update(y),Q=l.getVertexShaderID(y),oe=l.getFragmentShaderID(y);let re=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),J=R.isInstancedMesh===!0,ae=R.isBatchedMesh===!0,Te=!!y.map,Me=!!y.matcap,ge=!!O,k=!!y.aoMap,qe=!!y.lightMap,be=!!y.bumpMap,Ie=!!y.normalMap,fe=!!y.displacementMap,rt=!!y.emissiveMap,ke=!!y.metalnessMap,L=!!y.roughnessMap,S=y.anisotropy>0,$=y.clearcoat>0,ne=y.dispersion>0,le=y.iridescence>0,te=y.sheen>0,Oe=y.transmission>0,xe=S&&!!y.anisotropyMap,Ae=$&&!!y.clearcoatMap,it=$&&!!y.clearcoatNormalMap,he=$&&!!y.clearcoatRoughnessMap,Re=le&&!!y.iridescenceMap,ze=le&&!!y.iridescenceThicknessMap,Ge=te&&!!y.sheenColorMap,Ce=te&&!!y.sheenRoughnessMap,nt=!!y.specularMap,Je=!!y.specularColorMap,xt=!!y.specularIntensityMap,W=Oe&&!!y.transmissionMap,me=Oe&&!!y.thicknessMap,ee=!!y.gradientMap,ie=!!y.alphaMap,ye=y.alphaTest>0,_e=!!y.alphaHash,Ye=!!y.extensions,Tt=yi;y.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Tt=n.toneMapping);let Gt={shaderID:B,shaderType:y.type,shaderName:y.name,vertexShader:Z,fragmentShader:X,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:oe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:ae,batchingColor:ae&&R._colorsTexture!==null,instancing:J,instancingColor:J&&R.instanceColor!==null,instancingMorph:J&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ps,alphaToCoverage:!!y.alphaToCoverage,map:Te,matcap:Me,envMap:ge,envMapMode:ge&&O.mapping,envMapCubeUVHeight:N,aoMap:k,lightMap:qe,bumpMap:be,normalMap:Ie,displacementMap:f&&fe,emissiveMap:rt,normalMapObjectSpace:Ie&&y.normalMapType===Ud,normalMapTangentSpace:Ie&&y.normalMapType===Zh,metalnessMap:ke,roughnessMap:L,anisotropy:S,anisotropyMap:xe,clearcoat:$,clearcoatMap:Ae,clearcoatNormalMap:it,clearcoatRoughnessMap:he,dispersion:ne,iridescence:le,iridescenceMap:Re,iridescenceThicknessMap:ze,sheen:te,sheenColorMap:Ge,sheenRoughnessMap:Ce,specularMap:nt,specularColorMap:Je,specularIntensityMap:xt,transmission:Oe,transmissionMap:W,thicknessMap:me,gradientMap:ee,opaque:y.transparent===!1&&y.blending===fs&&y.alphaToCoverage===!1,alphaMap:ie,alphaTest:ye,alphaHash:_e,combine:y.combine,mapUv:Te&&x(y.map.channel),aoMapUv:k&&x(y.aoMap.channel),lightMapUv:qe&&x(y.lightMap.channel),bumpMapUv:be&&x(y.bumpMap.channel),normalMapUv:Ie&&x(y.normalMap.channel),displacementMapUv:fe&&x(y.displacementMap.channel),emissiveMapUv:rt&&x(y.emissiveMap.channel),metalnessMapUv:ke&&x(y.metalnessMap.channel),roughnessMapUv:L&&x(y.roughnessMap.channel),anisotropyMapUv:xe&&x(y.anisotropyMap.channel),clearcoatMapUv:Ae&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:it&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&x(y.sheenRoughnessMap.channel),specularMapUv:nt&&x(y.specularMap.channel),specularColorMapUv:Je&&x(y.specularColorMap.channel),specularIntensityMapUv:xt&&x(y.specularIntensityMap.channel),transmissionMapUv:W&&x(y.transmissionMap.channel),thicknessMapUv:me&&x(y.thicknessMap.channel),alphaMapUv:ie&&x(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ie||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!P.attributes.uv&&(Te||ie),fog:!!C,useFog:y.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:we,skinning:R.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:V,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&_.length>0,shadowMapType:n.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Te&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===mt,decodeVideoTextureEmissive:rt&&y.emissiveMap.isVideoTexture===!0&&st.getTransfer(y.emissiveMap.colorSpace)===mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ct,flipSided:y.side===Yt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ye&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&y.extensions.multiDraw===!0||ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function d(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let _ in y.defines)M.push(_),M.push(y.defines[_]);return y.isRawShaderMaterial===!1&&(v(M,y),w(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function w(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function b(y){let M=g[y.type],_;if(M){let A=Nn[M];_=of.clone(A.uniforms)}else _=y.uniforms;return _}function F(y,M){let _;for(let A=0,R=h.length;A<R;A++){let C=h[A];if(C.cacheKey===M){_=C,++_.usedTimes;break}}return _===void 0&&(_=new mg(n,M,y,r),h.push(_)),_}function I(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function D(y){l.remove(y)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:F,releaseProgram:I,releaseShaderCache:D,programs:h,dispose:U}}function _g(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function vg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function wh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Th(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(p,f,u,g,x,m){let d=n[e];return d===void 0?(d={id:p.id,object:p,geometry:f,material:u,groupOrder:g,renderOrder:p.renderOrder,z:x,group:m},n[e]=d):(d.id=p.id,d.object=p,d.geometry=f,d.material=u,d.groupOrder=g,d.renderOrder=p.renderOrder,d.z=x,d.group=m),e++,d}function o(p,f,u,g,x,m){let d=a(p,f,u,g,x,m);u.transmission>0?i.push(d):u.transparent===!0?s.push(d):t.push(d)}function l(p,f,u,g,x,m){let d=a(p,f,u,g,x,m);u.transmission>0?i.unshift(d):u.transparent===!0?s.unshift(d):t.unshift(d)}function c(p,f){t.length>1&&t.sort(p||vg),i.length>1&&i.sort(f||wh),s.length>1&&s.sort(f||wh)}function h(){for(let p=e,f=n.length;p<f;p++){let u=n[p];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function yg(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Th,n.set(i,[a])):s>=r.length?(a=new Th,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Mg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new We};break;case"SpotLight":t={position:new z,direction:new z,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function bg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Sg=0;function Eg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wg(n){let e=new Mg,t=bg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new ft,a=new ft;function o(c){let h=0,p=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let u=0,g=0,x=0,m=0,d=0,v=0,w=0,b=0,F=0,I=0,D=0;c.sort(Eg);for(let y=0,M=c.length;y<M;y++){let _=c[y],A=_.color,R=_.intensity,C=_.distance,P=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)h+=A.r*R,p+=A.g*R,f+=A.b*R;else if(_.isLightProbe){for(let E=0;E<9;E++)i.probe[E].addScaledVector(_.sh.coefficients[E],R);D++}else if(_.isDirectionalLight){let E=e.get(_);if(E.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let O=_.shadow,N=t.get(_);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,i.directionalShadow[u]=N,i.directionalShadowMap[u]=P,i.directionalShadowMatrix[u]=_.shadow.matrix,v++}i.directional[u]=E,u++}else if(_.isSpotLight){let E=e.get(_);E.position.setFromMatrixPosition(_.matrixWorld),E.color.copy(A).multiplyScalar(R),E.distance=C,E.coneCos=Math.cos(_.angle),E.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),E.decay=_.decay,i.spot[x]=E;let O=_.shadow;if(_.map&&(i.spotLightMap[F]=_.map,F++,O.updateMatrices(_),_.castShadow&&I++),i.spotLightMatrix[x]=O.matrix,_.castShadow){let N=t.get(_);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=P,b++}x++}else if(_.isRectAreaLight){let E=e.get(_);E.color.copy(A).multiplyScalar(R),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),i.rectArea[m]=E,m++}else if(_.isPointLight){let E=e.get(_);if(E.color.copy(_.color).multiplyScalar(_.intensity),E.distance=_.distance,E.decay=_.decay,_.castShadow){let O=_.shadow,N=t.get(_);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,N.shadowCameraNear=O.camera.near,N.shadowCameraFar=O.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=P,i.pointShadowMatrix[g]=_.shadow.matrix,w++}i.point[g]=E,g++}else if(_.isHemisphereLight){let E=e.get(_);E.skyColor.copy(_.color).multiplyScalar(R),E.groundColor.copy(_.groundColor).multiplyScalar(R),i.hemi[d]=E,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;let U=i.hash;(U.directionalLength!==u||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==d||U.numDirectionalShadows!==v||U.numPointShadows!==w||U.numSpotShadows!==b||U.numSpotMaps!==F||U.numLightProbes!==D)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=b+F-I,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=D,U.directionalLength=u,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=d,U.numDirectionalShadows=v,U.numPointShadows=w,U.numSpotShadows=b,U.numSpotMaps=F,U.numLightProbes=D,i.version=Sg++)}function l(c,h){let p=0,f=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let w=c[d];if(w.isDirectionalLight){let b=i.directional[p];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(w.isSpotLight){let b=i.spot[u];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(w.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Ah(n){let e=new wg(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Tg(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ah(n),e.set(s,[o])):r>=a.length?(o=new Ah(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ml=class extends Ei{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends Ei{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rg=`uniform sampler2D shadow_pass;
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
}`;function Cg(n,e,t){let i=new er,s=new Le,r=new Le,a=new Rt,o=new Ml({depthPacking:Dd}),l=new bl,c={},h=t.maxTextureSize,p={[Mi]:Yt,[Yt]:Mi,[ct]:ct},f=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Ag,fragmentShader:Rg}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bh;let d=this.type;this.render=function(I,D,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let y=n.getRenderTarget(),M=n.getActiveCubeFace(),_=n.getActiveMipmapLevel(),A=n.state;A.setBlending(vi),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let R=d!==jn&&this.type===jn,C=d===jn&&this.type!==jn;for(let P=0,E=I.length;P<E;P++){let O=I[P],N=O.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let B=N.getFrameExtents();if(s.multiply(B),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,N.mapSize.y=r.y)),N.map===null||R===!0||C===!0){let H=this.type!==jn?{minFilter:jt,magFilter:jt}:{};N.map!==null&&N.map.dispose(),N.map=new ii(s.x,s.y,H),N.map.texture.name=O.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let G=N.getViewportCount();for(let H=0;H<G;H++){let V=N.getViewport(H);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),A.viewport(a),N.updateMatrices(O,H),i=N.getFrustum(),b(D,U,N.camera,O,this.type)}N.isPointLightShadow!==!0&&this.type===jn&&v(N,U),N.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(y,M,_)};function v(I,D){let U=e.update(x);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,u.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ii(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(D,null,U,f,x,null),u.uniforms.shadow_pass.value=I.mapPass.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(D,null,U,u,x,null)}function w(I,D,U,y){let M=null,_=U.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(_!==void 0)M=_;else if(M=U.isPointLight===!0?l:o,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let A=M.uuid,R=D.uuid,C=c[A];C===void 0&&(C={},c[A]=C);let P=C[R];P===void 0&&(P=M.clone(),C[R]=P,D.addEventListener("dispose",F)),M=P}if(M.visible=D.visible,M.wireframe=D.wireframe,y===jn?M.side=D.shadowSide!==null?D.shadowSide:D.side:M.side=D.shadowSide!==null?D.shadowSide:p[D.side],M.alphaMap=D.alphaMap,M.alphaTest=D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let A=n.properties.get(M);A.light=U}return M}function b(I,D,U,y,M){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===jn)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,I.matrixWorld);let R=e.update(I),C=I.material;if(Array.isArray(C)){let P=R.groups;for(let E=0,O=P.length;E<O;E++){let N=P[E],B=C[N.materialIndex];if(B&&B.visible){let G=w(I,B,y,M);I.onBeforeShadow(n,I,D,U,R,G,N),n.renderBufferDirect(U,null,R,G,I,N),I.onAfterShadow(n,I,D,U,R,G,N)}}}else if(C.visible){let P=w(I,C,y,M);I.onBeforeShadow(n,I,D,U,R,P,null),n.renderBufferDirect(U,null,R,P,I,null),I.onAfterShadow(n,I,D,U,R,P,null)}}let A=I.children;for(let R=0,C=A.length;R<C;R++)b(A[R],D,U,y,M)}function F(I){I.target.removeEventListener("dispose",F);for(let U in c){let y=c[U],M=I.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var Pg={[To]:Ao,[Ro]:Io,[Co]:Lo,[xs]:Po,[Ao]:To,[Io]:Ro,[Lo]:Co,[Po]:xs};function Ig(n,e){function t(){let W=!1,me=new Rt,ee=null,ie=new Rt(0,0,0,0);return{setMask:function(ye){ee!==ye&&!W&&(n.colorMask(ye,ye,ye,ye),ee=ye)},setLocked:function(ye){W=ye},setClear:function(ye,_e,Ye,Tt,Gt){Gt===!0&&(ye*=Tt,_e*=Tt,Ye*=Tt),me.set(ye,_e,Ye,Tt),ie.equals(me)===!1&&(n.clearColor(ye,_e,Ye,Tt),ie.copy(me))},reset:function(){W=!1,ee=null,ie.set(-1,0,0,0)}}}function i(){let W=!1,me=!1,ee=null,ie=null,ye=null;return{setReversed:function(_e){if(me!==_e){let Ye=e.get("EXT_clip_control");me?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);let Tt=ye;ye=null,this.setClear(Tt)}me=_e},getReversed:function(){return me},setTest:function(_e){_e?re(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(_e){ee!==_e&&!W&&(n.depthMask(_e),ee=_e)},setFunc:function(_e){if(me&&(_e=Pg[_e]),ie!==_e){switch(_e){case To:n.depthFunc(n.NEVER);break;case Ao:n.depthFunc(n.ALWAYS);break;case Ro:n.depthFunc(n.LESS);break;case xs:n.depthFunc(n.LEQUAL);break;case Co:n.depthFunc(n.EQUAL);break;case Po:n.depthFunc(n.GEQUAL);break;case Io:n.depthFunc(n.GREATER);break;case Lo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=_e}},setLocked:function(_e){W=_e},setClear:function(_e){ye!==_e&&(me&&(_e=1-_e),n.clearDepth(_e),ye=_e)},reset:function(){W=!1,ee=null,ie=null,ye=null,me=!1}}}function s(){let W=!1,me=null,ee=null,ie=null,ye=null,_e=null,Ye=null,Tt=null,Gt=null;return{setTest:function(pt){W||(pt?re(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(pt){me!==pt&&!W&&(n.stencilMask(pt),me=pt)},setFunc:function(pt,_n,Wn){(ee!==pt||ie!==_n||ye!==Wn)&&(n.stencilFunc(pt,_n,Wn),ee=pt,ie=_n,ye=Wn)},setOp:function(pt,_n,Wn){(_e!==pt||Ye!==_n||Tt!==Wn)&&(n.stencilOp(pt,_n,Wn),_e=pt,Ye=_n,Tt=Wn)},setLocked:function(pt){W=pt},setClear:function(pt){Gt!==pt&&(n.clearStencil(pt),Gt=pt)},reset:function(){W=!1,me=null,ee=null,ie=null,ye=null,_e=null,Ye=null,Tt=null,Gt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},p={},f=new WeakMap,u=[],g=null,x=!1,m=null,d=null,v=null,w=null,b=null,F=null,I=null,D=new We(0,0,0),U=0,y=!1,M=null,_=null,A=null,R=null,C=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,O=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(N)[1]),E=O>=1):N.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),E=O>=2);let B=null,G={},H=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),Z=new Rt().fromArray(H),X=new Rt().fromArray(V);function Q(W,me,ee,ie){let ye=new Uint8Array(4),_e=n.createTexture();n.bindTexture(W,_e),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<ee;Ye++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(me+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return _e}let oe={};oe[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),oe[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),oe[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(n.DEPTH_TEST),a.setFunc(xs),be(!1),Ie(Cc),re(n.CULL_FACE),k(vi);function re(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function we(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function J(W,me){return p[W]!==me?(n.bindFramebuffer(W,me),p[W]=me,W===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=me),W===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=me),!0):!1}function ae(W,me){let ee=u,ie=!1;if(W){ee=f.get(me),ee===void 0&&(ee=[],f.set(me,ee));let ye=W.textures;if(ee.length!==ye.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,Ye=ye.length;_e<Ye;_e++)ee[_e]=n.COLOR_ATTACHMENT0+_e;ee.length=ye.length,ie=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,ie=!0);ie&&n.drawBuffers(ee)}function Te(W){return g!==W?(n.useProgram(W),g=W,!0):!1}let Me={[ki]:n.FUNC_ADD,[rd]:n.FUNC_SUBTRACT,[ad]:n.FUNC_REVERSE_SUBTRACT};Me[od]=n.MIN,Me[ld]=n.MAX;let ge={[cd]:n.ZERO,[hd]:n.ONE,[ud]:n.SRC_COLOR,[Eo]:n.SRC_ALPHA,[xd]:n.SRC_ALPHA_SATURATE,[md]:n.DST_COLOR,[fd]:n.DST_ALPHA,[dd]:n.ONE_MINUS_SRC_COLOR,[wo]:n.ONE_MINUS_SRC_ALPHA,[gd]:n.ONE_MINUS_DST_COLOR,[pd]:n.ONE_MINUS_DST_ALPHA,[_d]:n.CONSTANT_COLOR,[vd]:n.ONE_MINUS_CONSTANT_COLOR,[yd]:n.CONSTANT_ALPHA,[Md]:n.ONE_MINUS_CONSTANT_ALPHA};function k(W,me,ee,ie,ye,_e,Ye,Tt,Gt,pt){if(W===vi){x===!0&&(we(n.BLEND),x=!1);return}if(x===!1&&(re(n.BLEND),x=!0),W!==sd){if(W!==m||pt!==y){if((d!==ki||b!==ki)&&(n.blendEquation(n.FUNC_ADD),d=ki,b=ki),pt)switch(W){case fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pc:n.blendFunc(n.ONE,n.ONE);break;case Ic:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ic:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}v=null,w=null,F=null,I=null,D.set(0,0,0),U=0,m=W,y=pt}return}ye=ye||me,_e=_e||ee,Ye=Ye||ie,(me!==d||ye!==b)&&(n.blendEquationSeparate(Me[me],Me[ye]),d=me,b=ye),(ee!==v||ie!==w||_e!==F||Ye!==I)&&(n.blendFuncSeparate(ge[ee],ge[ie],ge[_e],ge[Ye]),v=ee,w=ie,F=_e,I=Ye),(Tt.equals(D)===!1||Gt!==U)&&(n.blendColor(Tt.r,Tt.g,Tt.b,Gt),D.copy(Tt),U=Gt),m=W,y=!1}function qe(W,me){W.side===ct?we(n.CULL_FACE):re(n.CULL_FACE);let ee=W.side===Yt;me&&(ee=!ee),be(ee),W.blending===fs&&W.transparent===!1?k(vi):k(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let ie=W.stencilWrite;o.setTest(ie),ie&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),rt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(W){M!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),M=W)}function Ie(W){W!==td?(re(n.CULL_FACE),W!==_&&(W===Cc?n.cullFace(n.BACK):W===nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),_=W}function fe(W){W!==A&&(E&&n.lineWidth(W),A=W)}function rt(W,me,ee){W?(re(n.POLYGON_OFFSET_FILL),(R!==me||C!==ee)&&(n.polygonOffset(me,ee),R=me,C=ee)):we(n.POLYGON_OFFSET_FILL)}function ke(W){W?re(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function L(W){W===void 0&&(W=n.TEXTURE0+P-1),B!==W&&(n.activeTexture(W),B=W)}function S(W,me,ee){ee===void 0&&(B===null?ee=n.TEXTURE0+P-1:ee=B);let ie=G[ee];ie===void 0&&(ie={type:void 0,texture:void 0},G[ee]=ie),(ie.type!==W||ie.texture!==me)&&(B!==ee&&(n.activeTexture(ee),B=ee),n.bindTexture(W,me||oe[W]),ie.type=W,ie.texture=me)}function $(){let W=G[B];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ne(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function le(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function te(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Oe(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function it(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function he(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Re(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ze(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ge(W){Z.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Z.copy(W))}function Ce(W){X.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),X.copy(W))}function nt(W,me){let ee=c.get(me);ee===void 0&&(ee=new WeakMap,c.set(me,ee));let ie=ee.get(W);ie===void 0&&(ie=n.getUniformBlockIndex(me,W.name),ee.set(W,ie))}function Je(W,me){let ie=c.get(me).get(W);l.get(me)!==ie&&(n.uniformBlockBinding(me,ie,W.__bindingPointIndex),l.set(me,ie))}function xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},B=null,G={},p={},f=new WeakMap,u=[],g=null,x=!1,m=null,d=null,v=null,w=null,b=null,F=null,I=null,D=new We(0,0,0),U=0,y=!1,M=null,_=null,A=null,R=null,C=null,Z.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:we,bindFramebuffer:J,drawBuffers:ae,useProgram:Te,setBlending:k,setMaterial:qe,setFlipSided:be,setCullFace:Ie,setLineWidth:fe,setPolygonOffset:rt,setScissorTest:ke,activeTexture:L,bindTexture:S,unbindTexture:$,compressedTexImage2D:ne,compressedTexImage3D:le,texImage2D:Re,texImage3D:ze,updateUBOMapping:nt,uniformBlockBinding:Je,texStorage2D:it,texStorage3D:he,texSubImage2D:te,texSubImage3D:Oe,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ae,scissor:Ge,viewport:Ce,reset:xt}}function Rh(n,e,t,i){let s=Lg(i);switch(t){case Gh:return n*e;case Xh:return n*e;case qh:return n*e*2;case Kl:return n*e/s.components*s.byteLength;case Ql:return n*e/s.components*s.byteLength;case Yh:return n*e*2/s.components*s.byteLength;case ec:return n*e*2/s.components*s.byteLength;case Wh:return n*e*3/s.components*s.byteLength;case Sn:return n*e*4/s.components*s.byteLength;case tc:return n*e*4/s.components*s.byteLength;case qr:case Yr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $r:case Zr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oo:case ko:return Math.max(n,16)*Math.max(e,8)/4;case Fo:case Bo:return Math.max(n,8)*Math.max(e,8)/2;case zo:case Ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $o:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Jr:case il:case sl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $h:case rl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case al:case ol:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lg(n){switch(n){case ni:case zh:return{byteLength:1,components:1};case Qs:case Hh:case rr:return{byteLength:2,components:1};case Jl:case jl:return{byteLength:2,components:4};case Gi:case Zl:case On:return{byteLength:4,components:1};case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Dg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap,p,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return u?new OffscreenCanvas(L,S):Qr("canvas")}function x(L,S,$){let ne=1,le=ke(L);if((le.width>$||le.height>$)&&(ne=$/Math.max(le.width,le.height)),ne<1)if(typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&L instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&L instanceof ImageBitmap||typeof VideoFrame!="undefined"&&L instanceof VideoFrame){let te=Math.floor(ne*le.width),Oe=Math.floor(ne*le.height);p===void 0&&(p=g(te,Oe));let xe=S?g(te,Oe):p;return xe.width=te,xe.height=Oe,xe.getContext("2d").drawImage(L,0,0,te,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+te+"x"+Oe+")."),xe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function m(L){return L.generateMipmaps}function d(L){n.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(L,S,$,ne,le=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let te=S;if(S===n.RED&&($===n.FLOAT&&(te=n.R32F),$===n.HALF_FLOAT&&(te=n.R16F),$===n.UNSIGNED_BYTE&&(te=n.R8)),S===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(te=n.R8UI),$===n.UNSIGNED_SHORT&&(te=n.R16UI),$===n.UNSIGNED_INT&&(te=n.R32UI),$===n.BYTE&&(te=n.R8I),$===n.SHORT&&(te=n.R16I),$===n.INT&&(te=n.R32I)),S===n.RG&&($===n.FLOAT&&(te=n.RG32F),$===n.HALF_FLOAT&&(te=n.RG16F),$===n.UNSIGNED_BYTE&&(te=n.RG8)),S===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(te=n.RG8UI),$===n.UNSIGNED_SHORT&&(te=n.RG16UI),$===n.UNSIGNED_INT&&(te=n.RG32UI),$===n.BYTE&&(te=n.RG8I),$===n.SHORT&&(te=n.RG16I),$===n.INT&&(te=n.RG32I)),S===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(te=n.RGB8UI),$===n.UNSIGNED_SHORT&&(te=n.RGB16UI),$===n.UNSIGNED_INT&&(te=n.RGB32UI),$===n.BYTE&&(te=n.RGB8I),$===n.SHORT&&(te=n.RGB16I),$===n.INT&&(te=n.RGB32I)),S===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),$===n.UNSIGNED_INT&&(te=n.RGBA32UI),$===n.BYTE&&(te=n.RGBA8I),$===n.SHORT&&(te=n.RGBA16I),$===n.INT&&(te=n.RGBA32I)),S===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),S===n.RGBA){let Oe=le?wa:st.getTransfer(ne);$===n.FLOAT&&(te=n.RGBA32F),$===n.HALF_FLOAT&&(te=n.RGBA16F),$===n.UNSIGNED_BYTE&&(te=Oe===mt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function b(L,S){let $;return L?S===null||S===Gi||S===ys?$=n.DEPTH24_STENCIL8:S===On?$=n.DEPTH32F_STENCIL8:S===Qs&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Gi||S===ys?$=n.DEPTH_COMPONENT24:S===On?$=n.DEPTH_COMPONENT32F:S===Qs&&($=n.DEPTH_COMPONENT16),$}function F(L,S){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==jt&&L.minFilter!==Fn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function I(L){let S=L.target;S.removeEventListener("dispose",I),U(S),S.isVideoTexture&&h.delete(S)}function D(L){let S=L.target;S.removeEventListener("dispose",D),M(S)}function U(L){let S=i.get(L);if(S.__webglInit===void 0)return;let $=L.source,ne=f.get($);if(ne){let le=ne[S.__cacheKey];le.usedTimes--,le.usedTimes===0&&y(L),Object.keys(ne).length===0&&f.delete($)}i.remove(L)}function y(L){let S=i.get(L);n.deleteTexture(S.__webglTexture);let $=L.source,ne=f.get($);delete ne[S.__cacheKey],a.memory.textures--}function M(L){let S=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(S.__webglFramebuffer[ne]))for(let le=0;le<S.__webglFramebuffer[ne].length;le++)n.deleteFramebuffer(S.__webglFramebuffer[ne][le]);else n.deleteFramebuffer(S.__webglFramebuffer[ne]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ne])}else{if(Array.isArray(S.__webglFramebuffer))for(let ne=0;ne<S.__webglFramebuffer.length;ne++)n.deleteFramebuffer(S.__webglFramebuffer[ne]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ne=0;ne<S.__webglColorRenderbuffer.length;ne++)S.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ne]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let $=L.textures;for(let ne=0,le=$.length;ne<le;ne++){let te=i.get($[ne]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),a.memory.textures--),i.remove($[ne])}i.remove(L)}let _=0;function A(){_=0}function R(){let L=_;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),_+=1,L}function C(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function P(L,S){let $=i.get(L);if(L.isVideoTexture&&fe(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){let ne=L.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X($,L,S);return}}t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+S)}function E(L,S){let $=i.get(L);if(L.version>0&&$.__version!==L.version){X($,L,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+S)}function O(L,S){let $=i.get(L);if(L.version>0&&$.__version!==L.version){X($,L,S);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+S)}function N(L,S){let $=i.get(L);if(L.version>0&&$.__version!==L.version){Q($,L,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+S)}let B={[Ks]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[No]:n.MIRRORED_REPEAT},G={[jt]:n.NEAREST,[Id]:n.NEAREST_MIPMAP_NEAREST,[yr]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[Va]:n.LINEAR_MIPMAP_NEAREST,[Vi]:n.LINEAR_MIPMAP_LINEAR},H={[Nd]:n.NEVER,[Hd]:n.ALWAYS,[Fd]:n.LESS,[Jh]:n.LEQUAL,[Od]:n.EQUAL,[zd]:n.GEQUAL,[Bd]:n.GREATER,[kd]:n.NOTEQUAL};function V(L,S){if(S.type===On&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Fn||S.magFilter===Va||S.magFilter===yr||S.magFilter===Vi||S.minFilter===Fn||S.minFilter===Va||S.minFilter===yr||S.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,B[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,B[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,B[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,G[S.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,G[S.minFilter]),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,H[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===jt||S.minFilter!==yr&&S.minFilter!==Vi||S.type===On&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Z(L,S){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",I));let ne=S.source,le=f.get(ne);le===void 0&&(le={},f.set(ne,le));let te=C(S);if(te!==L.__cacheKey){le[te]===void 0&&(le[te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),le[te].usedTimes++;let Oe=le[L.__cacheKey];Oe!==void 0&&(le[L.__cacheKey].usedTimes--,Oe.usedTimes===0&&y(S)),L.__cacheKey=te,L.__webglTexture=le[te].texture}return $}function X(L,S,$){let ne=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ne=n.TEXTURE_3D);let le=Z(L,S),te=S.source;t.bindTexture(ne,L.__webglTexture,n.TEXTURE0+$);let Oe=i.get(te);if(te.version!==Oe.__version||le===!0){t.activeTexture(n.TEXTURE0+$);let xe=st.getPrimaries(st.workingColorSpace),Ae=S.colorSpace===_i?null:st.getPrimaries(S.colorSpace),it=S.colorSpace===_i||xe===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let he=x(S.image,!1,s.maxTextureSize);he=rt(S,he);let Re=r.convert(S.format,S.colorSpace),ze=r.convert(S.type),Ge=w(S.internalFormat,Re,ze,S.colorSpace,S.isVideoTexture);V(ne,S);let Ce,nt=S.mipmaps,Je=S.isVideoTexture!==!0,xt=Oe.__version===void 0||le===!0,W=te.dataReady,me=F(S,he);if(S.isDepthTexture)Ge=b(S.format===Ms,S.type),xt&&(Je?t.texStorage2D(n.TEXTURE_2D,1,Ge,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,Ge,he.width,he.height,0,Re,ze,null));else if(S.isDataTexture)if(nt.length>0){Je&&xt&&t.texStorage2D(n.TEXTURE_2D,me,Ge,nt[0].width,nt[0].height);for(let ee=0,ie=nt.length;ee<ie;ee++)Ce=nt[ee],Je?W&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Ce.width,Ce.height,Re,ze,Ce.data):t.texImage2D(n.TEXTURE_2D,ee,Ge,Ce.width,Ce.height,0,Re,ze,Ce.data);S.generateMipmaps=!1}else Je?(xt&&t.texStorage2D(n.TEXTURE_2D,me,Ge,he.width,he.height),W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he.width,he.height,Re,ze,he.data)):t.texImage2D(n.TEXTURE_2D,0,Ge,he.width,he.height,0,Re,ze,he.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Je&&xt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Ge,nt[0].width,nt[0].height,he.depth);for(let ee=0,ie=nt.length;ee<ie;ee++)if(Ce=nt[ee],S.format!==Sn)if(Re!==null)if(Je){if(W)if(S.layerUpdates.size>0){let ye=Rh(Ce.width,Ce.height,S.format,S.type);for(let _e of S.layerUpdates){let Ye=Ce.data.subarray(_e*ye/Ce.data.BYTES_PER_ELEMENT,(_e+1)*ye/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,_e,Ce.width,Ce.height,1,Re,Ye)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,Ce.width,Ce.height,he.depth,Re,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,Ge,Ce.width,Ce.height,he.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,Ce.width,Ce.height,he.depth,Re,ze,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,Ge,Ce.width,Ce.height,he.depth,0,Re,ze,Ce.data)}else{Je&&xt&&t.texStorage2D(n.TEXTURE_2D,me,Ge,nt[0].width,nt[0].height);for(let ee=0,ie=nt.length;ee<ie;ee++)Ce=nt[ee],S.format!==Sn?Re!==null?Je?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,Ce.width,Ce.height,Re,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,Ge,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?W&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Ce.width,Ce.height,Re,ze,Ce.data):t.texImage2D(n.TEXTURE_2D,ee,Ge,Ce.width,Ce.height,0,Re,ze,Ce.data)}else if(S.isDataArrayTexture)if(Je){if(xt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Ge,he.width,he.height,he.depth),W)if(S.layerUpdates.size>0){let ee=Rh(he.width,he.height,S.format,S.type);for(let ie of S.layerUpdates){let ye=he.data.subarray(ie*ee/he.data.BYTES_PER_ELEMENT,(ie+1)*ee/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,he.width,he.height,1,Re,ze,ye)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Re,ze,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,he.width,he.height,he.depth,0,Re,ze,he.data);else if(S.isData3DTexture)Je?(xt&&t.texStorage3D(n.TEXTURE_3D,me,Ge,he.width,he.height,he.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Re,ze,he.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,he.width,he.height,he.depth,0,Re,ze,he.data);else if(S.isFramebufferTexture){if(xt)if(Je)t.texStorage2D(n.TEXTURE_2D,me,Ge,he.width,he.height);else{let ee=he.width,ie=he.height;for(let ye=0;ye<me;ye++)t.texImage2D(n.TEXTURE_2D,ye,Ge,ee,ie,0,Re,ze,null),ee>>=1,ie>>=1}}else if(nt.length>0){if(Je&&xt){let ee=ke(nt[0]);t.texStorage2D(n.TEXTURE_2D,me,Ge,ee.width,ee.height)}for(let ee=0,ie=nt.length;ee<ie;ee++)Ce=nt[ee],Je?W&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Re,ze,Ce):t.texImage2D(n.TEXTURE_2D,ee,Ge,Re,ze,Ce);S.generateMipmaps=!1}else if(Je){if(xt){let ee=ke(he);t.texStorage2D(n.TEXTURE_2D,me,Ge,ee.width,ee.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,ze,he)}else t.texImage2D(n.TEXTURE_2D,0,Ge,Re,ze,he);m(S)&&d(ne),Oe.__version=te.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Q(L,S,$){if(S.image.length!==6)return;let ne=Z(L,S),le=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+$);let te=i.get(le);if(le.version!==te.__version||ne===!0){t.activeTexture(n.TEXTURE0+$);let Oe=st.getPrimaries(st.workingColorSpace),xe=S.colorSpace===_i?null:st.getPrimaries(S.colorSpace),Ae=S.colorSpace===_i||Oe===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let it=S.isCompressedTexture||S.image[0].isCompressedTexture,he=S.image[0]&&S.image[0].isDataTexture,Re=[];for(let ie=0;ie<6;ie++)!it&&!he?Re[ie]=x(S.image[ie],!0,s.maxCubemapSize):Re[ie]=he?S.image[ie].image:S.image[ie],Re[ie]=rt(S,Re[ie]);let ze=Re[0],Ge=r.convert(S.format,S.colorSpace),Ce=r.convert(S.type),nt=w(S.internalFormat,Ge,Ce,S.colorSpace),Je=S.isVideoTexture!==!0,xt=te.__version===void 0||ne===!0,W=le.dataReady,me=F(S,ze);V(n.TEXTURE_CUBE_MAP,S);let ee;if(it){Je&&xt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,nt,ze.width,ze.height);for(let ie=0;ie<6;ie++){ee=Re[ie].mipmaps;for(let ye=0;ye<ee.length;ye++){let _e=ee[ye];S.format!==Sn?Ge!==null?Je?W&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye,0,0,_e.width,_e.height,Ge,_e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye,nt,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye,0,0,_e.width,_e.height,Ge,Ce,_e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye,nt,_e.width,_e.height,0,Ge,Ce,_e.data)}}}else{if(ee=S.mipmaps,Je&&xt){ee.length>0&&me++;let ie=ke(Re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,nt,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(he){Je?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Re[ie].width,Re[ie].height,Ge,Ce,Re[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,nt,Re[ie].width,Re[ie].height,0,Ge,Ce,Re[ie].data);for(let ye=0;ye<ee.length;ye++){let Ye=ee[ye].image[ie].image;Je?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye+1,0,0,Ye.width,Ye.height,Ge,Ce,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye+1,nt,Ye.width,Ye.height,0,Ge,Ce,Ye.data)}}else{Je?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ge,Ce,Re[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,nt,Ge,Ce,Re[ie]);for(let ye=0;ye<ee.length;ye++){let _e=ee[ye];Je?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye+1,0,0,Ge,Ce,_e.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye+1,nt,Ge,Ce,_e.image[ie])}}}m(S)&&d(n.TEXTURE_CUBE_MAP),te.__version=le.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function oe(L,S,$,ne,le,te){let Oe=r.convert($.format,$.colorSpace),xe=r.convert($.type),Ae=w($.internalFormat,Oe,xe,$.colorSpace),it=i.get(S),he=i.get($);if(he.__renderTarget=S,!it.__hasExternalTextures){let Re=Math.max(1,S.width>>te),ze=Math.max(1,S.height>>te);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,te,Ae,Re,ze,S.depth,0,Oe,xe,null):t.texImage2D(le,te,Ae,Re,ze,0,Oe,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Ie(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,le,he.__webglTexture,0,be(S)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,le,he.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(L,S,$){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer){let ne=S.depthTexture,le=ne&&ne.isDepthTexture?ne.type:null,te=b(S.stencilBuffer,le),Oe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=be(S);Ie(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,te,S.width,S.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,te,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,te,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,L)}else{let ne=S.textures;for(let le=0;le<ne.length;le++){let te=ne[le],Oe=r.convert(te.format,te.colorSpace),xe=r.convert(te.type),Ae=w(te.internalFormat,Oe,xe,te.colorSpace),it=be(S);$&&Ie(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,it,Ae,S.width,S.height):Ie(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,Ae,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=i.get(S.depthTexture);ne.__renderTarget=S,(!ne.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),P(S.depthTexture,0);let le=ne.__webglTexture,te=be(S);if(S.depthTexture.format===ps)Ie(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(S.depthTexture.format===Ms)Ie(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function J(L){let S=i.get(L),$=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let ne=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ne){let le=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ne.removeEventListener("dispose",le)};ne.addEventListener("dispose",le),S.__depthDisposeCallback=le}S.__boundDepthTexture=ne}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");we(S.__webglFramebuffer,L)}else if($){S.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ne]),S.__webglDepthbuffer[ne]===void 0)S.__webglDepthbuffer[ne]=n.createRenderbuffer(),re(S.__webglDepthbuffer[ne],L,!1);else{let le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=S.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,te)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),re(S.__webglDepthbuffer,L,!1);else{let ne=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(L,S,$){let ne=i.get(L);S!==void 0&&oe(ne.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&J(L)}function Te(L){let S=L.texture,$=i.get(L),ne=i.get(S);L.addEventListener("dispose",D);let le=L.textures,te=L.isWebGLCubeRenderTarget===!0,Oe=le.length>1;if(Oe||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=S.version,a.memory.textures++),te){$.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer[xe]=[];for(let Ae=0;Ae<S.mipmaps.length;Ae++)$.__webglFramebuffer[xe][Ae]=n.createFramebuffer()}else $.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer=[];for(let xe=0;xe<S.mipmaps.length;xe++)$.__webglFramebuffer[xe]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let xe=0,Ae=le.length;xe<Ae;xe++){let it=i.get(le[xe]);it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Ie(L)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let xe=0;xe<le.length;xe++){let Ae=le[xe];$.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[xe]);let it=r.convert(Ae.format,Ae.colorSpace),he=r.convert(Ae.type),Re=w(Ae.internalFormat,it,he,Ae.colorSpace,L.isXRRenderTarget===!0),ze=be(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Re,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,$.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),re($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),V(n.TEXTURE_CUBE_MAP,S);for(let xe=0;xe<6;xe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)oe($.__webglFramebuffer[xe][Ae],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ae);else oe($.__webglFramebuffer[xe],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(S)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let xe=0,Ae=le.length;xe<Ae;xe++){let it=le[xe],he=i.get(it);t.bindTexture(n.TEXTURE_2D,he.__webglTexture),V(n.TEXTURE_2D,it),oe($.__webglFramebuffer,L,it,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,0),m(it)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xe=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,ne.__webglTexture),V(xe,S),S.mipmaps&&S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)oe($.__webglFramebuffer[Ae],L,S,n.COLOR_ATTACHMENT0,xe,Ae);else oe($.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,xe,0);m(S)&&d(xe),t.unbindTexture()}L.depthBuffer&&J(L)}function Me(L){let S=L.textures;for(let $=0,ne=S.length;$<ne;$++){let le=S[$];if(m(le)){let te=v(L),Oe=i.get(le).__webglTexture;t.bindTexture(te,Oe),d(te),t.unbindTexture()}}}let ge=[],k=[];function qe(L){if(L.samples>0){if(Ie(L)===!1){let S=L.textures,$=L.width,ne=L.height,le=n.COLOR_BUFFER_BIT,te=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(L),xe=S.length>1;if(xe)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ae]);let it=i.get(S[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,$,ne,0,0,$,ne,le,n.NEAREST),l===!0&&(ge.length=0,k.length=0,ge.push(n.COLOR_ATTACHMENT0+Ae),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ge.push(te),k.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ae]);let it=i.get(S[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,it,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let S=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function be(L){return Math.min(s.maxSamples,L.samples)}function Ie(L){let S=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function fe(L){let S=a.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function rt(L,S){let $=L.colorSpace,ne=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Ps&&$!==_i&&(st.getTransfer($)===mt?(ne!==Sn||le!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),S}function ke(L){return typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame!="undefined"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=A,this.setTexture2D=P,this.setTexture2DArray=E,this.setTexture3D=O,this.setTextureCube=N,this.rebindTextures=ae,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Ie}function Ug(n,e){function t(i,s=_i){let r,a=st.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===Jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zh)return n.BYTE;if(i===Hh)return n.SHORT;if(i===Qs)return n.UNSIGNED_SHORT;if(i===Zl)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===rr)return n.HALF_FLOAT;if(i===Gh)return n.ALPHA;if(i===Wh)return n.RGB;if(i===Sn)return n.RGBA;if(i===Xh)return n.LUMINANCE;if(i===qh)return n.LUMINANCE_ALPHA;if(i===ps)return n.DEPTH_COMPONENT;if(i===Ms)return n.DEPTH_STENCIL;if(i===Kl)return n.RED;if(i===Ql)return n.RED_INTEGER;if(i===Yh)return n.RG;if(i===ec)return n.RG_INTEGER;if(i===tc)return n.RGBA_INTEGER;if(i===qr||i===Yr||i===$r||i===Zr)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fo||i===Oo||i===Bo||i===ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zo||i===Ho||i===Vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zo||i===Ho)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Go||i===Wo||i===Xo||i===qo||i===Yo||i===$o||i===Zo||i===Jo||i===jo||i===Ko||i===Qo||i===el||i===tl||i===nl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Go)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$o)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ko)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===el)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jr||i===il||i===sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Jr)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$h||i===rl||i===al||i===ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Sl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ht=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Og=`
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

}`,El=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new nn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Bn({vertexShader:Fg,fragmentShader:Og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ce(new gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wl=class extends bi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,f=null,u=null,g=null,x=new El,m=t.getContextAttributes(),d=null,v=null,w=[],b=[],F=new Le,I=null,D=new qt;D.viewport=new Rt;let U=new qt;U.viewport=new Rt;let y=[D,U],M=new Sl,_=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=w[X];return Q===void 0&&(Q=new Zs,w[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=w[X];return Q===void 0&&(Q=new Zs,w[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=w[X];return Q===void 0&&(Q=new Zs,w[X]=Q),Q.getHandSpace()};function R(X){let Q=b.indexOf(X.inputSource);if(Q===-1)return;let oe=w[Q];oe!==void 0&&(oe.update(X.inputSource,X.frame,c||a),oe.dispatchEvent({type:X.type,data:X.inputSource}))}function C(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",P);for(let X=0;X<w.length;X++){let Q=b[X];Q!==null&&(b[X]=null,w[X].disconnect(Q))}_=null,A=null,x.reset(),e.setRenderTarget(d),u=null,f=null,p=null,s=null,v=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",C),s.addEventListener("inputsourceschange",P),m.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(F),s.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new ii(u.framebufferWidth,u.framebufferHeight,{format:Sn,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,oe=null,re=null;m.depth&&(re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=m.stencil?Ms:ps,oe=m.stencil?ys:Gi);let we={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};p=new XRWebGLBinding(s,t),f=p.createProjectionLayer(we),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ii(f.textureWidth,f.textureHeight,{format:Sn,type:ni,depthTexture:new ha(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function P(X){for(let Q=0;Q<X.removed.length;Q++){let oe=X.removed[Q],re=b.indexOf(oe);re>=0&&(b[re]=null,w[re].disconnect(oe))}for(let Q=0;Q<X.added.length;Q++){let oe=X.added[Q],re=b.indexOf(oe);if(re===-1){for(let J=0;J<w.length;J++)if(J>=b.length){b.push(oe),re=J;break}else if(b[J]===null){b[J]=oe,re=J;break}if(re===-1)break}let we=w[re];we&&we.connect(oe)}}let E=new z,O=new z;function N(X,Q,oe){E.setFromMatrixPosition(Q.matrixWorld),O.setFromMatrixPosition(oe.matrixWorld);let re=E.distanceTo(O),we=Q.projectionMatrix.elements,J=oe.projectionMatrix.elements,ae=we[14]/(we[10]-1),Te=we[14]/(we[10]+1),Me=(we[9]+1)/we[5],ge=(we[9]-1)/we[5],k=(we[8]-1)/we[0],qe=(J[8]+1)/J[0],be=ae*k,Ie=ae*qe,fe=re/(-k+qe),rt=fe*-k;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(rt),X.translateZ(fe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),we[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let ke=ae+fe,L=Te+fe,S=be-rt,$=Ie+(re-rt),ne=Me*Te/L*ke,le=ge*Te/L*ke;X.projectionMatrix.makePerspective(S,$,ne,le,ke,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function B(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,oe=X.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(oe=x.depthFar)),M.near=U.near=D.near=Q,M.far=U.far=D.far=oe,(_!==M.near||A!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),_=M.near,A=M.far),D.layers.mask=X.layers.mask|2,U.layers.mask=X.layers.mask|4,M.layers.mask=D.layers.mask|U.layers.mask;let re=X.parent,we=M.cameras;B(M,re);for(let J=0;J<we.length;J++)B(we[J],re);we.length===2?N(M,D,U):M.projectionMatrix.copy(D.projectionMatrix),G(X,M,re)};function G(X,Q,oe){oe===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(oe.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=cl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let H=null;function V(X,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){let oe=h.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let re=!1;oe.length!==M.cameras.length&&(M.cameras.length=0,re=!0);for(let J=0;J<oe.length;J++){let ae=oe[J],Te=null;if(u!==null)Te=u.getViewport(ae);else{let ge=p.getViewSubImage(f,ae);Te=ge.viewport,J===0&&(e.setRenderTargetTextures(v,ge.colorTexture,f.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(v))}let Me=y[J];Me===void 0&&(Me=new qt,Me.layers.enable(J),Me.viewport=new Rt,y[J]=Me),Me.matrix.fromArray(ae.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(ae.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Te.x,Te.y,Te.width,Te.height),J===0&&(M.matrix.copy(Me.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),re===!0&&M.cameras.push(Me)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")){let J=p.getDepthInformation(oe[0]);J&&J.isValid&&J.texture&&x.init(e,J,s.renderState)}}for(let oe=0;oe<w.length;oe++){let re=b[oe],we=w[oe];re!==null&&we!==void 0&&we.update(re,Q,c||a)}H&&H(X,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Z=new eu;Z.setAnimationLoop(V),this.setAnimationLoop=function(X){H=X},this.dispose=function(){}}},Oi=new sn,Bg=new ft;function kg(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Qh(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,w,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),p(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&u(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,v,w):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Yt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Yt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),w=v.envMap,b=v.envMapRotation;w&&(m.envMap.value=w,Oi.copy(b),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),m.envMapRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(Oi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,w){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=w*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Yt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zg(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,w){let b=w.program;i.uniformBlockBinding(v,b)}function c(v,w){let b=s[v.id];b===void 0&&(g(v),b=h(v),s[v.id]=b,v.addEventListener("dispose",m));let F=w.program;i.updateUBOMapping(v,F);let I=e.render.frame;r[v.id]!==I&&(f(v),r[v.id]=I)}function h(v){let w=p();v.__bindingPointIndex=w;let b=n.createBuffer(),F=v.__size,I=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,F,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,b),b}function p(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let w=s[v.id],b=v.uniforms,F=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let I=0,D=b.length;I<D;I++){let U=Array.isArray(b[I])?b[I]:[b[I]];for(let y=0,M=U.length;y<M;y++){let _=U[y];if(u(_,I,y,F)===!0){let A=_.__offset,R=Array.isArray(_.value)?_.value:[_.value],C=0;for(let P=0;P<R.length;P++){let E=R[P],O=x(E);typeof E=="number"||typeof E=="boolean"?(_.__data[0]=E,n.bufferSubData(n.UNIFORM_BUFFER,A+C,_.__data)):E.isMatrix3?(_.__data[0]=E.elements[0],_.__data[1]=E.elements[1],_.__data[2]=E.elements[2],_.__data[3]=0,_.__data[4]=E.elements[3],_.__data[5]=E.elements[4],_.__data[6]=E.elements[5],_.__data[7]=0,_.__data[8]=E.elements[6],_.__data[9]=E.elements[7],_.__data[10]=E.elements[8],_.__data[11]=0):(E.toArray(_.__data,C),C+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,A,_.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,w,b,F){let I=v.value,D=w+"_"+b;if(F[D]===void 0)return typeof I=="number"||typeof I=="boolean"?F[D]=I:F[D]=I.clone(),!0;{let U=F[D];if(typeof I=="number"||typeof I=="boolean"){if(U!==I)return F[D]=I,!0}else if(U.equals(I)===!1)return U.copy(I),!0}return!1}function g(v){let w=v.uniforms,b=0,F=16;for(let D=0,U=w.length;D<U;D++){let y=Array.isArray(w[D])?w[D]:[w[D]];for(let M=0,_=y.length;M<_;M++){let A=y[M],R=Array.isArray(A.value)?A.value:[A.value];for(let C=0,P=R.length;C<P;C++){let E=R[C],O=x(E),N=b%F,B=N%O.boundary,G=N+B;b+=B,G!==0&&F-G<O.storage&&(b+=F-G),A.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=b,b+=O.storage}}}let I=b%F;return I>0&&(b+=F-I),v.__size=b,v.__cache={},this}function x(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),w}function m(v){let w=v.target;w.removeEventListener("dispose",m);let b=a.indexOf(w.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function d(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var ua=class{constructor(e={}){let{canvas:t=Gd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,v=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=yi,this.toneMappingExposure=1;let b=this,F=!1,I=0,D=0,U=null,y=-1,M=null,_=new Rt,A=new Rt,R=null,C=new We(0),P=0,E=t.width,O=t.height,N=1,B=null,G=null,H=new Rt(0,0,E,O),V=new Rt(0,0,E,O),Z=!1,X=new er,Q=!1,oe=!1,re=new ft,we=new ft,J=new z,ae=new Rt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function ge(){return U===null?N:1}let k=i;function qe(T,q){return t.getContext(T,q)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yl}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",_e,!1),k===null){let q="webgl2";if(k=qe(q,T),k===null)throw qe(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let be,Ie,fe,rt,ke,L,S,$,ne,le,te,Oe,xe,Ae,it,he,Re,ze,Ge,Ce,nt,Je,xt,W;function me(){be=new n0(k),be.init(),Je=new Ug(k,be),Ie=new Jm(k,be,e,Je),fe=new Ig(k,be),Ie.reverseDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),rt=new r0(k),ke=new _g,L=new Dg(k,be,fe,ke,Ie,Je,rt),S=new Km(b),$=new t0(b),ne=new df(k),xt=new $m(k,ne),le=new i0(k,ne,rt,xt),te=new o0(k,le,ne,rt),Ge=new a0(k,Ie,L),he=new jm(ke),Oe=new xg(b,S,$,be,Ie,xt,he),xe=new kg(b,ke),Ae=new yg,it=new Tg(be),ze=new Ym(b,S,$,fe,te,u,l),Re=new Cg(b,te,Ie),W=new zg(k,rt,Ie,fe),Ce=new Zm(k,be,rt),nt=new s0(k,be,rt),rt.programs=Oe.programs,b.capabilities=Ie,b.extensions=be,b.properties=ke,b.renderLists=Ae,b.shadowMap=Re,b.state=fe,b.info=rt}me();let ee=new wl(b,k);this.xr=ee,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=be.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=be.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(T){T!==void 0&&(N=T,this.setSize(E,O,!1))},this.getSize=function(T){return T.set(E,O)},this.setSize=function(T,q,j=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}E=T,O=q,t.width=Math.floor(T*N),t.height=Math.floor(q*N),j===!0&&(t.style.width=T+"px",t.style.height=q+"px"),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(E*N,O*N).floor()},this.setDrawingBufferSize=function(T,q,j){E=T,O=q,N=j,t.width=Math.floor(T*j),t.height=Math.floor(q*j),this.setViewport(0,0,T,q)},this.getCurrentViewport=function(T){return T.copy(_)},this.getViewport=function(T){return T.copy(H)},this.setViewport=function(T,q,j,K){T.isVector4?H.set(T.x,T.y,T.z,T.w):H.set(T,q,j,K),fe.viewport(_.copy(H).multiplyScalar(N).round())},this.getScissor=function(T){return T.copy(V)},this.setScissor=function(T,q,j,K){T.isVector4?V.set(T.x,T.y,T.z,T.w):V.set(T,q,j,K),fe.scissor(A.copy(V).multiplyScalar(N).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(T){fe.setScissorTest(Z=T)},this.setOpaqueSort=function(T){B=T},this.setTransparentSort=function(T){G=T},this.getClearColor=function(T){return T.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(T=!0,q=!0,j=!0){let K=0;if(T){let Y=!1;if(U!==null){let ue=U.texture.format;Y=ue===tc||ue===ec||ue===Ql}if(Y){let ue=U.texture.type,ve=ue===ni||ue===Gi||ue===Qs||ue===ys||ue===Jl||ue===jl,Ue=ze.getClearColor(),Ne=ze.getClearAlpha(),Xe=Ue.r,$e=Ue.g,Fe=Ue.b;ve?(g[0]=Xe,g[1]=$e,g[2]=Fe,g[3]=Ne,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Xe,x[1]=$e,x[2]=Fe,x[3]=Ne,k.clearBufferiv(k.COLOR,0,x))}else K|=k.COLOR_BUFFER_BIT}q&&(K|=k.DEPTH_BUFFER_BIT),j&&(K|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ae.dispose(),it.dispose(),ke.dispose(),S.dispose(),$.dispose(),te.dispose(),xt.dispose(),W.dispose(),Oe.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Mc),ee.removeEventListener("sessionend",bc),Ii.stop()};function ie(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let T=rt.autoReset,q=Re.enabled,j=Re.autoUpdate,K=Re.needsUpdate,Y=Re.type;me(),rt.autoReset=T,Re.enabled=q,Re.autoUpdate=j,Re.needsUpdate=K,Re.type=Y}function _e(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ye(T){let q=T.target;q.removeEventListener("dispose",Ye),Tt(q)}function Tt(T){Gt(T),ke.remove(T)}function Gt(T){let q=ke.get(T).programs;q!==void 0&&(q.forEach(function(j){Oe.releaseProgram(j)}),T.isShaderMaterial&&Oe.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,j,K,Y,ue){q===null&&(q=Te);let ve=Y.isMesh&&Y.matrixWorld.determinant()<0,Ue=Ku(T,q,j,K,Y);fe.setMaterial(K,ve);let Ne=j.index,Xe=1;if(K.wireframe===!0){if(Ne=le.getWireframeAttribute(j),Ne===void 0)return;Xe=2}let $e=j.drawRange,Fe=j.attributes.position,at=$e.start*Xe,_t=($e.start+$e.count)*Xe;ue!==null&&(at=Math.max(at,ue.start*Xe),_t=Math.min(_t,(ue.start+ue.count)*Xe)),Ne!==null?(at=Math.max(at,0),_t=Math.min(_t,Ne.count)):Fe!=null&&(at=Math.max(at,0),_t=Math.min(_t,Fe.count));let vt=_t-at;if(vt<0||vt===1/0)return;xt.setup(Y,K,Ue,j,Ne);let en,ut=Ce;if(Ne!==null&&(en=ne.get(Ne),ut=nt,ut.setIndex(en)),Y.isMesh)K.wireframe===!0?(fe.setLineWidth(K.wireframeLinewidth*ge()),ut.setMode(k.LINES)):ut.setMode(k.TRIANGLES);else if(Y.isLine){let Be=K.linewidth;Be===void 0&&(Be=1),fe.setLineWidth(Be*ge()),Y.isLineSegments?ut.setMode(k.LINES):Y.isLineLoop?ut.setMode(k.LINE_LOOP):ut.setMode(k.LINE_STRIP)}else Y.isPoints?ut.setMode(k.POINTS):Y.isSprite&&ut.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)ut.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))ut.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Be=Y._multiDrawStarts,Xn=Y._multiDrawCounts,dt=Y._multiDrawCount,vn=Ne?ne.get(Ne).bytesPerElement:1,Ji=ke.get(K).currentProgram.getUniforms();for(let on=0;on<dt;on++)Ji.setValue(k,"_gl_DrawID",on),ut.render(Be[on]/vn,Xn[on])}else if(Y.isInstancedMesh)ut.renderInstances(at,vt,Y.count);else if(j.isInstancedBufferGeometry){let Be=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Xn=Math.min(j.instanceCount,Be);ut.renderInstances(at,vt,Xn)}else ut.render(at,vt)};function pt(T,q,j){T.transparent===!0&&T.side===ct&&T.forceSinglePass===!1?(T.side=Yt,T.needsUpdate=!0,vr(T,q,j),T.side=Mi,T.needsUpdate=!0,vr(T,q,j),T.side=ct):vr(T,q,j)}this.compile=function(T,q,j=null){j===null&&(j=T),d=it.get(j),d.init(q),w.push(d),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),T!==j&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),d.setupLights();let K=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ue=Y.material;if(ue)if(Array.isArray(ue))for(let ve=0;ve<ue.length;ve++){let Ue=ue[ve];pt(Ue,j,Y),K.add(Ue)}else pt(ue,j,Y),K.add(ue)}),w.pop(),d=null,K},this.compileAsync=function(T,q,j=null){let K=this.compile(T,q,j);return new Promise(Y=>{function ue(){if(K.forEach(function(ve){ke.get(ve).currentProgram.isReady()&&K.delete(ve)}),K.size===0){Y(T);return}setTimeout(ue,10)}be.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let _n=null;function Wn(T){_n&&_n(T)}function Mc(){Ii.stop()}function bc(){Ii.start()}let Ii=new eu;Ii.setAnimationLoop(Wn),typeof self!="undefined"&&Ii.setContext(self),this.setAnimationLoop=function(T){_n=T,ee.setAnimationLoop(T),T===null?Ii.stop():Ii.start()},ee.addEventListener("sessionstart",Mc),ee.addEventListener("sessionend",bc),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(q),q=ee.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,q,U),d=it.get(T,w.length),d.init(q),w.push(d),we.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),X.setFromProjectionMatrix(we),oe=this.localClippingEnabled,Q=he.init(this.clippingPlanes,oe),m=Ae.get(T,v.length),m.init(),v.push(m),ee.enabled===!0&&ee.isPresenting===!0){let ue=b.xr.getDepthSensingMesh();ue!==null&&Ha(ue,q,-1/0,b.sortObjects)}Ha(T,q,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(B,G),Me=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Me&&ze.addToRenderList(m,T),this.info.render.frame++,Q===!0&&he.beginShadows();let j=d.state.shadowsArray;Re.render(j,T,q),Q===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,Y=m.transmissive;if(d.setupLights(),q.isArrayCamera){let ue=q.cameras;if(Y.length>0)for(let ve=0,Ue=ue.length;ve<Ue;ve++){let Ne=ue[ve];Ec(K,Y,T,Ne)}Me&&ze.render(T);for(let ve=0,Ue=ue.length;ve<Ue;ve++){let Ne=ue[ve];Sc(m,T,Ne,Ne.viewport)}}else Y.length>0&&Ec(K,Y,T,q),Me&&ze.render(T),Sc(m,T,q);U!==null&&(L.updateMultisampleRenderTarget(U),L.updateRenderTargetMipmap(U)),T.isScene===!0&&T.onAfterRender(b,T,q),xt.resetDefaultState(),y=-1,M=null,w.pop(),w.length>0?(d=w[w.length-1],Q===!0&&he.setGlobalState(b.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ha(T,q,j,K){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||X.intersectsSprite(T)){K&&ae.setFromMatrixPosition(T.matrixWorld).applyMatrix4(we);let ve=te.update(T),Ue=T.material;Ue.visible&&m.push(T,ve,Ue,j,ae.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||X.intersectsObject(T))){let ve=te.update(T),Ue=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ae.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),ae.copy(ve.boundingSphere.center)),ae.applyMatrix4(T.matrixWorld).applyMatrix4(we)),Array.isArray(Ue)){let Ne=ve.groups;for(let Xe=0,$e=Ne.length;Xe<$e;Xe++){let Fe=Ne[Xe],at=Ue[Fe.materialIndex];at&&at.visible&&m.push(T,ve,at,j,ae.z,Fe)}}else Ue.visible&&m.push(T,ve,Ue,j,ae.z,null)}}let ue=T.children;for(let ve=0,Ue=ue.length;ve<Ue;ve++)Ha(ue[ve],q,j,K)}function Sc(T,q,j,K){let Y=T.opaque,ue=T.transmissive,ve=T.transparent;d.setupLightsView(j),Q===!0&&he.setGlobalState(b.clippingPlanes,j),K&&fe.viewport(_.copy(K)),Y.length>0&&_r(Y,q,j),ue.length>0&&_r(ue,q,j),ve.length>0&&_r(ve,q,j),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Ec(T,q,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[K.id]===void 0&&(d.state.transmissionRenderTarget[K.id]=new ii(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?rr:ni,minFilter:Vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let ue=d.state.transmissionRenderTarget[K.id],ve=K.viewport||_;ue.setSize(ve.z,ve.w);let Ue=b.getRenderTarget();b.setRenderTarget(ue),b.getClearColor(C),P=b.getClearAlpha(),P<1&&b.setClearColor(16777215,.5),b.clear(),Me&&ze.render(j);let Ne=b.toneMapping;b.toneMapping=yi;let Xe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),d.setupLightsView(K),Q===!0&&he.setGlobalState(b.clippingPlanes,K),_r(T,j,K),L.updateMultisampleRenderTarget(ue),L.updateRenderTargetMipmap(ue),be.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Fe=0,at=q.length;Fe<at;Fe++){let _t=q[Fe],vt=_t.object,en=_t.geometry,ut=_t.material,Be=_t.group;if(ut.side===ct&&vt.layers.test(K.layers)){let Xn=ut.side;ut.side=Yt,ut.needsUpdate=!0,wc(vt,j,K,en,ut,Be),ut.side=Xn,ut.needsUpdate=!0,$e=!0}}$e===!0&&(L.updateMultisampleRenderTarget(ue),L.updateRenderTargetMipmap(ue))}b.setRenderTarget(Ue),b.setClearColor(C,P),Xe!==void 0&&(K.viewport=Xe),b.toneMapping=Ne}function _r(T,q,j){let K=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,ue=T.length;Y<ue;Y++){let ve=T[Y],Ue=ve.object,Ne=ve.geometry,Xe=K===null?ve.material:K,$e=ve.group;Ue.layers.test(j.layers)&&wc(Ue,q,j,Ne,Xe,$e)}}function wc(T,q,j,K,Y,ue){T.onBeforeRender(b,q,j,K,Y,ue),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(b,q,j,K,T,ue),Y.transparent===!0&&Y.side===ct&&Y.forceSinglePass===!1?(Y.side=Yt,Y.needsUpdate=!0,b.renderBufferDirect(j,q,K,Y,T,ue),Y.side=Mi,Y.needsUpdate=!0,b.renderBufferDirect(j,q,K,Y,T,ue),Y.side=ct):b.renderBufferDirect(j,q,K,Y,T,ue),T.onAfterRender(b,q,j,K,Y,ue)}function vr(T,q,j){q.isScene!==!0&&(q=Te);let K=ke.get(T),Y=d.state.lights,ue=d.state.shadowsArray,ve=Y.state.version,Ue=Oe.getParameters(T,Y.state,ue,q,j),Ne=Oe.getProgramCacheKey(Ue),Xe=K.programs;K.environment=T.isMeshStandardMaterial?q.environment:null,K.fog=q.fog,K.envMap=(T.isMeshStandardMaterial?$:S).get(T.envMap||K.environment),K.envMapRotation=K.environment!==null&&T.envMap===null?q.environmentRotation:T.envMapRotation,Xe===void 0&&(T.addEventListener("dispose",Ye),Xe=new Map,K.programs=Xe);let $e=Xe.get(Ne);if($e!==void 0){if(K.currentProgram===$e&&K.lightsStateVersion===ve)return Ac(T,Ue),$e}else Ue.uniforms=Oe.getUniforms(T),T.onBeforeCompile(Ue,b),$e=Oe.acquireProgram(Ue,Ne),Xe.set(Ne,$e),K.uniforms=Ue.uniforms;let Fe=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=he.uniform),Ac(T,Ue),K.needsLights=ed(T),K.lightsStateVersion=ve,K.needsLights&&(Fe.ambientLightColor.value=Y.state.ambient,Fe.lightProbe.value=Y.state.probe,Fe.directionalLights.value=Y.state.directional,Fe.directionalLightShadows.value=Y.state.directionalShadow,Fe.spotLights.value=Y.state.spot,Fe.spotLightShadows.value=Y.state.spotShadow,Fe.rectAreaLights.value=Y.state.rectArea,Fe.ltc_1.value=Y.state.rectAreaLTC1,Fe.ltc_2.value=Y.state.rectAreaLTC2,Fe.pointLights.value=Y.state.point,Fe.pointLightShadows.value=Y.state.pointShadow,Fe.hemisphereLights.value=Y.state.hemi,Fe.directionalShadowMap.value=Y.state.directionalShadowMap,Fe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Fe.spotShadowMap.value=Y.state.spotShadowMap,Fe.spotLightMatrix.value=Y.state.spotLightMatrix,Fe.spotLightMap.value=Y.state.spotLightMap,Fe.pointShadowMap.value=Y.state.pointShadowMap,Fe.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.currentProgram=$e,K.uniformsList=null,$e}function Tc(T){if(T.uniformsList===null){let q=T.currentProgram.getUniforms();T.uniformsList=gs.seqWithValue(q.seq,T.uniforms)}return T.uniformsList}function Ac(T,q){let j=ke.get(T);j.outputColorSpace=q.outputColorSpace,j.batching=q.batching,j.batchingColor=q.batchingColor,j.instancing=q.instancing,j.instancingColor=q.instancingColor,j.instancingMorph=q.instancingMorph,j.skinning=q.skinning,j.morphTargets=q.morphTargets,j.morphNormals=q.morphNormals,j.morphColors=q.morphColors,j.morphTargetsCount=q.morphTargetsCount,j.numClippingPlanes=q.numClippingPlanes,j.numIntersection=q.numClipIntersection,j.vertexAlphas=q.vertexAlphas,j.vertexTangents=q.vertexTangents,j.toneMapping=q.toneMapping}function Ku(T,q,j,K,Y){q.isScene!==!0&&(q=Te),L.resetTextureUnits();let ue=q.fog,ve=K.isMeshStandardMaterial?q.environment:null,Ue=U===null?b.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ps,Ne=(K.isMeshStandardMaterial?$:S).get(K.envMap||ve),Xe=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,$e=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Fe=!!j.morphAttributes.position,at=!!j.morphAttributes.normal,_t=!!j.morphAttributes.color,vt=yi;K.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(vt=b.toneMapping);let en=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ut=en!==void 0?en.length:0,Be=ke.get(K),Xn=d.state.lights;if(Q===!0&&(oe===!0||T!==M)){let dn=T===M&&K.id===y;he.setState(K,T,dn)}let dt=!1;K.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Xn.state.version||Be.outputColorSpace!==Ue||Y.isBatchedMesh&&Be.batching===!1||!Y.isBatchedMesh&&Be.batching===!0||Y.isBatchedMesh&&Be.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Be.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Be.instancing===!1||!Y.isInstancedMesh&&Be.instancing===!0||Y.isSkinnedMesh&&Be.skinning===!1||!Y.isSkinnedMesh&&Be.skinning===!0||Y.isInstancedMesh&&Be.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Be.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Be.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Be.instancingMorph===!1&&Y.morphTexture!==null||Be.envMap!==Ne||K.fog===!0&&Be.fog!==ue||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==he.numPlanes||Be.numIntersection!==he.numIntersection)||Be.vertexAlphas!==Xe||Be.vertexTangents!==$e||Be.morphTargets!==Fe||Be.morphNormals!==at||Be.morphColors!==_t||Be.toneMapping!==vt||Be.morphTargetsCount!==ut)&&(dt=!0):(dt=!0,Be.__version=K.version);let vn=Be.currentProgram;dt===!0&&(vn=vr(K,q,Y));let Ji=!1,on=!1,Os=!1,yt=vn.getUniforms(),Un=Be.uniforms;if(fe.useProgram(vn.program)&&(Ji=!0,on=!0,Os=!0),K.id!==y&&(y=K.id,on=!0),Ji||M!==T){fe.buffers.depth.getReversed()?(re.copy(T.projectionMatrix),Xd(re),qd(re),yt.setValue(k,"projectionMatrix",re)):yt.setValue(k,"projectionMatrix",T.projectionMatrix),yt.setValue(k,"viewMatrix",T.matrixWorldInverse);let hi=yt.map.cameraPosition;hi!==void 0&&hi.setValue(k,J.setFromMatrixPosition(T.matrixWorld)),Ie.logarithmicDepthBuffer&&yt.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&yt.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,on=!0,Os=!0)}if(Y.isSkinnedMesh){yt.setOptional(k,Y,"bindMatrix"),yt.setOptional(k,Y,"bindMatrixInverse");let dn=Y.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),yt.setValue(k,"boneTexture",dn.boneTexture,L))}Y.isBatchedMesh&&(yt.setOptional(k,Y,"batchingTexture"),yt.setValue(k,"batchingTexture",Y._matricesTexture,L),yt.setOptional(k,Y,"batchingIdTexture"),yt.setValue(k,"batchingIdTexture",Y._indirectTexture,L),yt.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&yt.setValue(k,"batchingColorTexture",Y._colorsTexture,L));let Bs=j.morphAttributes;if((Bs.position!==void 0||Bs.normal!==void 0||Bs.color!==void 0)&&Ge.update(Y,j,vn),(on||Be.receiveShadow!==Y.receiveShadow)&&(Be.receiveShadow=Y.receiveShadow,yt.setValue(k,"receiveShadow",Y.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Un.envMap.value=Ne,Un.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&q.environment!==null&&(Un.envMapIntensity.value=q.environmentIntensity),on&&(yt.setValue(k,"toneMappingExposure",b.toneMappingExposure),Be.needsLights&&Qu(Un,Os),ue&&K.fog===!0&&xe.refreshFogUniforms(Un,ue),xe.refreshMaterialUniforms(Un,K,N,O,d.state.transmissionRenderTarget[T.id]),gs.upload(k,Tc(Be),Un,L)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(gs.upload(k,Tc(Be),Un,L),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&yt.setValue(k,"center",Y.center),yt.setValue(k,"modelViewMatrix",Y.modelViewMatrix),yt.setValue(k,"normalMatrix",Y.normalMatrix),yt.setValue(k,"modelMatrix",Y.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let dn=K.uniformsGroups;for(let hi=0,ui=dn.length;hi<ui;hi++){let Rc=dn[hi];W.update(Rc,vn),W.bind(Rc,vn)}}return vn}function Qu(T,q){T.ambientLightColor.needsUpdate=q,T.lightProbe.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function ed(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(T,q,j){ke.get(T.texture).__webglTexture=q,ke.get(T.depthTexture).__webglTexture=j;let K=ke.get(T);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=j===void 0,K.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,q){let j=ke.get(T);j.__webglFramebuffer=q,j.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(T,q=0,j=0){U=T,I=q,D=j;let K=!0,Y=null,ue=!1,ve=!1;if(T){let Ne=ke.get(T);if(Ne.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(k.FRAMEBUFFER,null),K=!1;else if(Ne.__webglFramebuffer===void 0)L.setupRenderTarget(T);else if(Ne.__hasExternalTextures)L.rebindTextures(T,ke.get(T.texture).__webglTexture,ke.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Fe=T.depthTexture;if(Ne.__boundDepthTexture!==Fe){if(Fe!==null&&ke.has(Fe)&&(T.width!==Fe.image.width||T.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(T)}}let Xe=T.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(ve=!0);let $e=ke.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($e[q])?Y=$e[q][j]:Y=$e[q],ue=!0):T.samples>0&&L.useMultisampledRTT(T)===!1?Y=ke.get(T).__webglMultisampledFramebuffer:Array.isArray($e)?Y=$e[j]:Y=$e,_.copy(T.viewport),A.copy(T.scissor),R=T.scissorTest}else _.copy(H).multiplyScalar(N).floor(),A.copy(V).multiplyScalar(N).floor(),R=Z;if(fe.bindFramebuffer(k.FRAMEBUFFER,Y)&&K&&fe.drawBuffers(T,Y),fe.viewport(_),fe.scissor(A),fe.setScissorTest(R),ue){let Ne=ke.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ne.__webglTexture,j)}else if(ve){let Ne=ke.get(T.texture),Xe=q||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.__webglTexture,j||0,Xe)}y=-1},this.readRenderTargetPixels=function(T,q,j,K,Y,ue,ve){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Ue=Ue[ve]),Ue){fe.bindFramebuffer(k.FRAMEBUFFER,Ue);try{let Ne=T.texture,Xe=Ne.format,$e=Ne.type;if(!Ie.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-K&&j>=0&&j<=T.height-Y&&k.readPixels(q,j,K,Y,Je.convert(Xe),Je.convert($e),ue)}finally{let Ne=U!==null?ke.get(U).__webglFramebuffer:null;fe.bindFramebuffer(k.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(T,q,j,K,Y,ue,ve){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Ue=Ue[ve]),Ue){let Ne=T.texture,Xe=Ne.format,$e=Ne.type;if(!Ie.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=T.width-K&&j>=0&&j<=T.height-Y){fe.bindFramebuffer(k.FRAMEBUFFER,Ue);let Fe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.bufferData(k.PIXEL_PACK_BUFFER,ue.byteLength,k.STREAM_READ),k.readPixels(q,j,K,Y,Je.convert(Xe),Je.convert($e),0);let at=U!==null?ke.get(U).__webglFramebuffer:null;fe.bindFramebuffer(k.FRAMEBUFFER,at);let _t=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Wd(k,_t,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ue),k.deleteBuffer(Fe),k.deleteSync(_t),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,q=null,j=0){T.isTexture!==!0&&(Ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1]);let K=Math.pow(2,-j),Y=Math.floor(T.image.width*K),ue=Math.floor(T.image.height*K),ve=q!==null?q.x:0,Ue=q!==null?q.y:0;L.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,ve,Ue,Y,ue),fe.unbindTexture()},this.copyTextureToTexture=function(T,q,j=null,K=null,Y=0){T.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,T=arguments[1],q=arguments[2],Y=arguments[3]||0,j=null);let ue,ve,Ue,Ne,Xe,$e,Fe,at,_t,vt=T.isCompressedTexture?T.mipmaps[Y]:T.image;j!==null?(ue=j.max.x-j.min.x,ve=j.max.y-j.min.y,Ue=j.isBox3?j.max.z-j.min.z:1,Ne=j.min.x,Xe=j.min.y,$e=j.isBox3?j.min.z:0):(ue=vt.width,ve=vt.height,Ue=vt.depth||1,Ne=0,Xe=0,$e=0),K!==null?(Fe=K.x,at=K.y,_t=K.z):(Fe=0,at=0,_t=0);let en=Je.convert(q.format),ut=Je.convert(q.type),Be;q.isData3DTexture?(L.setTexture3D(q,0),Be=k.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(L.setTexture2DArray(q,0),Be=k.TEXTURE_2D_ARRAY):(L.setTexture2D(q,0),Be=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,q.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,q.unpackAlignment);let Xn=k.getParameter(k.UNPACK_ROW_LENGTH),dt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),vn=k.getParameter(k.UNPACK_SKIP_PIXELS),Ji=k.getParameter(k.UNPACK_SKIP_ROWS),on=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,vt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,vt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ne),k.pixelStorei(k.UNPACK_SKIP_ROWS,Xe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,$e);let Os=T.isDataArrayTexture||T.isData3DTexture,yt=q.isDataArrayTexture||q.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Un=ke.get(T),Bs=ke.get(q),dn=ke.get(Un.__renderTarget),hi=ke.get(Bs.__renderTarget);fe.bindFramebuffer(k.READ_FRAMEBUFFER,dn.__webglFramebuffer),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,hi.__webglFramebuffer);for(let ui=0;ui<Ue;ui++)Os&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ke.get(T).__webglTexture,Y,$e+ui),T.isDepthTexture?(yt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ke.get(q).__webglTexture,Y,_t+ui),k.blitFramebuffer(Ne,Xe,ue,ve,Fe,at,ue,ve,k.DEPTH_BUFFER_BIT,k.NEAREST)):yt?k.copyTexSubImage3D(Be,Y,Fe,at,_t+ui,Ne,Xe,ue,ve):k.copyTexSubImage2D(Be,Y,Fe,at,_t+ui,Ne,Xe,ue,ve);fe.bindFramebuffer(k.READ_FRAMEBUFFER,null),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else yt?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Be,Y,Fe,at,_t,ue,ve,Ue,en,ut,vt.data):q.isCompressedArrayTexture?k.compressedTexSubImage3D(Be,Y,Fe,at,_t,ue,ve,Ue,en,vt.data):k.texSubImage3D(Be,Y,Fe,at,_t,ue,ve,Ue,en,ut,vt):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Y,Fe,at,ue,ve,en,ut,vt.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Y,Fe,at,vt.width,vt.height,en,vt.data):k.texSubImage2D(k.TEXTURE_2D,Y,Fe,at,ue,ve,en,ut,vt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Xn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,dt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,vn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ji),k.pixelStorei(k.UNPACK_SKIP_IMAGES,on),Y===0&&q.generateMipmaps&&k.generateMipmap(Be),fe.unbindTexture()},this.copyTextureToTexture3D=function(T,q,j=null,K=null,Y=0){return T.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,K=arguments[1]||null,T=arguments[2],q=arguments[3],Y=arguments[4]||0),Ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,q,j,K,Y)},this.initRenderTarget=function(T){ke.get(T).__webglFramebuffer===void 0&&L.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?L.setTextureCube(T,0):T.isData3DTexture?L.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?L.setTexture2DArray(T,0):L.setTexture2D(T,0),fe.unbindTexture()},this.resetState=function(){I=0,D=0,U=null,fe.reset(),xt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var da=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Es=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Tl=class extends nn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=jt,h=jt,p,f){super(null,a,o,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tr=class extends wt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new ft,Ch=new ft,Hr=[],Ph=new si,Hg=new ft,Ws=new ce,Xs=new Si,Kt=class extends ce{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Hg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,us),Ph.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(Ph)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,us),Xs.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(i),e.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),Ch.multiplyMatrices(i,us),Ws.matrixWorld=Ch,Ws.raycast(e,Hr);for(let a=0,o=Hr.length;a<o;a++){let l=Hr[a];l.instanceId=r,l.object=this,t.push(l)}Hr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Tl(new Float32Array(s*this.count),s,this.count,Kl,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var nr=class extends Ei{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fa=new z,pa=new z,Ih=new ft,qs=new na,Vr=new Si,vo=new z,Lh=new z,Al=class extends $t{constructor(e=new Lt,t=new nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)fa.fromBufferAttribute(t,s-1),pa.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=fa.distanceTo(pa);e.setAttribute("lineDistance",new ot(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere),Vr.applyMatrix4(s),Vr.radius+=r,e.ray.intersectsSphere(Vr)===!1)return;Ih.copy(s).invert(),qs.copy(e.ray).applyMatrix4(Ih);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=c){let d=h.getX(x),v=h.getX(x+1),w=Gr(this,e,qs,l,d,v);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(u),d=Gr(this,e,qs,l,x,m);d&&t.push(d)}}else{let u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=c){let d=Gr(this,e,qs,l,x,x+1);d&&t.push(d)}if(this.isLineLoop){let x=Gr(this,e,qs,l,g-1,u);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gr(n,e,t,i,s,r){let a=n.geometry.attributes.position;if(fa.fromBufferAttribute(a,s),pa.fromBufferAttribute(a,r),t.distanceSqToSegment(fa,pa,vo,Lh)>i)return;vo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(vo);if(!(l<e.near||l>e.far))return{distance:l,point:Lh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Dh=new z,Uh=new z,ma=class extends Al{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Dh.fromBufferAttribute(t,s),Uh.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Dh.distanceTo(Uh);e.setAttribute("lineDistance",new ot(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var kn=class extends nn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Le:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new z,s=[],r=[],a=[],o=new z,l=new ft;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(kt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(kt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ir=class extends pn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Le){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*p+this.aX,c=f*p+u*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rl=class extends ir{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ic(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+p)+(l-o)/p;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Wr=new z,yo=new ic,Mo=new ic,bo=new ic,ws=class extends pn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Wr.subVectors(s[0],s[1]).add(s[0]),c=Wr);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Wr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),u),x=Math.pow(p.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),yo.initNonuniformCatmullRom(c.x,p.x,f.x,h.x,g,x,m),Mo.initNonuniformCatmullRom(c.y,p.y,f.y,h.y,g,x,m),bo.initNonuniformCatmullRom(c.z,p.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(yo.initCatmullRom(c.x,p.x,f.x,h.x,this.tension),Mo.initCatmullRom(c.y,p.y,f.y,h.y,this.tension),bo.initCatmullRom(c.z,p.z,f.z,h.z,this.tension));return i.set(yo.calc(l),Mo.calc(l),bo.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Vg(n,e){let t=1-n;return t*t*e}function Gg(n,e){return 2*(1-n)*n*e}function Wg(n,e){return n*n*e}function Js(n,e,t,i){return Vg(n,e)+Gg(n,t)+Wg(n,i)}function Xg(n,e){let t=1-n;return t*t*t*e}function qg(n,e){let t=1-n;return 3*t*t*n*e}function Yg(n,e){return 3*(1-n)*n*n*e}function $g(n,e){return n*n*n*e}function js(n,e,t,i,s){return Xg(n,e)+qg(n,t)+Yg(n,i)+$g(n,s)}var ga=class extends pn{constructor(e=new Le,t=new Le,i=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Le){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(js(e,s.x,r.x,a.x,o.x),js(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends pn{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(js(e,s.x,r.x,a.x,o.x),js(e,s.y,r.y,a.y,o.y),js(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xa=class extends pn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends pn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends pn{constructor(e=new Le,t=new Le,i=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Le){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Js(e,s.x,r.x,a.x),Js(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends pn{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Js(e,s.x,r.x,a.x),Js(e,s.y,r.y,a.y),Js(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Nh(o,l.x,c.x,h.x,p.x),Nh(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},Il=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:ws,CubicBezierCurve:ga,CubicBezierCurve3:Cl,EllipseCurve:ir,LineCurve:xa,LineCurve3:Pl,QuadraticBezierCurve:_a,QuadraticBezierCurve3:va,SplineCurve:ya}),Ll=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Il[s.type]().fromJSON(s))}return this}},Dl=class extends Ll{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new xa(this.currentPoint.clone(),new Le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new _a(this.currentPoint.clone(),new Le(e,t),new Le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new ga(this.currentPoint.clone(),new Le(e,t),new Le(i,s),new Le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ya(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ir(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ul=class n extends Lt{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=kt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,p=new z,f=new Le,u=new z,g=new z,x=new z,m=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,u.x=d*1,u.y=-m,u.z=d*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,u.x=d*1,u.y=-m,u.z=d*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(g)}for(let v=0;v<=t;v++){let w=i+v*h*s,b=Math.sin(w),F=Math.cos(w);for(let I=0;I<=e.length-1;I++){p.x=e[I].x*b,p.y=e[I].y,p.z=e[I].x*F,a.push(p.x,p.y,p.z),f.x=v/t,f.y=I/(e.length-1),o.push(f.x,f.y);let D=l[3*I+0]*b,U=l[3*I+1],y=l[3*I+0]*F;c.push(D,U,y)}}for(let v=0;v<t;v++)for(let w=0;w<e.length-1;w++){let b=w+v*e.length,F=b,I=b+e.length,D=b+e.length+1,U=b+1;r.push(F,I,U),r.push(D,U,I)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ma=class n extends Ul{constructor(e=1,t=1,i=4,s=8){let r=new Dl;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var zt=class n extends Lt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],u=[],g=0,x=[],m=i/2,d=0;v(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(u,2));function v(){let b=new z,F=new z,I=0,D=(t-e)/i;for(let U=0;U<=r;U++){let y=[],M=U/r,_=M*(t-e)+e;for(let A=0;A<=s;A++){let R=A/s,C=R*l+o,P=Math.sin(C),E=Math.cos(C);F.x=_*P,F.y=-M*i+m,F.z=_*E,p.push(F.x,F.y,F.z),b.set(P,D,E).normalize(),f.push(b.x,b.y,b.z),u.push(R,1-M),y.push(g++)}x.push(y)}for(let U=0;U<s;U++)for(let y=0;y<r;y++){let M=x[y][U],_=x[y+1][U],A=x[y+1][U+1],R=x[y][U+1];(e>0||y!==0)&&(h.push(M,_,R),I+=3),(t>0||y!==r-1)&&(h.push(_,A,R),I+=3)}c.addGroup(d,I,0),d+=I}function w(b){let F=g,I=new Le,D=new z,U=0,y=b===!0?e:t,M=b===!0?1:-1;for(let A=1;A<=s;A++)p.push(0,m*M,0),f.push(0,M,0),u.push(.5,.5),g++;let _=g;for(let A=0;A<=s;A++){let C=A/s*l+o,P=Math.cos(C),E=Math.sin(C);D.x=y*E,D.y=m*M,D.z=y*P,p.push(D.x,D.y,D.z),f.push(0,M,0),I.x=P*.5+.5,I.y=E*.5*M+.5,u.push(I.x,I.y),g++}for(let A=0;A<s;A++){let R=F+A,C=_+A;b===!0?h.push(C,C+1,R):h.push(C+1,C,R),U+=3}c.addGroup(d,U,b===!0?1:2),d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ts=class n extends zt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qt=class n extends Lt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new z,f=new z,u=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let v=[],w=d/i,b=0;d===0&&a===0?b=.5/t:d===i&&l===Math.PI&&(b=-.5/t);for(let F=0;F<=t;F++){let I=F/t;p.x=-e*Math.cos(s+I*r)*Math.sin(a+w*o),p.y=e*Math.cos(a+w*o),p.z=e*Math.sin(s+I*r)*Math.sin(a+w*o),g.push(p.x,p.y,p.z),f.copy(p).normalize(),x.push(f.x,f.y,f.z),m.push(I+b,1-w),v.push(c++)}h.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){let w=h[d][v+1],b=h[d][v],F=h[d+1][v],I=h[d+1][v+1];(d!==0||a>0)&&u.push(w,b,I),(d!==i-1||l<Math.PI)&&u.push(b,F,I)}this.setIndex(u),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mn=class n extends Lt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new z,p=new z,f=new z;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){let x=g/s*r,m=u/i*Math.PI*2;p.x=(e+t*Math.cos(m))*Math.cos(x),p.y=(e+t*Math.cos(m))*Math.sin(x),p.z=t*Math.sin(m),o.push(p.x,p.y,p.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(p,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){let x=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,d=(s+1)*(u-1)+g,v=(s+1)*u+g;a.push(x,m,v),a.push(m,d,v)}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var sr=class n extends Lt{constructor(e=new va(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new Le,h=new z,p=[],f=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(u,2));function x(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),v(),d()}function m(w){h=e.getPointAt(w/t,h);let b=a.normals[w],F=a.binormals[w];for(let I=0;I<=s;I++){let D=I/s*Math.PI*2,U=Math.sin(D),y=-Math.cos(D);l.x=y*b.x+U*F.x,l.y=y*b.y+U*F.y,l.z=y*b.z+U*F.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,p.push(o.x,o.y,o.z)}}function d(){for(let w=1;w<=t;w++)for(let b=1;b<=s;b++){let F=(s+1)*(w-1)+(b-1),I=(s+1)*w+(b-1),D=(s+1)*w+b,U=(s+1)*(w-1)+b;g.push(F,I,U),g.push(I,D,U)}}function v(){for(let w=0;w<=t;w++)for(let b=0;b<=s;b++)c.x=w/t,c.y=b/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Il[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var wi=class extends Ei{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Xr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Zg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var As=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nl=class extends As{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uc:r=e,o=2*t-i;break;case Nc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:a=e,l=2*i-t;break;case Nc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,w=(-1-u)*m+(1.5+u)*x+.5*g,b=u*m-u*x;for(let F=0;F!==o;++F)r[F]=d*a[h+F]+v*a[c+F]+w*a[l+F]+b*a[p+F];return r}},Fl=class extends As{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),p=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*h;return r}},Ol=class extends As{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xr(t,this.TimeBufferType),this.values=Xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Xr(e.times,Array),values:Xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case ll:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Zg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ga,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,f=p-i,u=p+i;for(let g=0;g!==i;++g){let x=t[p+g];if(x!==t[f+g]||x!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,f=a*i;for(let u=0;u!==i;++u)t[f+u]=t[p+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=ll;var Wi=class extends En{constructor(e,t,i){super(e,t,i)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=jr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends En{};Bl.prototype.ValueTypeName="color";var kl=class extends En{};kl.prototype.ValueTypeName="number";var zl=class extends As{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ba=class extends En{InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends En{constructor(e,t,i){super(e,t,i)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=jr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends En{};Hl.prototype.ValueTypeName="vector";var Vl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let u=c[p],g=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},Jg=new Vl,Gl=class{constructor(e){this.manager=e!==void 0?e:Jg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sa=class extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Rs=class extends Sa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},So=new ft,Fh=new z,Oh=new z,Wl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fh),Oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Oh),t.updateMatrixWorld(),So.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(So),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(So)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xl=class extends Wl{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends Sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Xl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var sc="\\[\\]\\.:\\/",jg=new RegExp("["+sc+"]","g"),rc="[^"+sc+"]",Kg="[^"+sc.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",rc),ex=/(WCOD+)?/.source.replace("WCOD",Kg),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),ix=new RegExp("^"+Qg+ex+tx+nx+"$"),sx=["material","materials","bones","map"],ql=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jg,"")}static parseTrackName(e){let t=ix.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=ql;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qx=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yl);var rx=(n,e,t)=>n<e?e:n>t?t:n,ax=(()=>{let n=null,e,t,i,s,r,a,o,l,c,h,p,f,u=!1,g=null,x=0,m=0,d=null,v=null,w=new Map;function b(){if(n){n.state==="suspended"&&n.resume();return}let J=window.AudioContext||window.webkitAudioContext;if(!J)return;n=new J,e=n.createGain(),e.gain.value=u?0:.9,e.connect(n.destination),t=n.createGain(),t.gain.value=.32,t.connect(e),i=n.createGain(),i.gain.value=.85,i.connect(e),v=n.createGain(),v.gain.value=0;let ae=n.createDelay(.5);ae.delayTime.value=.13;let Te=n.createGain();Te.gain.value=.35,v.connect(ae),ae.connect(Te),Te.connect(ae),ae.connect(i),s=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let Me=s.getChannelData(0);for(let fe=0;fe<Me.length;fe++)Me[fe]=Math.random()*2-1;let ge=()=>{let fe=n.createBufferSource();return fe.buffer=s,fe.loop=!0,fe.start(),fe};r=ge(),a=n.createBiquadFilter(),a.type="bandpass",a.frequency.value=700,a.Q.value=.8,o=n.createGain(),o.gain.value=0,r.connect(a),a.connect(o),o.connect(i),o.connect(v);let k=ge();c=n.createBiquadFilter(),c.type="highpass",c.frequency.value=900,l=n.createGain(),l.gain.value=0,k.connect(c),c.connect(l),l.connect(i);let qe=ge(),be=n.createBiquadFilter();be.type="bandpass",be.frequency.value=2600,be.Q.value=2.5,h=n.createGain(),h.gain.value=0,qe.connect(be),be.connect(h),h.connect(i);let Ie=ge();f=n.createBiquadFilter(),f.type="bandpass",f.frequency.value=900,f.Q.value=.6,p=n.createGain(),p.gain.value=0,Ie.connect(f),f.connect(p),p.connect(i),d=setInterval(re,30)}let F=()=>n&&n.state==="running";function I(J){u=J,n&&e.gain.setTargetAtTime(J?0:.9,n.currentTime,.05)}function D(J,ae,Te=.06){n&&J.gain.setTargetAtTime(ae,n.currentTime,Te)}let U={tierra:260,cemento:900,adoquin:620,madera:420,metal:1900};function y(J,ae,Te,Me,ge,k){if(!F())return;let qe=rx(J/26,0,1.2);D(o,Te?.05+qe*.28:0,.04),a.frequency.setTargetAtTime((U[ae]||700)*(.8+qe*.6),n.currentTime,.08),D(l,qe*qe*.22,.1),c.frequency.setTargetAtTime(700+qe*1500,n.currentTime,.1),D(h,Me&&Te?.08+qe*.22:0,.03),D(p,ge*.22,.25),D(v,k?.7:0,.2)}function M(){n&&[o,l,h,p].forEach(J=>D(J,0,.08))}function _(J,ae,Te,Me,ge){J.gain.setValueAtTime(1e-4,ae),J.gain.linearRampToValueAtTime(Me,ae+Te),J.gain.exponentialRampToValueAtTime(1e-4,ae+Te+ge)}function A(J,ae,Te,Me,ge,k="bandpass",qe=i){let be=n.createBufferSource();be.buffer=s;let Ie=n.createBiquadFilter();Ie.type=k,Ie.frequency.value=ae,Ie.Q.value=Te;let fe=n.createGain();_(fe,J,.004,Me,ge),be.connect(Ie),Ie.connect(fe),fe.connect(qe),be.start(J,Math.random()*1.5),be.stop(J+ge+.05)}function R(J,ae,Te,Me,ge,k,qe=i){let be=n.createOscillator();be.type=ae,be.frequency.setValueAtTime(Te,J),Me&&be.frequency.exponentialRampToValueAtTime(Me,J+k);let Ie=n.createGain();_(Ie,J,.006,ge,k),be.connect(Ie),Ie.connect(qe),be.start(J),be.stop(J+k+.05)}let C={jump(){if(!F())return;let J=n.currentTime;R(J,"triangle",180,420,.25,.18),A(J,1200,1,.2,.12)},boost(){if(!F())return;let J=n.currentTime;R(J,"sawtooth",220,880,.12,.25)},land(J){if(!F())return;let ae=n.currentTime;R(ae,"sine",120,45,.35*J,.22),A(ae,500,.8,.3*J,.15)},clack(){F()&&A(n.currentTime,1500,2,.12,.035)},crash(){if(!F())return;let J=n.currentTime;A(J,400,.6,.7,.5),R(J,"square",90,40,.25,.3);for(let ae=0;ae<6;ae++)A(J+.08+ae*.06+Math.random()*.03,2500+Math.random()*2500,6,.18,.05)},nut(){if(!F())return;let J=n.currentTime;R(J,"square",1320,0,.07,.07),R(J+.06,"square",1760,0,.07,.1)},trick(){if(!F())return;let J=n.currentTime;A(J,2e3,.7,.25,.3,"bandpass")},cheer(){if(!F())return;let J=n.currentTime;for(let ae=0;ae<5;ae++)A(J+ae*.05,700+Math.random()*900,1.2,.25,.6)},bark(){if(!F())return;let J=n.currentTime;for(let ae=0;ae<2;ae++)R(J+ae*.16,"sawtooth",520,300,.18,.09),A(J+ae*.16,900,2,.12,.08)},beep(J){F()&&R(n.currentTime,"square",J?880:440,0,.18,J?.55:.18)},buy(){if(!F())return;let J=n.currentTime;for(let ae=0;ae<3;ae++)A(J+ae*.09,3200,8,.22,.06);R(J+.28,"triangle",660,0,.2,.25)},click(){F()&&A(n.currentTime,2400,4,.12,.03)},cable(){if(!F())return;let J=n.currentTime;R(J,"sawtooth",70,60,.12,.35),A(J,5e3,1,.12,.3,"highpass")},cone(){if(!F())return;let J=n.currentTime;R(J,"triangle",300,200,.18,.12)}};function P(J){let ae=Math.round(J*10);if(w.has(ae))return w.get(ae);let Te=n.sampleRate,Me=Math.max(2,Math.round(Te/J)),ge=Math.floor(Te*1.3),k=n.createBuffer(1,ge,Te),qe=k.getChannelData(0),be=new Float32Array(Me);for(let fe=0;fe<Me;fe++)be[fe]=Math.random()*2-1;let Ie=0;for(let fe=0;fe<ge;fe++){let rt=be[Ie],ke=be[(Ie+1)%Me];be[Ie]=(rt+ke)*.4985,qe[fe]=rt,Ie=(Ie+1)%Me}return w.set(ae,k),k}let E=J=>440*Math.pow(2,(J-69)/12);function O(J,ae,Te){let Me=n.createBufferSource();Me.buffer=P(E(ae));let ge=n.createGain();ge.gain.value=Te;let k=n.createBiquadFilter();k.type="lowpass",k.frequency.value=3200,Me.connect(k),k.connect(ge),ge.connect(t),Me.start(J),Me.stop(J+1.25)}function N(J,ae,Te,Me){let ge=E(ae),k=n.createOscillator(),qe=n.createOscillator();k.type="sawtooth",qe.type="square",k.frequency.value=ge,qe.frequency.value=ge*1.0045;let be=n.createBiquadFilter();be.type="lowpass",be.frequency.value=1700,be.Q.value=1.2;let Ie=n.createGain();Ie.gain.setValueAtTime(1e-4,J),Ie.gain.linearRampToValueAtTime(Me,J+.03),Ie.gain.setValueAtTime(Me,J+Te-.05),Ie.gain.linearRampToValueAtTime(1e-4,J+Te);let fe=n.createOscillator();fe.frequency.value=5.6;let rt=n.createGain();rt.gain.value=Me*.18,fe.connect(rt),rt.connect(Ie.gain),k.connect(be),qe.connect(be),be.connect(Ie),Ie.connect(t),[k,qe,fe].forEach(ke=>{ke.start(J),ke.stop(J+Te+.02)})}function B(J,ae,Te,Me){let ge=n.createOscillator();ge.type="triangle",ge.frequency.value=E(ae);let k=n.createGain();_(k,J,.01,Me,Te),ge.connect(k),k.connect(t),ge.start(J),ge.stop(J+Te+.05)}function G(J,ae){for(let Te=0;Te<4;Te++)A(J+Te*.012,4200,3,ae,.02,"bandpass",t)}let H={D:[50,57,62,66,69],A:[45,52,57,61,64],G:[43,50,55,59,62],E:[40,47,52,56,59],Am:[45,52,57,60,64],Dm:[50,57,62,65,69],C:[48,52,55,60,64],F:[41,48,53,57,60]},V=["D","D","A","A","A","A","D","D","G","G","D","D","A","A","D","D"],Z=[[0,69,2],[2,66,1],[3,69,2],[5,74,1],[6,78,3],[9,76,1],[10,74,1],[11,73,1],[12,71,2],[14,73,1],[15,76,2],[17,73,1],[18,69,5],[24,76,2],[26,73,1],[27,76,2],[29,79,1],[30,78,2],[32,76,1],[33,74,2],[35,73,1],[36,74,3],[39,69,3],[42,74,5],[48,71,2],[50,74,1],[51,79,2],[53,78,1],[54,76,2],[56,74,1],[57,71,3],[60,69,2],[62,74,1],[63,78,2],[65,76,1],[66,74,5],[72,73,2],[74,76,1],[75,81,2],[77,79,1],[78,78,2],[80,76,1],[81,73,3],[84,74,2],[86,78,1],[87,76,2],[89,73,1],[90,74,5]],X=new Map(Z.map(J=>[J[0],J])),Q=["Am","Dm","G","C","F","Dm","E","E"],oe=[[0,76,2],[2,77,2],[4,76,2],[6,74,2],[8,72,4],[12,71,2],[14,69,2]];function re(){if(!n||!g||n.state!=="running")return;let J=n.currentTime;for(x<J&&(x=J+.05);x<J+.15;){if(g==="menu"){let Te=m%96,Me=Math.floor(Te/6),ge=Te%6,k=H[V[Me]];if(ge===0||ge===2||ge===3||ge===5){let be=ge===0||ge===3?.22:.13;k.forEach((Ie,fe)=>O(x+fe*.012,Ie+12,be*(fe===0?1:.75)))}ge===0&&B(x,k[0]-12+12,.475,.28),ge===3&&B(x,k[1]-12+12,.475,.22);let qe=X.get(Te);qe&&N(x,qe[1],qe[2]*.19*.95,.09),x+=.19}else if(g==="race"){let Te=m%128,Me=Math.floor(Te/16),ge=Te%16,k=H[Q[Me]];if(ge%4===0?G(x,.13):ge%2===0&&G(x,.07),ge===0&&B(x,k[0]-12,.44999999999999996,.3),ge===6&&B(x,k[1]-12,.22499999999999998,.22),ge===8&&B(x,k[1]-12,.44999999999999996,.26),ge===14&&B(x,k[0]-12,.22499999999999998,.22),ge%4===2&&k.slice(2).forEach(qe=>N(x,qe+12,.135,.035)),(ge===0||ge===8)&&A(x,180,1,.22,.12,"lowpass",t),Me%4===3){let qe=oe.find(be=>be[0]===ge);qe&&N(x,qe[1],qe[2]*.15*.95,.075)}x+=.15}m++}}function we(J){g!==J&&(g=J,m=0,n&&(x=n.currentTime+.08))}return{init:b,setMuted:I,updateRide:y,silenceRide:M,sfx:C,music:we,get ready(){return F()}}})(),Ke=ax;var Ls={ink:"#151515",paper:"#f1e8d4",oxido:"#b5432a",mostaza:"#d9a21b",petroleo:"#1f5c6b",menta:"#8fcfb5",rosa:"#e58fa6",naranja:"#e0752d",blanco:"#efe6d2",azul:"#2e6fd1",madera:"#9a6a3c",maderaOsc:"#6b4424",fierro:"#5b5f63",fierroCl:"#9aa0a4"},Ra=["#b5432a","#d9a21b","#1f5c6b","#8fcfb5","#e58fa6","#e0752d","#efe6d2","#c9d7e0","#e8c547","#6f9a4a"],Ti={bici:{name:"Bici de descenso",short:"Bici",view:"bici",eye:1.55,locked:!1,desc:"Como en la carrera de verdad: suspensi\xF3n, frenos de disco y manubrio ancho.",base:{vmax:21,crr:.016,cd:.0021,steer:5.2,brake:7.5,heat:.22,grip:1.15,hop:4.6,spin:6.2,flip:5.6},parts:{rodamientos:"Bujes",direccion:"Manubrio",freno:"Frenos",chasis:"Cuadro",ruedas:"Neum\xE1ticos",casco:"Casco"}},carreton:{name:"Carret\xF3n de rodamientos",short:"Carret\xF3n",view:"carreton",eye:1,locked:!1,desc:"Tabla, rodamientos de taller y un zapato de freno. Ingenio porte\xF1o puro.",base:{vmax:20,crr:.021,cd:.0024,steer:4.2,brake:6.2,heat:.34,grip:.95,hop:3.9,spin:5,flip:4.8},parts:{rodamientos:"Rodamientos",direccion:"Direcci\xF3n",freno:"Freno de zapato",chasis:"Tabla / chasis",ruedas:"Ruedas",casco:"Casco"}},patines:{name:"Patines",short:"Patines",view:"patines",eye:1.6,locked:!0,desc:"Pr\xF3ximamente.",base:null,parts:{}},tabla:{name:"Tabla / skate",short:"Tabla",view:"tabla",eye:1.6,locked:!0,desc:"Pr\xF3ximamente.",base:null,parts:{}}},ac=[{id:"valpo",n:1,name:"Valpara\xEDso",country:"Chile",available:!0,art:"assets/temporada-valpo.svg",blurb:"Cerros, escaleras de baranda azul, callejones con murales y la bah\xEDa.",vehicles:["bici","carreton","patines","tabla"]},{id:"sanfrancisco",n:2,name:"San Francisco",country:"EE.UU.",available:!1,art:"assets/temporada-sf.svg",blurb:"Calles empinadas y tranv\xEDa.",vehicles:["bici"]},{id:"rio",n:3,name:"R\xEDo de Janeiro",country:"Brasil",available:!1,art:"assets/temporada-rio.svg",blurb:"Favela, escaleras y playa.",vehicles:["tabla"]}],ru=[{id:"rodamientos",base:60,desc:"Menos vibraci\xF3n y m\xE1s velocidad punta."},{id:"direccion",base:90,desc:"M\xE1s control en curvas y giros y mortales m\xE1s r\xE1pidos en el aire."},{id:"freno",base:120,desc:"Frena m\xE1s y se calienta menos."},{id:"chasis",base:160,desc:"Aguanta m\xE1s golpes y aterrizajes duros."},{id:"ruedas",base:200,desc:"Mejor agarre en curvas y escaleras."},{id:"casco",base:250,desc:"Te caes menos tiempo: te levantai al toque."}],au=["De segunda mano","Del taller del barrio","Buenas buenas","De competencia"],ox=[1,2.2,4],oc=3,ou=(n,e)=>Math.round(n.base*ox[e]);function or(n,e,t=0){let i=Ti[n].base;return{vmax:(i.vmax+2.4*e.rodamientos+.5*e.ruedas)*(1-t),crr:i.crr-.003*e.rodamientos,cd:i.cd-18e-5*e.rodamientos,vib:[1,.6,.3,.08][e.rodamientos],steer:i.steer+.8*e.direccion,spin:i.spin+.7*e.direccion,flip:i.flip+.45*e.direccion,brake:i.brake+1.7*e.freno,heat:i.heat*(1-.2*e.freno),landTol:.55+.07*e.chasis,hitTol:6+2.2*e.chasis,dmgPerCrash:.07*(1-.22*e.chasis),grip:i.grip+.12*e.ruedas+.04*e.direccion,downTime:3-.45*e.casco,hop:i.hop}}function lu(n,e){let t=or(n,e);return[["Velocidad",(t.vmax-17)/14],["Control",(t.steer-3)/5],["Freno",(t.brake-5)/8],["Aguante",(t.hitTol-4)/9],["Agarre",(t.grip-.7)/.9],["Te levantai",(3.4-t.downTime)/1.9]]}var cu=[{name:"Nacho Mostaza",col:"#d9a21b",skill:.85,vmax:22.4},{name:"La Jose",col:"#e58fa6",skill:.75,vmax:22},{name:"Tito Gr\xFAa",col:"#1f5c6b",skill:.6,vmax:21.6},{name:"El Rucio",col:"#efe6d2",skill:.5,vmax:21},{name:"Vale Gaviota",col:"#8fcfb5",skill:.68,vmax:21.8}],lc=["\xA1Dale, dale!","\xA1Cuidado, cabro!","\xA1Baja, po!","\xA1Qu\xE9 terrible la pendiente!","\xA1Er\xEDs seco!","\xA1Vamos, que se puede!","\xA1Frena, frena!","\xA1Aguante el cerro!","\xA1Bien ah\xED!","\xA1Vuela, cabro!"],cc=["Te ca\xEDste, pero te levantai","\xA1Uy! Pero te levantai","Se soltaron unas tuercas\u2026","Al suelo\u2026 \xA1arriba de nuevo!"];function Ai(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var lr=(n,e,t)=>n<e?e:n>t?t:n,qi=n=>n<=0?0:n>=1?1:n*n*(3-2*n),lx={rampa:{len:36,grade:0,hw:4.2,surf:"madera"},tierra:{len:60,grade:.18,hw:3,surf:"tierra"},calle:{len:60,grade:.14,hw:3.6,surf:"cemento"},callejon:{len:70,grade:.13,hw:2.4,surf:"adoquin"},escalera:{len:50,grade:.48,hw:1.9,surf:"escalera"},malla:{len:60,grade:.32,hw:1.8,surf:"metal"},peralte:{len:50,grade:.08,hw:3,surf:"madera"},salto:{len:46,grade:.1,hw:2.9,surf:"cemento"},tunel:{len:45,grade:.12,hw:2.6,surf:"cemento"},muro:{len:60,grade:.11,hw:3.2,surf:"cemento"},taller:{len:26,grade:.05,hw:3.6,surf:"cemento"},atajo:{len:110,grade:.14,hw:5,surf:"adoquin"},meta:{len:90,grade:.015,hw:5.5,surf:"adoquin"}},cr={k0:10,lip:16,o0:19,o1:26,l1:35,H:1.5},cx={caja:0,camioneta:.15,contenedor:.5,cabina:.6};function hu(n){var U,y,M,_;let e=Ai(n.seed),t=[],i=0;for(let[A,R]of n.sections){let C=lx[A],P=Object.assign({type:A,idx:t.length,turn:0},C,R);P.len=R.len||C.len,P.grade=R.grade!=null?R.grade:C.grade,P.surf=R.surf||C.surf,P.s0=i,P.s1=i+P.len,i=P.s1,A==="salto"&&(P.kind=R.kind||"caja"),A==="muro"&&(P.side=(R.turn||0)>0?-1:1),A==="atajo"&&(P.side=(R.turn||0)>=0?1:-1),t.push(P)}let s=i,r=Math.ceil(s/.5)+1,a=new Float32Array(r),o=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r),h=new Float32Array(r),p=new Float32Array(r),f=new Float32Array(r),u=new Uint8Array(r),g=0,x=0,m=0,d=0,v=.1,w=4.2,b=0;for(let A=0;A<r;A++){let R=A*.5;for(;b<t.length-1&&R>=t[b].s1;)v=(U=t[b].gradeEnd)!=null?U:t[b].grade,w=t[b].hw,b++;let C=t[b],P=R-C.s0,E=C.grade,O=C.hw,N=(y=C.flat)!=null?y:12,B=(M=C.rampG)!=null?M:.36,G=(_=C.hwEnd)!=null?_:2.8;C.type==="rampa"?E=P<N?0:B*qi((P-N)/3):E=v+(E-v)*qi(P/(C.type==="escalera"||C.type==="malla"?3:7)),C.type==="rampa"?(O=P<N?C.hw:C.hw-(C.hw-G)*qi((P-N)/6),C.gradeEnd=B):O=w+(O-w)*qi(P/5);let H=lr(P/C.len,0,1),V=(C.turn||0)*Math.PI/180*(Math.PI/2)*Math.sin(Math.PI*H)*.5/C.len;a[A]=g,o[A]=x,l[A]=m,c[A]=d,h[A]=O,f[A]=E,u[A]=b,p[A]=V/.5,d+=V,g+=Math.sin(d)*.5,m-=Math.cos(d)*.5,x-=E*.5}let I=t[t.length-1].s0+32,D={route:n,secs:t,total:s,n:r,X:a,Y:o,Z:l,TH:c,HW:h,K:p,G:f,SEC:u,finishS:I,rng:e,idx(A){return lr(Math.floor(A/.5),0,r-2)},secAt(A){return t[u[this.idx(A)]]},baseY(A){let R=this.idx(A),C=lr(A/.5-R,0,1);return o[R]+(o[R+1]-o[R])*C},hwAt(A){return h[this.idx(A)]},offset(A,R,C){C=C||this.secAt(A);let P=A-C.s0;if(C.type==="salto")return hx(C,P);if(C.bumps&&P>6&&P<C.len-6){let E=(P-6)/C.bumps.w;return C.bumps.h*(.5-.5*Math.cos(E*Math.PI*2))*(.85+.15*Math.sin(R*1.7+E))}if(C.type==="peralte"){let E=qi(P/8)*qi((C.len-P)/8);return-Math.sign(C.turn)*.62*E*R+.62*E*C.hw*0}return 0},ground(A,R){return this.baseY(A)+this.offset(A,R)},frame(A,R){let C=this.idx(A),P=lr(A/.5-C,0,1),E=c[C]+(c[C+1]-c[C])*P;return R.x=a[C]+(a[C+1]-a[C])*P,R.z=l[C]+(l[C+1]-l[C])*P,R.y=o[C]+(o[C+1]-o[C])*P,R.th=E,R.fx=Math.sin(E),R.fz=-Math.cos(E),R.rx=Math.cos(E),R.rz=Math.sin(E),R}};return D.obstacles=[],D.nuts=[],D.cables=[],ux(D,e),D}function hx(n,e){let t=cr,i=t.H,s=cx[n.kind]||0;if(e<t.k0)return 0;if(e<t.lip){let r=(e-t.k0)/(t.lip-t.k0);return i*r*r}if(n.kind==="caja"){if(e<t.o1)return i}else{if(e<t.o0)return 0;if(e<t.o1)return i+s}if(e<t.l1){let r=(e-t.o1)/(t.l1-t.o1);return i*(1-qi(r))}return 0}function ux(n,e){let t=n.obstacles,i=n.nuts,s=a=>{a.hit=!1,t.push(a)},r=(a,o,l=5,c=2.2,h=.9)=>{for(let p=0;p<l;p++)i.push({s:a+p*c,u:o,h,taken:!1})};for(let a of n.secs){let o=a.len,l=a.hw,c=()=>(e()*2-1)*(l-.9);switch(a.type){case"tierra":for(let h=0;h<3;h++)s({kind:e()<.5?"caja":"barril",s:a.s0+14+h*(o-20)/3+e()*6,u:c(),hw:.45,hl:.45,h:.8});r(a.s0+8,c());break;case"calle":{let h=Math.max(2,Math.round(o/22));for(let p=0;p<h;p++){let f=a.s0+10+p*(o-14)/h+e()*5,u=e();if(u<.3){let g=c();for(let x=0;x<3;x++)s({kind:"cono",s:f+x*1.6,u:lr(g+(x-1)*.9,-l+.4,l-.4),hw:.22,hl:.22,h:.6,soft:!0})}else u<.55?s({kind:"caja",s:f,u:c(),hw:.5,hl:.5,h:.9}):u<.8?s({kind:"barril",s:f,u:c(),hw:.38,hl:.38,h:.95}):s({kind:"perro",s:f,u:0,u0:c()*.6,hw:.45,hl:.3,h:.6,ph:e()*6})}o>45&&n.cables.push({s:a.s0+o*.55,hc:2.35,kind:"cable"}),r(a.s0+6+e()*10,c());break}case"callejon":for(let h=0;h<2;h++)s({kind:"barril",s:a.s0+18+h*30+e()*8,u:c(),hw:.38,hl:.38,h:.95});n.cables.push({s:a.s0+o*.35,hc:2.7,kind:"ropa"}),n.cables.push({s:a.s0+o*.75,hc:2.5,kind:"cable"}),r(a.s0+10,0,6,2);break;case"atajo":{for(let h=0;h<4;h++)s({kind:e()<.5?"caja":"barril",s:a.s0+18+h*20+e()*6,u:a.side*(1.4+e()*(l-2.2)),hw:.45,hl:.45,h:.9});for(let h=0;h<2;h++)s({kind:"cono",s:a.s0+30+h*34,u:-a.side*(1.2+e()*(l-2)),hw:.22,hl:.22,h:.6,soft:!0});r(a.s0+26,a.side*(l*.55),6,2);break}case"meta":r(a.s0+4,0,5,2.4);break;case"salto":{let h=cr,p=h.H+(a.kind==="caja"?0:.6);for(let f=0;f<4;f++){let u=f/3;i.push({s:a.s0+h.lip+2+u*9,u:0,h:.9+p+1.4*Math.sin(Math.PI*(.2+.6*u)),air:!0,taken:!1})}break}case"muro":for(let h=0;h<5;h++)i.push({s:a.s0+18+h*3.5,u:a.side*(l-.5),h:2.6,air:!0,taken:!1});break;case"peralte":r(a.s0+14,-Math.sign(a.turn)*(l-.8),6,2.6);break;case"tunel":r(a.s0+12,0,5,2.2);break;default:break}}t.sort((a,o)=>a.s-o.s),i.sort((a,o)=>a.s-o.s)}var dx=["Pasaje de los Gatos","Escalera del Farol","Callej\xF3n de los Volantines","Bajada del Organillero","Pasaje de las Gaviotas","Escalera de los Pintores","Calle del Ancla","Pasaje del Tendedero","Callej\xF3n del Acorde\xF3n","Bajada de la Neblina","Pasaje del Remolcador","Escalera del Faro Viejo","Calle de los Botes","Pasaje de la Lavandera","Callej\xF3n del Loro","Bajada del Carretonero","Pasaje Sin Salida (casi)","Escalera de las T\xEDas","Calle del Pescador","Pasaje de la Banda","Bajada del Muelle","Callej\xF3n de los Cables","Escalera de la Ola"],fx=["Cerro del Viento","Cerro de las Gaviotas","Cerro del Farol","Cerro Colorado","Cerro de la Neblina","Cerro del Ancla","Cerro de los Volantines","Cerro Mirador"],px=["Plaza del Puerto","Avenida del Plan","La feria del plan","Plaza de los Pescadores","Muelle de la bah\xEDa"],mx=["Taller del T\xEDo Lucho","Taller de la Se\xF1ora Rosa","Taller de Don Hugo","Taller del Flaco","Taller de la Chica Vero"],uu=["Ascensor Las Gaviotas","Ascensor Mirador","Ascensor del Farol","Ascensor La Neblina","Ascensor del Ancla"],wn=[{id:"suave",name:"Suave",n:[11,13],steep:.75,desc:"M\xE1s corta y tranquila: para agarrarle la mano."},{id:"brava",name:"Brava",n:[15,18],steep:1,desc:"La bajada normal del barrio, con todo."},{id:"extrema",name:"Extrema",n:[19,23],steep:1.25,desc:"Larga, m\xE1s empinada y con m\xE1s curvas. Pa' valientes."}];function hc(n,e="brava"){let t=Ai(n),i=wn.find(I=>I.id===e)||wn[1],s=I=>I[Math.floor(t()*I.length)],r=(I,D)=>I+(D-I)*t(),a=new Set,o=()=>{let I;for(let D=0;D<10&&(I=s(dx),!!a.has(I));D++);return a.add(I),I},l=i.steep,c=s(fx),h=s(px),p=t()<.5?-1:1,f=I=>(p=t()<.7?-p:p,Math.round(p*r(I*.3,I))),u=Math.round(r(i.n[0],i.n[1])),g=["escalera","angosta","malla","peralte","callejon","muro","atajo","tunel","salto:camioneta","salto:contenedor","salto:cabina","salto:caja","bajada","lomos","sendero"],x=["calle","calle","callejon","escalera","angosta","tierra","lomos","sendero","bajada","bajada","salto:caja","peralte","malla","salto:camioneta","callejon"],m=g.slice();for(;m.length<u;)m.push(s(x));for(let I=m.length-1;I>0;I--){let D=Math.floor(t()*(I+1));[m[I],m[D]]=[m[D],m[I]]}for(let I=1;I<m.length;I++){let D=m[I-1].split(":")[0],U=m[I].split(":")[0],y=M=>M==="angosta"?"escalera":M==="sendero"||M==="lomos"?"tierra":M;if(y(D)===y(U)&&(y(D)==="salto"||y(D)==="escalera"||D==="malla"||y(D)==="tierra")){let M=(I+3)%m.length;[m[I],m[M]]=[m[M],m[I]]}}m.splice(Math.floor(m.length/2),0,"taller");let d=s(["rampa","rampa","plaza","mirador"]),v=[];d==="rampa"?v.push(["rampa",{len:36,hw:4.2,flat:12,rampG:+r(.34,.44).toFixed(3),hwEnd:r(2.6,3.2),surf:"madera",place:c+" \xB7 la rampa de salida"}]):d==="plaza"?v.push(["rampa",{len:34,hw:5,flat:10,rampG:+r(.14,.2).toFixed(3),hwEnd:r(3.2,3.8),surf:"adoquin",place:c+" \xB7 partida en la plaza"}]):v.push(["rampa",{len:30,hw:3.8,flat:8,rampG:+r(.46,.52).toFixed(3),hwEnd:2.2,surf:"madera",place:c+" \xB7 partida del mirador"}]);let w=s(["tierra","calle","callejon","lomos"]);w==="calle"?v.push(["calle",{len:Math.round(r(45,65)),grade:+(r(.14,.22)*l).toFixed(3),turn:f(70),surf:"adoquin",place:c+" \xB7 primera curva"}]):w==="callejon"?v.push(["callejon",{len:Math.round(r(50,70)),grade:+(r(.12,.18)*l).toFixed(3),turn:f(30),mural:!0,place:c+" \xB7 callej\xF3n de salida"}]):w==="lomos"?v.push(["tierra",{len:Math.round(r(50,70)),grade:+(r(.12,.18)*l).toFixed(3),turn:f(25),bumps:{w:r(8,11),h:r(.28,.38)},place:c+" \xB7 lomos de tierra"}]):v.push(["tierra",{len:Math.round(r(40,70)),grade:+(r(.16,.26)*l).toFixed(3),turn:f(25),place:c+" \xB7 bajada de tierra"}]);for(let I of m){let[D,U]=I.split(":");switch(D){case"calle":v.push(["calle",{len:Math.round(r(40,75)),grade:+(r(.11,.24)*l).toFixed(3),turn:f(45),surf:t()<.5?"cemento":"adoquin",place:o()}]);break;case"bajada":v.push(["calle",{len:Math.round(r(35,55)),grade:+(r(.28,.4)*l).toFixed(3),turn:f(14),surf:t()<.6?"cemento":"adoquin",place:"\xA1Bajada empinada! "+o()}]);break;case"angosta":v.push(["escalera",{len:Math.round(r(30,50)),hw:+r(1.05,1.3).toFixed(2),grade:+Math.min(.62,r(.46,.58)*(.9+.1*l)).toFixed(3),place:"Escalera angosta \xB7 "+o()}]);break;case"lomos":v.push(["tierra",{len:Math.round(r(50,75)),grade:+(r(.12,.18)*l).toFixed(3),turn:f(25),bumps:{w:r(8,11),h:r(.3,.42)},place:"Lomos de tierra \xB7 \xA1a volar!"}]);break;case"sendero":v.push(["tierra",{len:Math.round(r(45,70)),hw:+r(1.5,1.9).toFixed(2),grade:+(r(.24,.34)*l).toFixed(3),turn:f(35),bumps:t()<.5?{w:r(7,9),h:r(.12,.2)}:null,place:"Sendero de quebrada \xB7 tierra suelta"}]);break;case"callejon":v.push(["callejon",{len:Math.round(r(55,90)),grade:+(r(.11,.2)*l).toFixed(3),turn:f(30),mural:!0,place:o()+" \xB7 murales"}]);break;case"escalera":v.push(["escalera",{len:Math.round(r(35,65)),grade:+Math.min(.62,r(.42,.56)*(.9+.1*l)).toFixed(3),place:o()}]);break;case"malla":v.push(["malla",{len:Math.round(r(45,75)),grade:+(r(.28,.38)*(.9+.1*l)).toFixed(3),place:"Rampa de malla \xB7 "+o()}]);break;case"peralte":v.push(["peralte",{len:Math.round(r(40,60)),grade:+r(.06,.1).toFixed(3),turn:(t()<.5?-1:1)*Math.round(r(95,150)),place:"Peralte de madera"}]);break;case"muro":v.push(["muro",{len:Math.round(r(50,65)),grade:+r(.09,.13).toFixed(3),turn:f(12),place:"Muro pintado \xB7 wallride"}]);break;case"atajo":v.push(["atajo",{len:Math.round(r(95,125)),grade:+(r(.12,.16)*l).toFixed(3),turn:f(24),place:"Bifurcaci\xF3n: atajo por el pasaje"}]);break;case"tunel":v.push(["tunel",{len:Math.round(r(40,55)),grade:+r(.1,.14).toFixed(3),place:"T\xFAnel de piedra"}]);break;case"taller":v.push(["taller",{len:26,grade:.05,place:s(mx)}]);break;case"tierra":v.push(["tierra",{len:Math.round(r(40,60)),grade:+(r(.2,.32)*l).toFixed(3),turn:f(30),place:"Quebrada \xB7 tierra suelta"}]);break;case"salto":{let y={camioneta:"\xA1Salto de la camioneta!",contenedor:"\xA1Salto del contenedor!",cabina:"Ascensor en reparaci\xF3n: \xA1salta!",caja:"Caj\xF3n de mosaico"};v.push(["salto",{kind:U,place:y[U]}]);break}}}v.push(["calle",{len:Math.round(r(40,60)),grade:+r(.07,.11).toFixed(3),turn:f(20),surf:"adoquin",place:"Llegando al plan"}]),v.push(["meta",{len:90,grade:.015,place:h}]);let b=s(["tarde","manana","atardecer"]),F=String(n%1e5).padStart(5,"0");return{start:d,id:"azar-"+n+"-"+i.id,city:"valpo",seed:n,diff:i.id,diffName:i.name,code:F,sky:b,name:c+" \u2192 "+h,hill:r(.7,1.35),ascensores:[s(uu),s(uu.filter(I=>!0))],sections:v}}var uc=[15,12,10,8,6,4];function du(n){let e=Ai(n^1540483477);return[0,1,2].map(()=>Math.floor(e()*2147483e3)+1)}function Ri(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Lt,c=0;for(let h=0;h<n.length;++h){let p=n[h],f=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in p.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(p.attributes[u]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in p.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(p.morphAttributes[u])}if(e){let u;if(t)u=p.index.count;else if(p.attributes.position!==void 0)u=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(t){let h=0,p=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let g=0;g<u.count;++g)p.push(u.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(p)}for(let h in r){let p=fu(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<p;++f){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][f]);let g=fu(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function fu(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new wt(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let p=l/t;for(let f=0,u=h.count;f<u;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);o.setComponent(f+p,g,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var dc=new Map;function gx(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function rn(n,e,t,i,s={}){if(dc.has(n))return dc.get(n);let r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d");i(a,e,t,gx(n.length*977+e));let o=new kn(r);return o.colorSpace=At,o.wrapS=o.wrapT=s.clamp?Qn:Ks,o.anisotropy=4,s.nearest&&(o.magFilter=jt),dc.set(n,o),o}var hr='"Arial Black", "Arial Bold", Impact, sans-serif',et={cemento:()=>rn("cemento",256,256,(n,e,t,i)=>{n.fillStyle="#b9b2a6",n.fillRect(0,0,e,t);for(let s=0;s<2200;s++)n.fillStyle=`rgba(${i()<.5?"60,55,50":"230,225,215"},${.05+i()*.12})`,n.fillRect(i()*e,i()*t,1+i()*3,1+i()*3);n.strokeStyle="rgba(40,36,32,.35)",n.lineWidth=2,n.beginPath(),n.moveTo(0,2),n.lineTo(e,2),n.stroke(),n.lineWidth=1;for(let s=0;s<4;s++){n.beginPath();let r=i()*e,a=i()*t;n.moveTo(r,a);for(let o=0;o<6;o++)r+=(i()-.5)*40,a+=(i()-.5)*40,n.lineTo(r,a);n.stroke()}for(let s=0;s<3;s++)n.fillStyle=`rgba(90,85,75,${.1+i()*.15})`,n.beginPath(),n.ellipse(i()*e,i()*t,10+i()*30,6+i()*20,i()*3,0,7),n.fill()}),adoquin:()=>rn("adoquin",256,256,(n,e,t,i)=>{n.fillStyle="#4a4540",n.fillRect(0,0,e,t);for(let s=0;s<t;s+=16)for(let r=-(s/16%2)*9;r<e;r+=18){let a=140+i()*60|0,o=i();n.fillStyle=`rgb(${a},${a-8-o*20|0},${a-20-o*30|0})`,n.beginPath(),n.ellipse(r+9,s+8,7.5+i()*1.5,6+i(),i()*.4,0,7),n.fill()}}),tierra:()=>rn("tierra",256,256,(n,e,t,i)=>{n.fillStyle="#8f6a45",n.fillRect(0,0,e,t);for(let s=0;s<3e3;s++){let r=i();n.fillStyle=r<.4?"rgba(60,40,25,.25)":r<.8?"rgba(190,150,105,.25)":"rgba(120,120,110,.5)",n.fillRect(i()*e,i()*t,1+i()*4,1+i()*3)}n.strokeStyle="rgba(55,38,22,.35)",n.lineWidth=5;for(let s of[e*.35,e*.62])n.beginPath(),n.moveTo(s,0),n.bezierCurveTo(s+15,t*.3,s-15,t*.7,s,t),n.stroke()}),madera:()=>rn("madera",256,256,(n,e,t,i)=>{for(let s=0;s<t;s+=32){let r=i();n.fillStyle=`rgb(${150+r*40|0},${100+r*30|0},${55+r*20|0})`,n.fillRect(0,s,e,30),n.strokeStyle="rgba(70,40,15,.35)",n.lineWidth=1;for(let a=0;a<4;a++){n.beginPath();let o=s+4+i()*22;n.moveTo(0,o),n.bezierCurveTo(e*.3,o+4,e*.6,o-4,e,o),n.stroke()}n.fillStyle="#3b2412",n.fillRect(0,s+30,e,2),n.fillStyle="#222",n.fillRect(20,s+13,4,4),n.fillRect(e-24,s+13,4,4)}}),malla:()=>rn("malla",128,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.strokeStyle="#1b1b1d",n.lineWidth=7;for(let i=-1;i<3;i++)n.beginPath(),n.moveTo(i*64,0),n.lineTo(i*64+128,t),n.stroke(),n.beginPath(),n.moveTo(i*64+128,0),n.lineTo(i*64,t),n.stroke();n.lineWidth=10,n.strokeRect(0,0,e,t)}),piedra:()=>rn("piedra",256,256,(n,e,t,i)=>{n.fillStyle="#3d3834",n.fillRect(0,0,e,t);for(let s=0;s<t;s+=32)for(let r=-(s/32%2)*24;r<e;r+=48){let a=90+i()*50|0;n.fillStyle=`rgb(${a},${a-6},${a-14})`,n.fillRect(r+2,s+2,44,28),n.fillStyle="rgba(255,255,255,.07)",n.fillRect(r+4,s+4,40,6)}}),fachada:()=>rn("fachada",256,256,(n,e,t,i)=>{n.fillStyle="#ffffff",n.fillRect(0,0,e,t),n.strokeStyle="rgba(0,0,0,.13)",n.lineWidth=2;for(let s=3;s<e;s+=7)n.beginPath(),n.moveTo(s,0),n.lineTo(s,t),n.stroke();for(let s=0;s<2;s++)for(let r=0;r<2;r++){let a=34+r*128,o=30+s*128;n.fillStyle="#efe9dd",n.fillRect(a-6,o-6,64,82),n.fillStyle=i()<.3?"#3a3020":"#1c2226",n.fillRect(a,o,52,70),n.fillStyle="rgba(255,255,255,.15)",n.fillRect(a+4,o+4,18,62),n.fillStyle="#efe9dd",n.fillRect(a+24,o,4,70),n.fillRect(a,o+33,52,4)}n.fillStyle="rgba(0,0,0,.25)",n.fillRect(0,t-6,e,6)}),techo:()=>rn("techo",128,128,(n,e,t)=>{n.fillStyle="#ffffff",n.fillRect(0,0,e,t),n.strokeStyle="rgba(0,0,0,.3)",n.lineWidth=3;for(let i=2;i<e;i+=8)n.beginPath(),n.moveTo(i,0),n.lineTo(i,t),n.stroke()}),mosaico:()=>rn("mosaico",256,256,(n,e,t,i)=>{n.fillStyle="#f4f1ea",n.fillRect(0,0,e,t);let s=["#5b6ee1","#9b6bd6","#e58fa6","#8fcfb5","#d9a21b","#e0752d","#2e6fd1","#b5432a","#6fc3df"];for(let r=0;r<260;r++){n.fillStyle=s[r%s.length];let a=i()*e,o=i()*t,l=6+i()*14;n.beginPath();for(let c=0;c<5;c++){let h=c/5*6.28+i();n.lineTo(a+Math.cos(h)*l,o+Math.sin(h)*l)}n.closePath(),n.fill(),n.strokeStyle="#f4f1ea",n.lineWidth=2,n.stroke()}}),valla:()=>rn("valla",128,64,(n,e,t)=>{n.clearRect(0,0,e,t),n.strokeStyle="#c7cbce",n.lineWidth=5,n.strokeRect(3,3,e-6,t-10),n.lineWidth=3;for(let i=14;i<e;i+=12)n.beginPath(),n.moveTo(i,4),n.lineTo(i,t-8),n.stroke();n.lineWidth=4,n.beginPath(),n.moveTo(4,t-4),n.lineTo(14,t-8),n.moveTo(e-4,t-4),n.lineTo(e-14,t-8),n.stroke()}),agua:()=>rn("agua",256,256,(n,e,t,i)=>{n.fillStyle="#2f6577",n.fillRect(0,0,e,t),n.strokeStyle="rgba(200,230,235,.25)",n.lineWidth=2;for(let s=0;s<70;s++){let r=i()*e,a=i()*t;n.beginPath(),n.moveTo(r,a),n.quadraticCurveTo(r+6,a-3,r+14,a),n.stroke()}}),banderines:()=>rn("banderines",256,64,(n,e,t)=>{n.clearRect(0,0,e,t);let i=["#b5432a","#d9a21b","#1f5c6b","#e58fa6","#8fcfb5","#2e6fd1","#e0752d","#efe6d2"];for(let s=0;s<8;s++)n.fillStyle=i[s],n.beginPath(),n.moveTo(s*32+2,4),n.lineTo(s*32+30,4),n.lineTo(s*32+16,56),n.closePath(),n.fill()},{clamp:!1}),mural:n=>rn("mural"+n,512,256,(e,t,i,s)=>xx(e,t,i,s,n)),sign:(n,e=Ls.mostaza,t=Ls.ink,i=512,s=128)=>rn("sign:"+n+e+t+i,i,s,r=>{r.fillStyle=e,r.fillRect(0,0,i,s),r.strokeStyle=Ls.ink,r.lineWidth=12,r.strokeRect(6,6,i-12,s-12),r.fillStyle=t;let a=s*.5;for(r.font="bold "+a+"px "+hr;r.measureText(n).width>i-50&&a>10;)a-=2,r.font="bold "+a+"px "+hr;r.textAlign="center",r.textBaseline="middle",r.fillText(n,i/2,s/2+2)},{clamp:!0})},pu=8,Ca=pu;function xx(n,e,t,i,s){let r=[["#1f5c6b","#d9a21b","#e0752d","#8fcfb5"],["#e58fa6","#2e6fd1","#d9a21b","#151515"],["#8fcfb5","#b5432a","#efe6d2","#1f5c6b"],["#d9a21b","#b5432a","#1f5c6b","#e58fa6"],["#6b3fa0","#e0752d","#8fcfb5","#efe6d2"],["#2e6fd1","#efe6d2","#e58fa6","#d9a21b"]][s%6];n.fillStyle=r[0],n.fillRect(0,0,e,t);for(let o=0;o<30;o++)n.fillStyle=r[1+o%3]+"55",n.beginPath(),n.arc(i()*e,i()*t,20+i()*60,0,7),n.fill();n.lineWidth=6,n.strokeStyle="#151515",n.lineJoin="round";let a=s%pu;if(a===0)for(let o=0;o<6;o++){let l=50+o*80,c=70+o%2*110;n.fillStyle=r[1+o%3],n.beginPath(),n.ellipse(l,c,40,20,0,0,7),n.fill(),n.stroke(),n.beginPath(),n.moveTo(l+38,c),n.lineTo(l+62,c-20),n.lineTo(l+62,c+20),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#151515",n.beginPath(),n.arc(l-22,c-4,5,0,7),n.fill()}else if(a===1){n.fillStyle=r[2],n.beginPath(),n.ellipse(e/2,t/2+20,110,130,0,0,7),n.fill(),n.stroke(),n.fillStyle="#151515",n.beginPath(),n.ellipse(e/2,t/2-70,120,60,0,3.14,6.28),n.fill(),n.fillStyle="#fff";for(let o of[-40,40])n.beginPath(),n.ellipse(e/2+o,t/2,20,12,0,0,7),n.fill(),n.stroke(),n.fillStyle="#151515",n.beginPath(),n.arc(e/2+o,t/2,6,0,7),n.fill(),n.fillStyle="#fff";n.beginPath(),n.moveTo(e/2-30,t/2+60),n.quadraticCurveTo(e/2,t/2+80,e/2+30,t/2+60),n.stroke()}else if(a===2)n.font="bold 110px "+hr,n.textAlign="center",n.textBaseline="middle",n.save(),n.translate(e/2,t/2),n.rotate(-.08),n.lineWidth=14,n.strokeText("VALPO",0,-10),n.fillStyle=r[2],n.fillText("VALPO",0,-10),n.font="bold 34px "+hr,n.lineWidth=8,n.strokeText("PUERTO DE CERROS",0,80),n.fillStyle=r[3],n.fillText("PUERTO DE CERROS",0,80),n.restore();else if(a===3)n.fillStyle=r[2],n.fillRect(0,t*.62,e,t*.4),n.fillStyle=r[1],n.beginPath(),n.moveTo(130,160),n.lineTo(380,160),n.lineTo(340,210),n.lineTo(170,210),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#efe6d2",n.beginPath(),n.moveTo(260,150),n.lineTo(260,30),n.lineTo(350,140),n.closePath(),n.fill(),n.stroke(),n.fillStyle=r[3],n.beginPath(),n.arc(430,60,34,0,7),n.fill(),n.stroke();else if(a===4)n.fillStyle="#7ccf6a",n.beginPath(),n.ellipse(e/2,t/2+20,70,100,-.3,0,7),n.fill(),n.stroke(),n.fillStyle=r[1],n.beginPath(),n.ellipse(e/2+30,t/2-60,45,38,0,0,7),n.fill(),n.stroke(),n.fillStyle="#d9a21b",n.beginPath(),n.moveTo(e/2+70,t/2-70),n.quadraticCurveTo(e/2+110,t/2-50,e/2+70,t/2-30),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#fff",n.beginPath(),n.arc(e/2+40,t/2-70,10,0,7),n.fill(),n.stroke();else if(a===5)n.strokeStyle="#151515",n.lineWidth=12,n.beginPath(),n.moveTo(60,t),n.lineTo(e-80,0),n.moveTo(100,t),n.lineTo(e-40,0),n.stroke(),n.save(),n.translate(e/2,t/2),n.rotate(-.45),n.fillStyle="#b5432a",n.fillRect(-60,-40,120,70),n.lineWidth=6,n.strokeRect(-60,-40,120,70),n.fillStyle="#efe6d2",n.fillRect(-45,-28,35,28),n.fillRect(10,-28,35,28),n.restore();else if(a===6){for(let o=0;o<9;o++){n.strokeStyle=r[1+o%3],n.lineWidth=16,n.beginPath(),n.moveTo(0,20+o*28);for(let l=0;l<=e;l+=32)n.lineTo(l,20+o*28+Math.sin(l/40+o)*12);n.stroke()}n.strokeStyle="#151515",n.lineWidth=6,n.fillStyle="#fff",n.beginPath(),n.ellipse(e/2,t/2,90,50,0,0,7),n.fill(),n.stroke(),n.fillStyle=r[3],n.beginPath(),n.arc(e/2,t/2,30,0,7),n.fill(),n.stroke()}else{n.fillStyle=r[3],n.beginPath(),n.arc(e*.7,t*.4,60,0,7),n.fill(),n.stroke(),n.lineWidth=8;for(let o=0;o<7;o++){let l=40+i()*(e-80),c=30+i()*(t-60),h=18+i()*20;n.beginPath(),n.moveTo(l-h,c),n.quadraticCurveTo(l-h/2,c-h*.7,l,c),n.quadraticCurveTo(l+h/2,c-h*.7,l+h,c),n.stroke()}}n.font="bold 22px "+hr,n.fillStyle="#151515",n.textAlign="right",n.fillText(["puerto","cerro","valpo","barrio","muelle","ola"][s%6],e-16,t-14)}var vx=(n,e,t)=>n<e?e:n>t?t:n,mu=n=>n<=0?0:n>=1?1:n*n*(3-2*n),se={};var Ct=new z,Zt=new hn,zn=new sn,Pt=new ft,It=new z,Tn=new We,gu={tarde:{top:"#6fa6cf",bot:"#f2dcae",fog:"#e9dcc0",sun:[.4,.8,.45],sunCol:"#fff1d6",hemi:1},manana:{top:"#86bde3",bot:"#e3ecef",fog:"#dfe7ea",sun:[-.5,.75,.4],sunCol:"#ffffff",hemi:1.05},atardecer:{top:"#4f63a0",bot:"#f0a25e",fog:"#e8b789",sun:[.7,.35,.5],sunCol:"#ffd2a0",hemi:.85}};function Ci(n,e,t,i,s,r={}){let a=r.step||1,o=Math.max(2,Math.ceil((t-e)/a)+1),l=i.length,c=new Float32Array(o*l*3),h=new Float32Array(o*l*2),p=[];for(let u=0;u<o;u++){let g=e+(t-e)*u/(o-1);n.frame(g,se);for(let x=0;x<l;x++){let m=typeof i[x]=="function"?i[x](g):i[x],d=u*l+x;c[d*3]=se.x+se.rx*m,c[d*3+1]=s(g,m),c[d*3+2]=se.z+se.rz*m,h[d*2]=r.uA!=null?m*r.uA:x/(l-1),h[d*2+1]=r.vL!=null?(g-(r.vOrigin||0))*r.vL:u/(o-1)}}for(let u=0;u<o-1;u++)for(let g=0;g<l-1;g++){let x=u*l+g,m=x+1,d=x+l,v=d+1;p.push(x,m,d,m,v,d)}let f=new Lt;return f.setAttribute("position",new wt(c,3)),f.setAttribute("uv",new wt(h,2)),f.setIndex(p),f.computeVertexNormals(),f}function Yi(n,e,t,i,s,r,a={}){let o=a.step||1,l=Math.max(2,Math.ceil((t-e)/o)+1),c=new Float32Array(l*2*3),h=new Float32Array(l*2*2),p=[];for(let u=0;u<l;u++){let g=e+(t-e)*u/(l-1);n.frame(g,se);let x=se.x+se.rx*i,m=se.z+se.rz*i,d=s(g),v=r(g);c.set([x,d,m,x,v,m],u*6);let w=a.repeat?(g-e)*a.repeat:u/(l-1),b=a.flip?1-w:w;h.set([b,0,b,a.vTop!=null?a.vTop:1],u*4)}for(let u=0;u<l-1;u++){let g=u*2;p.push(g,g+2,g+1,g+1,g+2,g+3)}let f=new Lt;return f.setAttribute("position",new wt(c,3)),f.setAttribute("uv",new wt(h,2)),f.setIndex(p),f.computeVertexNormals(),f}function Ee(n){return new wi(n)}function An(n,e,t,i,s=0,r=!0){return e.frame(t,se),n.position.set(se.x+se.rx*i,e.baseY(t)+s,se.z+se.rz*i),n.rotation.set(0,0,0),n.rotation.order="YXZ",n.rotation.y=-se.th,r&&(n.rotation.x=-Math.atan(e.G[e.idx(t)])),n}function yx(n){let t=[];for(let i=0;i<n.n;i+=16)t.push(i);return function(s,r){let a=1e18,o=0;for(let x of t){let m=s-n.X[x],d=r-n.Z[x],v=m*m+d*d;v<a&&(a=v,o=x)}let l=Math.max(0,o-16*2),c=Math.min(n.n-1,o+16*2);for(let x=l;x<=c;x+=2){let m=s-n.X[x],d=r-n.Z[x],v=m*m+d*d;v<a&&(a=v,o=x)}let h=n.TH[o],p=s-n.X[o],f=r-n.Z[o],u=p*Math.cos(h)+f*Math.sin(h),g=p*Math.sin(h)-f*Math.cos(h);return{i:o,d:Math.sqrt(a),lat:u,along:g}}}function xu(n,e="tarde"){let t=Ai(n.route.seed*7+3),i=gu[e]||gu.tarde,s=new Es,r=new ht;s.add(r);let a=_=>(r.add(_),_);s.fog=new da(i.fog,140,1500),s.background=new We(i.fog);{let _=new Qt(4e3,24,12),A=new We(i.top),R=new We(i.bot),C=[],P=_.attributes.position;for(let O=0;O<P.count;O++){let N=vx(P.getY(O)/4e3*2.2,0,1),B=R.clone().lerp(A,Math.pow(N,.7));C.push(B.r,B.g,B.b)}_.setAttribute("color",new ot(C,3));let E=new ce(_,new bs({vertexColors:!0,side:Yt,fog:!1,depthWrite:!1}));E.renderOrder=-10,s.add(E),s.userData.sky=E}let o=new Rs("#fff8ec","#6b5a48",1.25*i.hemi);s.add(o);let l=new Cs(i.sunCol,1.6);l.position.set(...i.sun).multiplyScalar(100),s.add(l),s.userData.lights={hemi:o,sun:l,hemiBase:o.intensity,sunBase:l.intensity};let c=n.n,h=c-1,p=new Le(n.X[h]-n.X[0],n.Z[h]-n.Z[0]).normalize(),f={x:n.X[h],z:n.Z[h],y:n.Y[h]},u=f.y-4,g=yx(n);function x(_,A,R){R=R||g(_,A);let C=R.i,P=n.secs[n.SEC[C]],E=n.HW[C],O=n.Y[C],N=Math.abs(R.lat)-E,B=Math.sin(_*.045)*Math.cos(A*.05)*2.2+Math.sin(_*.013+A*.017)*5,G=O-.35;if(P.type==="peralte"&&(G=O-2.6),P.type==="rampa"&&(G=P.surf==="madera"?O-3.5:O-.35),(P.type==="escalera"||P.type==="malla")&&(G=O-.9),P.type==="tunel"&&(G=O-.35),N<.6)return G;let H=P.type==="meta"?.06:P.type==="rampa"?.12:1,V=(R.lat<0?.36:.2)*(n.route.hill||1),Z=(P.type==="peralte"?O-2.6-Math.min(N,4)*.1+Math.max(0,N-4)*.5*V:O-.35)+Math.min(N-.6,60)*V*H*(P.type==="peralte"?.3:1)+Math.max(0,N-60)*.12+B*mu((N-4)/30),X=(_-f.x)*p.x+(A-f.z)*p.y;return X>10&&R.d>22&&(Z=Z+(u-6-Z)*mu((X-10)/60)),Z}s.userData.terrainH=x;let m=1e9,d=-1e9,v=1e9,w=-1e9;for(let _=0;_<c;_+=4)m=Math.min(m,n.X[_]),d=Math.max(d,n.X[_]),v=Math.min(v,n.Z[_]),w=Math.max(w,n.Z[_]);let b=340;m-=b,d+=b,v-=b,w+=b;{let A=Math.ceil((d-m)/6)+1,R=Math.ceil((w-v)/6)+1,C=new Float32Array(A*R*3),P=new Float32Array(A*R*3),E=[],O=new We("#9c8f5e"),N=new We("#5f7a3f"),B=new We("#7d5f43"),G=new We("#9b9183");for(let V=0;V<R;V++)for(let Z=0;Z<A;Z++){let X=m+Z*6,Q=v+V*6,oe=g(X,Q),re=x(X,Q,oe),we=V*A+Z;C[we*3]=X,C[we*3+1]=re,C[we*3+2]=Q;let J=Math.sin(X*.21+Q*.13)*.5+.5,ae=Math.abs(oe.lat)-n.HW[oe.i];Tn.copy(O).lerp(N,.35+J*.5).lerp(B,ae<6?.6:.1).lerp(G,re<u+1?.8:0),P[we*3]=Tn.r,P[we*3+1]=Tn.g,P[we*3+2]=Tn.b}for(let V=0;V<R-1;V++)for(let Z=0;Z<A-1;Z++){let X=V*A+Z,Q=X+1,oe=X+A,re=oe+1;E.push(X,oe,Q,Q,oe,re)}let H=new Lt;H.setAttribute("position",new wt(C,3)),H.setAttribute("color",new wt(P,3)),H.setIndex(E),H.computeVertexNormals(),a(new ce(H,Ee({vertexColors:!0})))}{let _=et.agua();_.repeat.set(220,220);let A=new ce(new gt(9e3,9e3),Ee({map:_,color:"#7fb0bd"}));A.rotation.x=-Math.PI/2,A.position.set(f.x,u,f.z),a(A);let R=Math.atan2(p.x,-p.y),C=[Ee({color:"#c94a2e"}),Ee({color:"#2b3e4f"}),Ee({color:"#efe6d2"}),Ee({color:"#d9a21b"})];for(let E=0;E<9;E++){let O=260+t()*700,N=R+(t()-.5)*1.4,B=new ht,G=30+t()*60,H=new ce(new Qe(G,7,G*.18),C[E%2]);H.position.y=2,B.add(H);let V=new ce(new Qe(G*.18,9,G*.15),C[2]);V.position.set(-G*.35,9,0),B.add(V);for(let Z=0;Z<4;Z++){let X=new ce(new Qe(G*.12,4,G*.15),C[(Z+E)%4]);X.position.set(-G*.1+Z*G*.13,7.5,0),B.add(X)}B.position.set(f.x+Math.sin(N)*O,u,f.z-Math.cos(N)*O),B.rotation.y=t()*3,a(B)}for(let E=0;E<4;E++){let O=new ht,N=Ee({color:E%2?"#d9a21b":"#b5432a"}),B=new ce(new Qe(1.5,40,1.5),N);B.position.set(-6,20,0),O.add(B);let G=B.clone();G.position.x=6,O.add(G);let H=new ce(new Qe(2,2,55),N);H.position.set(0,40,14),O.add(H);let V=R+(E-1.5)*.18,Z=150+E*18;O.position.set(f.x+Math.sin(V)*Z,u,f.z-Math.cos(V)*Z),O.rotation.y=-V,a(O)}let P=Ee({color:"#8a96a0",flatShading:!0});for(let E=0;E<9;E++){let O=R+(E-4)*.28,N=1500+t()*300,B=new ce(new Ts(260+t()*200,120+t()*120,7),P);B.position.set(f.x+Math.sin(O)*N,u+30,f.z-Math.cos(O)*N),a(B)}}let F={cemento:Ee({map:et.cemento()}),adoquin:Ee({map:et.adoquin()}),tierra:Ee({map:et.tierra()}),madera:Ee({map:et.madera()}),piedra:Ee({map:et.piedra(),side:ct}),malla:Ee({map:et.malla(),alphaTest:.5,side:ct,color:"#5a5d60"}),mosaico:Ee({map:et.mosaico()}),black:Ee({color:"#1d1d1f"}),azul:Ee({color:Ls.azul}),skirt:Ee({map:et.madera(),side:ct,color:"#b48a5c"})},I=new Map,D=(_,A)=>{I.has(_)||I.set(_,[]),I.get(_).push(A)};for(let _ of n.secs){let{s0:A,s1:R,hw:C}=_,P=(B,G)=>n.baseY(B)+n.offset(B,G,_)+.01,E=B=>n.hwAt(B),O=B=>-E(B),N=B=>E(B);switch(_.type){case"escalera":break;case"malla":D(F.malla,Ci(n,A,R,[O,N],(B,G)=>n.baseY(B)+.02,{step:1,uA:.5,vL:.5}));break;case"peralte":{let B=[0,1,2,3,4,5,6].map(H=>V=>-E(V)+2*E(V)*H/6);D(F.madera,Ci(n,A,R,B,P,{step:.7,uA:.25,vL:.25}));let G=-Math.sign(_.turn);D(F.skirt,Yi(n,A,R,G*C,H=>n.baseY(H)-2.6,H=>P(H,G*C)+.35,{repeat:.25})),D(F.skirt,Yi(n,A,R,-G*C,H=>n.baseY(H)-2.6,H=>P(H,-G*C),{repeat:.25}));break}case"rampa":{D(F[_.surf]||F.madera,Ci(n,A,R+.5,[B=>-E(B)-(_.surf==="madera"?0:1.2),B=>E(B)+(_.surf==="madera"?0:1.2)],P,{step:.5,uA:.25,vL:.25})),_.surf==="madera"&&(D(F.skirt,Yi(n,A,R,-C,B=>n.baseY(B)-3.6,B=>n.baseY(B)+.9,{repeat:.25})),D(F.skirt,Yi(n,A,R,C,B=>n.baseY(B)-3.6,B=>n.baseY(B)+.9,{repeat:.25})));break}case"salto":{let B=cr,G=_.s0;D(F.cemento,Ci(n,A,R,[V=>-E(V)-.6,V=>E(V)+.6],V=>n.baseY(V)+.01,{step:1,uA:.25,vL:.25}));let H=(V,Z,X)=>{D(X,Ci(n,V,Z,[O,N],(Q,oe)=>n.baseY(Q)+n.offset(Q,oe,_)+.03,{step:.4,uA:.25,vL:.25}));for(let Q of[-1,1])D(F.skirt,Yi(n,V,Z,Q*E(V),oe=>n.baseY(oe),oe=>n.baseY(oe)+n.offset(oe,0,_)+.03,{step:.4,repeat:.25}))};if(H(G+B.k0,G+B.lip,F.madera),_.kind==="caja"){D(F.madera,Ci(n,G+B.lip,G+B.o1,[O,N],V=>n.baseY(V)+B.H+.03,{step:1,uA:.25,vL:.25}));for(let V of[-1,1])D(F.mosaico,Yi(n,G+B.lip,G+B.o1,V*E(G+B.lip),Z=>n.baseY(Z),Z=>n.baseY(Z)+B.H+.03,{step:1,repeat:.2}))}H(G+B.o1,G+B.l1,F.madera);break}case"atajo":{let B=_.side;D(F.adoquin,Ci(n,A,R,[O,0,N],P,{step:1,uA:.25,vL:.25}));break}default:{let B=F[_.surf]||F.cemento,G=_.type==="calle"||_.type==="meta"||_.type==="taller"?1.2:.3;D(B,Ci(n,A,R+.5,[H=>-E(H)-G,H=>E(H)+G],P,{step:1,uA:.25,vL:.25}))}}}{let _=[],A=[];for(let E of n.secs){if(E.type!=="escalera"&&E.type!=="malla")continue;let O=.34,N=E.type==="malla"?.55:0;for(let B=E.s0+1.5;B<E.s1-.5;B+=O)_.push({s:B,hw:n.hwAt(B),drop:N,sec:E})}let R=new Qe(1,1,1),C=new Kt(R,Ee({map:et.cemento(),color:"#c9c2b6"}),_.length),P=new Kt(R,Ee({color:"#ffffff"}),_.length);_.forEach((E,O)=>{n.frame(E.s,se);let N=n.baseY(E.s)-E.drop;zn.set(0,-se.th,0,"YXZ"),Zt.setFromEuler(zn),Ct.set(se.x-se.fx*.17,N-.6,se.z-se.fz*.17),It.set(E.hw*2+.2,1.2,.36),Pt.compose(Ct,Zt,It),C.setMatrixAt(O,Pt),Ct.set(se.x,N+.005,se.z),It.set(E.hw*2+.22,.05,.08),Pt.compose(Ct,Zt,It),P.setMatrixAt(O,Pt),P.setColorAt(O,Tn.set(O%2?"#e8c22a":"#2e6fd1"))}),a(C),a(P);for(let E of n.secs){if(E.type!=="escalera"&&E.type!=="malla")continue;let O=E.type==="escalera"?"#2e6fd1":"#202224",N=Ee({color:O});for(let B of[-1,1]){let G=[];for(let Z=E.s0;Z<=E.s1;Z+=2){n.frame(Z,se);let X=B*(n.hwAt(Z)+.05);G.push(new z(se.x+se.rx*X,n.baseY(Z)+.95,se.z+se.rz*X))}if(G.length<2)continue;a(new ce(new sr(new ws(G),G.length*2,.045,6),N));let H=[];for(let Z=E.s0;Z<=E.s1;Z+=1.6)H.push(Z);let V=new Kt(new zt(.035,.035,1,6),N,H.length);H.forEach((Z,X)=>{n.frame(Z,se);let Q=B*(n.hwAt(Z)+.05);Ct.set(se.x+se.rx*Q,n.baseY(Z)+.45,se.z+se.rz*Q),It.set(1,1,1),Pt.compose(Ct,Zt.identity(),It),V.setMatrixAt(X,Pt)}),a(V)}}}{let _=[];for(let C=0;C<Ca;C++)_.push(Ee({map:et.mural(C),side:ct}));let A=Ra.map(C=>Ee({map:et.fachada(),color:C,side:ct})),R=Math.floor(t()*Ca);for(let C of n.secs){let P=C.type;if(!(P!=="callejon"&&P!=="escalera"&&P!=="muro"))for(let E of[-1,1]){if(P==="muro"&&E!==C.side)continue;let O=P==="muro"?10:8;for(let N=C.s0+(P==="escalera"?3:0);N<C.s1-1;N+=O){let B=Math.min(C.s1,N+O),G=P==="escalera"?.9:.25,H=P==="muro"?6.5:4.5+t()*3.5,V=P!=="escalera"&&(C.mural||P==="muro"||t()<.5),Z=V?_[R++%Ca]:A[Math.floor(t()*A.length)];D(Z,Yi(n,N,B,E*(n.hwAt(N)+G),X=>n.baseY(X)-1.2,X=>n.baseY(X)+H,{step:1,vTop:V?1:H/5,repeat:V?1/(B-N):.2,flip:V&&E>0}))}}}}for(let _ of n.secs){if(_.type!=="tunel")continue;let A=_.hw+.7,R=[];for(let G=0;G<=10;G++)R.push(G);let C=G=>Math.PI*G/10,P=[],E=[],O=[],N=Math.ceil(_.len)+1;for(let G=0;G<N;G++){let H=_.s0+_.len*G/(N-1);n.frame(H,se);let V=n.baseY(H);for(let Z=0;Z<=10;Z++){let X=C(Z),Q=-Math.cos(X)*A,oe=V-.3+Math.sin(X)*(A+.6)+.3;P.push(se.x+se.rx*Q,oe,se.z+se.rz*Q),E.push(Z/10*3,H*.25)}}for(let G=0;G<N-1;G++)for(let H=0;H<10;H++){let V=G*11+H,Z=V+1,X=V+11,Q=X+1;O.push(V,X,Z,Z,X,Q)}let B=new Lt;B.setAttribute("position",new ot(P,3)),B.setAttribute("uv",new ot(E,2)),B.setIndex(O),B.computeVertexNormals(),D(F.piedra,B);for(let G of[_.s0,_.s1]){let H=new ce(new mn(A+.4,.7,6,16,Math.PI),Ee({map:et.piedra()}));An(H,n,G,0,0,!1),a(H);let V=new ce(new Qe(2*A+6,4,2),Ee({map:et.piedra()}));An(V,n,G,0,A+2.4,!1),a(V)}}for(let[_,A]of I){let R=Ri(A,!1);R&&a(new ce(R,_))}for(let _ of n.secs){if(_.type!=="salto"||_.kind==="caja")continue;let A=cr,R=_.s0+(A.o0+A.o1)/2,C=A.o1-A.o0,P=A.H+{camioneta:.15,contenedor:.5,cabina:.6}[_.kind],E=new ht;if(_.kind==="camioneta"){let O=Ee({color:"#1b1c1f"}),N=Ee({color:"#3d5866"}),B=Ee({color:"#0d0d0d"}),G=Ee({color:"#9aa0a4"}),H=new ce(new Qe(2.2,P-.5,C),O);H.position.y=.5+(P-.5)/2,E.add(H);let V=new ce(new Qe(2.1,.9,2.2),N);V.position.set(0,P+.45,-C/2+1.6),E.add(V);let Z=new ce(new Qe(2.15,.12,2),O);Z.position.set(0,P+.95,-C/2+1.6),E.add(Z);for(let X of[-C/2+1.3,C/2-1.3])for(let Q of[-1.05,1.05]){let oe=new ce(new zt(.42,.42,.3,14),B);oe.rotation.z=Math.PI/2,oe.position.set(Q,.42,X),E.add(oe);let re=new ce(new zt(.2,.2,.32,8),G);re.rotation.z=Math.PI/2,re.position.copy(oe.position),E.add(re)}}else if(_.kind==="contenedor"){let O=et.techo().clone();O.needsUpdate=!0,O.repeat.set(6,1);let N=new ce(new Qe(2.5,P,C),Ee({map:O,color:"#b5432a"}));N.position.y=P/2,E.add(N);let B=new ce(new gt(C*.8,.8),Ee({map:et.sign("PUERTO DE VALPARA\xCDSO","#b5432a","#efe6d2"),side:ct}));B.rotation.y=Math.PI/2,B.position.set(1.26,P*.6,0),E.add(B);let G=B.clone();G.position.x=-1.26,E.add(G)}else if(_.kind==="cabina"){let O=new ce(new Qe(2.4,P,C),Ee({color:"#b5432a"}));O.position.y=P/2,E.add(O);let N=Ee({map:et.fachada(),color:"#e3d9c4"});for(let V of[-1.21,1.21]){let Z=new ce(new gt(C*.9,P*.5),N);Z.rotation.y=V>0?Math.PI/2:-Math.PI/2,Z.position.set(V,P*.6,0),E.add(Z)}let B=new ce(new gt(3.4,.85),Ee({map:et.sign("EN REPARACI\xD3N","#d9a21b","#151515"),side:ct}));B.position.set(0,P+.6,-C/2),E.add(B);let G=new ce(new Qe(.1,.6,.1),F.black);G.position.set(0,P+.15,-C/2),E.add(G);let H=new ce(new Qe(.25,.25,40),F.black);H.position.set(-6,12,0),H.rotation.x=0,E.add(H)}if(An(E,n,R,0,0,!0),a(E),_.kind==="cabina"){n.frame(R,se);let O=new ht;for(let B of[-.8,.8]){let G=new ce(new Qe(.22,.22,60),F.black);G.position.x=B,O.add(G)}let N=n.baseY(R);O.position.set(se.x+se.rx*-12,N+14,se.z+se.rz*-12),O.rotation.order="YXZ",O.rotation.y=-se.th+Math.PI/2,O.rotation.x=.5,a(O)}}{let _=[],A=[];for(let V of n.secs){let Z=V.type;if(!(Z==="rampa"&&V.surf!=="madera"||Z==="calle"||Z==="salto"||Z==="meta"||Z==="atajo"||Z==="taller"||Z==="tierra"&&V.idx<3||Z==="peralte"))continue;let Q=Z==="meta"?1.6:Z==="salto"?1.3:.75;for(let oe of[-1,1])if(!(Z==="peralte"&&oe!==-Math.sign(V.turn)))for(let re=V.s0+1;re<V.s1;re+=2.5){let we=n.hwAt(re)+(Z==="calle"||Z==="meta"||Z==="taller"||Z==="rampa"?1.25:.35);_.push({s:re,u:oe*we,sd:oe,sec:V});for(let J=0;J<2.5*Q;J++)t()<.8&&A.push({s:re+t()*2.5,u:oe*(we+.6+t()*1.8),sec:V})}}let R=new Kt(new gt(2.5,1.1),Ee({map:et.valla(),alphaTest:.5,side:ct,color:"#d0d4d6"}),_.length);_.forEach((V,Z)=>{n.frame(V.s+1.25,se);let X=V.sec.type==="peralte"?n.baseY(V.s)+n.offset(V.s,V.u-V.sd*.35,V.sec):(V.sec.type==="salto",n.baseY(V.s));Ct.set(se.x+se.rx*V.u,X+.55,se.z+se.rz*V.u),zn.set(0,-se.th+Math.PI/2,0,"YXZ"),Zt.setFromEuler(zn),It.set(1,1,1),Pt.compose(Ct,Zt,It),R.setMatrixAt(Z,Pt)}),a(R);let C=Mx(),P=Math.min(A.length,2200);s.userData.uTime=s.userData.uTime||{value:0};let E=(V={})=>{let Z=Ee(Object.assign({color:"#ffffff"},V));return Z.onBeforeCompile=X=>{X.uniforms.uTime=s.userData.uTime;let Q=`uniform float uTime;
attribute float aArm;
`,oe=`
          float hId = fract(sin(float(gl_InstanceID) * 12.9898) * 43758.5453);
          float ph = float(gl_InstanceID) * 1.37;
          float ang = 0.1 + 0.05 * sin(uTime * 2.0 + ph);
          if (hId > 0.3) ang = (hId > 0.68 && aArm < 0.0) ? 0.25 : 2.3 + 0.5 * sin(uTime * (6.0 + hId * 3.0) + ph);
          if (hId > 0.88) ang = (aArm > 0.0) ? 1.4 + 0.25 * sin(uTime * 9.0 + ph) : 0.3;
          float th = aArm * ang;
          float cs = cos(th), sn = sin(th);
          vec2 pv = vec2(0.2 * aArm, 1.36);
          float jump = abs(sin(uTime * 5.0 + ph)) * (hId > 0.3 ? 0.14 : 0.03);`;X.vertexShader=Q+X.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          {`+oe+`
            if (aArm != 0.0) objectNormal.xy = vec2(cs * objectNormal.x - sn * objectNormal.y, sn * objectNormal.x + cs * objectNormal.y);
          }`).replace("#include <begin_vertex>",`#include <begin_vertex>
          {`+oe+`
            if (aArm != 0.0) { vec2 q = transformed.xy - pv; transformed.xy = pv + vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y); }
            transformed.y += jump;
          }`)},Z},O=["clothes","legs","skin","hair"].map(V=>{let Z=new Kt(C[V],E(),P);return Z.frustumCulled=!1,Z}),N=["#b5432a","#d9a21b","#1f5c6b","#8fcfb5","#e58fa6","#e0752d","#efe6d2","#2e6fd1","#151515","#6f9a4a","#ffffff","#7a2f5a","#c94040"],B=["#2b3a55","#1d1f24","#3d4f6e","#5a4a3a","#6b6b6b","#24324a","#8a7a5a"],G=["#e0b48f","#c99a76","#a87855","#7d5638","#f0c9a5","#b98a66"],H=["#1a1410","#2b1d14","#3d2a1c","#6b4a2a","#9a7b4f","#bdb6ad","#1a1410","#b5432a","#d9a21b","#1f5c6b"];for(let V=0;V<P;V++){let Z=A[V];n.frame(Z.s,se);let X=Z.sec.type==="peralte"?n.baseY(Z.s)+.6*n.hwAt(Z.s)+.4:n.baseY(Z.s)+.1;Ct.set(se.x+se.rx*Z.u,X,se.z+se.rz*Z.u),zn.set(0,-se.th+(Z.u>0?-Math.PI/2:Math.PI/2)+(t()-.5)*.9,0,"YXZ"),Zt.setFromEuler(zn);let Q=t()<.12,oe=Q?.62+t()*.12:.9+t()*.2,re=oe*(.92+t()*.18);It.set(re,oe,re),Pt.compose(Ct,Zt,It),O.forEach(we=>we.setMatrixAt(V,Pt)),O[0].setColorAt(V,Tn.set(N[Math.floor(t()*N.length)])),O[1].setColorAt(V,Tn.set(B[Math.floor(t()*B.length)])),O[2].setColorAt(V,Tn.set(G[Math.floor(t()*G.length)])),O[3].setColorAt(V,Tn.set(H[Math.floor(t()*H.length)]))}O.forEach(V=>a(V)),s.userData.crowdS=A.map(V=>V.s)}{let _=[],A=(H,V,Z)=>{let X=g(H,V);return X.d>n.HW[X.i]+Z},R=(H,V,Z,X,Q,oe,re)=>{let we=Math.hypot(Z,X)/2;if(!A(H,V,we+re))return!1;let J=g(H,V),ae=x(H,V,J);return ae<u+1.5?!1:(_.push({x:H,z:V,y:ae-1.2,w:Z,d:X,h:Q+1.2,rot:oe,c:Ra[Math.floor(t()*Ra.length)]}),!0)};for(let H=0;H<n.n;H+=9){let V=n.secs[n.SEC[H]];if(!(V.type==="rampa"&&H*.5<20))for(let Z of[-1,1]){let X=V.type==="tunel"?2.2:V.type==="meta"?7:V.type==="calle"||V.type==="taller"?4.2:V.type==="callejon"||V.type==="escalera"||V.type==="muro"?1.1:2.6;for(let Q=0;Q<3;Q++){let oe=4+t()*4,re=4+t()*3.5,we=3.5+t()*5+Q*1.5,J=Z*(n.HW[H]+X+re/2),ae=n.TH[H],Te=n.X[H]+Math.cos(ae)*J+Math.sin(ae)*(t()-.5)*2,Me=n.Z[H]+Math.sin(ae)*J-Math.cos(ae)*(t()-.5)*2;R(Te,Me,oe,re,we,-ae+(t()-.5)*.15,.5),X+=re+.6+t()*2.5}}}let C=Math.atan2(p.x,-p.y),P=[];for(let H=m+20;H<d-20;H+=12)for(let V=v+20;V<w-20;V+=12)P.push([H+(t()-.5)*8,V+(t()-.5)*8]);for(let H=P.length-1;H>0;H--){let V=Math.floor(t()*(H+1)),Z=P[H];P[H]=P[V],P[V]=Z}for(let[H,V]of P){if(_.length>5400)break;R(H,V,4+t()*3.5,4+t()*3,3+t()*5,-C+(t()-.5)*.6,7)}let E=new Qe(1,1,1);E.translate(0,.5,0);let O=new Kt(E,Ee({map:et.fachada()}),_.length),N=new Qe(1,1,1);N.translate(0,.5,0);let B=new Kt(N,Ee({map:et.techo()}),_.length),G=["#8e3b24","#5b5f63","#9aa0a4","#b5432a","#6b4424","#2f4f57"];_.forEach((H,V)=>{Ct.set(H.x,H.y,H.z),zn.set(0,H.rot,0),Zt.setFromEuler(zn),It.set(H.w,H.h,H.d),Pt.compose(Ct,Zt,It),O.setMatrixAt(V,Pt),O.setColorAt(V,Tn.set(H.c)),Ct.set(H.x,H.y+H.h,H.z),It.set(H.w+.4,.25,H.d+.4),Pt.compose(Ct,Zt,It),B.setMatrixAt(V,Pt),B.setColorAt(V,Tn.set(G[V%G.length]))}),a(O),a(B),s.userData.houseCount=_.length}{let _=[],A=[];for(let E of n.secs){if(!["calle","callejon","escalera","tierra","muro","atajo","malla","taller"].includes(E.type))continue;let O=t()<.5?-1:1;for(let N=E.s0+5;N<E.s1;N+=18+t()*10){n.frame(N,se);let B=O*(n.hwAt(N)+(E.type==="calle"?1:.5)),G=se.x+se.rx*B,H=se.z+se.rz*B,V=n.baseY(N);_.push({x:G,y:V,z:H,h:7.5+t()*1.5,sd:O,s:N}),O=t()<.6?-O:O}}let R=(E,O,N)=>{let G=E.x,H=E.y,V=E.z;for(let Z=1;Z<=10;Z++){let X=Z/10,Q=E.x+(O.x-E.x)*X,oe=E.z+(O.z-E.z)*X,re=E.y+(O.y-E.y)*X-N*4*X*(1-X);A.push(G,H,V,Q,re,oe),G=Q,H=re,V=oe}};for(let E=0;E<_.length;E++){let O=_[E];for(let N=0;N<3;N++){let B={x:O.x,y:O.y+O.h-N*.35,z:O.z};if(E+1<_.length&&Math.abs(_[E+1].s-O.s)<40){let H=_[E+1];R(B,{x:H.x,y:H.y+H.h-N*.35,z:H.z},.6+N*.3)}n.frame(O.s+3+N*3,se);let G=-O.sd*(n.hwAt(O.s)+4+t()*3);R(B,{x:se.x+se.rx*G,y:n.baseY(O.s)+5.5+t()*2,z:se.z+se.rz*G},.8+t()*.8)}}let C=new Kt(new zt(.11,.14,1,6),Ee({color:"#5a4a3a"}),_.length);_.forEach((E,O)=>{Ct.set(E.x,E.y+E.h/2,E.z),It.set(1,E.h,1),Pt.compose(Ct,Zt.identity(),It),C.setMatrixAt(O,Pt)}),a(C);let P=new Lt;P.setAttribute("position",new ot(A,3)),a(new ma(P,new nr({color:"#1a1a1a"})))}for(let _ of n.cables){n.frame(_.s,se);let A=n.ground(_.s,0),R=n.hwAt(_.s)+1.2,C=[];for(let P=0;P<=16;P++){let E=P/16,O=-R+2*R*E;C.push(new z(se.x+se.rx*O,A+_.hc+1.4-1.4*Math.sin(Math.PI*E),se.z+se.rz*O))}if(a(new ce(new sr(new ws(C),24,_.kind==="cable"?.03:.02,4),Ee({color:_.kind==="cable"?"#111":"#ddd"}))),_.kind==="cable"){let P=new ce(new gt(1.4,.35),Ee({map:et.sign("\xA1NO TOCAR!","#e0752d","#151515",256,64),side:ct}));An(P,n,_.s,0,_.hc-.2+(n.ground(_.s,0)-n.baseY(_.s)),!1),a(P)}else{let P=["#e58fa6","#efe6d2","#2e6fd1","#d9a21b","#8fcfb5","#b5432a"];for(let E=1;E<15;E+=1.5){let O=C[Math.round(E)],N=new ce(new gt(.5+t()*.3,.6+t()*.4),Ee({color:P[Math.floor(t()*P.length)],side:ct}));N.position.copy(O),N.position.y-=.35,N.rotation.y=-se.th,a(N)}}}let U={caja:Ee({map:et.madera(),color:"#c49a6c"}),barril:[Ee({color:"#b5432a"}),Ee({color:"#1f5c6b"}),Ee({color:"#5b5f63"})],cono:Ee({color:"#e0752d"}),conoB:Ee({color:"#f4f1ea"}),perro:Ee({color:"#8a6a48"}),perroO:Ee({color:"#3b2a1c"})};for(let _ of n.obstacles){let A;if(_.kind==="caja")A=new ce(new Qe(_.hw*2,_.h,_.hl*2),U.caja),A.geometry.translate(0,_.h/2,0);else if(_.kind==="barril")A=new ce(new zt(_.hw,_.hw,_.h,12),U.barril[Math.floor(t()*3)]),A.geometry.translate(0,_.h/2,0);else if(_.kind==="cono"){A=new ht;let R=new ce(new Ts(.2,.6,10),U.cono);R.position.y=.3,A.add(R);let C=new ce(new zt(.125,.15,.1,10),U.conoB);C.position.y=.3,A.add(C);let P=new ce(new Qe(.42,.04,.42),U.cono);P.position.y=.02,A.add(P)}else if(_.kind==="perro"){A=new ht;let R=new ce(new Qe(.3,.3,.75),U.perro);R.position.y=.45,A.add(R);let C=new ce(new Qe(.24,.24,.28),U.perro);C.position.set(0,.68,-.45),A.add(C);let P=new ce(new Qe(.26,.08,.08),U.perroO);P.position.set(0,.8,-.42),A.add(P);for(let[O,N]of[[-.1,-.28],[.1,-.28],[-.1,.28],[.1,.28]]){let B=new ce(new Qe(.07,.32,.07),U.perroO);B.position.set(O,.16,N),A.add(B)}let E=new ce(new Qe(.05,.05,.3),U.perro);E.position.set(0,.6,.48),E.rotation.x=-.6,A.add(E)}_.mesh=A,a(A),Pa(n,_,0)}{let _=new zt(.2,.2,.08,6);_.rotateX(Math.PI/2);let A=new Kt(_,new wi({color:"#e2c66a",emissive:"#3a2a00"}),n.nuts.length);A.frustumCulled=!1,a(A),s.userData.nutMesh=A,n.nuts.forEach(R=>{n.frame(R.s,se),R.x=se.x+se.rx*R.u,R.z=se.z+se.rz*R.u,R.y=n.ground(R.s,R.u)+R.h,R.th=se.th})}let y=(_,A,R,C)=>{let P=n.hwAt(_)+1.2,E=new ht,O=Ee({color:R}),N=Ee({color:"#151515"}),B=new ce(new mn(P,.7,10,28,Math.PI),O);B.position.y=0,E.add(B);let G=new ce(new gt(P*1.5,P*.38),Ee({map:et.sign(A,R,"#151515",1024,256),side:ct}));G.position.set(0,P+.1,.75),E.add(G);let H=G.clone();if(H.position.z=-.75,H.rotation.y=Math.PI,E.add(H),C){let V=new ce(new gt(P*1.2,P*.16),Ee({map:et.sign(C,"#efe6d2","#151515",1024,128),side:ct}));V.position.set(0,P-.9,.76),E.add(V)}return An(E,n,_,0,0,!1),a(E),E};y(9,"CERRO ABAJO","#d9a21b",n.route.name.split("\u2192")[0].trim().toUpperCase());let M=n.secs[n.secs.length-1];y(n.finishS,"META","#b5432a",(M.place||"").toUpperCase());{let _=document.createElement("canvas");_.width=128,_.height=16;let A=_.getContext("2d");for(let C=0;C<16;C++)for(let P=0;P<2;P++)A.fillStyle=(C+P)%2?"#111":"#f4f1ea",A.fillRect(C*8,P*8,8,8);let R=new kn(_);R.colorSpace=At;for(let C of[7.2,n.finishS]){let P=new ce(new gt(n.hwAt(C)*2,.6),Ee({map:R}));An(P,n,C,0,.04,!1),P.rotation.x=-Math.PI/2,P.rotation.order="YXZ",a(P)}}{let _=et.banderines(),A=Ee({map:_,alphaTest:.5,side:ct}),R=[];for(let C=M.s0+8;C<M.s1;C+=9)R.push(C);R.push(3,14);for(let C of R){let P=n.hwAt(C)+2,E=new ce(new gt(P*2,.5),A);E.material.map.repeat.set(P*2/4,1),An(E,n,C,0,5.6,!1),a(E)}}for(let _ of n.secs){if(!_.place||["rampa","meta","salto"].includes(_.type))continue;let A=_.s0+4,R=n.hwAt(A)+.8,C=_.place.split("\xB7")[0].trim().toUpperCase(),P=new ce(new gt(Math.min(R*1.6,6),.9),Ee({map:et.sign(C,"#efe6d2","#1f5c6b",1024,160),side:ct}));if(An(P,n,A,0,(_.type==="tunel"?4.6:5)+(_.type==="escalera"||_.type==="malla"?.5:0),!1),a(P),_.type!=="tunel")for(let E of[-1,1]){let O=new ce(new zt(.06,.06,5.6,6),F.black);An(O,n,A,E*R,2.8,!1),a(O)}}for(let _ of n.secs){if(_.type!=="taller")continue;let A=_.s0+_.len/2,R=-1,C=n.hwAt(A)+2.6,P=new ht,E=document.createElement("canvas");E.width=64,E.height=8;let O=E.getContext("2d");for(let Z=0;Z<8;Z++)O.fillStyle=Z%2?"#efe6d2":"#1f5c6b",O.fillRect(Z*8,0,8,8);let N=new kn(E);N.colorSpace=At;let B=new ce(new Ts(4,1.6,4,1,!0),Ee({map:N,side:ct}));B.rotation.y=Math.PI/4,B.position.y=3.4,P.add(B);for(let[Z,X]of[[-2.6,-2.6],[2.6,-2.6],[-2.6,2.6],[2.6,2.6]]){let Q=new ce(new zt(.06,.06,2.6,6),F.black);Q.position.set(Z,1.3,X),P.add(Q)}let G=new ce(new Qe(3,.9,1),Ee({map:et.madera()}));G.position.set(0,.45,1.6),P.add(G);let H=new ce(new mn(.4,.1,6,16),F.black);H.position.set(1.4,1.1,1.6),P.add(H);let V=new ce(new gt(4.8,.9),Ee({map:et.sign((_.place||"TALLER").toUpperCase(),"#d9a21b","#151515",1024,192),side:ct}));V.position.set(0,2.75,-2.7),P.add(V),An(P,n,A,R*C,0,!1),P.rotation.y+=Math.PI/2,a(P),_.tallerS=A}n.route.ascensores.forEach((_,A)=>{let R=n.total*(.2+.28*A)+t()*20,C=A%2?1:-1;n.frame(R,se);let P=n.baseY(R),E=new ht,O=Ee({color:A%2?"#1f5c6b":"#b5432a"}),N=F.black;for(let Z of[-.7,.7]){let X=new ce(new Qe(.2,.2,46),N);X.position.set(Z,0,0),E.add(X)}let B=new ce(new Qe(2,2.2,3),O);B.position.set(0,1.4,-4),E.add(B);let G=new ce(new gt(2.6,.9),Ee({map:et.fachada(),color:"#ddd"}));G.position.set(1.01,1.7,-4),G.rotation.y=Math.PI/2,E.add(G);let H=new ce(new gt(5,.8),Ee({map:et.sign(_.toUpperCase(),"#efe6d2","#151515",1024,160),side:ct}));H.position.set(0,3.2,21),H.rotation.x=.6,E.add(H);let V=C*(n.hwAt(R)+24);E.position.set(se.x+se.rx*V,0,se.z+se.rz*V),E.position.y=x(E.position.x,E.position.z)+12,E.rotation.order="YXZ",E.rotation.y=-se.th+(C>0?-Math.PI/2:Math.PI/2),E.rotation.x=.52,a(E)});{let _=[];if(n.secs[0].surf==="madera")for(let R=0;R<n.secs[0].len;R+=3)for(let C of[-1,1])_.push([R,C*(n.hwAt(R)-.2)]);let A=new Kt(new Qe(.25,1,.25),Ee({color:"#6b4424"}),_.length);_.forEach(([R,C],P)=>{n.frame(R,se);let E=n.baseY(R),O=E-4.5;Ct.set(se.x+se.rx*C,(E+O)/2,se.z+se.rz*C),It.set(1,E-O,1),Pt.compose(Ct,Zt.identity(),It),A.setMatrixAt(P,Pt)}),a(A)}for(let _ of n.secs){if(_.type!=="peralte")continue;let A=[];for(let P=_.s0;P<_.s1;P+=2.5)A.push(P);let R=-Math.sign(_.turn),C=new Kt(new Qe(.2,1,.2),Ee({color:"#6b4424"}),A.length);A.forEach((P,E)=>{n.frame(P,se);let O=R*(n.hwAt(P)+.15),N=n.ground(P,R*n.hwAt(P))+.9,B=n.baseY(P)-2.6;Ct.set(se.x+se.rx*O,(N+B)/2,se.z+se.rz*O),It.set(1,N-B,1),Pt.compose(Ct,Zt.identity(),It),C.setMatrixAt(E,Pt)}),a(C)}for(let _ of n.secs){if(_.type!=="atajo")continue;let A=[];for(let P=_.s0+8;P<_.s1-8;P+=2.5)A.push(P);let R=new Kt(new gt(2.5,1),Ee({map:et.valla(),alphaTest:.5,side:ct,color:"#d9a21b"}),A.length);A.forEach((P,E)=>{n.frame(P+1.25,se),Ct.set(se.x,n.baseY(P)+.5,se.z),zn.set(0,-se.th+Math.PI/2,0,"YXZ"),Zt.setFromEuler(zn),It.set(1,1,1),Pt.compose(Ct,Zt,It),R.setMatrixAt(E,Pt)}),a(R);let C=new ce(new gt(2.6,.9),Ee({map:et.sign(_.side>0?"ATAJO \u2192":"\u2190 ATAJO","#e0752d","#151515",512,160),side:ct}));An(C,n,_.s0+6,0,1.8,!1),a(C),_.dividerA=_.s0+8,_.dividerB=_.s1-8}return s.userData.bay=p,s.userData.seaY=u,s}function Pa(n,e,t){let i=e.u;e.kind==="perro"&&!e.hit&&(i=e.u0+Math.sin(t*1.3+e.ph)*(n.hwAt(e.s)-.8),e.u=i),n.frame(e.s,se);let s=e.mesh;s&&(e.fly||(s.position.set(se.x+se.rx*i,n.ground(e.s,i),se.z+se.rz*i),s.rotation.set(0,-se.th+(e.kind==="perro"?Math.cos(t*1.3+e.ph)>0?Math.PI/2:-Math.PI/2:0),0)))}function Mx(){let n=(l,c)=>{l=l.index?l.toNonIndexed():l;let h=l.attributes.position.count;return l.setAttribute("aArm",new wt(new Float32Array(h).fill(c),1)),l},e=(l,c,h,p,f=6)=>{let u=new z(...l),g=new z(...c),x=g.clone().sub(u),m=x.length(),d=new zt(p,h,m,f,1,!1),v=new hn().setFromUnitVectors(new z(0,1,0),x.normalize());return d.applyQuaternion(v),d.translate((u.x+g.x)/2,(u.y+g.y)/2,(u.z+g.z)/2),d},t=(l,c,h,p,f=1,u=1,g=1,x=8,m=6,d=0,v=Math.PI)=>{let w=new Qt(l,x,m,0,Math.PI*2,d,v);return w.scale(f,u,g),w.translate(c,h,p),w},i=[],s=[],r=[],a=[];for(let l of[-.09,.09]){s.push(n(e([l,.06,.02],[l*1.1,.92,0],.06,.085,5),0));let c=new Qe(.1,.07,.22);c.translate(l,.035,.05),s.push(n(c,0))}let o=new zt(.21,.16,.6,7,1);o.scale(1,1,.7),o.translate(0,1.17,0),i.push(n(o,0));for(let l of[-1,1]){let c=.2*l;i.push(n(e([c,1.42,0],[c*1.12,1.12,0],.055,.065,5),l)),r.push(n(e([c*1.12,1.12,0],[c*1.15,.8,.03],.04,.05,5),l))}return r.push(n(e([0,1.46,0],[0,1.56,0],.05,.05,5),0)),r.push(n(t(.11,0,1.66,0,.92,1.12,1,7,5),0)),a.push(n(t(.118,0,1.69,-.015,.95,1.05,1.03,7,3,0,Math.PI*.55),0)),{clothes:Ri(i),legs:Ri(s),skin:Ri(r),hair:Ri(a)}}var $i=(n,e,t)=>n+(e-n)*t,lt=(n,e={})=>new wi(Object.assign({color:n},e));function Rn(n,e,t,i,s=8){return new ce(new zt(n,e,t,s),i)}function Ht(n,e,t,i){return new ce(new Qe(n,e,t),i)}function xn(n,e,t,i){let s=new z(...n),r=new z(...e),a=r.clone().sub(s),o=a.length(),l=Rn(t,t*.9,o,i,7);return l.position.copy(s).add(r).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new z(0,1,0),a.normalize()),l}var gn=(n,e,t,i,s=8)=>{let r=new z(...n),a=new z(...e),o=a.clone().sub(r),l=Math.max(.001,o.length()),c=new ce(new Ma(t,l,3,s),i);return c.position.copy(r).add(a).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new z(0,1,0),o.normalize()),c};function _u(n,e){let t=document.createElement("canvas");t.width=128,t.height=128;let i=t.getContext("2d");i.fillStyle=e,i.fillRect(0,0,128,128),i.fillStyle="rgba(0,0,0,.18)",i.fillRect(0,96,128,32),i.fillStyle="#efe6d2",i.beginPath(),i.arc(64,54,36,0,Math.PI*2),i.fill(),i.fillStyle="#151515",i.font='bold 46px "Arial Black", Impact, sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(String(n),64,56);let s=new kn(t);return s.colorSpace=At,s}function vu(n,e,t){let i=new ht,s=lt("#1b1b1d"),r=lt(n),a=new ce(new Qt(.105,12,10),e);if(a.scale.set(.9,1.08,1),i.add(a),t){let o=new ce(new Qt(.15,14,10),r);o.scale.set(.95,1,1.12),o.position.set(0,.03,.01),i.add(o);let l=new ce(new mn(.1,.03,6,12,Math.PI),r);l.rotation.set(Math.PI/2,0,Math.PI),l.position.set(0,-.07,-.06),i.add(l);let c=Ht(.2,.015,.1,r);c.position.set(0,.11,-.15),c.rotation.x=.25,i.add(c);let h=Ht(.2,.05,.04,lt("#e0752d",{emissive:"#3a1a00"}));h.position.set(0,.01,-.145),i.add(h);let p=new ce(new mn(.148,.012,4,16),s);p.rotation.x=Math.PI/2,p.position.y=.01,p.scale.set(1,1.15,1),i.add(p)}else{let o=new ce(new Qt(.135,12,8,0,Math.PI*2,0,Math.PI*.55),r);o.position.y=.02,i.add(o);let l=new ce(new Qt(.02,6,4),e);l.position.set(0,-.01,-.1),i.add(l);let c=Ht(.2,.012,.012,s);c.position.set(0,-.08,-.02),i.add(c)}return i}function fc(n,e,t="#efe6d2",i=7){let s=new ht,r=new ht;s.add(r);let a=["#e0b48f","#c99a76","#a87855","#7d5638"],o=lt(e),l=lt("#ffffff",{map:_u(i,e)}),c=lt("#1b1b1d"),h=lt(a[i%a.length]),p=lt("#2a2a2e"),f=lt("#30343a"),u=lt("#3c3f44"),g=lt("#151515"),x={};if(n==="carreton"){let m=lt("#9a6a3c",{map:et.madera()}),d=lt("#9aa0a4"),v=Ht(.5,.06,1.25,m);v.position.y=.2,r.add(v);for(let y of[-.55,.55])for(let M of[-.3,.3]){let _=Rn(.09,.09,.06,d,12);_.rotation.z=Math.PI/2,_.position.set(M,.09,y),r.add(_)}let w=Ht(.66,.05,.06,c);w.position.set(0,.14,-.55),r.add(w);let b=lt("#d8c9a0"),F=new ht;F.position.set(0,.32,.28),r.add(F),x.torso=F;let I=gn([0,.02,0],[0,.42,-.1],.15,o,10);I.scale.set(1,1,.75),F.add(I);let D=new ce(new gt(.24,.24),l);D.position.set(0,.26,.075),D.rotation.x=-.25,F.add(D);let U=vu(t,h,!1);U.position.set(0,.66,-.15),F.add(U);for(let y of[-1,1]){let M=.1*y;r.add(gn([M,.32,.25],[M*1.4,.62,-.12],.075,p)),r.add(gn([M*1.4,.62,-.12],[M*1.6,.26,-.5],.06,p));let _=new ce(new Qt(.07,8,6),u);_.position.set(M*1.4,.63,-.14),r.add(_);let A=Ht(.1,.08,.22,g);A.position.set(M*1.6,.22,-.56),r.add(A);let R=new ht;R.position.set(.17*y,.38,-.08),F.add(R),x["arm"+y]=R,R.add(gn([0,0,0],[.04*y,-.2,-.16],.05,o)),R.add(gn([.04*y,-.2,-.16],[.02*y,-.2,-.42],.042,h));let C=new ce(new Qt(.05,8,6),f);C.position.set(.02*y,-.2,-.45),R.add(C)}r.add(gn([-.15,.48,-.25],[-.3,.16,-.55],.01,b,4)),r.add(gn([.15,.48,-.25],[.3,.16,-.55],.01,b,4)),s.userData.pose=y=>{let M=y.grab?1:0;F.rotation.x=$i(F.rotation.x,M?.55:-.05-Math.min(y.v,25)*.01,.2),x["arm-1"].rotation.x=$i(x["arm-1"].rotation.x,M?.9:0,.2)}}else{let m=lt(e),d=lt("#141414"),v=lt("#9aa0a4"),w=lt("#d9a21b"),b=[];for(let E of[-.56,.56]){let O=new ht;O.position.set(0,.36,E),r.add(O),b.push(O);let N=new ce(new mn(.33,.055,8,22),d);N.rotation.y=Math.PI/2,O.add(N);let B=new ce(new mn(.28,.015,4,22),v);B.rotation.y=Math.PI/2,O.add(B);for(let H=0;H<4;H++){let V=Ht(.008,.56,.008,v);V.rotation.x=H*Math.PI/4,O.add(V)}let G=Rn(.09,.09,.01,v,12);G.rotation.z=Math.PI/2,G.position.x=.05,O.add(G)}r.add(xn([0,.36,.56],[0,.6,.05],.035,m)),r.add(xn([0,.6,.05],[0,.86,-.42],.045,m)),r.add(xn([0,.48,0],[0,.86,-.42],.045,m)),r.add(xn([0,.6,.05],[0,.78,.12],.03,m));let F=Ht(.1,.04,.24,c);F.position.set(0,.8,.14),r.add(F);let I=Rn(.03,.03,.22,w);I.rotation.x=1.2,I.position.set(0,.62,.15),r.add(I);for(let E of[-.07,.07])r.add(xn([E,.36,-.56],[E,.98,-.44],.026,w));let D=Rn(.016,.016,.78,c);D.rotation.z=Math.PI/2,D.position.set(0,1.02,-.42),r.add(D);let U=new ce(new gt(.2,.15),lt("#efe6d2",{map:_u(i,"#efe6d2"),side:ct}));U.position.set(0,.92,-.52),U.rotation.y=Math.PI,r.add(U);let y=Rn(.07,.07,.02,v,10);y.rotation.z=Math.PI/2,y.position.set(.05,.42,.02),r.add(y);let M=new ht;r.add(M),x.rider=M;let _=new ht;_.position.set(0,.98,.16),M.add(_),x.hips=_;let A=new ht;_.add(A),x.torso=A;let R=gn([0,0,0],[0,.34,-.3],.155,o,10);R.scale.set(1.05,1,.78),A.add(R);let C=new ce(new gt(.26,.26),l);C.position.set(0,.26,-.05),C.rotation.x=-.72,A.add(C);let P=vu(t,h,!0);P.position.set(0,.52,-.42),A.add(P),x.head=P;for(let E of[-1,1]){let O=.1*E,N=new ht;N.position.set(O,0,0),_.add(N),x["leg"+E]=N,N.add(gn([0,0,0],[.03*E,-.3,-.2],.075,p)),N.add(gn([.03*E,-.3,-.2],[.04*E,-.6,-.06],.06,p));let B=new ce(new Qt(.072,8,6),u);B.scale.set(1,1.2,1),B.position.set(.03*E,-.3,-.23),N.add(B);let G=Ht(.1,.08,.24,g);G.position.set(.05*E,-.64,-.08),N.add(G);let H=new ht;H.position.set(.18*E,.3,-.26),A.add(H),x["arm"+E]=H,H.add(gn([0,0,0],[.12*E,-.14,-.14],.055,o)),H.add(gn([.12*E,-.14,-.14],[.2*E,-.26,-.3],.045,o));let V=new ce(new Qt(.05,8,6),f);V.position.set(.2*E,-.27,-.33),H.add(V)}s.userData.wheels=b,s.userData.pose=(E,O)=>{let N=E.grab&&(E.grabT||0)>.8,B=E.grab&&!N,G=Math.min(1,(O||.016)*10);x.hips.rotation.x=$i(x.hips.rotation.x,N?.5:0,G);for(let H of[-1,1])x["leg"+H].rotation.x=$i(x["leg"+H].rotation.x,N?1.3:0,G),x["arm"+H].rotation.z=$i(x["arm"+H].rotation.z,B?H*1.2:0,G),x["arm"+H].rotation.x=$i(x["arm"+H].rotation.x,B?-.5:0,G);x.rider.position.y=$i(x.rider.position.y,N?.25:E.air?.06:-.02*Math.min(E.v,20)/20,G)}}return s.userData.body=r,bx(s),s}function bx(n){let e=[];n.traverse(t=>{(t.isGroup||t===n)&&e.push(t)});for(let t of e){let i=new Map;for(let s of t.children)s.isMesh&&!s.children.length&&(i.has(s.material)||i.set(s.material,[]),i.get(s.material).push(s));for(let[s,r]of i){if(r.length<2)continue;let a=r.map(l=>{l.updateMatrix();let c=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();c.applyMatrix4(l.matrix);for(let h of Object.keys(c.attributes))["position","normal","uv"].includes(h)||c.deleteAttribute(h);return c}),o=Ri(a);o&&(r.forEach(l=>{t.remove(l),l.geometry.dispose()}),t.add(new ce(o,s)))}}}function yu(n){let e=new ht,t=new ht;e.add(t);let i=lt("#1b1b1d"),s=lt("#30343a"),r=lt("#8e3420"),a=lt("#d9a21b"),o=lt("#141414"),l=lt("#8c9296");if(n==="carreton"){let c=lt("#a77a4a",{map:et.madera()}),h=Ht(.52,.05,1.3,c);h.position.set(0,-.86,-.55),e.add(h),t.position.set(0,-.86,-1.12);let p=Ht(.74,.06,.08,c);t.add(p);for(let g of[-.36,.36]){let x=Rn(.085,.085,.07,l,14);x.rotation.z=Math.PI/2,x.position.set(g,-.06,0),t.add(x);let m=Rn(.04,.04,.075,i,10);m.rotation.z=Math.PI/2,m.position.copy(x.position),t.add(m)}for(let g of[-.24,.24]){let x=Ht(.12,.07,.24,lt("#3a3a3e"));x.position.set(g,.06,.05),t.add(x)}e.add(xn([-.2,-1.2,.1],[-.24,-.82,-1.08],.07,lt("#2a2a2e"))),e.add(xn([.2,-1.2,.1],[.24,-.82,-1.08],.07,lt("#2a2a2e")));let f=lt("#d8c9a0"),u=[[-.2,-.52,-.5],[.2,-.52,-.5]];u.forEach((g,x)=>{let m=Ht(.1,.08,.12,s);m.position.set(...g),e.add(m),e.add(xn([g[0]*1.6,-.85,.2],g,.045,r))}),e.userData.rope=[];for(let g of[0,1]){let x=xn([u[g][0],u[g][1],u[g][2]],[g?.34:-.34,-.82,-1.1],.012,f);e.add(x),e.userData.rope.push(x)}e.userData.hands=u}else{t.position.set(0,-.27,-.52);let c=Rn(.017,.017,.8,i,10);c.rotation.z=Math.PI/2,t.add(c);let h=Ht(.05,.05,.12,i);h.position.set(0,-.02,-.02),t.add(h);for(let d of[-.37,.37]){let v=Rn(.023,.023,.12,lt("#2b2b2b"),10);v.rotation.z=Math.PI/2,v.position.set(d,0,0),t.add(v);let w=new ce(new Qt(.05,12,8),s);w.scale.set(1.25,.85,1.1),w.position.set(d,.012,.004),t.add(w);let b=Rn(.04,.045,.05,lt("#d9a21b"),10);b.rotation.x=Math.PI/2,b.position.set(d*1.02,0,.06),t.add(b);let F=Ht(.12,.012,.02,l);F.position.set(d*.72,.01,-.06),F.rotation.y=d>0?.3:-.3,t.add(F);let I=Ht(.03,.03,.05,i);I.position.set(d*.62,0,0),t.add(I)}for(let d of[-.085,.085])t.add(xn([d,-.06,-.06],[d,-.48,-.36],.024,a)),t.add(xn([d,-.48,-.36],[d,-.72,-.53],.02,i));let p=Ht(.22,.04,.06,i);p.position.set(0,-.08,-.07),t.add(p);let f=new ce(new mn(.34,.06,8,28),o);f.rotation.y=Math.PI/2,f.position.set(0,-.72,-.53),t.add(f);let u=document.createElement("canvas");u.width=128,u.height=96;let g=u.getContext("2d");g.fillStyle="#efe6d2",g.fillRect(0,0,128,96),g.strokeStyle="#151515",g.lineWidth=8,g.strokeRect(4,4,120,88),g.fillStyle="#151515",g.font='bold 64px "Arial Black", Impact, sans-serif',g.textAlign="center",g.textBaseline="middle",g.fillText("32",64,52);let x=new kn(u);x.colorSpace=At;let m=new ce(new gt(.2,.15),new wi({map:x}));m.position.set(0,-.1,-.1),m.rotation.x=-.25,t.add(m),e.userData.arms=[];for(let d of[-.37,.37]){let v=xn([d*1.15,-.75,.15],[d*1.02,-.29,-.46],.038,r);e.add(v),e.userData.arms.push(v)}}return e.userData.steer=t,e}var ai=9.81,Vt=(n,e,t)=>n<e?e:n>t?t:n,Pi=(n,e,t)=>n+(e-n)*t,De=n=>document.querySelector(n),xr=n=>[...document.querySelectorAll(n)],fr=n=>{if(!isFinite(n))return"\u2014";let e=Math.floor(n/60),t=n-e*60;return e+":"+(t<10?"0":"")+t.toFixed(2)},ri=n=>n+"\xBA",Dn=Math.PI*2,Uu="cuestaAbajoValpo3D.v1",Mu=()=>({rodamientos:0,direccion:0,freno:0,chasis:0,ruedas:0,casco:0}),Se={tuercas:0,up:{bici:Mu(),carreton:Mu()},best:{},veh:"bici",city:"valpo",sound:!0,view:"fp",races:0};try{let n=JSON.parse(localStorage.getItem(Uu)||"null");n&&(Se=Object.assign(Se,n,{up:Object.assign(Se.up,n.up||{})}))}catch{}var li=()=>{try{localStorage.setItem(Uu,JSON.stringify(Se))}catch{}},Sx=De("#game"),un=new ua({canvas:Sx,antialias:!0,powerPreference:"high-performance"}),Ds=Math.min(window.devicePixelRatio||1,matchMedia("(pointer: coarse)").matches?1.25:1.5);un.setPixelRatio(Ds);var ur=0,Da=60;un.outputColorSpace=At;un.autoClear=!1;var Bt=new qt(72,1,.08,6e3);Bt.rotation.order="YXZ";var pr=new Es;pr.add(new Rs("#ffffff","#55483a",1.5));var Nu=new Cs("#ffffff",1.2);Nu.position.set(.3,1,.5);pr.add(Nu);var mr=new qt(72,1,.01,10);function _c(){let n=window.innerWidth,e=window.innerHeight;un.setSize(n,e,!1),Bt.aspect=mr.aspect=n/e,Bt.userData.portrait=e>n,Bt.updateProjectionMatrix(),mr.updateProjectionMatrix()}window.addEventListener("resize",_c);_c();var de=null,an=null,Ex=null,He="menu",Fu="menu",ci=0,Us=0,Ou=1,vc=!1,Et=[],Pe=null,Cn=null,wx=null,Ua=0,Bu=!1,Ia=0,bu=0,Zi=0,Na=0,Fa=3,dr=0,gc=null,tt={pitch:0,roll:0,shake:0,fov:72,crash:0,tpPos:new z,tpInit:!1},Mt={left:!1,right:!1,brake:!1,jump:!1,trick:!1,jumpPressed:!1},Pn={},pc={};function Tx(n){n&&n.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose())})}var In=null,Ve=null,Ba=()=>(Math.floor(Math.random()*1e9)+Date.now()%1e5)%2147483647;function ku(n){In&&n.id===In.id&&de||(In=n,Tx(an),de=hu(n),an=xu(de,n.sky),Ex=n.id,Et=[],Pe=null)}function Ax(n,e,t,i=n){let s=e?null:cu[n-1],r=e?Se.up[t]:(()=>{let l=Math.round(s.skill*2);return{rodamientos:l,direccion:l,freno:l,chasis:l,ruedas:l,casco:l}})(),a=[-.6,-3,-1.8,.6,1.8,3],o={i:n,isPlayer:e,veh:t,name:e?"T\xFA":s.name,col:e?"#b5432a":s.col,skill:e?1:s.skill,ups:r,s:i<3?5:2.5,u:a[i]*Math.min(1,(de.secs[0].hw-.6)/3),y:0,v:0,vy:0,uv:0,slide:0,air:!1,airT:0,spin:0,flip:0,grab:0,grabT:0,score:0,down:0,inv:0,dmg:0,heat:0,bal:1,wall:0,wallT:0,finished:!1,time:1/0,obsIdx:0,cabIdx:0,nutIdx:0,lane:a[i]*.4,laneT:0,steerIn:0,place:n+1,atajo:!1,tallerDone:new Set,stepAcc:0,lastSec:-1,crashes:0};return o.stats=or(t,r,0),e||(o.aiV=s.vmax*Ti[t].base.vmax/21),o.y=de.ground(o.s,o.u),(!e||Se.view==="tp")&&(o.model=fc(t,o.col,e?"#d9a21b":["#efe6d2","#151515","#e58fa6","#2e6fd1","#d9a21b"][n-1],e?32:[11,23,47,5,68][n-1]),an.add(o.model)),o}function Rx(n){ku(n),de.obstacles.forEach(s=>{s.hit=!1,s.fly=null,s.mesh&&(s.mesh.visible=!0,s.mesh.rotation.set(0,0,0)),Pa(de,s,0)}),de.nuts.forEach(s=>s.taken=!1),Et.forEach(s=>s.model&&an.remove(s.model));let e=Se.veh;Et=[];let t=Ai((n.seed^625341585)>>>0),i=[0,1,2,3,4,5];for(let s=5;s>0;s--){let r=Math.floor(t()*(s+1));[i[s],i[r]]=[i[r],i[s]]}for(let s=0;s<6;s++)Et.push(Ax(s,s===0,e,i[s]));Pe=Et[0],Cn&&pr.remove(Cn),Cn=yu(e),pr.add(Cn),ci=0,Us=3.999,Ua=0,wx=null,Fa=4,gc=null,Pe.nuts=0,Pe.trickNuts=0,Pe.tricks=[],Pe.atajoBonus=0,Pe.combo=null,tt={pitch:0,roll:0,shake:0,fov:72,crash:0,tpPos:new z,tpInit:!1},Xu(0)}function Vn(n,e){n.down>0||n.inv>0||(n.down=n.stats.downTime,n.v*=.2,n.air=!1,n.vy=0,n.spin=0,n.flip=0,n.grab=0,n.grabT=0,n.airT=0,n.wall=0,n.uv=0,n.slide=0,n.bal=1,n.y=de.ground(n.s,n.u),n.crashes++,(n.whys=n.whys||[]).push((e||"?")+"@"+Math.round(n.s)),n.dmg=Math.min(.4,n.dmg+n.stats.dmgPerCrash),n.stats=or(n.veh,n.ups,n.dmg),n.isPlayer&&(Ke.sfx.crash(),tt.crash=.001,Oa(cc[Math.floor(Math.random()*cc.length)],1.8,"fall"),e&&Ut(e+(n.combo&&n.combo.mult>1?" \xB7 se cort\xF3 el combo":""),2.2),n.combo=null))}function Ns(n,e,t){if(!n.isPlayer){n.score+=t;return}n.combo&&ci-n.combo.t<3.5?n.combo.mult=Math.min(3,n.combo.mult+.5):n.combo={mult:1},n.combo.t=ci;let i=Math.round(t*n.combo.mult/10)*10;n.score+=i,n.trickNuts+=Math.max(1,Math.round(i/15)),n.tricks.push(e),Ut(e+"  +"+i+(n.combo.mult>1?"  \xB7 combo x"+n.combo.mult:""),1.8,"trick"),Ke.sfx.trick()}var Cx=["","360","720","1080","1440"],Px=[0,150,400,800,1300];function zu(n,e){let t=e?Math.floor(Math.abs(n.spin)/Dn+.12):Math.round(Math.abs(n.spin)/Dn),i=e?Math.floor(n.flip/Dn+.12):Math.round(n.flip/Dn),s=[],r=0;return t>=1&&(s.push(Cx[Math.min(4,t)]),r+=Px[Math.min(4,t)]),i>=1&&(s.push(i===1?"Backflip":i===2?"Doble backflip":i+"x backflip"),r+=350*i*(i+1)/2),n.grabT>.3&&(s.push(n.veh==="carreton"?"Agarre de tabla":n.grabT>.8?"Superman":"Sin manos"),r+=Math.round(60+Math.min(n.grabT,2)*180)),s.length>1&&(r*=1.5),{parts:s,pts:r}}function Ix(n,e,t){let i=n.vy-t*n.v,s=n.stats,r=Math.abs(n.spin)/Dn,a=Math.round(r),o=Math.abs(r-a)*Dn,l=n.flip/Dn,c=Math.abs(l-Math.round(l))*Dn;if(n.air=!1,n.y=e,n.vy=t*n.v,n.grab>0){n.grab=0,Vn(n,"\xA1Suelta el agarre antes de aterrizar!");return}if(c>s.landTol+.2){Vn(n,"\xA1Te falt\xF3 vuelta en el mortal!");return}if(o>s.landTol+.1){Vn(n,"\xA1Aterrizaste chueco!");return}if(i<-(7.5+s.landTol*6)){Vn(n,"\xA1Aterrizaje muy duro!");return}let h=zu(n,!1);n.isPlayer?(Ke.sfx.land(Vt(-i/8,.2,1)),tt.shake=Math.max(tt.shake,Vt(-i/10,.1,.8)),h.parts.length?Ns(n,"\xA1"+h.parts.join(" + ")+"!",h.pts):n.airT>1.1&&Ns(n,"\xA1Volaste!",Math.round(n.airT*60))):h.pts&&Ns(n,"",h.pts),n.spin=0,n.flip=0,n.grabT=0,n.airT=0,n.aiSpin=0}function Su(n,e,t){let i=n.stats;if(n.steerIn=t.steer,n.inv>0&&(n.inv-=e),n.finished){n.v=Math.max(0,n.v-7*e),n.s+=n.v*e,n.u*=1-e,n.s>de.total-2&&(n.s=de.total-2,n.v=0),n.y=de.ground(n.s,n.u),n.air=!1;return}if(n.down>0){n.down-=e,n.v=Math.max(0,n.v-9*e),n.s+=n.v*e,n.y=de.ground(n.s,n.u),n.down<=0&&(n.down=0,n.v=3.5,n.inv=1.6,n.isPlayer&&Ut("\xA1Arriba de nuevo!",1.2));return}let s=de.idx(n.s),r=de.secs[de.SEC[s]],a=de.HW[s],o=de.K[s],l=i.steer*Vt(n.v/8,.4,1.05),c=t.brake&&t.steer!==0&&!n.air&&n.v>9&&Math.abs(o)>.008;!n.air&&!n.wall&&(n.uv+=(t.steer*l-n.uv)*Math.min(1,e*7));let h=i.grip*ai*.55;r.type==="peralte"&&(h*=3.2),c&&(h*=1.35);let p=n.v*n.v*Math.abs(o);!n.air&&!n.wall&&p>h?(n.slide+=-Math.sign(o)*(p-h)*e*.9,n.isPlayer&&p>h*1.25&&Zi<=0&&Ut("\xA1Curva cerrada! Frena o derrapa",1.2)):n.slide*=Math.max(0,1-e*3),c&&n.isPlayer?(n.driftT=(n.driftT||0)+e,n.driftT>.9&&!n.driftAward&&(n.driftAward=!0,Ns(n,"\xA1Derrape!",80))):c||(n.driftT=0,n.driftAward=!1);let f=n.u;n.wall?n.u=n.wall*(a-.45):n.u+=(n.uv+n.slide)*e,r.type==="atajo"&&r.dividerA&&n.s>r.dividerA&&n.s<r.dividerB&&f*n.u<0&&(n.u=Math.sign(f)*.35,n.uv=0,n.slide=0,n.v*=.85,n.isPlayer&&(Ke.sfx.cone(),Ut("\xA1Ojo con la valla!",1))),r.type==="atajo"&&!n.atajo&&r.dividerA&&n.s>r.dividerA+10&&Math.sign(n.u)===r.side&&Math.abs(n.u)>.6&&(n.atajo=!0,n.isPlayer&&Ns(n,"\xA1Atajo!",120));let u=a-.35;if(Math.abs(n.u)>u){let U=Math.sign(n.u),y=(n.uv+n.slide)*U;if(r.type==="muro"&&U===r.side&&n.air&&n.v>8&&!n.wall)n.wall=U,n.wallT=0,n.vy=Math.max(n.vy,1.6),n.uv=0,n.slide=0,n.u=U*(a-.45),n.isPlayer&&Ut("\xA1WALLRIDE!",1.2,"trick");else{if(y>3.4&&n.v>9&&!n.air){n.u=U*u,Vn(n,r.type==="callejon"||r.type==="escalera"?"\xA1Te comiste la pared!":"\xA1Te fuiste a las vallas!");return}n.u=U*u,y>0&&(n.uv=0,n.slide=0),y>1.5&&(n.v*=1-.35*e*4,n.isPlayer&&(tt.shake=Math.max(tt.shake,.25),Ke.sfx.clack()))}}let g=n.s,x=de.ground(g,n.u),m=i.crr;if(r.type==="escalera"?m+=.03:r.surf==="tierra"?m+=.012:r.surf==="adoquin"&&(m+=.005),!n.air&&!n.wall){let U=(de.ground(g+.3,n.u)-de.ground(g-.3,n.u))/.6,y=-ai*U/Math.sqrt(1+U*U)-m*ai-i.cd*n.v*n.v,M=n.isPlayer?i.vmax:n.aiV*(1-n.dmg)*(n.rubber||1);if(n.v>M&&(y-=(n.v-M)*.9),!t.brake&&n.v<6.5&&(y+=(n.veh==="carreton"?1.3:2.2)*(1-n.v/6.5)),t.brake&&n.v>.5){let _=n.heat>1?.35:1-n.heat*.45;y-=i.brake*_*(c?.45:1),n.heat=Math.min(1.25,n.heat+i.heat*e*(n.v>3?1:.3)),n.isPlayer&&n.heat>1&&!n.heatWarn&&(n.heatWarn=!0,Ut("\xA1Freno caliente! Suelta un poco",1.6))}else n.heat=Math.max(0,n.heat-.22*e),n.heat<.6&&(n.heatWarn=!1);n.v=Math.max(0,n.v+y*e)}else n.wall||(n.v=Math.max(0,n.v-i.cd*n.v*n.v*e));let d=1;r.type==="atajo"&&r.dividerA&&n.s>r.dividerA&&n.s<r.dividerB&&Math.sign(n.u)===r.side&&Math.abs(n.u)>.5&&(d=1.24);let v=n.v*e*d,w=g+v,b=de.ground(w,n.u);if(n.wall){n.wallT+=e,n.vy-=ai*.28*e,n.y+=n.vy*e,n.s=w;let U=de.ground(w,n.u);if(n.wallT>1.5||t.jumpPressed||de.secAt(w).type!=="muro"||n.y<U+.15){let y=n.wallT;n.wall=0,n.air=!0,n.flipArm=!1,n.uv=-r.side*3.2,n.vy=Math.max(n.vy,t.jumpPressed?3.2:1.5),y>.45&&Ns(n,"\xA1Wallride en el muro pintado!",220)}return}if(n.air){if(n.airT+=e,n.vy-=ai*e,n.y+=n.vy*e,n.s=w,t.steer!==0)n.spin+=t.steer*i.spin*e;else{let y=Math.round(n.spin/(Math.PI*2))*Math.PI*2-n.spin;Math.abs(y)<.7&&(n.spin+=y*Math.min(1,e*4))}if(t.trick?(n.grab=1,n.grabT+=e):n.grab=0,t.brake||(n.flipArm=!0),n.isPlayer&&n.flipArm&&t.brake)n.flip+=i.flip*e;else{let U=Math.round(n.flip/Dn)*Dn,y=U-n.flip;y!==0&&Math.abs(y)<.95&&(n.flip+=Math.sign(y)*Math.min(Math.abs(y),e*4.5))}if(n.y<=b){if(b-x>.45&&n.y<b-.3&&n.inv<=0){Vn(n,r.type==="salto"?"\xA1No llegaste! M\xE1s velocidad para el salto":"\xA1Pum!"),n.s=g-.5,n.y=de.ground(n.s,n.u),n.v=0;return}let U=(de.ground(w+.3,n.u)-de.ground(w-.3,n.u))/.6;Ix(n,b,U)}}else{let U=b-x;if(U>Math.max(.28,v*.9)){if(n.v>4&&n.inv<=0){Vn(n,r.type==="salto"?"\xA1No llegaste! M\xE1s velocidad para el salto":"\xA1Pum!"),n.s=g-.5,n.y=de.ground(n.s,n.u),n.v=0;return}n.v=0,n.s=g-.3,n.y=de.ground(n.s,n.u);return}let y=U/Math.max(e,1e-4);y<n.vy-ai*e*1.15&&n.v>3?(n.air=!0,n.airT=0,n.y=x+n.vy*e,n.s=w,n.flipArm=!t.brake,!n.isPlayer&&r.type==="salto"&&Math.random()<n.skill*.45&&(n.aiSpin=1),t.jump&&(n.vy+=1.4,n.isPlayer&&Ut("\xA1Impulso!",.8)),n.isPlayer&&Ke.sfx.jump()):(n.vy=y,n.y=b,n.s=w,t.jumpPressed&&!n.wall&&(n.air=!0,n.airT=0,n.flipArm=!t.brake,n.vy=y+i.hop,n.isPlayer&&Ke.sfx.jump()))}if(r.type==="escalera"&&!n.air){let U=11.5+i.grip*1.6;if(n.v>U?(n.bal-=(n.v-U)*.07*e*(n.isPlayer?1:.5),n.isPlayer&&n.bal<.45&&Zi<=0&&Ut("\xA1Frena en la escalera o te vai al suelo!",1.2)):n.bal=Math.min(1,n.bal+.25*e),n.bal<=0){Vn(n,"Perdiste el equilibrio en la escalera");return}n.stepAcc+=v,n.stepAcc>.34&&(n.stepAcc=0,n.isPlayer&&dr<=0&&(Ke.sfx.clack(),dr=.05))}else n.bal=Math.min(1,n.bal+.4*e);let F=de.obstacles;for(;n.obsIdx<F.length&&F[n.obsIdx].s<n.s-3;)n.obsIdx++;let I=n.y-de.ground(n.s,n.u);for(let U=n.obsIdx;U<F.length&&F[U].s<n.s+3;U++){let y=F[U];if(y.fly||Math.abs(y.s-n.s)>y.hl+.45||Math.abs(y.u-n.u)>y.hw+.32||I>y.h-.05||n.inv>0)continue;if(y.soft){y.fly={vx:(n.u>y.u?-1:1)*2,vy:4,vz:n.v*.6,t:0,rot:0},n.v*=.93,n.isPlayer&&(Ke.sfx.cone(),Ut("\xA1Cono volando!",.8));continue}let M={caja:"\xA1Te comiste un caj\xF3n!",barril:"\xA1Barril en la cara!",perro:"\xA1El perro! Te esquiv\xF3 a medias"};y.kind==="perro"&&n.isPlayer&&Ke.sfx.bark(),Vn(n,M[y.kind]);return}let D=de.cables;for(let U of D){if(Math.abs(U.s-n.s)>.35)continue;if(I+(n.veh==="carreton"?1.15:1.8)>U.hc&&n.inv<=0&&n.lastCable!==U){if(n.lastCable=U,U.kind==="cable"){n.isPlayer&&Ke.sfx.cable(),Vn(n,"\xA1Los cables no se tocan, cabro!");return}n.v*=.85,n.isPlayer&&Ut("\xA1Te llevaste la ropa tendida de la vecina!",1.6)}}r.type==="taller"&&r.tallerS&&n.s>r.tallerS&&!n.tallerDone.has(r.idx)&&(n.tallerDone.add(r.idx),n.dmg>.001?(n.dmg*=.5,n.stats=or(n.veh,n.ups,n.dmg),n.isPlayer&&(Ut(r.place.split("\xB7")[0].trim()+": te arreglaron a la r\xE1pida (\u221250% da\xF1o)",2.4),Ke.sfx.buy())):n.isPlayer&&Ut(r.place.split("\xB7")[0].trim()+": \xA1pasa no m\xE1s, vai impeque!",1.6)),n.s>=de.finishS&&(n.finished=!0,n.time=ci-(n.s-de.finishS)/Math.max(n.v,1))}function Hu(n){let e={steer:0,brake:!1,jump:!1,jumpPressed:!1,trick:!1};if(n.down>0||n.finished)return e;let t=de.secAt(n.s),i=de.hwAt(n.s);n.laneT-=1/60,n.laneT<=0&&(n.laneT=2+Math.random()*3,n.lane=(Math.random()*2-1)*.45);let s=n.lane*i,r=de.secAt(n.s+12);r.type==="atajo"&&n.skill>=.6&&(s=r.side*r.hw*.55),t.type==="atajo"&&t.dividerA&&n.s>t.dividerA-6&&n.s<t.dividerB&&(s=(Math.sign(n.u)||1)*Math.max(Math.abs(s),t.hw*.5));let a=de.obstacles;for(let l=n.obsIdx;l<a.length&&a[l].s<n.s+30;l++){let c=a[l];if(c.s<n.s-.5||c.fly)continue;let h=de.hwAt(c.s);if(Math.abs(c.u-s)<c.hw+1||Math.abs(c.u-n.u)<c.hw+.7&&c.s-n.s<8){let p=c.u-(c.hw+1.15),f=c.u+(c.hw+1.15),u=p>-h+.5,g=f<h-.5;s=u&&g?Math.abs(p-n.u)<Math.abs(f-n.u)?p:f:u?p:f;break}}t.type==="atajo"&&t.dividerA&&n.s>t.dividerA-3&&n.s<t.dividerB&&(s=Math.sign(n.u||1)*Math.max(.8,Math.abs(s))),s=Vt(s,-i+.6,i-.6),e.steer=Vt((s-n.u)*1.8,-1,1),(Math.abs(e.steer)<.08||n.air)&&(e.steer=0),n.air&&n.aiSpin&&(e.steer=Math.abs(n.spin)<Dn-.45?1:0);let o=99;for(let l=0;l<34;l+=2){let c=n.s+l,h=Math.abs(de.K[de.idx(c)]),p=de.secAt(c),f=n.stats.grip*ai*.55*(p.type==="peralte"?3.2:1);h>.002&&(o=Math.min(o,Math.sqrt(f/h)+l*.25)),p.type==="escalera"&&l<14&&(o=Math.min(o,11.5+n.stats.grip*1.6-.6+l*.2))}return n.v>o+.4&&(e.brake=!0),(t.type==="salto"||n.air)&&(e.brake=!1),e}var Vu={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"brake",ArrowDown:"brake",KeyS:"brake",ArrowUp:"jump",KeyW:"jump",KeyZ:"jump",KeyJ:"jump",KeyX:"trick",KeyK:"trick"};window.addEventListener("keydown",n=>{Ke.init();let e=Vu[n.code];e&&(He==="race"||He==="countdown")&&(n.preventDefault(),e==="jump"&&!Mt.jump&&(Mt.jumpPressed=!0),Mt[e]=!0),(n.code==="KeyP"||n.code==="Escape")&&(He==="race"||He==="countdown"?ka():He==="paused"&&Ju()),n.code==="KeyC"&&(He==="race"||He==="countdown")&&za(),n.code==="KeyM"&&ju()});window.addEventListener("keyup",n=>{let e=Vu[n.code];e&&(Mt[e]=!1)});window.addEventListener("blur",()=>{for(let n of["left","right","brake","jump","trick"])Mt[n]=!1;(He==="race"||He==="countdown")&&ka()});document.addEventListener("visibilitychange",()=>{document.hidden&&(He==="race"||He==="countdown")&&ka()});xr("#touch .tbtn").forEach(n=>{let e=n.dataset.k,t=s=>{s.preventDefault(),Ke.init(),e==="jump"&&!Mt.jump&&(Mt.jumpPressed=!0),Mt[e]=!0,n.classList.add("on");try{n.setPointerCapture(s.pointerId)}catch{}},i=s=>{s.preventDefault(),Mt[e]=!1,n.classList.remove("on")};n.addEventListener("pointerdown",t),n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("lostpointercapture",i),n.addEventListener("contextmenu",s=>s.preventDefault())});var Gn=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,bt={ok:!1,raw:0,zero:0,last:0,active:!1,warned:!1};Se.control||(Se.control=Gn?"tilt":"buttons");function Lx(n){if(n.beta==null)return;let e=screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:window.orientation||0;bt.raw=e===90?n.beta:e===270||e===-90?-n.beta:n.gamma,bt.ok=!0,bt.last=performance.now()}async function yc(){let n=!0;try{typeof DeviceOrientationEvent!="undefined"&&typeof DeviceOrientationEvent.requestPermission=="function"&&await DeviceOrientationEvent.requestPermission()==="denied"&&(n=!1)}catch{}return bt.listening||(window.addEventListener("deviceorientation",Lx),bt.listening=!0),n}function Dx(){let n=(bt.raw-bt.zero)*(Se.tiltInv?-1:1);return Math.abs(n)<2?0:(n-=Math.sign(n)*2,Vt(n/16,-1,1))}var Ux=()=>Se.control==="tilt"&&Gn&&bt.active;function Nx(){if(Gn){try{let n=document.documentElement,e=n.requestFullscreen?n.requestFullscreen({navigationUI:"hide"}):null,t=()=>{try{let i=screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape");i&&i.catch&&i.catch(()=>{})}catch{}};e&&e.then?e.then(t).catch(()=>{}):t()}catch{}Se.control==="tilt"&&yc().then(n=>{bt.active=n})}}function Gu(){De("#rotate").classList.toggle("hidden",!(Gn&&(He==="race"||He==="countdown")&&window.innerHeight>window.innerWidth))}window.addEventListener("resize",Gu);{let n=De("#padL"),e=De("#padR"),t=null,i=(r,a)=>{r.preventDefault(),Ke.init(),a==="jump"?(Mt.jump||(Mt.jumpPressed=!0),Mt.jump=!0,t=setTimeout(()=>{Mt.trick=!0},220)):Mt.brake=!0,r.currentTarget.classList.add("on")},s=(r,a)=>{r.preventDefault(),a==="jump"?(Mt.jump=!1,Mt.trick=!1,clearTimeout(t)):Mt.brake=!1,r.currentTarget.classList.remove("on")};for(let[r,a]of[[n,"brake"],[e,"jump"]])r.addEventListener("pointerdown",o=>i(o,a)),r.addEventListener("pointerup",o=>s(o,a)),r.addEventListener("pointercancel",o=>s(o,a)),r.addEventListener("pointerleave",o=>s(o,a))}function Fx(){if(vc)return Hu(Pe);let n=(Mt.right?1:0)-(Mt.left?1:0);return Ux()&&bt.ok&&n===0&&(n=Dx()),{steer:n,brake:Mt.brake,jump:Mt.jump,jumpPressed:Mt.jumpPressed,trick:Mt.trick}}function Ut(n,e=1.5,t=""){let i=De("#hMsg");i.textContent=n,i.className="show "+t,Zi=e}function Oa(n,e=1,t=""){let i=De("#hBig");i.textContent=n,i.className="show "+t,Na=e}function Eu(n){if(n-bu<66)return;bu=n;let e=Pe;De("#hPos").innerHTML=ri(e.place)+"<small>/"+Et.length+"</small>",De("#hTime").textContent=fr(ci),De("#hSpeed").innerHTML=Math.round(e.v*3.6)+"<small> km/h</small>",De("#hNuts").textContent=e.nuts+e.trickNuts,De("#hScore").textContent=e.score;let t=De("#hTrick");if(e.air&&e.down<=0){let r=zu(e,!0),a=Math.abs(e.spin)>.6||e.flip>.6||e.grab;r.parts.length||a?(t.innerHTML=(r.parts.length?r.parts.join(" + "):"\u2026")+(e.combo&&ci-e.combo.t<3.5&&e.combo.mult>1?"<small>combo x"+e.combo.mult+"</small>":""),t.className="show"):t.className=""}else t.className="";Ve?(De("#hCup").classList.remove("hidden"),De("#hCup").textContent="Copa "+Ve.diffName+" \xB7 bajada "+(Ve.idx+1)+"/3 \xB7 llevas "+(Ve.table.T\u00FA||0)+" pts"):De("#hCup").classList.add("hidden"),De("#bHeat").style.width=Vt(e.heat,0,1)*100+"%",De("#bHeat").classList.toggle("hot",e.heat>1),De("#bDmg").style.width=Vt(e.dmg/.4,0,1)*100+"%";let i=de.secAt(e.s);De("#balWrap").classList.toggle("hidden",!(i.type==="escalera"&&e.bal<.98)),De("#bBal").style.width=Vt(e.bal,0,1)*100+"%";let s=De("#hProg");s.children.length||Et.forEach(r=>{let a=document.createElement("i");a.style.background=r.col,r.isPlayer&&(a.className="me"),s.appendChild(a)}),Et.forEach((r,a)=>{s.children[a].style.left=Vt(r.s/de.finishS,0,1)*100+"%"})}var E_=performance.now(),Hn=new z,Ox=new z;function Wu(n,e){return de.frame(n.s,Pn),e.set(Pn.x+Pn.rx*n.u,n.y,Pn.z+Pn.rz*n.u),Pn}function wu(n){let e=Pe,t=e.stats,i=Wu(e,Hn),s=Ti[e.veh],r=(de.ground(e.s+7,e.u)-de.ground(e.s,e.u))/7,a=e.air?Vt(Math.atan(e.vy/Math.max(e.v,4))*.5,-.5,.3)-.08:Math.atan(r)*.85-.07;tt.pitch=Pi(tt.pitch,a,Math.min(1,n*5));let o=e.uv/Math.max(e.stats.steer,1),l=-(e.lean||0)*.9+(e.wall?-e.wall*.45:0),c=de.secAt(e.s);tt.roll=Pi(tt.roll,l,Math.min(1,n*8));let h=Math.atan2(e.uv+e.slide,Math.max(e.v,2))*.6+e.spin,p=t.vib*Vt(e.v/20,0,1)*.5;e.air||(c.type==="escalera"?p+=1.1*Vt(e.v/10,.2,1.4):c.surf==="tierra"?p+=.45:c.surf==="adoquin"?p+=.3:c.type==="malla"&&(p+=.2)),tt.shake=Math.max(0,tt.shake-n*2.5);let f=(p*.012+tt.shake*.05)*(e.air?.2:1),u=performance.now()/1e3,g=(Math.sin(u*61)+Math.sin(u*37))*f,x=(Math.sin(u*53)+Math.cos(u*29))*f,m=s.eye,d=0;e.down>0?tt.crash=Math.min(1,tt.crash+n*4):tt.crash=Math.max(0,tt.crash-n*2.5),m=Pi(m,.35,tt.crash),d=tt.crash*1.25;let v=(Bt.userData.portrait?84:70)+Vt(e.v,0,26)*.45;tt.fov=Pi(tt.fov,v,Math.min(1,n*3)),Bt.fov=mr.fov=tt.fov,Bt.updateProjectionMatrix(),mr.updateProjectionMatrix();let w=i.th+h;if(Se.view==="tp"){let b=Math.sin(i.th),F=-Math.cos(i.th),I=Ox.set(Hn.x-b*5.2,Hn.y+2.4,Hn.z-F*5.2);tt.tpInit||(tt.tpPos.copy(I),tt.tpInit=!0),tt.tpPos.lerp(I,Math.min(1,n*6));let D=de.ground(e.s-5,e.u)+1.2;tt.tpPos.y<D&&(tt.tpPos.y=D),Bt.position.copy(tt.tpPos),Bt.lookAt(Hn.x+b*4,Hn.y+1,Hn.z+F*4),Cn.visible=!1}else{Bt.position.set(Hn.x+Math.cos(i.th)*g,Hn.y+m+x,Hn.z+Math.sin(i.th)*g),Bt.rotation.set(tt.pitch+(e.flip||0),-w,tt.roll+d,"YXZ"),Cn.visible=tt.crash<.3;let b=Cn.userData.steer;b.rotation.y=-Vt(o,-1,1)*(e.veh==="carreton"?.35:.22),Cn.position.set(g*.5,x*.6+(e.grab?.12:0),0),Cn.rotation.z=e.grab?.25:0,Cn.rotation.x=e.veh==="carreton"?.3:.06}}var Tu=new ft,Au=new hn,Ru=new z,Cu=new z,Pu=new sn;function Xu(n){let e=an.userData.nutMesh;e&&(de.nuts.forEach((t,i)=>{Pu.set(0,-t.th+n*3+i,0),Au.setFromEuler(Pu),Ru.set(t.x,t.y+Math.sin(n*3+i)*.08,t.z);let s=t.taken?1e-4:1;Cu.set(s,s,s),Tu.compose(Ru,Au,Cu),e.setMatrixAt(i,Tu)}),e.instanceMatrix.needsUpdate=!0)}function Bx(){let n=Pe;if(n.down>0)return;let e=n.y+.9;for(let t of de.nuts)t.taken||Math.abs(t.s-n.s)>.9||Math.abs(t.u-n.u)<.75&&Math.abs(t.y-e)<1.1&&(t.taken=!0,n.nuts+=1,Ke.sfx.nut())}var xc=performance.now();var La=0,mc=0,qu=60;function Yu(n){requestAnimationFrame(Yu);let e=Math.max(1,n-xc);Da=Pi(Da,1e3/e,.05);let t=Math.min(.05,e/1e3);xc=n,La+=t,mc++,La>.5&&(qu=mc/La,La=0,mc=0);let i=t*Ou;if(He==="race"&&(ur=Da<40?ur+t:Math.max(0,ur-t),ur>2.5&&Ds>.7&&(Ds=Math.max(.7,Ds-.25),un.setPixelRatio(Ds),_c(),ur=0)),an&&(an.userData.uTime.value=n/1e3),Bu){Lu();return}if(He==="menu"||He==="paused"&&!Pe)Hx(t);else if(He==="countdown"){let s=Math.ceil(Us);Us-=i;let r=Math.ceil(Us);r!==s&&r>0&&(Oa(String(r),.9,"count"),Ke.sfx.beep(!1)),Us<=0&&(bt.ok&&(bt.zero=bt.raw),He="race",Oa("\xA1BAJA, PO!",1.2,"go"),Ke.sfx.beep(!0),Et.forEach(a=>a.v=4.2+Math.random()*.4),Ke.music("race"));for(let a of Et)a.y=de.ground(a.s,a.u)}else if(He==="race"||He==="finishing"){let s=Math.max(1,Math.ceil(i/.008333333333333333)),r=i/s;for(let f=0;f<s;f++){ci+=r;let u=Fx();Su(Pe,r,u),Mt.jumpPressed=!1;for(let g=1;g<Et.length;g++){let x=Et[g],m=x.s-Pe.s;x.rubber=m>45?.95:m<-45?1.05:1,Su(x,r,Hu(x))}for(let g=0;g<Et.length;g++)for(let x=g+1;x<Et.length;x++){let m=Et[g],d=Et[x];if(!(m.down||d.down||m.finished||d.finished)&&Math.abs(m.s-d.s)<1.1&&Math.abs(m.u-d.u)<.6&&Math.abs(m.y-d.y)<1){let v=m.s<d.s?m:d;v.v*=.996;let w=Math.sign(m.u-d.u)||1;m.u+=w*.015,d.u-=w*.015,(m.isPlayer||d.isPlayer)&&dr<=0&&(Ke.sfx.clack(),dr=.2,tt.shake=Math.max(tt.shake,.15))}}}dr-=t,Et.forEach(f=>kx(f,i)),[...Et].sort((f,u)=>f.finished&&u.finished?f.time-u.time:f.finished?-1:u.finished?1:u.s-f.s).forEach((f,u)=>f.place=u+1),Bx();let o=n/1e3;for(let f=Math.max(0,Pe.obsIdx-2);f<de.obstacles.length&&de.obstacles[f].s<Pe.s+120;f++){let u=de.obstacles[f];if(u.fly){let g=u.fly;g.t+=t,g.t<2.5&&(u.mesh.position.x+=g.vx*t*Math.cos(de.TH[de.idx(u.s)]),u.mesh.position.y+=g.vy*t,g.vy-=ai*t,u.mesh.rotation.x+=t*8,u.mesh.position.z+=g.vx*t*Math.sin(de.TH[de.idx(u.s)]),u.mesh.position.y<de.ground(u.s,u.u)-2&&(u.mesh.visible=!1))}else u.kind==="perro"&&Pa(de,u,o)}Xu(o);let l=de.secAt(Pe.s);l!==gc&&(gc=l,l.place&&Ut(l.place,2.4,"place"),l.type==="muro"&&setTimeout(()=>He==="race"&&Ut("P\xE9gate al muro pintado y salta: \xA1wallride!",2.2),1400),l.type==="atajo"&&setTimeout(()=>He==="race"&&Ut((l.side>0?"Por la derecha":"Por la izquierda")+": atajo con m\xE1s cajones",2),1500)),Fa-=t;let c=["calle","salto","meta","atajo","peralte","taller"].includes(l.type);c&&Fa<=0&&Zi<=0&&(Fa=5+Math.random()*5,Ut("\xAB"+lc[Math.floor(Math.random()*lc.length)]+"\xBB",1.4,"shout"),Math.random()<.5&&Ke.sfx.cheer()),Ke.updateRide(Pe.down>0?0:Pe.v,l.type==="malla"?"metal":l.type==="escalera"?"adoquin":l.type==="peralte"||l.type==="rampa"||l.type==="salto"&&!Pe.air&&de.offset(Pe.s,Pe.u,l)>.05?"madera":l.surf,!Pe.air&&!Pe.wall,zx()&&Pe.v>1,c?1:.15,l.type==="tunel");let h=an.userData.lights,p=l.type==="tunel"?Math.min(1,(Pe.s-l.s0)/4,(l.s1-Pe.s)/4):0;h.hemi.intensity=h.hemiBase*(1-.6*p),h.sun.intensity=h.sunBase*(1-.8*p),Pe.finished&&He==="race"&&(He="finishing",Ua=2.2,Oa(Pe.place===1?"\xA1GANASTE, PO!":"\xA1LLEGASTE! "+ri(Pe.place),2,"go"),Ke.sfx.cheer()),He==="finishing"&&(Ua-=t,Ua<=0&&Wx()),Iu(t),wu(t),Eu(n)}Zi>0&&(Zi-=t,Zi<=0&&(De("#hMsg").className="")),Na>0&&(Na-=t,Na<=0&&(De("#hBig").className="")),He==="countdown"&&(Iu(t),wu(t),Eu(n)),Lu()}function kx(n,e){var c;if(n.down>0){n.lean=Pi(n.lean||0,0,Math.min(1,e*4));return}let t=de.K[de.idx(n.s)],i=Math.atan2(n.uv+n.slide,Math.max(n.v,2)),s=(i-((c=n.prevYaw)!=null?c:i))/Math.max(e,.001);n.prevYaw=i,n.dyawS=Pi(n.dyawS||0,s,Math.min(1,e*8));let r=n.v*n.v*t+n.v*n.dyawS,a=de.secAt(n.s).type==="peralte",o=n.veh==="carreton"?a?.8:.45:.9,l=Math.atan(r/ai)+(n.steerIn||0)*.12;n.air&&(l*=.35),n.lean=Pi(n.lean||0,Vt(l,-o,o),Math.min(1,e*5))}function zx(){return vc?!1:Mt.brake}function Iu(n){for(let e of Et){if(!e.model)continue;let t=Wu(e,e.model.position),i=-(e.lean||0);e.model.rotation.set(0,0,0),e.model.rotation.order="YXZ",e.model.rotation.y=-(t.th+Math.atan2(e.uv,Math.max(e.v,2))*.6+e.spin),e.model.rotation.z=e.down>0?1.4:i+(e.wall?-e.wall*.9:0),e.model.rotation.x=-Math.atan((de.ground(e.s+.6,e.u)-de.ground(e.s-.6,e.u))/1.2)*(e.air?.5:1)+(e.flip||0),e.model.userData.pose&&e.model.userData.pose(e,n),e.model.userData.wheels&&e.model.userData.wheels.forEach(s=>s.rotation.x+=e.v*n/.34),e.model.visible=!(e.isPlayer&&Se.view!=="tp")}}function Lu(){un.info.autoReset=!1,un.info.reset(),un.clear(),an&&un.render(an,Bt),(He==="race"||He==="countdown"||He==="finishing"||He==="paused"&&Pe)&&Se.view!=="tp"&&Cn&&(un.clearDepth(),un.render(pr,mr))}function Hx(n){if(!de)return;Ia+=n;let e=Ia*11%(de.finishS-20)+4;de.frame(e,Pn);let t=(Ia*11+26)%(de.finishS-20)+4;de.frame(t,pc);let i=Math.sin(Ia*.15)*6;Bt.position.set(Pn.x+Pn.rx*i,de.baseY(e)+6.5,Pn.z+Pn.rz*i),Bt.lookAt(pc.x,de.baseY(t)+1.5,pc.z),Bt.fov=Bt.userData.portrait?80:68,Bt.updateProjectionMatrix(),an.userData.uTime.value=performance.now()/1e3}function Ln(n){xr(".screen").forEach(i=>i.classList.remove("active")),n&&De("#scr-"+n).classList.add("active");let e=n===null;De("#hud").classList.toggle("hidden",!e);let t=Se.control==="tilt"&&Gn;De("#touch").classList.toggle("hidden",!(e&&Gn&&!t)),De("#tiltPad").classList.toggle("hidden",!(e&&t)),Gu(),De("#btnPause").classList.toggle("hidden",!e),De("#btnCam").classList.toggle("hidden",!e),document.body.classList.toggle("in-menu",!e&&n!=="pause"&&n!=="results")}var Du="menu";function gr(n){if(Ke.init(),Ke.sfx.click(),n==="back"&&(n=Du),n==="menu"){He="menu",Ke.music("menu"),Fs(),Ln("menu");return}if(n==="vehicles"){Vx(),Ln("vehicles");return}if(n==="routes"){Gx(),Ln("routes");return}if(n==="shop"){Du=He==="results"?"routes":"menu",He==="results"&&(He="menu"),Zu(),Ln("shop");return}Ln(n)}xr("[data-go]").forEach(n=>n.addEventListener("click",()=>gr(n.dataset.go)));function Fs(){xr(".js-tuercas").forEach(t=>t.textContent=Se.tuercas);let n=Object.values(Se.best);De(".js-record").textContent=n.length?"R\xE9cord: "+fr(Math.min(...n)):"R\xE9cord: \u2014";let e=De("#seasonList");e.innerHTML="",ac.forEach(t=>{let i=document.createElement("div");i.className="season"+(t.available?" current":" locked"),i.innerHTML=`<img src="${t.art}" alt=""><div class="s-body"><b>T${t.n} \xB7 ${t.name}</b><small>${t.blurb}</small></div><span class="stamp">${t.available?"Temporada actual":"Pr\xF3ximamente"}</span>`,e.appendChild(i)}),De("#btnSound").textContent="Sonido: "+(Se.sound?"s\xED":"no"),De("#btnControl").classList.toggle("hidden",!Gn),De("#btnControl").textContent="Control: "+(Se.control==="tilt"?"inclinar el celular":"botones"),De("#btnInv").classList.toggle("hidden",!(Gn&&Se.control==="tilt")),De("#btnInv").textContent="Inclinaci\xF3n: "+(Se.tiltInv?"invertida":"normal"),De("#btnView").textContent="Vista: "+(Se.view==="tp"?"tercera persona":"primera persona")}function Vx(){let n=De("#vehList");n.innerHTML="",ac.find(t=>t.id===Se.city).vehicles.forEach(t=>{let i=Ti[t],s=document.createElement("div");s.className="card veh"+(i.locked?" locked":"")+(Se.veh===t?" sel":"");let r={bici:"\u{1F6B5}",carreton:"\u{1F6F7}",patines:"\u26F8\uFE0F",tabla:"\u{1F6F9}"}[t];s.innerHTML=`<div class="veh-icon">${r}</div><div class="c-body"><h3>${i.name}</h3><p>${i.desc}</p>${i.locked?'<span class="stamp2">Pr\xF3ximamente</span>':`<button class="btn">${Se.veh===t?"Elegido \u2713":"Elegir"}</button>`}</div>`,i.locked||s.querySelector("button").addEventListener("click",()=>{Se.veh=t,li(),Ke.sfx.click(),gr("routes")}),n.appendChild(s)})}function Gx(){let n=De("#routeList");n.innerHTML="",De("#routeVeh").textContent=Ti[Se.veh].name,Ve&&Ve.done&&(Ve=null);let e=document.createElement("div");e.className="card cup-card";let t=Se.cups||0;if(e.innerHTML=`<div class="c-body"><h3>\u{1F3C6} Copa del Cerro \xB7 3 bajadas</h3><p>Tres cerros distintos seguidos. Cada llegada da puntos (1\xBA 15, 2\xBA 12, 3\xBA 10\u2026) y gana quien suma m\xE1s. ${t?"Copas ganadas: "+t+".":""}</p>${Ve?`<button class="btn big js-cont">Seguir la copa ${Ve.diffName.toLowerCase()} (bajada ${Ve.idx+1}/3)</button>`:""}<div class="diffs">${wn.map(i=>`<button class="btn ${Ve?"":"big"}" data-d="${i.id}">Copa ${i.name}</button>`).join("")}</div></div>`,e.querySelectorAll("[data-d]").forEach(i=>i.addEventListener("click",()=>$u(i.dataset.d))),Ve&&e.querySelector(".js-cont").addEventListener("click",()=>oi(Ve.seeds[Ve.idx],Ve.diff)),n.appendChild(e),wn.forEach(i=>{let s=Se.best[i.id+":"+Se.veh],r=document.createElement("div");r.className="card",r.innerHTML=`<div class="c-body"><h3>Bajada suelta ${i.name.toLowerCase()}</h3><p>${i.desc} Cada vez sale un cerro distinto.</p><div class="meta"><span>Dificultad: ${"\u25CF".repeat(wn.indexOf(i)+1)}${"\u25CB".repeat(2-wn.indexOf(i))}</span><span>R\xE9cord: ${s?fr(s):"\u2014"}</span></div><button class="btn">Nueva bajada al azar</button></div>`,r.querySelector("button").addEventListener("click",()=>{Ve=null,oi(Ba(),i.id)}),n.appendChild(r)}),Se.lastSeed){let i=wn.find(r=>r.id===Se.lastDiff)||wn[1],s=document.createElement("div");s.className="card",s.innerHTML=`<div class="c-body"><h3>Repetir la \xFAltima</h3><p>La misma bajada ${i.name.toLowerCase()} de antes (c\xF3digo ${String(Se.lastSeed%1e5).padStart(5,"0")}), para mejorar tu tiempo.</p><button class="btn">Repetir</button></div>`,s.querySelector("button").addEventListener("click",()=>{Ve=null,oi(Se.lastSeed,Se.lastDiff)}),n.appendChild(s)}}function $u(n){let e=wn.find(t=>t.id===n)||wn[1];Ve={diff:e.id,diffName:e.name,seeds:du(Ba()),idx:0,table:{},style:{},places:[]},oi(Ve.seeds[0],e.id)}function Zu(){let n=Se.veh,e=Ti[n],t=Se.up[n];De("#shopVeh").textContent=e.name,xr(".js-tuercas").forEach(r=>r.textContent=Se.tuercas);let i=De("#statBars");i.innerHTML="",lu(n,t).forEach(([r,a])=>{let o=document.createElement("div");o.className="stat",o.innerHTML=`<span>${r}</span><b><i style="width:${Vt(a,.05,1)*100}%"></i></b>`,i.appendChild(o)});let s=De("#partList");s.innerHTML="",ru.forEach(r=>{let a=t[r.id],o=a>=oc,l=o?0:ou(r,a),c=document.createElement("div");c.className="part",c.innerHTML=`<img src="assets/pieza-${r.id}.svg" alt=""><div class="p-body"><b>${e.parts[r.id]}</b><small>${r.desc}</small><span class="lvl">${"\u25A0".repeat(a)}${"\u25A1".repeat(oc-a)} ${au[a]}</span></div><button class="btn small" ${o||Se.tuercas<l?"disabled":""}>${o?"Al m\xE1ximo":l+" tuercas"}</button>`,c.querySelector("button").addEventListener("click",()=>{o||Se.tuercas<l||(Se.tuercas-=l,t[r.id]++,li(),Ke.sfx.buy(),Zu())}),s.appendChild(c)})}function oi(n,e){Ke.init(),De("#loading").classList.remove("hidden"),Se.lastSeed=n,Se.lastDiff=e||"brava",li(),Nx(),setTimeout(()=>{Rx(hc(n,e)),De("#hProg").innerHTML="",De("#loading").classList.add("hidden"),Ln(null),He="countdown",Ke.music("race"),setTimeout(()=>{bt.zero=bt.ok?bt.raw:0},600),setTimeout(()=>{Se.control==="tilt"&&Gn&&!bt.ok&&He!=="menu"&&(Se.control="buttons",li(),Ln(null),Ut("Tu navegador no entrega la inclinaci\xF3n: usa los botones",3))},2500),Ut(de.secs[0].place,2.5,"place")},30)}function ka(){He!=="race"&&He!=="countdown"||(Fu=He,He="paused",De("#btnRestart").classList.toggle("hidden",!!Ve),Ke.silenceRide(),Ln("pause"),De("#hud").classList.remove("hidden"))}function Ju(){He==="paused"&&(He=Fu,Ln(null),xc=performance.now(),bt.ok&&(bt.zero=bt.raw))}De("#btnPause").addEventListener("click",n=>{n.preventDefault(),ka()});De("#btnResume").addEventListener("click",Ju);De("#btnRestart").addEventListener("click",()=>oi(In.seed,In.diff));De("#btnQuit").addEventListener("click",()=>{Ke.silenceRide(),Ve=null,gr("menu")});function ju(){Se.sound=!Se.sound,Ke.setMuted(!Se.sound),li(),Fs()}De("#btnSound").addEventListener("click",ju);function za(){Se.view=Se.view==="tp"?"fp":"tp",li(),Fs(),Pe&&!Pe.model&&(Pe.model=fc(Pe.veh,Pe.col,"#d9a21b",32),an.add(Pe.model)),tt.tpInit=!1}De("#btnView").addEventListener("click",za);De("#btnControl").addEventListener("click",()=>{Se.control=Se.control==="tilt"?"buttons":"tilt",li(),Se.control==="tilt"&&yc().then(n=>{bt.active=n}),Fs()});De("#btnInv").addEventListener("click",()=>{Se.tiltInv=!Se.tiltInv,li(),Fs()});De("#btnCenter").addEventListener("click",()=>{bt.zero=bt.raw,Ut("Centrado",.8)});De("#btnCam").addEventListener("click",n=>{n.preventDefault(),za()});function Wx(){He="results",Ke.silenceRide(),Ke.music("menu");let n=Pe;Et.forEach(d=>{d.finished||(d.time=ci+(de.finishS-d.s)/Math.max(d.v,8))});let e=[...Et].sort((d,v)=>d.time-v.time);e.forEach((d,v)=>d.place=v+1);let t=[120,90,70,50,35,25][n.place-1],i=t+n.nuts+n.trickNuts;Se.races++;let s=In.diff+":"+n.veh,r=Se.best[s],a=!r||n.time<r;a&&(Se.best[s]=n.time);let o=In,l="",c=!1,h=0,p=0;if(Ve){e.forEach(v=>{Ve.table[v.name]=(Ve.table[v.name]||0)+uc[v.place-1],Ve.style[v.name]=(Ve.style[v.name]||0)+(v.score||0)}),Ve.places.push(n.place);let d=Et.map(v=>({name:v.name,col:v.col,me:v.isPlayer,pts:Ve.table[v.name],sty:Ve.style[v.name],got:uc[v.place-1]})).sort((v,w)=>w.pts-v.pts||w.sty-v.sty);h=d.findIndex(v=>v.me)+1,c=Ve.idx>=2,c&&(p=[300,180,110,60,30,20][h-1],i+=p,h===1&&(Se.cups=(Se.cups||0)+1)),l=`<h3 class="cup-h">${c?"Copa "+Ve.diffName+": final":"Copa "+Ve.diffName+" \xB7 despu\xE9s de la bajada "+(Ve.idx+1)+"/3"}</h3>
      <div class="cup-steps">${[0,1,2].map(v=>`<span class="${v<Ve.places.length?"done":v===Ve.idx+1?"now":""}">${v<Ve.places.length?ri(Ve.places[v]):"Bajada "+(v+1)}</span>`).join("")}</div>
      <table class="res-table cup-table"><tr><th></th><th>Corredor</th><th>Esta</th><th>Total</th></tr>${d.map((v,w)=>`<tr class="${v.me?"me":""}"><td>${ri(w+1)}</td><td><i style="background:${v.col}"></i>${v.name}</td><td>+${v.got}</td><td>${v.pts} pts</td></tr>`).join("")}</table>`}Se.tuercas+=i,li();let f=c?h:n.place,u=f<=3?`<img class="trophy" src="assets/trofeo-${["oro","plata","bronce"][f-1]}.svg" alt="">`:"",g=c?h===1?"\xA1Ganaste la Copa del Cerro!":h<=3?"\xA1Podio en la copa: "+ri(h)+"!":"Copa terminada: "+ri(h):n.place===1?"\xA1Ganaste, po!":n.place<=3?"\xA1Al podio!":"Llegaste abajo",x=Ve&&!c?`<button class="btn big" id="rNext">Siguiente bajada (${Ve.idx+2}/3)</button><button class="btn" id="rShop">Taller del barrio</button><button class="btn" id="rRoutes">Dejar la copa</button>`:c?`<button class="btn big" id="rCup">Otra copa ${Ve.diffName.toLowerCase()}</button><button class="btn" id="rShop">Taller del barrio</button><button class="btn" id="rRoutes">Men\xFA de bajadas</button>`:'<button class="btn big" id="rAgain">Otra bajada nueva</button><button class="btn" id="rRepeat">Repetir esta</button><button class="btn" id="rShop">Taller del barrio</button><button class="btn" id="rRoutes">Men\xFA de bajadas</button>';De("#resultsBody").innerHTML=`
    <h2>${g}</h2>
    ${u}
    <p class="lead">${o.name} \xB7 Bajada ${o.diffName.toLowerCase()} \xB7 c\xF3digo ${o.code} \xB7 ${Ti[n.veh].name}</p>
    <div class="res-time">${ri(n.place)} lugar \xB7 ${fr(n.time)} ${a?'<span class="rec">\xA1R\xE9cord!</span>':""}</div>
    <div class="res-style">Piruetas: <b>${n.score} pts</b>${n.tricks.length?" \xB7 "+n.tricks.length+" trucos":""}${n.tricks.length?" \xB7 el mejor: "+Xx(n):""}</div>
    ${l||`<table class="res-table">${e.map(d=>`<tr class="${d.isPlayer?"me":""}"><td>${ri(d.place)}</td><td><i style="background:${d.col}"></i>${d.name}</td><td>${fr(d.time)}</td></tr>`).join("")}</table>`}
    <div class="res-nuts"><img src="assets/tuerca.svg" alt=""> +${i} tuercas <small>(${t} por llegar ${ri(n.place)}, ${n.nuts} recogidas, ${n.trickNuts} por piruetas${p?", "+p+" por la copa":""}${n.crashes?", "+n.crashes+" ca\xEDdas":""})</small></div>
    <div class="menu-buttons">${x}</div>`;let m=(d,v)=>{let w=De("#"+d);w&&w.addEventListener("click",v)};m("rNext",()=>{Ve.idx++,oi(Ve.seeds[Ve.idx],Ve.diff)}),m("rCup",()=>$u(Ve.diff)),m("rAgain",()=>oi(Ba(),In.diff)),m("rRepeat",()=>oi(In.seed,In.diff)),m("rShop",()=>gr("shop")),m("rRoutes",()=>{Ve=null,He="menu",gr("routes")}),c&&(Ve.done=!0),Ln("results"),De("#hud").classList.remove("hidden")}function Xx(n){let e=n.tricks[0];for(let t of n.tricks)(t.split("+").length>e.split("+").length||t.split("+").length===e.split("+").length&&t.length>e.length)&&(e=t);return e}window.CuestaAbajo={get state(){return He},startRace:(n,e,t)=>{e&&(Se.veh=e),oi(typeof n=="number"?n:20261216,t||"brava")},route:()=>In,setAutopilot:n=>{vc=!!n},setTimeScale:n=>{Ou=n},setView:n=>{n==="tp"!=(Se.view==="tp")&&za()},info:()=>Pe?{cd:+Us.toFixed(2),st:He,s:+Pe.s.toFixed(1),finishS:de.finishS,v:+Pe.v.toFixed(1),place:Pe.place,time:ci,finished:Pe.finished,crashes:Pe.crashes,nuts:Pe.nuts,trick:Pe.trickNuts,air:Pe.air,score:Pe.score,spin:+Pe.spin.toFixed(2),flip:+Pe.flip.toFixed(2),tricks:Pe.tricks.slice(-3),sec:de.secAt(Pe.s).type,fps:Math.round(Da),pr:Ds,calls:un.info.render.calls,tris:un.info.render.triangles,houses:an.userData.houseCount,rivals:Et.slice(1).map(n=>+n.s.toFixed(0)),whys:Pe.whys,rcr:Et.slice(1).map(n=>n.crashes)}:{state:He,fps:Math.round(qu)},teleport:(n,e)=>{Pe&&(Pe.s=n,Pe.y=de.ground(n,Pe.u),Pe.air=!1,e&&(Pe.v=e),Pe.vy=(de.ground(n+.3,Pe.u)-de.ground(n-.3,Pe.u))/.6*Pe.v)},save:()=>Se,debug:()=>({camera:Bt,T:de,scene:an,tilt:bt,control:Se.control,freeze:n=>{Bu=n}})};Ke.setMuted(!Se.sound);Se.control==="tilt"&&Gn&&yc().then(n=>{bt.active=n});try{"serviceWorker"in navigator&&/^https?:$/.test(location.protocol)&&navigator.serviceWorker.register("sw.js").catch(()=>{})}catch{}ku(hc(Ba(),"brava"));Fs();Ln("menu");document.addEventListener("pointerdown",()=>{Ke.init(),He==="menu"&&Ke.music("menu")},{once:!0});requestAnimationFrame(Yu);})();
