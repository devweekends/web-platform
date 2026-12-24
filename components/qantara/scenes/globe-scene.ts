import {
  BackSide,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  FrontSide,
  Group,
  LineSegments,
  Mesh,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TubeGeometry,
  Vector3,
} from "three"
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js"

import { LAND } from "../art/land"
import { clamp, createStage, rgb, smooth } from "./stage"

/**
 * The Qantara globe. It opens on Gaza, then threads leave Gaza for cities around
 * the world while a wave of light crosses the land behind them. The routes are
 * an illustration of where work could travel, not a map of real projects.
 */

type LatLon = [number, number]

const RAD = Math.PI / 180
const GAZA: LatLon = [31.5, 34.47]
/** The first two are the cities in the story under the globe */
const CITIES: LatLon[] = [
  [31.55, 74.34],
  [-1.29, 36.82],
  [51.5, -0.12],
  [14.7, -17.44],
  [-23.55, -46.63],
  [43.65, -79.38],
  [-6.2, 106.85],
  [35.67, 139.65],
  [41.9, 12.5],
  [6.52, 3.38],
  [33.7, 73.05],
  [55.75, 37.62],
  [1.35, 103.8],
  [37.78, -122.42],
  [-33.87, 151.21],
  [-26.2, 28],
  [23.8, 90.4],
  [40.7, -74],
  [-12, -77],
]
/** Where the globe turns to for Gaza, Lahore and Nairobi: [longitude, latitude] */
const VIEWS: [number, number][] = [
  [25, 14],
  [48, 19],
  [16, -2],
]

const FOV = 24
/** Puts the edge of the globe at 256/360 of the half width, the circle the page's rings are drawn around */
const DISTANCE = 6.691
/** Seconds until every route has arrived, when the slow sway starts */
const ARRIVED = 4.2

const delayOf = (city: number) => (city % 7) * 0.14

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

/** Every route in one mesh, so they cost one draw call. `route` is index, delay, speed, seed. */
function routeTubes() {
  const home = place(GAZA)
  return mergeGeometries(
    CITIES.map((city, i) => {
      const end = place(city)
      const angle = home.angleTo(end)
      const height = Math.min(0.24, 0.06 + angle * 0.085)
      const bow = i === 1 || i % 2 === 0 ? 0.1 : -0.1
      const side = new Vector3().crossVectors(home, end).normalize().multiplyScalar(bow)
      const line = Array.from({ length: 41 }, (_, k) => {
        const t = k / 40
        const lift = Math.sin(Math.PI * t)
        return home
          .clone()
          .multiplyScalar(Math.sin((1 - t) * angle))
          .addScaledVector(end, Math.sin(t * angle))
          .normalize()
          .addScaledVector(side, lift)
          .setLength(1.004 + height * lift)
      })
      const tube = new TubeGeometry(new CatmullRomCurve3(line), 72, 0.0033, 6)
      const info = [i, delayOf(i), 0.13 + (i % 4) * 0.03, i * 0.471]
      tube.setAttribute("route", floats(Array.from({ length: tube.attributes.position.count }, () => info).flat(), 4))
      return tube
    }),
  )
}

type Shared = Record<"uTime" | "uGrow" | "uActive" | "uPixels" | "uWave", { value: number }> & { uFrom: { value: Vector3 } }

const HEAD = /* glsl */ `
  uniform float uTime, uGrow, uActive, uPixels, uWave;
  uniform vec3 uFrom;
  const vec3 SUN = vec3(-0.531, 0.599, 0.599);
  float arrived(float delay) { return smoothstep(0.0, 1.0, (uGrow - delay) / 1.5); }
`

const seaMaterial = (shared: Shared) =>
  new ShaderMaterial({
    uniforms: {
      ...shared,
      uHigh: { value: rgb("#3a8a6d") },
      uMid: { value: rgb("#175644") },
      uEdge: { value: rgb("#0a3027") },
      uWarm: { value: rgb("#ffcf85") },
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
    uniforms: { ...shared, uLand: { value: rgb("#b4cda8") }, uWarm: { value: rgb("#ffe3a3") } },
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
      void main() { gl_FragColor = vec4(0.70, 0.90, 0.77, 0.2 * smoothstep(0.0, 0.3, vFacing)); }`,
  })

/** `outline` draws the same tube a little thicker and dark behind the light one, like cut paper */
const routeMaterial = (shared: Shared, outline: boolean) =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: outline ? BackSide : FrontSide,
    uniforms: shared,
    vertexShader: /* glsl */ `
      ${HEAD}
      attribute vec4 route;
      varying float vAt, vActive, vLight, vEnd;
      void main() {
        vAt = uv.x;
        vEnd = arrived(route.y);
        vActive = 1.0 - step(0.5, abs(route.x - uActive));
        // A light that runs along the thread with a tail behind it
        float behind = fract(uTime * route.z + route.w) - vAt;
        vLight = behind > 0.0 ? exp(-behind * 16.0) : exp(behind * 160.0);
        float extra = vActive * 0.0042 + vLight * 0.0036 + ${outline ? "0.0036" : "0.0"};
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normal * extra, 1.0);
      }`,
    fragmentShader: outline
      ? /* glsl */ `
      varying float vAt, vEnd;
      void main() {
        if (vAt > vEnd || vEnd < 0.002) discard;
        gl_FragColor = vec4(0.055, 0.19, 0.15, 0.62);
      }`
      : /* glsl */ `
      varying float vAt, vActive, vLight, vEnd;
      void main() {
        if (vAt > vEnd || vEnd < 0.002) discard;
        vec3 color = mix(vec3(1.0, 0.80, 0.46), vec3(1.0, 0.63, 0.36), vActive);
        gl_FragColor = vec4(mix(color, vec3(1.0, 0.98, 0.88), vLight), mix(0.86, 1.0, max(vActive, vLight)));
      }`,
  })

/** Gaza is an eight-pointed star, the first motif most stitchers learn. The other cities are plain dots. */
const markerMaterial = (shared: Shared) =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: shared,
    vertexShader: /* glsl */ `
      ${HEAD}
      attribute vec2 city;
      varying float vHome, vShow, vPulse;
      void main() {
        vHome = step(city.x, -0.5);
        float chosen = vHome < 0.5 ? 1.0 - step(0.5, abs(city.x - uActive)) : 0.0;
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        float facing = dot(normalize(normalMatrix * position), normalize(-view.xyz));
        vShow = smoothstep(0.0, 0.15, facing) * (vHome > 0.5 ? 1.0 : smoothstep(0.96, 1.0, arrived(city.y)));
        vPulse = fract(uTime * (vHome > 0.5 ? 0.6 : 0.42) + city.x * 0.212);
        gl_Position = projectionMatrix * view;
        gl_PointSize = uPixels * (vHome > 0.5 ? 0.2 : mix(0.085, 0.13, chosen));
      }`,
    fragmentShader: /* glsl */ `
      varying float vHome, vShow, vPulse;
      void main() {
        vec2 p = (gl_PointCoord - 0.5) * 2.0;
        float r = length(p);
        float edge = fwidth(r) * 1.2;
        float core = vHome > 0.5 ? 0.33 : 0.36;
        vec3 cream = vec3(1.0, 0.95, 0.79), red = vec3(0.80, 0.24, 0.13);
        float ringAt = core + (0.95 - core) * vPulse;
        float ring = (1.0 - smoothstep(0.0, 0.05 + edge, abs(r - ringAt))) * (1.0 - vPulse) * 0.9;
        float disc = 1.0 - smoothstep(core - edge, core, r);
        float inner = 1.0 - smoothstep(core * 0.74 - edge, core * 0.74, r);
        vec3 fill = mix(cream, red, inner);
        if (vHome > 0.5) {
          float star = r - core * mix(0.26, 0.6, pow(abs(cos(atan(p.y, p.x) * 4.0)), 1.6));
          fill = mix(fill, cream, 1.0 - smoothstep(-edge, edge, star));
        }
        vec4 color = mix(vec4(cream, ring), vec4(fill, 1.0), disc);
        if (color.a * vShow < 0.01) discard;
        gl_FragColor = vec4(color.rgb, color.a * vShow);
      }`,
  })

export type GlobeLabel = { x: number; y: number; visible: boolean }

export function createGlobe(
  canvas: HTMLCanvasElement,
  /** Called every frame with where Gaza and the story's city are, in pixels, so the page can place its own labels */
  onLabels?: (home: GlobeLabel, city: GlobeLabel) => void,
  /** Called when the visitor turns the globe */
  onTurn?: () => void,
) {
  const shared: Shared = {
    uTime: { value: 0 },
    uGrow: { value: -1 },
    uActive: { value: -9 },
    uPixels: { value: 500 },
    uWave: { value: 9 },
    uFrom: { value: place(GAZA) },
  }
  const scene = new Scene()
  const camera = new PerspectiveCamera(FOV, 1, 1, 12)
  const earth = new Group()
  scene.add(earth)

  const tubes = routeTubes()
  const spots = [GAZA, ...CITIES].map((city) => place(city).multiplyScalar(1.012))
  const spotGeometry = new BufferGeometry()
    .setAttribute("position", floats(spots.flatMap((p) => p.toArray()), 3))
    .setAttribute("city", floats(spots.flatMap((_, i) => [i - 1, i ? delayOf(i - 1) : 0]), 2))
  // Back to front
  ;[
    new Mesh(new SphereGeometry(1, 96, 64), seaMaterial(shared)),
    new LineSegments(gridLines(), gridMaterial()),
    new Points(landPoints(), landMaterial(shared)),
    new Mesh(tubes, routeMaterial(shared, true)),
    new Mesh(tubes, routeMaterial(shared, false)),
    new Points(spotGeometry, markerMaterial(shared)),
  ].forEach((item, i) => {
    item.renderOrder = i
    item.frustumCulled = false
    earth.add(item)
  })

  let time = 0
  let waveAt = 0.8
  let story = 0
  let [turn, tilt] = VIEWS[0]
  let [goalTurn, goalTilt] = VIEWS[0]
  let spin = 0
  let held = false
  /** The visitor has turned the globe, so it stops following the story */
  let free = false
  let width = 1
  const pointer = { x: 0, y: 0 }
  const lean = { x: 0, y: 0 }
  const probe = new Vector3()
  const toEye = new Vector3()

  const label = (index: number): GlobeLabel => {
    probe.copy(spots[index]).applyMatrix4(earth.matrixWorld)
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
        // The finished picture: every route drawn, no wave
        turn = goalTurn
        tilt = goalTilt
        shared.uGrow.value = 9
        shared.uWave.value = 9
      } else {
        shared.uGrow.value = Math.max(shared.uGrow.value, time - 0.9)
        shared.uWave.value = Math.max(0, time - waveAt) * 1.15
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
      // In towards Gaza first, then back out as the threads leave
      const near = still ? 0 : smooth(time / 0.9) * (1 - smooth((time - 0.9) / 2.6))
      camera.position.set(0, 0, DISTANCE * (1 - near * 0.13))
      earth.rotation.set((tilt + lean.y * 5) * RAD, (-turn + lean.x * 7) * RAD, 0)
      earth.updateMatrixWorld()
      camera.updateMatrixWorld()
      onLabels?.(label(0), label(story || 1))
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
        onTurn?.()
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
    /** 0 is Gaza, 1 Lahore, 2 Nairobi. The light starts again from that city. */
    setStory(index: number) {
      if (index === story && !free) return
      story = index
      free = false
      spin = 0
      const [lon, lat] = VIEWS[index]
      goalTurn = turn + ((((lon - turn) % 360) + 540) % 360) - 180
      goalTilt = lat
      shared.uActive.value = index ? index - 1 : -9
      shared.uFrom.value.copy(place(index ? CITIES[index - 1] : GAZA))
      waveAt = time + 0.5
      stage.touch()
    },
    rotate() {
      free = true
      onTurn?.()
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
