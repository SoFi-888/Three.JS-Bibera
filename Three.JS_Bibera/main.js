const scene = new THREE.Scene();
scene.background = new THREE.Color(0xadd8e6);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.localClippingEnabled = true;
document.body.appendChild(renderer.domElement);

// Lighting
const light = new THREE.DirectionalLight(0xffffff, 1.2);
light.position.set(5, 5, 5);
scene.add(light);

const ambient = new THREE.AmbientLight(0x404040, 0.8);
scene.add(ambient);

function createDonut(radius, tube, radialSeg, tubularSeg) {
  const group = new THREE.Group();

  const baseGeo = new THREE.TorusGeometry(radius, tube, radialSeg, tubularSeg);
  const baseMat = new THREE.MeshPhongMaterial({ color: 0xdeb887 });
  const base = new THREE.Mesh(baseGeo, baseMat);
  group.add(base);

  const icingGeo = new THREE.TorusGeometry(radius, tube * 0.9, radialSeg, tubularSeg);
  const icingMat = new THREE.MeshPhongMaterial({
    color: 0xff69b4,
    shininess: 80,
    side: THREE.DoubleSide
  });
  const icing = new THREE.Mesh(icingGeo, icingMat);
  icing.position.z = 0.15;
  group.add(icing);

  const sprinkleColors = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff69b4, 0xffffff];
  const sprGeo = new THREE.BoxGeometry(0.05, 0.2, 0.05);

  for (let i = 0; i < 120; i++) {
    const u = Math.random() * Math.PI * 2;
    const v = Math.random() * Math.PI * 2;

    const x = (radius + tube * Math.cos(v)) * Math.cos(u);
    const y = (radius + tube * Math.cos(v)) * Math.sin(u);
    const z = tube * Math.sin(v);

    if (z < 0) continue;

    const sprMat = new THREE.MeshPhongMaterial({
      color: sprinkleColors[Math.floor(Math.random() * sprinkleColors.length)]
    });
    const spr = new THREE.Mesh(sprGeo, sprMat);
    spr.position.set(x, y, z + 0.05);
    spr.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    );
    group.add(spr);
  }
  return group;
}

function createIceCream() {
  const group = new THREE.Group();

  // Cone
  const cone = new THREE.Mesh(
    new THREE.ConeGeometry(1, 3, 32),
    new THREE.MeshPhongMaterial({ color: 0xcd853f })
  );
  cone.rotation.x = Math.PI;
  cone.position.y = -1.5;
  group.add(cone);

  // Scoop
  const scoop = new THREE.Mesh(
    new THREE.SphereGeometry(1.2, 32, 32),
    new THREE.MeshPhongMaterial({ color: 0xfff8dc })
  );
  scoop.position.y = 0.8;
  group.add(scoop);

  return group;
}
// Peppermint candy
function createPeppermint() {
  const group = new THREE.Group();
  const radius = 2;
  const thickness = 0.5;
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, thickness, 64),
    new THREE.MeshPhongMaterial({ color: 0xffffff })
  );
  group.add(base);

  const stripeCount = 12;

  for (let i = 0; i < stripeCount; i++) {
    const angle = (i / stripeCount) * Math.PI * 2;
    const stripeGeo = new THREE.CylinderGeometry(
      radius,
      radius,
      thickness + 0.01,
      6,
      1,
      true,
      angle,
      Math.PI / stripeCount
    );
    const stripeMat = new THREE.MeshPhongMaterial({
      color: 0xff0000,
      side: THREE.DoubleSide
    });
    const stripe = new THREE.Mesh(stripeGeo, stripeMat);
    group.add(stripe);
  }

  for (let i = 0; i < stripeCount; i++) {
    const angle = (i / stripeCount) * Math.PI * 2;
    const wedgeGeo = new THREE.CircleGeometry(radius, 32, angle, Math.PI / stripeCount);
    const wedgeMat = new THREE.MeshPhongMaterial({
      color: i % 2 === 0 ? 0xff0000 : 0xffffff,
      side: THREE.DoubleSide
    });

    const topWedge = new THREE.Mesh(wedgeGeo, wedgeMat);
    topWedge.rotation.x = -Math.PI / 2;
    topWedge.position.y = thickness / 2 + 0.01;
    group.add(topWedge);

    const bottomWedge = new THREE.Mesh(wedgeGeo, wedgeMat);
    bottomWedge.rotation.x = Math.PI / 2;
    bottomWedge.position.y = -thickness / 2 - 0.01;
    group.add(bottomWedge);
  }

  return group;
}
// Plate
function createPlate() {
  const geometry = new THREE.CylinderGeometry(8, 8, 0.5, 64);
  const material = new THREE.MeshPhongMaterial({ color: 0xf5f5f5 });
  return new THREE.Mesh(geometry, material);
}

const donut = createDonut(1.5, 0.5, 32, 100);
donut.position.set(0, 2, 0);

const iceCream = createIceCream();
iceCream.position.set(-5, 2, 0);

const peppermint = createPeppermint();
peppermint.position.set(5, 2, 0);

const plate = createPlate();
plate.position.y = -1.5;

scene.add(plate, donut, iceCream, peppermint);

camera.position.z = 15;

// Rotation speed
const objects = [donut, iceCream, peppermint];
const rotations = objects.map(() => ({
  x: (Math.random() - 0.5) * 0.04,
  y: (Math.random() - 0.5) * 0.04,
  z: (Math.random() - 0.5) * 0.04
}));

// Animation
function animate() {
  requestAnimationFrame(animate);

  objects.forEach((obj, i) => {
    obj.rotation.x += rotations[i].x;
    obj.rotation.y += rotations[i].y;
    obj.rotation.z += rotations[i].z;
  });

  renderer.render(scene, camera);
}
animate();
