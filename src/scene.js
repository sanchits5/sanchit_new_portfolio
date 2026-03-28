import * as THREE from 'three';

export function initScene() {
  const canvas = document.querySelector('#bg-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 15;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Groups
  const shapesGroup = new THREE.Group();
  scene.add(shapesGroup);

  const nebulaGroup = new THREE.Group();
  scene.add(nebulaGroup);

  // Abstract Shapes
  const shapes = [];
  const geometries = [
    new THREE.IcosahedronGeometry(1, 0),
    new THREE.OctahedronGeometry(1, 0),
    new THREE.TorusGeometry(0.8, 0.2, 16, 100),
    new THREE.TetrahedronGeometry(1, 0)
  ];

  for (let i = 0; i < 15; i++) {
    const geometry = geometries[Math.floor(Math.random() * geometries.length)];
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(Math.random(), 0.7, 0.5),
      wireframe: Math.random() > 0.5,
      transparent: true,
      opacity: 0.6,
      metalness: 0.8,
      roughness: 0.2
    });

    const mesh = new THREE.Mesh(geometry, material);
    
    // Random positions
    mesh.position.set(
      (Math.random() - 0.5) * 30,
      (Math.random() - 0.5) * 30,
      (Math.random() - 0.5) * 20
    );

    // Random rotation
    mesh.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    );

    // Random scale
    const s = Math.random() * 1.5 + 0.5;
    mesh.scale.set(s, s, s);

    mesh.userData = {
      rotationSpeed: {
        x: (Math.random() - 0.5) * 0.01,
        y: (Math.random() - 0.5) * 0.01,
        z: (Math.random() - 0.5) * 0.01
      },
      floatSpeed: Math.random() * 0.001,
      floatOffset: Math.random() * Math.PI * 2
    };

    shapes.push(mesh);
    shapesGroup.add(mesh);
  }

  // Nebula / Particle System
  const particleCount = 5000;
  const particleGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const colorOptions = [
    new THREE.Color(0x3b82f6), // Blue
    new THREE.Color(0x8b5cf6), // Purple
    new THREE.Color(0xec4899), // Pink
    new THREE.Color(0x06b6d4)  // Cyan
  ];

  for (let i = 0; i < particleCount; i++) {
    // Spherical distribution for nebula feel
    const r = Math.random() * 40 + 10;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    const color = colorOptions[Math.floor(Math.random() * colorOptions.length)];
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleMaterial = new THREE.PointsMaterial({
    size: 0.15,
    vertexColors: true,
    transparent: true,
    opacity: 0.4,
    blending: THREE.AdditiveBlending
  });

  const particles = new THREE.Points(particleGeometry, particleMaterial);
  nebulaGroup.add(particles);

  // Background Stars (Static)
  const starGeometry = new THREE.BufferGeometry();
  const starCount = 10000;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount * 3; i++) {
    starPositions[i] = (Math.random() - 0.5) * 800;
  }
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, transparent: true, opacity: 0.3 });
  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);

  // Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const mainLight = new THREE.PointLight(0xffffff, 2);
  mainLight.position.set(10, 10, 10);
  scene.add(mainLight);

  const accentLight = new THREE.PointLight(0x3b82f6, 3);
  accentLight.position.set(-15, -15, -10);
  scene.add(accentLight);

  // Mouse Parallax
  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5);
    mouseY = (e.clientY / window.innerHeight - 0.5);
  });

  // Handle Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Animation Loop
  function animate(time) {
    const t = time * 0.001;
    const scrollProgress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);

    // Rotate Nebula
    nebulaGroup.rotation.y = t * 0.02;
    nebulaGroup.rotation.z = t * 0.01;

    // Animate Shapes
    shapes.forEach((shape, i) => {
      shape.rotation.x += shape.userData.rotationSpeed.x;
      shape.rotation.y += shape.userData.rotationSpeed.y;
      shape.rotation.z += shape.userData.rotationSpeed.z;

      // Floating movement
      shape.position.y += Math.sin(t + shape.userData.floatOffset) * 0.005;
      
      // React to scroll
      shape.position.z = THREE.MathUtils.lerp(shape.position.z, (Math.random() - 0.5) * 20 + (scrollProgress * 50), 0.01);
    });

    // Parallax effect
    shapesGroup.position.x = THREE.MathUtils.lerp(shapesGroup.position.x, mouseX * 5, 0.05);
    shapesGroup.position.y = THREE.MathUtils.lerp(shapesGroup.position.y, -mouseY * 5, 0.05);

    nebulaGroup.position.x = THREE.MathUtils.lerp(nebulaGroup.position.x, mouseX * 2, 0.05);
    nebulaGroup.position.y = THREE.MathUtils.lerp(nebulaGroup.position.y, -mouseY * 2, 0.05);

    // Camera movement on scroll
    camera.position.z = 15 + scrollProgress * 20;
    camera.rotation.y = mouseX * 0.1;
    camera.rotation.x = -mouseY * 0.1;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}
