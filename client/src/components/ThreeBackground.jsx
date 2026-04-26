import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Particles
    const count = 220;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      [0.388, 0.400, 0.945],
      [0.545, 0.361, 0.965],
      [0.024, 0.714, 0.831],
      [0.655, 0.545, 0.984],
      [0.290, 0.686, 0.965],
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3]     = c[0];
      colors[i * 3 + 1] = c[1];
      colors[i * 3 + 2] = c[2];
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.07,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    // Connection lines
    const lineGroup = new THREE.Group();
    scene.add(lineGroup);
    const posArr = positions;
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = posArr[i*3]   - posArr[j*3];
        const dy = posArr[i*3+1] - posArr[j*3+1];
        const dz = posArr[i*3+2] - posArr[j*3+2];
        if (Math.sqrt(dx*dx + dy*dy + dz*dz) < 3.2) {
          const lGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(posArr[i*3], posArr[i*3+1], posArr[i*3+2]),
            new THREE.Vector3(posArr[j*3], posArr[j*3+1], posArr[j*3+2]),
          ]);
          const lMat = new THREE.LineBasicMaterial({
            color: 0x6366f1,
            transparent: true,
            opacity: 0.07,
            blending: THREE.AdditiveBlending,
          });
          lineGroup.add(new THREE.Line(lGeo, lMat));
        }
      }
    }

    // Floating wireframe orbs
    const orbColors = [0x6366f1, 0x8b5cf6, 0x06b6d4, 0xa78bfa, 0x4f46e5];
    const orbs = [];
    for (let i = 0; i < 6; i++) {
      const r = 0.4 + Math.random() * 0.6;
      const geo = new THREE.IcosahedronGeometry(r, 1);
      const mat = new THREE.MeshBasicMaterial({
        color: orbColors[i % orbColors.length],
        transparent: true,
        opacity: 0.06 + Math.random() * 0.06,
        wireframe: true,
      });
      const orb = new THREE.Mesh(geo, mat);
      orb.position.set(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 9,
        (Math.random() - 0.5) * 6 - 1,
      );
      orb.userData = {
        oy: orb.position.y,
        ox: orb.position.x,
        phase: Math.random() * Math.PI * 2,
        speed: 0.15 + Math.random() * 0.25,
      };
      scene.add(orb);
      orbs.push(orb);
    }

    // Mouse parallax
    const mouse = { x: 0, y: 0 };
    const onMouse = (e) => {
      mouse.x =  (e.clientX / window.innerWidth  - 0.5);
      mouse.y = -(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', onMouse);

    let animId;
    let t = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      t += 0.004;

      points.rotation.y += 0.0003;
      points.rotation.x += 0.00015;
      lineGroup.rotation.y = points.rotation.y;
      lineGroup.rotation.x = points.rotation.x;

      camera.position.x += (mouse.x * 1.8 - camera.position.x) * 0.035;
      camera.position.y += (mouse.y * 1.2 - camera.position.y) * 0.035;
      camera.lookAt(0, 0, 0);

      orbs.forEach((orb) => {
        const { oy, ox, phase, speed } = orb.userData;
        orb.position.y = oy + Math.sin(t * speed + phase) * 0.9;
        orb.position.x = ox + Math.cos(t * speed * 0.6 + phase) * 0.4;
        orb.rotation.x += 0.004;
        orb.rotation.y += 0.006;
      });

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    />
  );
}
