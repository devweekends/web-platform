import {
  CapsuleGeometry,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
} from "three"

import { clamp, createStage, rgb } from "./stage"

/**
 * Tatreez as real thread: every cross is two strands of yarn sewn into a cloth
 * that moves. Stitches appear from `rank` 0 outwards, first "/" and then "\"
 * over it, the way they are worked by hand.
 */
export type Stitch = { x: number; y: number; tone: number; rank: number }

type Options = {
  /** Size in stitches. A cloth always fits the canvas; a strip without linen fits its height. */
  cols: number
  rows: number
  /** Thread colours, picked by each stitch's `tone` */
  tones: [string, string, string]
  /** Colour of the linen, or none for thread alone */
  linen?: string
  /** Ranks sewn each second */
  speed?: number
  /** How deep the waves are, in stitches */
  swell?: number
}

/** How far the lens sees to each side, as a tangent: about 11 degrees */
const LENS = 0.194

const WAVE = /* glsl */ `
  uniform float uTime, uSwell;
  const vec3 SUN = vec3(-0.424, 0.566, 0.707);
  float lift(vec2 p) {
    return uSwell * (0.95 * sin(p.x * 0.19 + uTime * 1.1) + 0.6 * cos(p.y * 0.25 + p.x * 0.05 + uTime * 0.85));
  }
  vec2 slope(vec2 p) {
    return vec2(lift(p + vec2(0.5, 0.0)) - lift(p - vec2(0.5, 0.0)), lift(p + vec2(0.0, 0.5)) - lift(p - vec2(0.0, 0.5)));
  }
`

export function createCloth(canvas: HTMLCanvasElement, { cols, rows, tones, linen, speed = 1, swell = 1 }: Options) {
  const uniforms = {
    uTime: { value: 0 },
    uSwell: { value: swell },
    uSewn: { value: 0 },
    uTones: { value: tones.map(rgb) },
  }
  const scene = new Scene()
  const camera = new PerspectiveCamera(22, 1, 1, 2000)

  const thread = new InstancedBufferGeometry()
  const strand = new CapsuleGeometry(0.155, 0.82, 2, 6)
  thread.index = strand.index
  thread.setAttribute("position", strand.attributes.position)
  thread.setAttribute("normal", strand.attributes.normal)
  thread.instanceCount = 0
  const yarn = new Mesh(
    thread,
    new ShaderMaterial({
      uniforms,
      vertexShader: /* glsl */ `
        ${WAVE}
        uniform float uSewn;
        uniform vec3 uTones[3];
        attribute vec4 stitch;
        attribute float over;
        varying vec3 vColor, vNormal;
        varying vec2 vYarn;
        void main() {
          float grown = clamp((uSewn - stitch.w) * 1.6 - over * 0.8, 0.0, 1.0);
          vec3 p = position;
          vYarn = vec2(p.y, atan(p.z, p.x));
          // Each strand is pulled through the cloth from its lower end
          p.y = mix(-0.55, p.y, grown);
          p.xz *= step(0.001, grown);
          float s = 0.70710678;
          float side = over > 0.5 ? 1.0 : -1.0;
          float bulge = 0.14 + over * 0.17 * (1.0 - p.y * p.y * 1.6);
          vec2 at = stitch.xy + s * vec2(p.x - side * p.y, side * p.x + p.y);
          vec2 k = slope(stitch.xy);
          vec3 n = vec3(s * (normal.x - side * normal.y) - k.x, s * (side * normal.x + normal.y) - k.y, normal.z);
          vNormal = normalize(normalMatrix * normalize(n));
          vColor = uTones[int(stitch.z + 0.5)];
          gl_Position = projectionMatrix * modelViewMatrix * vec4(at, lift(at) + p.z + bulge, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        ${WAVE}
        varying vec3 vColor, vNormal;
        varying vec2 vYarn;
        void main() {
          float light = max(dot(normalize(vNormal), SUN), 0.0);
          float twist = 0.5 + 0.5 * sin(vYarn.x * 26.0 + vYarn.y * 2.0);
          gl_FragColor = vec4(vColor * (0.66 + 0.4 * light) * (0.9 + 0.14 * twist), 1.0);
        }`,
    }),
  )
  yarn.frustumCulled = false
  scene.add(yarn)

  if (linen) {
    const sheet = new Mesh(
      new PlaneGeometry(cols + 3, rows + 3, 48, 48),
      new ShaderMaterial({
        uniforms: { ...uniforms, uLinen: { value: rgb(linen) } },
        vertexShader: /* glsl */ `
          ${WAVE}
          varying vec2 vAt;
          varying vec3 vNormal;
          void main() {
            vAt = position.xy;
            vNormal = normalize(normalMatrix * normalize(vec3(-slope(position.xy), 1.0)));
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy, lift(position.xy), 1.0);
          }`,
        fragmentShader: /* glsl */ `
          ${WAVE}
          uniform vec3 uLinen;
          varying vec2 vAt;
          varying vec3 vNormal;
          void main() {
            float light = max(dot(normalize(vNormal), SUN), 0.0);
            // The even weave tatreez is counted on: two threads to a stitch
            vec2 w = abs(sin(vAt * 6.2831853));
            gl_FragColor = vec4(uLinen * (0.93 + 0.1 * max(w.x, w.y)) * (0.62 + 0.52 * light), 1.0);
          }`,
      }),
    )
    sheet.frustumCulled = false
    scene.add(sheet)
  }

  const pointer = { x: 0, y: 0 }
  const lean = { x: 0, y: 0 }
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return
    const box = canvas.getBoundingClientRect()
    pointer.x = clamp((e.clientX - box.left) / box.width - 0.5, -1, 1)
    pointer.y = clamp((e.clientY - box.top) / box.height - 0.5, -1, 1)
  }

  const stage = createStage(canvas, scene, camera, {
    resize(w, h) {
      camera.aspect = w / h
      // The same lens across the longer side, so the ends of a long strip are not stretched
      const half = LENS / Math.max(1, camera.aspect)
      camera.fov = (Math.atan(half) * 360) / Math.PI
      const tall = (rows + 3) / 2 / half
      const wide = (cols + 3) / 2 / half / camera.aspect
      // A strip fills the height and may run past the sides. A cloth is shown whole.
      camera.position.z = (linen ? Math.max(tall, wide) * 1.12 : tall * 1.02) + 2 * swell
      camera.far = camera.position.z * 2
      camera.updateProjectionMatrix()
    },
    update(dt, still) {
      uniforms.uTime.value += dt
      uniforms.uSewn.value = still ? 1e4 : uniforms.uSewn.value + dt * speed
      lean.x += (pointer.x - lean.x) * 0.06
      lean.y += (pointer.y - lean.y) * 0.06
      const t = uniforms.uTime.value
      // A long strip turns far less than a square cloth, or its ends would leave the canvas
      const tilt = linen ? 1 : 0.12
      scene.rotation.set((0.07 * Math.sin(t) + lean.y * 0.3) * tilt, (0.15 * Math.cos(t * 0.72) + lean.x * 0.5) * tilt, 0)
    },
  })
  window.addEventListener("pointermove", move, { passive: true })

  return {
    /** Replace the pattern. `from` is the rank to start sewing at, so an edge that is already sewn can stay. */
    sew(stitches: Stitch[], from = 0) {
      const spot = new Float32Array(stitches.length * 8)
      const over = new Float32Array(stitches.length * 2)
      stitches.forEach((s, i) => {
        spot.set([s.x, s.y, s.tone, s.rank, s.x, s.y, s.tone, s.rank], i * 8)
        over[i * 2 + 1] = 1
      })
      // Give the old buffers back before new ones take their place
      thread.dispose()
      thread.setAttribute("stitch", new InstancedBufferAttribute(spot, 4))
      thread.setAttribute("over", new InstancedBufferAttribute(over, 1))
      thread.instanceCount = stitches.length * 2
      uniforms.uSewn.value = from
      stage.touch()
    },
    setStill: stage.setStill,
    dispose() {
      window.removeEventListener("pointermove", move)
      strand.dispose()
      stage.dispose()
    },
  }
}

export type Cloth = ReturnType<typeof createCloth>
