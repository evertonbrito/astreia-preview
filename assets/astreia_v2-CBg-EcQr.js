import"./modulepreload-polyfill-B5Qt9EMX.js";import{L as nn}from"./lenis-CYo8HTSz.js";import{m as on}from"./chrome-B7kO04Lw.js";import{M as B,D as Ce,a as ye,V as j,G as O,b as v,C as yt,L as Oe,E as Te,c as Tt,T as sn,d as an,B as et,e as vt,I as rn,F as ee,f as ne,g as ht,W as cn,S as ke,h as Re,i as kt,U as We,j as ln,k as Rt,l as xt,m as dn,n as pn,o as un,p as hn,A as fn,q as ve,r as mn,P as wn,R as gn,s as yn,t as vn,H as xn,u as Sn,v as rt,w as bn,x as Mn,y as zn,z as xe,J as Et,K as En,N as _t,O as _n,Q as Pn,X as Pt,Y as Ln,Z as An,_ as Se,$ as Zt,a0 as Lt,a1 as Dn}from"./RoomEnvironment-r7Y5K2Fw.js";const tt=(o,e,s)=>new j(o,e,s),be=["panels","robotics","crystallization","bioreactor","dock"],Me={hull:tt(0,0,0),panels_l:tt(0,0,-.95),panels_r:tt(0,0,.95),dock:tt(1.15,0,0),robotics:tt(-1.35,-.2,0),crystallization:tt(-.35,.8,0),bioreactor:tt(.35,-.8,0)},Q={cream:new ye({color:15525592,metalness:.15,roughness:.38,clearcoat:.6,clearcoatRoughness:.25,sheen:.3,sheenColor:16773853}),gold:new B({color:11831878,metalness:1,roughness:.32}),cell:new ye({color:1714762,metalness:.75,roughness:.22,clearcoat:1,clearcoatRoughness:.1,iridescence:.35}),frame:new B({color:13223615,metalness:.8,roughness:.35}),dark:new B({color:1382426,metalness:.5,roughness:.5}),inner:new B({color:14210252,metalness:.2,roughness:.5}),cassette:new B({color:15920610,metalness:.2,roughness:.45,emissive:15885098,emissiveIntensity:0}),chute:new B({color:15885098,roughness:.8,side:Ce})};function In(){const o=new O,e=(b,...g)=>{const M=new O;return M.name=b,g.forEach(D=>M.add(D)),o.add(M),M},s=new v(new yt(.55,.55,1.7,8),Q.cream);s.rotation.z=Math.PI/2;const r=new Oe(new Te(s.geometry,20),new Tt({color:16119283,transparent:!0,opacity:0}));r.rotation.copy(s.rotation),r.name="edges",e("hull",s,r);const u=new v(new sn(.5,.07,16,48),Q.gold);u.rotation.y=Math.PI/2,u.position.x=.86;const w=new v(new an(.44,32),Q.dark);w.rotation.y=Math.PI/2,w.position.x=.87,e("dock",u,w);const p=b=>{const g=new O,M=new v(new et(.04,.04,.5),Q.frame);M.position.z=b*.8,g.add(M);for(let D=0;D<5;D++){const lt=new v(new et(.34,.012,.46),Q.cell);lt.position.z=b*(1.1+D*.49),g.add(lt);const st=new v(new et(.36,.016,.02),Q.frame);st.position.z=b*(1.1+D*.49+.235),g.add(st)}return g};e("panels_l",p(-1)),e("panels_r",p(1));const h=new v(new et(.55,.1,.1),Q.frame);h.position.set(-.1,-.12,0),e("robotics",h);const x=new v(new yt(.26,.26,.42,24),Q.inner);x.rotation.z=Math.PI/2,x.position.x=-.4,e("crystallization",x);const E=new v(new yt(.22,.22,.36,24),Q.inner);return E.rotation.z=Math.PI/2,E.position.x=.3,e("bioreactor",E),o}function Bn(o,e){const s=new vt().setFromObject(o),r=s.getSize(tt(0,0,0)),u=s.getCenter(tt(0,0,0)),w=new O;return o.position.sub(u),w.add(o),r.y>r.x&&r.y>=r.z?o.rotation.z=Math.PI/2:r.z>r.x&&(o.rotation.y=Math.PI/2),w.scale.setScalar(e/Math.max(r.x,r.y,r.z)),w}const ze=new vt,At=new j;class Ge extends rn{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],s=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],r=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(r),this.setAttribute("position",new ee(e,3)),this.setAttribute("uv",new ee(s,2))}applyMatrix4(e){const s=this.attributes.instanceStart,r=this.attributes.instanceEnd;return s!==void 0&&(s.applyMatrix4(e),r.applyMatrix4(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let s;e instanceof Float32Array?s=e:Array.isArray(e)&&(s=new Float32Array(e));const r=new ne(s,6,1);return this.setAttribute("instanceStart",new ht(r,3,0)),this.setAttribute("instanceEnd",new ht(r,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let s;e instanceof Float32Array?s=e:Array.isArray(e)&&(s=new Float32Array(e));const r=new ne(s,6,1);return this.setAttribute("instanceColorStart",new ht(r,3,0)),this.setAttribute("instanceColorEnd",new ht(r,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new cn(e.geometry)),this}fromLineSegments(e){const s=e.geometry;return this.setPositions(s.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vt);const e=this.attributes.instanceStart,s=this.attributes.instanceEnd;e!==void 0&&s!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ze.setFromBufferAttribute(s),this.boundingBox.union(ze))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ke),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,s=this.attributes.instanceEnd;if(e!==void 0&&s!==void 0){const r=this.boundingSphere.center;this.boundingBox.getCenter(r);let u=0;for(let w=0,p=e.count;w<p;w++)At.fromBufferAttribute(e,w),u=Math.max(u,r.distanceToSquared(At)),At.fromBufferAttribute(s,w),u=Math.max(u,r.distanceToSquared(At));this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}Rt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ln(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};kt.line={uniforms:We.merge([Rt.common,Rt.fog,Rt.line]),vertexShader:`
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
		`};class Fe extends Re{constructor(e){super({type:"LineMaterial",uniforms:We.clone(kt.line.uniforms),vertexShader:kt.line.vertexShader,fragmentShader:kt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Jt=new xt,Ee=new j,_e=new j,_=new xt,P=new xt,q=new xt,Yt=new j,Kt=new pn,A=new dn,Pe=new j,Dt=new vt,It=new ke,X=new xt;let Z,ct;function Le(o,e,s){return X.set(0,0,-e,1).applyMatrix4(o.projectionMatrix),X.multiplyScalar(1/X.w),X.x=ct/s.width,X.y=ct/s.height,X.applyMatrix4(o.projectionMatrixInverse),X.multiplyScalar(1/X.w),Math.abs(Math.max(X.x,X.y))}function Un(o,e){const s=o.matrixWorld,r=o.geometry,u=r.attributes.instanceStart,w=r.attributes.instanceEnd,p=Math.min(r.instanceCount,u.count);for(let h=0,x=p;h<x;h++){A.start.fromBufferAttribute(u,h),A.end.fromBufferAttribute(w,h),A.applyMatrix4(s);const E=new j,b=new j;Z.distanceSqToSegment(A.start,A.end,b,E),b.distanceTo(E)<ct*.5&&e.push({point:b,pointOnLine:E,distance:Z.origin.distanceTo(b),object:o,face:null,faceIndex:h,uv:null,uv1:null})}}function Cn(o,e,s){const r=e.projectionMatrix,w=o.material.resolution,p=o.matrixWorld,h=o.geometry,x=h.attributes.instanceStart,E=h.attributes.instanceEnd,b=Math.min(h.instanceCount,x.count),g=-e.near;Z.at(1,q),q.w=1,q.applyMatrix4(e.matrixWorldInverse),q.applyMatrix4(r),q.multiplyScalar(1/q.w),q.x*=w.x/2,q.y*=w.y/2,q.z=0,Yt.copy(q),Kt.multiplyMatrices(e.matrixWorldInverse,p);for(let M=0,D=b;M<D;M++){if(_.fromBufferAttribute(x,M),P.fromBufferAttribute(E,M),_.w=1,P.w=1,_.applyMatrix4(Kt),P.applyMatrix4(Kt),_.z>g&&P.z>g)continue;if(_.z>g){const $=_.z-P.z,Y=(_.z-g)/$;_.lerp(P,Y)}else if(P.z>g){const $=P.z-_.z,Y=(P.z-g)/$;P.lerp(_,Y)}_.applyMatrix4(r),P.applyMatrix4(r),_.multiplyScalar(1/_.w),P.multiplyScalar(1/P.w),_.x*=w.x/2,_.y*=w.y/2,P.x*=w.x/2,P.y*=w.y/2,A.start.copy(_),A.start.z=0,A.end.copy(P),A.end.z=0;const st=A.closestPointToPointParameter(Yt,!0);A.at(st,Pe);const it=un.lerp(_.z,P.z,st),T=it>=-1&&it<=1,Ht=Yt.distanceTo(Pe)<ct*.5;if(T&&Ht){A.start.fromBufferAttribute(x,M),A.end.fromBufferAttribute(E,M),A.start.applyMatrix4(p),A.end.applyMatrix4(p);const $=new j,Y=new j;Z.distanceSqToSegment(A.start,A.end,Y,$),s.push({point:Y,pointOnLine:$,distance:Z.origin.distanceTo(Y),object:o,face:null,faceIndex:M,uv:null,uv1:null})}}}class On extends v{constructor(e=new Ge,s=new Fe({color:Math.random()*16777215})){super(e,s),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,s=e.attributes.instanceStart,r=e.attributes.instanceEnd,u=new Float32Array(2*s.count);for(let p=0,h=0,x=s.count;p<x;p++,h+=2)Ee.fromBufferAttribute(s,p),_e.fromBufferAttribute(r,p),u[h]=h===0?0:u[h-1],u[h+1]=u[h]+Ee.distanceTo(_e);const w=new ne(u,2,1);return e.setAttribute("instanceDistanceStart",new ht(w,1,0)),e.setAttribute("instanceDistanceEnd",new ht(w,1,1)),this}raycast(e,s){const r=this.material.worldUnits,u=e.camera;u===null&&!r&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const w=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Z=e.ray;const p=this.matrixWorld,h=this.geometry,x=this.material;ct=x.linewidth+w,h.boundingSphere===null&&h.computeBoundingSphere(),It.copy(h.boundingSphere).applyMatrix4(p);let E;if(r)E=ct*.5;else{const g=Math.max(u.near,It.distanceToPoint(Z.origin));E=Le(u,g,x.resolution)}if(It.radius+=E,Z.intersectsSphere(It)===!1)return;h.boundingBox===null&&h.computeBoundingBox(),Dt.copy(h.boundingBox).applyMatrix4(p);let b;if(r)b=ct*.5;else{const g=Math.max(u.near,Dt.distanceToPoint(Z.origin));b=Le(u,g,x.resolution)}Dt.expandByScalar(b),Z.intersectsBox(Dt)!==!1&&(r?Un(this,s):Cn(this,u,s))}onBeforeRender(e){const s=this.material.uniforms;s&&s.resolution&&(e.getViewport(Jt),this.material.uniforms.resolution.value.set(Jt.z,Jt.w))}}const Qt="/astreia-preview/",oe=(o,e=0,s=1)=>Math.max(e,Math.min(s,o)),I=o=>(o=oe(o),o*o*(3-2*o)),L=(o,e,s)=>o+(e-o)*s,n=(o=0,e=0,s=0)=>new j(o,e,s),ot=(o,e,s)=>o.clone().lerp(e,s),z=n(500,0,0),pt=60,Bt=n(0,-66,0);function Tn(o,e){const s=new hn({canvas:o,antialias:!0,alpha:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,1.75)),s.toneMapping=fn,s.toneMappingExposure=1.2,s.outputColorSpace=ve;const r=new mn;r.environment=new wn(s).fromScene(new gn,.04).texture,r.environmentIntensity=.5;const u=new yn(32,1,.05,2e3),w=new vn(16773598,3.4);w.position.set(30,20,25),r.add(w),r.add(new xn(11126015,592137,.35));const p=new O;r.add(p),p.position.copy(z),[[-8,7,2],[0,7,2],[8,7,2],[16,9,-4]].forEach(([i,a,l])=>{const t=new Sn(16766888,26,30,1.6);t.position.set(i,a,l),p.add(t)});const h=new rt,x=[];for(let i=0;i<2500;i++){const a=n(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(800+Math.random()*200);x.push(a.x,a.y,a.z)}h.setAttribute("position",new ee(x,3));const E=new bn(h,new Mn({color:16777215,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.8}));r.add(E);const b=new zn().load(`${Qt}v2img/earth-map.webp`);b.colorSpace=ve,b.anisotropy=8;const g=new v(new xe(pt,128,96),new B({map:b,roughness:.9,metalness:0}));g.position.copy(Bt),g.rotation.set(1.35,2.4,0),r.add(g);const M=new v(new xe(pt*1.012,96,64),new Re({transparent:!0,side:En,depthWrite:!1,blending:Et,vertexShader:"varying vec3 vN; varying vec3 vP; void main(){ vN = normalize(normalMatrix*normal); vec4 p = modelViewMatrix*vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix*p; }",fragmentShader:"varying vec3 vN; varying vec3 vP; void main(){ float f = pow(1.0 - abs(dot(normalize(-vP), vN)), 2.2); vec3 c = vec3(.38,.62,1.); gl_FragColor = vec4(c*f*.9, f*.8); }"}));M.position.copy(Bt),r.add(M);const D=new O;D.position.copy(Bt),r.add(D);const lt=(i,a,l)=>{const t=new Lt(0,0,i,i).getPoints(256).map(m=>n(m.x,0,m.y)),d=new rt().setFromPoints(t),c=l?new Dn({color:a,dashSize:.6,gapSize:.8,transparent:!0,opacity:.7}):new Tt({color:a,transparent:!0,opacity:.9}),f=new Zt(d,c);return f.computeLineDistances(),D.add(f),f};lt(66,16119283,!0);const st=lt(63.5,15885098,!1);D.rotation.x=.12;const it=new B({color:13225426,metalness:1,roughness:.28}),T=new B({color:1776927,metalness:.4,roughness:.6}),Ht=new B({color:1382170,metalness:.2,roughness:.7}),$=new B({color:14262811,metalness:.3,roughness:.5}),Y=new _t({color:16757611,transparent:!0,opacity:.9,blending:Et,depthWrite:!1}),ae=new v(new _n(140,80),Ht);ae.rotation.x=-Math.PI/2,p.add(ae);const re=new Pn(140,70,2764081,2106150);re.position.y=.01,p.add(re);const k=(i,a,l,t,d,c,f)=>{const m=new v(new et(i,a,l),t);return m.position.set(d,c,f),p.add(m),m};k(26,.25,1.2,T,0,.55,0),k(26,.1,.1,$,0,.72,.62),k(26,.1,.1,$,0,.72,-.62);for(let i=-12;i<=12;i+=6)k(.25,6.5,.25,T,i,3.25,-3),k(.25,6.5,.25,T,i,3.25,3),k(.25,.25,6.25,T,i,6.5,0);for(let i=-12;i<=12;i+=3){const a=k(2.2,.06,.3,new _t({color:16773852}),i,6.3,0);a.material.toneMapped=!1}k(.5,.35,1.6,$,0,6.2,0),k(.04,3,.04,T,0,4.6,0),k(10,.6,10,T,22,.3,-8),k(1.2,22,1.2,T,26,11,-8),k(4,.4,.8,T,24,14,-8);const V=new O;r.add(V),((i,a,l,t=it)=>{const d=new v(new yt(i,i,a,48),t);return d.position.y=l,V.add(d),d})(1.15,8,4);for(let i=0;i<4;i++){const a=new v(new et(.8,.7,.08),T),l=i*Math.PI/2;a.position.set(Math.cos(l)*1.25,7.6,Math.sin(l)*1.25),a.rotation.y=-l,V.add(a)}const at=new O;V.add(at),at.position.y=8;const ce=new v(new yt(1.15,1.15,6,48,1,!0),it);ce.position.y=3,at.add(ce);const le=new v(new Pt(1.15,2.6,48),it);le.position.y=7.3,at.add(le),[[1,5.6],[-1,5.6],[1,.8],[-1,.8]].forEach(([i,a])=>{const l=new v(new et(.9,1.3,.06),T);l.position.set(i*1.4,a,0),at.add(l)});const ft=new O;ft.position.set(0,3.2,1.15),at.add(ft);const de=new v(new et(1.4,2.6,.06),it);de.position.set(.7,0,0),ft.add(de);const mt=new v(new Pt(1.4,9,32,1,!0),Y);mt.rotation.x=Math.PI,mt.position.y=-4.5,V.add(mt);const wt=new v(new Pt(.7,5,24,1,!0),new _t({color:16777215,transparent:!0,opacity:.9,blending:Et,depthWrite:!1}));wt.rotation.x=Math.PI,wt.position.y=-2.5,V.add(wt);const W=new O;r.add(W);const jt=In();W.add(jt);const G={};jt.traverse(i=>{for(const a of Object.keys(Me))i.name===a&&(G[a]=i,i.userData.home=i.position.clone())});const F=new O;r.add(F);const pe=[];let ue=[];const he=()=>{const i=new v(new et(.22,.16,.16),new B({color:15920610,roughness:.4,emissive:15885098,emissiveIntensity:.25}));return r.add(i),i},$t=he(),Vt=he(),nt=new v(new Pt(.16,1.6,32,1,!0),new _t({color:16742965,transparent:!0,opacity:0,blending:Et,depthWrite:!1,side:Ce}));r.add(nt),new Ln().setDRACOLoader(new An().setDecoderPath(`${Qt}prototype/draco/`)).loadAsync(`${Qt}prototype/models/thor.glb`).then(i=>{const a=Bn(i.scene,1.6);bt(a,35),F.add(a),a.traverse(l=>{l.isMesh&&!l.userData.noOutline&&(l.userData.home=l.position.clone(),l.userData.dir=l.position.clone().normalize().multiplyScalar(1.2+Math.random()*.8),l.material&&(l.material=l.material.clone()),ue.push(l))});for(const l of[-6,6]){const t=a.clone(!0);t.position.set(0,0,0);const d=new O;d.add(t),d.position.set(z.x+l,z.y+1.25,z.z),r.add(d),pe.push(d)}}).catch(()=>{});const Xe=new B({color:1052947,roughness:.9,metalness:.1,transparent:!0,opacity:.94,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),fe=new Fe({color:16053489,linewidth:1.15,transparent:!0,opacity:.92,worldUnits:!1}),Ze=new Tt({color:16053489,transparent:!0,opacity:.09,depthTest:!1,depthWrite:!1}),Je=[fe],St=(i,a)=>{const l=new Ge().fromEdgesGeometry(a),t=new On(l,fe);t.userData.noOutline=!0,i.add(t);const d=new Oe(a,Ze);d.userData.noOutline=!0,d.renderOrder=5,i.add(d)};function bt(i,a=24){const l=[];i.traverse(t=>{t.isMesh&&!t.userData.noOutline&&l.push(t)});for(const t of l)t.material=Xe.clone(),t.material.emissive=new Se(0),St(t,new Te(t.geometry,a))}const Mt=(i,a,l,t,d,c="y")=>{for(let f=0;f<=d;f++){const m=l+(t-l)*(f/d),K=new Lt(0,0,a,a).getPoints(72).map(C=>c==="y"?n(C.x,m,C.y):n(m,C.x,C.y)),U=new rt().setFromPoints(K),S=[];for(let C=0;C<72;C++)S.push(C,C+1);U.setIndex(S),St(i,U)}};if(G.hull){Mt(G.hull,.555,-.85,.85,6,"x");for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8,l=new rt().setFromPoints([n(-.85,Math.cos(a)*.53,Math.sin(a)*.53),n(.85,Math.cos(a)*.53,Math.sin(a)*.53)]);St(G.hull,l)}}["panels_l","panels_r"].forEach(i=>{var a;return(a=G[i])==null?void 0:a.traverse(l=>{var t;if(l.isMesh&&((t=l.geometry.parameters)==null?void 0:t.depth)>.3){const d=l.geometry.parameters,c=[];for(let f=1;f<6;f++){const m=-d.depth/2+d.depth*f/6;c.push(n(-d.width/2,.007,m),n(d.width/2,.007,m))}for(let f=1;f<3;f++){const m=-d.width/2+d.width*f/3;c.push(n(m,.007,-d.depth/2),n(m,.007,d.depth/2))}St(l,new rt().setFromPoints(c))}})}),G.dock&&Mt(G.dock,.44,.86,.86,1,"x"),Mt(V,1.152,.3,7.8,10),Mt(at,1.152,.2,5.9,7),bt(jt),bt(V),bt(p),[$t,Vt].forEach(i=>{i.material.emissiveIntensity=.9}),g.material=new B({color:790033,roughness:1,map:b}),g.material.color.setRGB(.16,.18,.22);const Nt=new O;g.add(Nt);const me=new Tt({color:15921903,transparent:!0,opacity:.1});for(let i=-75;i<=75;i+=15){const a=pt*1.002*Math.cos(i*Math.PI/180),l=pt*1.002*Math.sin(i*Math.PI/180);Nt.add(new Zt(new rt().setFromPoints(new Lt(0,0,a,a).getPoints(160).map(t=>n(t.x,l,t.y))),me))}for(let i=0;i<180;i+=15)Nt.add(new Zt(new rt().setFromPoints(new Lt(0,0,pt*1.002,pt*1.002).getPoints(200).map(a=>n(a.x,a.y,0).applyAxisAngle(n(0,1,0),i*Math.PI/180))),me));const qt=()=>n(.86*1+.82,0,0);function Ye(i,a,l){const t={shift:0,world:"space",cam:n(0,.5,9),look:n(0,-1,0),tp:n(1.6,0,0),tr:n(.25,-.6+a*.5,.05),ts:1,explode:0,hv:0,hp:n(0,0,0),hr:n(0,0,0),build:1,ship:!1,sp:n(),door:0,thrust:0,up:null,down:null,rings:0,plasma:0,glow:0};if(i==="hero"&&(t.shift=.24,t.tp=n(0,0,0),t.ts=.78,t.tr=n(.55,-.35+a*.5,.5),t.cam=n(0,.4,9-a*1.2),t.look=n(0,-.3,0)),i==="problem"&&(t.cam=n(0,3+a*2,20+a*6),t.look=n(0,-3,0),t.tp=n(0,0,0),t.tr=n(.3,a*1.5,0)),i==="loop"){t.shift=.16,t.cam=n(0,70,270),t.look=n(0,-58,0),t.tp=n(0,0,0),t.ts=9,t.tr=n(.3,a*2,0),t.rings=1,t.hv=1;const d=Math.PI*.5+a*Math.PI*2,c=L(63.5,66,Math.sin(a*Math.PI));t.hp=n(Math.cos(d)*c,0,Math.sin(d)*c).applyAxisAngle(n(1,0,0),.12).add(Bt),t.hr=n(0,-d,0)}if(i==="anatomy"&&(t.shift=-.16,t.earth=0,t.cam=n(0,.4,9.5),t.look=n(0,.75,0),t.tp=n(0,0,0),t.ts=.85,t.tr=n(.35,-1+a*1.2,.05),t.explode=I(a/.14)*(1-I((a-.88)/.12))),i==="mission"){const d=Math.min(7,Math.floor(a*8)),c=oe(a*8-d);if(t.hv=1,d<=2){t.world="ground",t.tp=n(0,0,0),t.ts=.001;const f=n(z.x,z.y+1.25,z.z);if(d===0&&(t.hp=f,t.build=I(c*1.3),t.cam=n(z.x+4.5,2.6,6.5-c),t.look=n(z.x,1.2,0)),d===1&&(t.hp=f,t.cam=n(z.x+2.6,1.9,3.4),t.look=n(z.x,1.2,0),t.up=ot(n(z.x+2.2,1.35,0),n(z.x,1.35,0),I(c/.8))),d===2){t.ship=!0,t.sp=n(z.x+22,.6,-8);const m=n(z.x+22,.6+8+3.2,-8),K=I(c/.35),U=I((c-.4)/.6);t.hp=K<1?ot(f,m,K):m.clone(),t.hr=n(0,0,L(0,Math.PI/2,K)),t.door=1-I((c-.3)/.08),t.sp.y+=U*U*70,K>=1&&(t.hp.y+=U*U*70),t.thrust=oe((c-.38)*8),t.cam=ot(n(z.x+9,4,14),n(z.x+6,6,30),U),t.look=n(z.x+20,6+U*U*40,-8)}}else{if(d===3){t.ship=!0,t.sp=n(-8+c*2,-2.5,-9),t.door=I(c/.3),t.sp.clone().add(n(0,8+3.2,1.2)),t.sp.y-=11.2;const f=I((c-.25)/.75);t.hp=ot(n(-8+c*2,-1.5,-7.8),n(-.5,.3,2),f),t.hr=n(0,L(0,Math.PI,f),L(Math.PI/2,0,f)),t.tp=n(0,0,0),t.tr=n(0,0,0),t.rings=1,t.shift=.1,t.cam=n(-1,2.5,24),t.look=n(-2,-2.5,-3)}if(d===4&&(t.tp=n(0,0,0),t.tr=n(0,0,0),t.hp=ot(n(-.5,.5,3),qt(),I(c)),t.hr=n(0,Math.PI,0),t.cam=ot(n(2,2.5,10),n(3.2,1.2,5.2),c),t.look=n(1,0,0)),d===5&&(t.tp=n(0,0,0),t.tr=n(0,0,0),t.hp=qt(),t.hr=n(0,Math.PI,0),t.cam=n(2.4,.9,3.6),t.look=n(1.1,0,0),t.up=ot(n(1.5,.05,0),n(.2,.05,0),I(c)),t.down=ot(n(.2,-.08,0),n(1.5,-.08,0),I(c))),d===6){t.tp=n(0,0,0),t.tr=n(0,0,0);const f=I(c);t.hp=qt().add(n(f*2.5,-f*1.2,f*1)),t.hr=n(0,Math.PI,-f*.9),t.cam=n(3,1.5,8),t.look=n(2,-.6,0)}if(d===7){t.tp=n(-6,3,-4),t.tr=n(0,0,0);const f=I(c);t.hp=n(3.4,-1.7,1).lerp(n(4.5,-5.4,2.5),f),t.hr=n(0,Math.PI,-.9),t.plasma=f,t.glow=f,t.cam=t.hp.clone().add(n(2.4,1.6,4.6)),t.look=t.hp.clone()}}}return i==="thor"&&(t.shift=.18,t.tp=n(-6,3,-4),t.hp=n(4.5,-5.4,2.5),t.hr=n(0,Math.PI+a*.4,-.9),t.plasma=1-a*.6,t.glow=1-a*.6,t.cam=t.hp.clone().add(n(2.4+a,1.2,4.2)),t.look=t.hp.clone()),t}let dt=0,gt=0,H=null,N="space",we=performance.now(),Xt=0;const zt={p:n(0,.5,9),l:n(0,-1,0)};function Ke(){const i=innerWidth,a=innerHeight;i===dt&&a===gt||(dt=i,gt=a,s.setSize(i,a,!1),Je.forEach(l=>l.resolution.set(i,a)),u.aspect=i/a,u.zoom=i/a<1?.62:1,u.updateProjectionMatrix())}function Qe(i,a,l=-1){var U;Ke();const t=performance.now(),d=Math.min(.05,(t-we)/1e3);we=t;const c=Ye(i,a),f=c.world!==N||!H;c.world!==N&&(e==null||e(),N=c.world);const m=f?1:1-Math.pow(.002,d);H=H||c,zt.p.lerp(c.cam,m),zt.l.lerp(c.look,m),u.position.copy(zt.p),u.lookAt(zt.l),Xt=L(Xt,c.shift,m),u.setViewOffset(dt,gt,-Xt*dt,0,dt,gt),u.updateProjectionMatrix(),W.position.lerp(c.tp,m),W.rotation.set(L(W.rotation.x,c.tr.x,m),L(W.rotation.y,c.tr.y,m),L(W.rotation.z,c.tr.z,m));const K=L(W.scale.x,c.ts,m);W.scale.setScalar(Math.max(.001,K)),W.visible=N==="space"&&K>.01,H.explode=L(H.explode,c.explode,m);for(const[S,C]of Object.entries(G)){C.position.copy(C.userData.home).addScaledVector(Me[S],H.explode);const en=i==="anatomy"&&l>=0&&(S===be[l]||be[l]==="panels"&&S.startsWith("panels"));C.traverse(R=>{var ge;R.isMesh&&!R.userData.noOutline&&(R.userData.own||(R.material=R.material.clone(),R.userData.own=!0,(ge=R.material.emissive)==null||ge.set(15885098),R.userData.hi=0),R.userData.hi=L(R.userData.hi,en?.55:0,m),R.material.emissiveIntensity=R.userData.hi)})}G.hull&&G.hull.traverse(S=>{S.isMesh&&!S.userData.noOutline&&(S.material.transparent=!0,S.material.opacity=1-H.explode*.78),S.name==="edges"&&(S.material.opacity=H.explode*.7)}),F.visible=c.hv>0,F.position.lerp(c.hp,m),F.rotation.set(L(F.rotation.x,c.hr.x,m),L(F.rotation.y,c.hr.y,m),L(F.rotation.z,c.hr.z,m)),F.scale.setScalar(i==="loop"?12:1),H.build=L(H.build,c.build,m);for(const S of ue)S.position.copy(S.userData.home).addScaledVector(S.userData.dir,1-H.build),(U=S.material)!=null&&U.emissive&&(S.material.emissive.set(16734746),S.material.emissiveIntensity=c.glow*.55);pe.forEach(S=>{S.visible=N==="ground"}),V.visible=c.ship,c.ship&&(V.position.lerp(c.sp,f?1:Math.max(m,.35)),ft.rotation.y=L(ft.rotation.y,-c.door*1.9,m)),mt.visible=wt.visible=c.thrust>0,mt.scale.set(1,.6+c.thrust*.6+Math.random()*.08,1),wt.scale.set(1,.6+c.thrust*.5,1),$t.visible=!!c.up,c.up&&$t.position.copy(c.up),Vt.visible=!!c.down,c.down&&Vt.position.copy(c.down),D.visible=N==="space"&&c.rings>0,st.material.opacity=.9,nt.material.opacity=L(nt.material.opacity,c.plasma*.5,m),nt.visible=nt.material.opacity>.01,nt.position.copy(F.position).add(n(.35,.7,-.2)),nt.lookAt(F.position.clone().add(n(1,2,-.6))),nt.rotateX(-Math.PI/2),g.visible=M.visible=N==="space"&&c.earth!==0,E.visible=N==="space",p.visible=N==="ground",r.background=N==="ground"?new Se(460810):null,g.rotation.y+=d*.003,s.render(r,u)}function tn(i){const a=G[i];if(!a||!W.visible)return null;const l=new vt().setFromObject(a).getCenter(n()).project(u);return{x:(l.x*.5+.5)*dt,y:(-l.y*.5+.5)*gt,on:l.z<1}}return{update:Qe,screenOf:tn}}const kn=matchMedia("(prefers-reduced-motion: reduce)").matches,He=(o,e=0,s=1)=>Math.max(e,Math.min(s,o)),Ae=o=>(o=He(o),o*o*(3-2*o)),y=(o,e=document)=>e.querySelector(o),J=(o,e=document)=>[...e.querySelectorAll(o)],De=["Antibody crystals","Protein crystals","ZBLAN fibers","Semiconductors","Photonic filters","X-ray detectors","IR laser media","Optical gratings","Drug suspensions","Drug particles","Ritonavir crystals","Lysozyme crystals","IFN crystals","Glass fibers","Film electrodes","Zinc telluride","3D organoids","Liver organoids","Cardiac tissue","Retinal films","Tissue scaffolds","Printed cartilage","Bioinks","Microbeads","ZnSe crystals","Light guides","IR lenses","Laser windows"];J(".mq-row").forEach((o,e)=>{const r=De.slice(e*9).concat(De.slice(0,e*9)).slice(0,14).map(u=>`<span>${u}</span>`).join("");o.innerHTML=r+r});J("[data-split]").forEach(o=>{o.setAttribute("aria-label",o.textContent.trim()),o.innerHTML=o.textContent.trim().split(/\s+/).map((e,s)=>`<span class="split-w" aria-hidden="true"><span style="transition-delay:${s*45}ms">${e}</span></span>`).join(" ")});const ie=new IntersectionObserver(o=>o.forEach(e=>{e.isIntersecting&&(e.target.classList.add("in"),ie.unobserve(e.target))}),{threshold:.2});J("[data-split],[data-reveal]").forEach(o=>ie.observe(o));J(".pin .title, .pin .display").forEach(o=>o.closest("[data-pin]")&&ie.observe(o));const Ft=kn?null:new nn({lerp:.09,smoothWheel:!0});J('a[href^="#"]').forEach(o=>o.addEventListener("click",e=>{const s=y(o.getAttribute("href"));s&&(e.preventDefault(),Ft?Ft.scrollTo(s,{offset:0}):s.scrollIntoView())}));const ut=o=>{const e=o.getBoundingClientRect();return He(-e.top/Math.max(1,e.height-innerHeight))},je=y(".hero"),Rn=y(".hero-bg");y(".hero-giant");const Wn=y(".hero-copy"),$e=y(".loop");y(".loop-path");const Gn=J(".loop-steps li"),Fn=J("[data-count]"),Ve=y(".anatomy");y(".anat-img");const Ut=J(".anat-list li"),Hn=y(".anat-count b");y(".anat-giant");const Ne=y(".mission"),Ie=y(".mis-rail"),jn=y(".mis-bar i"),Ct=J(".phase"),Be=y(".part-tag"),$n=y(".part-tag span"),se=y(".stage");let Wt=null;const Gt=Object.assign(document.createElement("div"),{className:"atmo-flash"});document.body.append(Gt);const Vn=()=>{Gt.classList.remove("go"),Gt.offsetWidth,Gt.classList.add("go")};try{Wt=Tn(se,Vn)}catch(o){console.error("[stage]",o),se.remove()}const Nn=[["hero",je],["loop",$e],["anatomy",Ve],["mission",Ne],["thor",y(".thor")]];function qn(){const o=innerHeight/2;for(const[e,s]of Nn){const r=s.getBoundingClientRect();if(r.top<=o&&r.bottom>o)return[e,ut(s)]}return[null,0]}const Xn=y(".thor");y(".thor-bg");const te=y(".nav");y(".hud-n");y(".hud-label");y(".hud-track b");const Ue=J("main > .s");on();function Ot(){let o=ut(je);Rn.style.transform=`scale(${1.04+o*.22}) translate3d(${-o*3}%,${o*2}%,0)`,Wn.style.opacity=1-Ae((o-.25)/.4),o=ut($e),Gn.forEach((p,h)=>p.classList.toggle("on",o>.08+h*.24)),Fn.forEach(p=>{const h=+p.dataset.count;p.textContent=Math.round(h*Ae((o-.55)/.35)).toLocaleString("en-US")}),o=ut(Ve);const e=Math.min(Ut.length-1,Math.floor(o*Ut.length));Ut.forEach((p,h)=>p.classList.toggle("on",h===e)),Hn.textContent=String(e+1).padStart(2,"0"),o=ut(Ne);const s=Math.min(Ct.length-1,Math.floor(o*Ct.length));Ct.forEach((p,h)=>p.classList.toggle("on",h===s));const r=Math.max(0,Ie.scrollWidth-innerWidth*.92);if(Ie.style.transform=`translate3d(${-r*(s/Math.max(1,Ct.length-1))}px,0,0)`,jn.style.transform=`scaleX(${o})`,Wt){const[p,h]=qn();se.style.opacity=p?1:0,p&&Wt.update(p,h,p==="anatomy"?e:-1);const x=p==="anatomy"?Wt.screenOf(["panels_r","robotics","crystallization","bioreactor","dock"][e]):null;Be.classList.toggle("on",!!x&&h>.1&&h<.9),x&&(Be.style.transform=`translate3d(${x.x}px,${x.y}px,0)`,$n.textContent=Ut[e].querySelector("b").textContent)}o=ut(Xn);let u=Ue[0];for(const p of Ue)p.getBoundingClientRect().top<=80&&(u=p);const w=u.classList.contains("s-paper");te.classList.toggle("on-paper",w),te.classList.toggle("on-dark",!w),te.classList.toggle("top",scrollY<40)}function qe(){const o=new Date;y('[data-clock="utc"]').textContent=o.toISOString().slice(11,19);const e=92.7*60*1e3,s=o.getTime()%e/e;y('[data-clock="orbit"]').textContent=`Orbit ${String(Math.floor(o.getTime()/e)%1e4).padStart(4,"0")} · ${Math.round(s*360)}°`}qe();setInterval(qe,1e3);if(Ft){const o=e=>{Ft.raf(e),Ot(),requestAnimationFrame(o)};requestAnimationFrame(o)}else addEventListener("scroll",Ot,{passive:!0}),addEventListener("resize",Ot),Ot();
