import {
  BufferAttribute,
  BufferGeometry,
  Group,
  LineSegments,
  Mesh,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
} from "three"

import { LAND } from "../art/land"
import { clamp, createStage, rgb, smooth } from "./stage"

/**
 * The Qantara globe. Qantara is only for Gaza, so Gaza is the only place marked.
 * Every few seconds a wave of light leaves it and crosses the land.
 */

type LatLon = [number, number]

const RAD = Math.PI / 180
const GAZA: LatLon = [31.5, 34.47]
/** Where the globe turns to at the start: [longitude, latitude] */
const VIEW: [number, number] = [25, 14]
/** Seconds between two waves of light */
const WAVE = 8

const FOV = 24
/** Puts the edge of the globe at 256/360 of the half width, the circle the page's rings are drawn around */
const DISTANCE = 6.691
/** Seconds until the first wave has passed, when the slow sway starts */
const ARRIVED = 4.2

function place([lat, lon]: LatLon) {
  const a = lat * RAD
  const b = lon * RAD
  return new Vector3(Math.sin(b) * Math.cos(a), Math.sin(a), Math.cos(b) * Math.cos(a))
}

const floats = (values: number[], size: number) => new BufferAttribute(new Float32Array(values), size)

function landPoints() {
  const out: number[] = []
  LAND.forEach((row, i) => {
    const lat = 89.4375 - 1.125 * i
    const n = Math.round(Math.cos(lat * RAD) * 320)
    for (let x = 0, j = 0; x < n; x++) {
      const lon = (360 * (x + (i % 2) * 0.5)) / n - 180
      while (j < row.length && row[j] <= lon * 100) j++
      if (j % 2) out.push(...place([lat, lon]).toArray())
    }
  })
  return new BufferGeometry().setAttribute("position", floats(out, 3))
}

function gridLines() {
  const out: number[] = []
  const add = (a: LatLon, b: LatLon) => out.push(...place(a).toArray(), ...place(b).toArray())
  for (let lat = -75; lat <= 75; lat += 15) for (let lon = 0; lon < 360; lon += 3) add([lat, lon], [lat, lon + 3])
  for (let lon = 0; lon < 360; lon += 15) for (let lat = -90; lat < 90; lat += 3) add([lat, lon], [lat + 3, lon])
  return new BufferGeometry().setAttribute("position", floats(out, 3))
}

type Shared = Record<"uTime" | "uPixels" | "uWave", { value: number }> & { uFrom: { value: Vector3 } }

const HEAD = /* glsl */ `
  uniform float uTime, uPixels, uWave;
  uniform vec3 uFrom;
  const vec3 SUN = vec3(-0.531, 0.599, 0.599);
`

const seaMaterial = (shared: Shared) =>
  new ShaderMaterial({
    uniforms: {
      ...shared,
      uHigh: { value: rgb("#343434") },
      uMid: { value: rgb("#1f1f1f") },
      uEdge: { value: rgb("#101010") },
      uWarm: { value: rgb("#ffffff") },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal, vView, vPlace;
      void main() {
        vPlace = position;
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        vView = normalize(-view.xyz);
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader: /* glsl */ `
      ${HEAD}
      uniform vec3 uHigh, uMid, uEdge, uWarm;
      varying vec3 vNormal, vView, vPlace;
      void main() {
        vec3 n = normalize(vNormal);
        float light = dot(n, SUN);
        float facing = max(dot(n, normalize(vView)), 0.0);
        vec3 color = mix(uMid, uHigh, smoothstep(0.25, 1.05, light));
        color = mix(color, uEdge, 1.0 - smoothstep(-0.75, 0.25, light));
        color = mix(color, uEdge, pow(1.0 - facing, 3.0) * 0.55);
        // A thin line of evening light on the lit side of the edge
        color += uWarm * pow(1.0 - facing, 4.0) * smoothstep(0.1, 0.9, light) * 0.3;
        float away = acos(clamp(dot(normalize(vPlace), uFrom), -1.0, 1.0));
        float ring = exp(-pow((away - uWave) / 0.1, 2.0)) * max(0.0, 1.0 - uWave / 3.2);
        color += uWarm * ring * 0.2;
        gl_FragColor = vec4(color, 1.0);
      }`,
  })

const landMaterial = (shared: Shared) =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...shared, uLand: { value: rgb("#a6a6a6") }, uWarm: { value: rgb("#ffffff") } },
    vertexShader: /* glsl */ `
      ${HEAD}
      uniform vec3 uLand, uWarm;
      varying vec4 vColor;
      void main() {
        float away = acos(clamp(dot(position, uFrom), -1.0, 1.0));
        float ring = exp(-pow((away - uWave) / 0.13, 2.0)) * max(0.0, 1.0 - uWave / 3.4);
        // The land lifts a little as the light passes under it
        vec4 view = modelViewMatrix * vec4(position * (1.004 + ring * 0.022), 1.0);
        vec3 n = normalize(normalMatrix * position);
        float facing = dot(n, normalize(-view.xyz));
        float shade = 0.72 + 0.28 * smoothstep(-0.5, 0.7, dot(n, SUN));
        vColor = vec4(mix(uLand * shade, uWarm, clamp(ring * 1.1, 0.0, 1.0)), smoothstep(0.0, 0.12, facing));
        gl_Position = projectionMatrix * view;
        gl_PointSize = uPixels * 0.0104 * (0.42 + 0.58 * sqrt(max(facing, 0.0))) * (1.0 + ring * 0.55);
      }`,
    fragmentShader: /* glsl */ `
      varying vec4 vColor;
      void main() {
        float a = 1.0 - smoothstep(0.38, 0.5, length(gl_PointCoord - 0.5));
        if (a < 0.02) discard;
        gl_FragColor = vec4(vColor.rgb, vColor.a * a);
      }`,
  })

const gridMaterial = () =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying float vFacing;
      void main() {
        vec4 view = modelViewMatrix * vec4(position * 1.0015, 1.0);
        vFacing = dot(normalize(normalMatrix * position), normalize(-view.xyz));
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader: /* glsl */ `
      varying float vFacing;
      void main() { gl_FragColor = vec4(0.8, 0.8, 0.8, 0.13 * smoothstep(0.0, 0.3, vFacing)); }`,
  })

/** Gaza is an eight-pointed star, the first motif most stitchers learn */
const markerMaterial = (shared: Shared) =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: shared,
    vertexShader: /* glsl */ `
      ${HEAD}
      varying float vShow, vPulse;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        vShow = smoothstep(0.0, 0.15, dot(normalize(normalMatrix * position), normalize(-view.xyz)));
        vPulse = fract(uTime * 0.6);
        gl_Position = projectionMatrix * view;
        gl_PointSize = uPixels * 0.2;
      }`,
    fragmentShader: /* glsl */ `
      varying float vShow, vPulse;
      void main() {
        vec2 p = (gl_PointCoord - 0.5) * 2.0;
        float r = length(p);
        float edge = fwidth(r) * 1.2;
        float core = 0.33;
        vec3 white = vec3(1.0), black = vec3(0.04);
        float ringAt = core + (0.95 - core) * vPulse;
        float ring = (1.0 - smoothstep(0.0, 0.05 + edge, abs(r - ringAt))) * (1.0 - vPulse) * 0.9;
        float disc = 1.0 - smoothstep(core - edge, core, r);
        float inner = 1.0 - smoothstep(core * 0.74 - edge, core * 0.74, r);
        float star = r - core * mix(0.26, 0.6, pow(abs(cos(atan(p.y, p.x) * 4.0)), 1.6));
        vec3 fill = mix(mix(white, black, inner), white, 1.0 - smoothstep(-edge, edge, star));
        vec4 color = mix(vec4(white, ring), vec4(fill, 1.0), disc);
        if (color.a * vShow < 0.01) discard;
        gl_FragColor = vec4(color.rgb, color.a * vShow);
      }`,
  })

export type GlobeLabel = { x: number; y: number; visible: boolean }

export function createGlobe(
  canvas: HTMLCanvasElement,
  /** Called every frame with where Gaza is, in pixels, so the page can place its own label */
  onLabel?: (home: GlobeLabel) => void,
) {
  const shared: Shared = {
    uTime: { value: 0 },
    uPixels: { value: 500 },
    uWave: { value: 9 },
    uFrom: { value: place(GAZA) },
  }
  const scene = new Scene()
  const camera = new PerspectiveCamera(FOV, 1, 1, 12)
  const earth = new Group()
  scene.add(earth)

  const gaza = place(GAZA).multiplyScalar(1.012)
  const spot = new BufferGeometry().setAttribute("position", floats(gaza.toArray(), 3))
  // Back to front
  ;[
    new Mesh(new SphereGeometry(1, 96, 64), seaMaterial(shared)),
    new LineSegments(gridLines(), gridMaterial()),
    new Points(landPoints(), landMaterial(shared)),
    new Points(spot, markerMaterial(shared)),
  ].forEach((item, i) => {
    item.renderOrder = i
    item.frustumCulled = false
    earth.add(item)
  })

  let time = 0
  let [turn, tilt] = VIEW
  let [goalTurn, goalTilt] = VIEW
  let spin = 0
  let held = false
  /** The visitor has turned the globe, so it stops swaying */
  let free = false
  let width = 1
  const pointer = { x: 0, y: 0 }
  const lean = { x: 0, y: 0 }
  const probe = new Vector3()
  const toEye = new Vector3()

  const label = (): GlobeLabel => {
    probe.copy(gaza).applyMatrix4(earth.matrixWorld)
    const visible = toEye.copy(camera.position).sub(probe).normalize().dot(probe) > 0.08
    probe.project(camera)
    return { x: ((probe.x + 1) / 2) * width, y: ((1 - probe.y) / 2) * width, visible }
  }

  const stage = createStage(canvas, scene, camera, {
    resize(w, _h, ratio) {
      width = w
      shared.uPixels.value = w * ratio * 0.711
    },
    update(dt, still) {
      time += dt
      if (still) {
        // The finished picture: no wave
        turn = goalTurn
        tilt = goalTilt
        shared.uWave.value = 9
      } else {
        shared.uWave.value = (Math.max(0, time - 0.8) % WAVE) * 1.15
        if (!held) {
          goalTurn += spin * dt
          spin *= Math.exp(-dt * 2.4)
          const ease = 1 - Math.exp(-dt * 2.2)
          const sway = free ? 0 : 4 * Math.sin(Math.max(0, time - ARRIVED) * 0.4)
          turn += (goalTurn + sway - turn) * ease
          tilt += (goalTilt - tilt) * ease
        }
        lean.x += (pointer.x - lean.x) * 0.05
        lean.y += (pointer.y - lean.y) * 0.05
      }
      shared.uTime.value = time
      // In towards Gaza first, then back out
      const near = still ? 0 : smooth(time / 0.9) * (1 - smooth((time - 0.9) / 2.6))
      camera.position.set(0, 0, DISTANCE * (1 - near * 0.13))
      earth.rotation.set((tilt + lean.y * 5) * RAD, (-turn + lean.x * 7) * RAD, 0)
      earth.updateMatrixWorld()
      camera.updateMatrixWorld()
      onLabel?.(label())
    },
  })

  let from: { x: number; y: number; turn: number; tilt: number; lastX: number; at: number } | null = null
  const down = (e: PointerEvent) => {
    from = { x: e.clientX, y: e.clientY, turn, tilt, lastX: e.clientX, at: e.timeStamp }
    spin = 0
  }
  const move = (e: PointerEvent) => {
    if (from) {
      const dx = e.clientX - from.x
      const dy = e.clientY - from.y
      if (!held) {
        if (Math.hypot(dx, dy) < 4) return
        held = free = true
        canvas.setPointerCapture(e.pointerId)
      }
      const scale = 150 / width
      const seconds = Math.max(1, e.timeStamp - from.at) / 1000
      spin = clamp((-(e.clientX - from.lastX) * scale) / seconds, -160, 160)
      from.lastX = e.clientX
      from.at = e.timeStamp
      turn = goalTurn = from.turn - dx * scale
      tilt = goalTilt = clamp(from.tilt + dy * scale * 0.7, -55, 60)
      stage.touch()
    } else if (e.pointerType === "mouse") {
      const box = canvas.getBoundingClientRect()
      pointer.x = clamp((e.clientX - box.left) / box.width - 0.5, -1, 1)
      pointer.y = clamp((e.clientY - box.top) / box.height - 0.5, -1, 1)
    }
  }
  const up = (e: PointerEvent) => {
    // Held still before letting go: no throw
    if (from && e.timeStamp - from.at > 90) spin = 0
    from = null
    held = false
  }
  canvas.addEventListener("pointerdown", down)
  window.addEventListener("pointermove", move, { passive: true })
  window.addEventListener("pointerup", up)
  window.addEventListener("pointercancel", up)

  return {
    rotate() {
      free = true
      spin = 0
      goalTurn += 65
      goalTilt = 12
      stage.touch()
    },
    setStill: stage.setStill,
    dispose() {
      canvas.removeEventListener("pointerdown", down)
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", up)
      stage.dispose()
    },
  }
}

export type Globe = ReturnType<typeof createGlobe>
