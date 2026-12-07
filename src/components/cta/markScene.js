import {
  ACESFilmicToneMapping,
  AmbientLight,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  Path,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  Shape,
  SRGBColorSpace,
  Vector2,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MARK } from '../../lib/brandMark';

const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));

// The ScaleOn mark (ring + zigzag), extruded from the real logo geometry.
function buildMark() {
  const [cx, cy] = MARK.center;
  const s = 1 / MARK.outerRadius;

  const ring = new Shape();
  ring.absarc(0, 0, 1, 0, Math.PI * 2, false);
  const hole = new Path();
  hole.absarc(0, 0, MARK.innerRadius * s, 0, Math.PI * 2, true);
  ring.holes.push(hole);

  const zigzag = new Shape(MARK.zigzag.map(([x, y]) => new Vector2((x - cx) * s, -(y - cy) * s)));

  // A negative bevelOffset keeps the silhouette on the logo outline instead
  // of growing outward (which would make the strokes visibly bolder).
  const bevel = (size) => ({
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: size,
    bevelOffset: -size,
    bevelSegments: 6,
  });
  const ringGeometry = new ExtrudeGeometry(ring, { depth: 0.2, curveSegments: 128, ...bevel(0.03) });
  const zigGeometry = new ExtrudeGeometry(zigzag, { depth: 0.26, curveSegments: 1, ...bevel(0.02) });
  ringGeometry.translate(0, 0, -0.1);
  zigGeometry.translate(0, 0, -0.13);

  const material = new MeshPhysicalMaterial({
    color: 0xf8faff,
    roughness: 0.2,
    metalness: 0.04,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
  });

  const group = new Group();
  group.add(new Mesh(ringGeometry, material), new Mesh(zigGeometry, material));
  return { group, geometries: [ringGeometry, zigGeometry], material };
}

export function createMarkScene(canvas, host, { onReady } = {}) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = environment;

  const camera = new PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, 7);

  const key = new DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 4, 5);
  const rim = new DirectionalLight(0x86bcfb, 1.2);
  rim.position.set(-4, -2, -3);
  scene.add(key, rim, new AmbientLight(0xdcebff, 0.35));

  const { group, geometries, material } = buildMark();
  scene.add(group);

  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);

  const pointer = { x: 0, y: 0 };
  const tilt = { x: 0, y: 0 };
  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return;
    const rect = host.getBoundingClientRect();
    pointer.x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
    pointer.y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  let frame = 0;
  let visible = false;
  let startedAt = 0;
  let announced = false;

  const render = (now) => {
    frame = requestAnimationFrame(render);
    if (!startedAt) startedAt = now;
    const t = (now - startedAt) / 1000;
    const entrance = easeOutExpo(Math.min(1, t / 1.8));

    tilt.x += (pointer.x - tilt.x) * 0.05;
    tilt.y += (pointer.y - tilt.y) * 0.05;

    group.rotation.y = (1 - entrance) * -1.3 + Math.sin(t * 0.6) * 0.42 + tilt.x * 0.55;
    group.rotation.x = Math.sin(t * 0.45) * 0.1 + tilt.y * 0.35;
    group.position.y = Math.sin(t * 1.1) * 0.06;
    group.scale.setScalar(0.86 + entrance * 0.14);

    renderer.render(scene, camera);
    if (!announced) {
      announced = true;
      onReady?.();
    }
  };

  return {
    setVisible(next) {
      if (next === visible) return;
      visible = next;
      if (visible) frame = requestAnimationFrame(render);
      else cancelAnimationFrame(frame);
    },
    dispose() {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      geometries.forEach((geometry) => geometry.dispose());
      material.dispose();
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
