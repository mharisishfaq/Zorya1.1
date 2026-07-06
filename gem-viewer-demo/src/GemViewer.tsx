import { useMemo, useRef, useLayoutEffect } from 'react';
import * as THREE from 'three';
import { MeshTransmissionMaterial, Environment } from '@react-three/drei';
import gsap from 'gsap';

// Helper function to tessellate geometry (optimized for TypeScript and performance)
const tessellateGeometry = (baseGeometry: THREE.BufferGeometry, heightOffset = 0.03) => {
  const posAttribute = baseGeometry.attributes.position;
  
  let indices: ArrayLike<number>;
  if (baseGeometry.index) {
    indices = baseGeometry.index.array;
  } else {
    const count = posAttribute.count;
    const arr = new Uint32Array(count);
    for (let i = 0; i < count; i++) {
      arr[i] = i;
    }
    indices = arr;
  }

  const newVertices: number[] = [];
  const newIndices: number[] = [];
  let vertexIndex = 0;

  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i];
    const b = indices[i + 1];
    const c = indices[i + 2];

    const vA = new THREE.Vector3(posAttribute.getX(a), posAttribute.getY(a), posAttribute.getZ(a));
    const vB = new THREE.Vector3(posAttribute.getX(b), posAttribute.getY(b), posAttribute.getZ(b));
    const vC = new THREE.Vector3(posAttribute.getX(c), posAttribute.getY(c), posAttribute.getZ(c));

    const centroid = new THREE.Vector3().add(vA).add(vB).add(vC).divideScalar(3);
    const normal = new THREE.Vector3()
      .crossVectors(new THREE.Vector3().subVectors(vB, vA), new THREE.Vector3().subVectors(vC, vA))
      .normalize();

    centroid.add(normal.multiplyScalar(heightOffset));

    newVertices.push(
      vA.x, vA.y, vA.z,
      vB.x, vB.y, vB.z,
      vC.x, vC.y, vC.z,
      centroid.x, centroid.y, centroid.z
    );

    newIndices.push(
      vertexIndex, vertexIndex + 1, vertexIndex + 3,
      vertexIndex + 1, vertexIndex + 2, vertexIndex + 3,
      vertexIndex + 2, vertexIndex, vertexIndex + 3
    );

    vertexIndex += 4;
  }

  const highPolyGeom = new THREE.BufferGeometry();
  highPolyGeom.setAttribute('position', new THREE.Float32BufferAttribute(newVertices, 3));
  highPolyGeom.setIndex(newIndices);
  highPolyGeom.computeVertexNormals();

  // Clean up base geometry to avoid memory leaks
  baseGeometry.dispose();

  return highPolyGeom;
};

// Helper to create Round Brilliant Cut geometry (57-58 facets style)
const createBrilliantGeometry = (rGirdle = 1.0, rTable = 0.55, yTable = 0.35, yCulet = -0.7, segments = 16) => {
  const geom = new THREE.BufferGeometry();
  const vertices: number[] = [];
  const indices: number[] = [];

  // 0. Table center
  vertices.push(0, yTable, 0);

  // 1 to N: Table edge
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    vertices.push(Math.cos(angle) * rTable, yTable, Math.sin(angle) * rTable);
  }

  // N+1 to 2N: Girdle
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    vertices.push(Math.cos(angle) * rGirdle, 0, Math.sin(angle) * rGirdle);
  }

  // 2N+1: Culet
  vertices.push(0, yCulet, 0);

  const getTableIdx = (i: number) => 1 + (i % segments);
  const getGirdleIdx = (i: number) => 1 + segments + (i % segments);
  const culetIdx = 1 + segments * 2;

  for (let i = 0; i < segments; i++) {
    indices.push(0, getTableIdx(i), getTableIdx(i + 1));
    indices.push(getTableIdx(i), getGirdleIdx(i), getGirdleIdx(i + 1));
    indices.push(getTableIdx(i), getGirdleIdx(i + 1), getTableIdx(i + 1));
    indices.push(getGirdleIdx(i), culetIdx, getGirdleIdx(i + 1));
  }

  geom.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
};


// Helper to create Double-Sided Brilliant Cut geometry (two crowns and two tables)
const createDoubleBrilliantGeometry = (rGirdle = 1.0, rTable = 0.55, yTable = 0.35, segments = 16) => {
  const geom = new THREE.BufferGeometry();
  const vertices: number[] = [];
  const indices: number[] = [];

  // Top table center (idx: 0)
  vertices.push(0, yTable, 0);

  // Top table edge (idx: 1 to N)
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    vertices.push(Math.cos(angle) * rTable, yTable, Math.sin(angle) * rTable);
  }

  // Girdle (idx: N+1 to 2N)
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    vertices.push(Math.cos(angle) * rGirdle, 0, Math.sin(angle) * rGirdle);
  }

  // Bottom table edge (idx: 2N+1 to 3N)
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    vertices.push(Math.cos(angle) * rTable, -yTable, Math.sin(angle) * rTable);
  }

  // Bottom table center (idx: 3N+1)
  vertices.push(0, -yTable, 0);

  const getTableIdx = (i: number) => 1 + (i % segments);
  const getGirdleIdx = (i: number) => 1 + segments + (i % segments);
  const getBottomTableIdx = (i: number) => 1 + segments * 2 + (i % segments);
  const bottomCenterIdx = 1 + segments * 3;

  for (let i = 0; i < segments; i++) {
    // Top Table
    indices.push(0, getTableIdx(i + 1), getTableIdx(i));

    // Top Crown
    indices.push(getTableIdx(i), getGirdleIdx(i), getGirdleIdx(i + 1));
    indices.push(getTableIdx(i), getGirdleIdx(i + 1), getTableIdx(i + 1));

    // Bottom Crown
    indices.push(getBottomTableIdx(i), getGirdleIdx(i), getGirdleIdx(i + 1));
    indices.push(getBottomTableIdx(i), getGirdleIdx(i + 1), getBottomTableIdx(i + 1));

    // Bottom Table
    indices.push(bottomCenterIdx, getBottomTableIdx(i), getBottomTableIdx(i + 1));
  }

  geom.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
};

// Helper to create Double-Sided Oval Cut geometry
const createDoubleOvalGeometry = (rGirdleX = 1.2, rGirdleZ = 0.85, rTableX = 0.65, rTableZ = 0.45, yTable = 0.35, segments = 16) => {
  const geom = new THREE.BufferGeometry();
  const vertices: number[] = [];
  const indices: number[] = [];

  // Top table center
  vertices.push(0, yTable, 0);

  // Top table edge
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    vertices.push(Math.cos(angle) * rTableX, yTable, Math.sin(angle) * rTableZ);
  }

  // Girdle
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    vertices.push(Math.cos(angle) * rGirdleX, 0, Math.sin(angle) * rGirdleZ);
  }

  // Bottom table edge
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    vertices.push(Math.cos(angle) * rTableX, -yTable, Math.sin(angle) * rTableZ);
  }

  // Bottom table center
  vertices.push(0, -yTable, 0);

  const getTableIdx = (i: number) => 1 + (i % segments);
  const getGirdleIdx = (i: number) => 1 + segments + (i % segments);
  const getBottomTableIdx = (i: number) => 1 + segments * 2 + (i % segments);
  const bottomCenterIdx = 1 + segments * 3;

  for (let i = 0; i < segments; i++) {
    indices.push(0, getTableIdx(i + 1), getTableIdx(i));
    indices.push(getTableIdx(i), getGirdleIdx(i), getGirdleIdx(i + 1));
    indices.push(getTableIdx(i), getGirdleIdx(i + 1), getTableIdx(i + 1));
    indices.push(getBottomTableIdx(i), getGirdleIdx(i), getGirdleIdx(i + 1));
    indices.push(getBottomTableIdx(i), getGirdleIdx(i + 1), getBottomTableIdx(i + 1));
    indices.push(bottomCenterIdx, getBottomTableIdx(i), getBottomTableIdx(i + 1));
  }

  geom.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
};

// Helper to create Double-Sided Cushion Cut geometry
const createDoubleCushionGeometry = (rGirdleX = 1.0, rGirdleZ = 1.0, rTableX = 0.55, rTableZ = 0.55, yTable = 0.35, segments = 16) => {
  const geom = new THREE.BufferGeometry();
  const vertices: number[] = [];
  const indices: number[] = [];

  // Top table center
  vertices.push(0, yTable, 0);

  const superellipseFactor = 0.65;

  // Top table edge
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const x = Math.sign(cos) * Math.pow(Math.abs(cos), superellipseFactor) * rTableX;
    const z = Math.sign(sin) * Math.pow(Math.abs(sin), superellipseFactor) * rTableZ;
    vertices.push(x, yTable, z);
  }

  // Girdle
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const x = Math.sign(cos) * Math.pow(Math.abs(cos), superellipseFactor) * rGirdleX;
    const z = Math.sign(sin) * Math.pow(Math.abs(sin), superellipseFactor) * rGirdleZ;
    vertices.push(x, 0, z);
  }

  // Bottom table edge
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const x = Math.sign(cos) * Math.pow(Math.abs(cos), superellipseFactor) * rTableX;
    const z = Math.sign(sin) * Math.pow(Math.abs(sin), superellipseFactor) * rTableZ;
    vertices.push(x, -yTable, z);
  }

  // Bottom table center
  vertices.push(0, -yTable, 0);

  const getTableIdx = (i: number) => 1 + (i % segments);
  const getGirdleIdx = (i: number) => 1 + segments + (i % segments);
  const getBottomTableIdx = (i: number) => 1 + segments * 2 + (i % segments);
  const bottomCenterIdx = 1 + segments * 3;

  for (let i = 0; i < segments; i++) {
    indices.push(0, getTableIdx(i + 1), getTableIdx(i));
    indices.push(getTableIdx(i), getGirdleIdx(i), getGirdleIdx(i + 1));
    indices.push(getTableIdx(i), getGirdleIdx(i + 1), getTableIdx(i + 1));
    indices.push(getBottomTableIdx(i), getGirdleIdx(i), getGirdleIdx(i + 1));
    indices.push(getBottomTableIdx(i), getGirdleIdx(i + 1), getBottomTableIdx(i + 1));
    indices.push(bottomCenterIdx, getBottomTableIdx(i), getBottomTableIdx(i + 1));
  }

  geom.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
};

// Helper to create Double-Sided Emerald Cut geometry
const createDoubleEmeraldGeometry = (width = 0.9, depth = 1.3, yTable = 0.35, cornerRatio = 0.25) => {
  const geom = new THREE.BufferGeometry();
  const vertices: number[] = [];
  const indices: number[] = [];

  const wG = width / 2;
  const dG = depth / 2;
  const cG = wG * cornerRatio;

  const wT = wG * 0.6;
  const dT = dG * 0.6;
  const cT = wT * cornerRatio;

  // Top table center
  vertices.push(0, yTable, 0);

  // Top table edge
  const tablePoints = [
    [ wT - cT,  dT ],
    [ wT,       dT - cT ],
    [ wT,      -dT + cT ],
    [ wT - cT, -dT ],
    [-wT + cT, -dT ],
    [-wT,      -dT + cT ],
    [-wT,       dT - cT ],
    [-wT + cT,  dT ]
  ];
  for (const p of tablePoints) {
    vertices.push(p[0], yTable, p[1]);
  }

  // Girdle
  const girdlePoints = [
    [ wG - cG,  dG ],
    [ wG,       dG - cG ],
    [ wG,      -dG + cG ],
    [ wG - cG, -dG ],
    [-wG + cG, -dG ],
    [-wG,      -dG + cG ],
    [-wG,       dG - cG ],
    [-wG + cG,  dG ]
  ];
  for (const p of girdlePoints) {
    vertices.push(p[0], 0, p[1]);
  }

  // Bottom table edge
  for (const p of tablePoints) {
    vertices.push(p[0], -yTable, p[1]);
  }

  // Bottom table center
  vertices.push(0, -yTable, 0);

  const segments = 8;
  const getTableIdx = (i: number) => 1 + (i % segments);
  const getGirdleIdx = (i: number) => 1 + segments + (i % segments);
  const getBottomTableIdx = (i: number) => 1 + segments * 2 + (i % segments);
  const bottomCenterIdx = 1 + segments * 3;

  for (let i = 0; i < segments; i++) {
    // Top Table
    indices.push(0, getTableIdx(i + 1), getTableIdx(i));

    // Top Crown
    indices.push(getTableIdx(i), getGirdleIdx(i), getGirdleIdx(i + 1));
    indices.push(getTableIdx(i), getGirdleIdx(i + 1), getTableIdx(i + 1));

    // Bottom Crown
    indices.push(getBottomTableIdx(i), getGirdleIdx(i), getGirdleIdx(i + 1));
    indices.push(getBottomTableIdx(i), getGirdleIdx(i + 1), getBottomTableIdx(i + 1));

    // Bottom Table
    indices.push(bottomCenterIdx, getBottomTableIdx(i), getBottomTableIdx(i + 1));
  }

  geom.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
};

interface GemViewerProps {
  gemType?: string;
}

export default function GemViewer({ gemType = 'diamond' }: GemViewerProps) {
  // 1. Cache standard cabochon geometry
  const cabochonGeometry = useMemo(() => {
    const geometry = new THREE.SphereGeometry(1, 64, 64);
    geometry.scale(1.0, 1.4, 0.5);
    return geometry;
  }, []);

  // 2. Cache tessellated geometries to prevent performance bottlenecks
  const diamondGeometry = useMemo(() => {
    return tessellateGeometry(createBrilliantGeometry(1.0, 0.55, 0.35, -0.7, 16), 0.03);
  }, []);

  const rubyGeometry = useMemo(() => {
    return tessellateGeometry(createDoubleCushionGeometry(1.0, 1.0, 0.55, 0.55, 0.35, 16), 0.05);
  }, []);

  const garnetGeometry = useMemo(() => {
    return tessellateGeometry(createDoubleBrilliantGeometry(1.0, 0.55, 0.35, 16), 0.05);
  }, []);

  const aquamarineGeometry = useMemo(() => {
    return tessellateGeometry(createDoubleEmeraldGeometry(0.9, 1.3, 0.35, 0.25), 0.03);
  }, []);

  const peridotGeometry = useMemo(() => {
    return tessellateGeometry(createDoubleOvalGeometry(1.2, 0.85, 0.65, 0.45, 0.35, 16), 0.02);
  }, []);

  const sapphireGeometry = useMemo(() => {
    return tessellateGeometry(createDoubleOvalGeometry(1.2, 0.85, 0.65, 0.45, 0.35, 16), 0.04);
  }, []);

  const emeraldGeometry = useMemo(() => {
    return tessellateGeometry(createDoubleEmeraldGeometry(0.9, 1.3, 0.35, 0.25), 0.04);
  }, []);

  const topazGeometry = useMemo(() => {
    return tessellateGeometry(createDoubleOvalGeometry(1.2, 0.85, 0.65, 0.45, 0.35, 16), 0.04);
  }, []);

  const amethystGeometry = useMemo(() => {
    return tessellateGeometry(createDoubleBrilliantGeometry(1.0, 0.55, 0.35, 16), 0.04);
  }, []);

  // 3. Generate a beautiful procedural Lapis Lazuli texture
  const lapisTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Base deep blue color
      ctx.fillStyle = '#26619C';
      ctx.fillRect(0, 0, 512, 512);

      // Add gold pyrite flecks
      ctx.fillStyle = '#D4AF37';
      for (let i = 0; i < 150; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const r = Math.random() * 2 + 1;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Add white calcite veins/specks
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      for (let i = 0; i < 40; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const w = Math.random() * 15 + 5;
        const h = Math.random() * 4 + 1;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.random() * Math.PI);
        ctx.fillRect(-w / 2, -h / 2, w, h);
        ctx.restore();
      }
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    return texture;
  }, []);

  const renderGem = () => {
    switch (gemType) {
      case 'diamond':
        return (
          <mesh geometry={diamondGeometry}>
            <MeshTransmissionMaterial
              color="#B9F2FF"
              ior={2.417}
              transmission={1.0}
              roughness={0}
              chromaticAberration={0.15}
              clearcoat={1.0}
              flatShading={true}
            />
          </mesh>
        );

      case 'ruby':
        return (
          <mesh geometry={rubyGeometry}>
            <MeshTransmissionMaterial
              color="#E0115F"
              ior={1.762}
              transmission={0.9}
              thickness={1.5}
              roughness={0.05}
              attenuationColor="#FF8C00"
              attenuationDistance={0.4}
              emissive="#FF007F"
              emissiveIntensity={0.15}
              chromaticAberration={0.018}
              flatShading={true}
            />
          </mesh>
        );

      case 'emerald':
        return (
          <mesh geometry={emeraldGeometry}>
            <MeshTransmissionMaterial
              color="#50C878"
              ior={1.566}
              transmission={0.9}
              thickness={1.2}
              roughness={0.06}
              attenuationColor="#9ACD32"
              attenuationDistance={0.5}
              chromaticAberration={0.014}
              flatShading={true}
            />
          </mesh>
        );

      case 'lapis':
        return (
          <mesh geometry={cabochonGeometry}>
            <meshPhysicalMaterial
              map={lapisTexture}
              color="#26619C"
              roughness={0.2}
              clearcoat={1.0}
              metalness={0.2}
              flatShading={false}
            />
          </mesh>
        );

      case 'opal':
        return (
          <mesh geometry={cabochonGeometry}>
            <MeshTransmissionMaterial
              color="#A8C3BC"
              ior={1.41}
              transmission={0.8}
              roughness={0.1}
              iridescence={1.0}
              iridescenceIOR={1.45}
              iridescenceThicknessRange={[100, 400]}
              flatShading={false}
            />
          </mesh>
        );

      case 'garnet':
        return (
          <mesh geometry={garnetGeometry}>
            <MeshTransmissionMaterial
              color="#9B111E"
              ior={1.83}
              transmission={0.9}
              roughness={0.05}
              chromaticAberration={0.024}
              flatShading={true}
            />
          </mesh>
        );

      case 'aquamarine':
        return (
          <mesh geometry={aquamarineGeometry}>
            <MeshTransmissionMaterial
              color="#7FFFD4"
              ior={1.567}
              transmission={0.95}
              thickness={1.0}
              roughness={0.05}
              attenuationColor="#00BFFF"
              attenuationDistance={0.8}
              chromaticAberration={0.014}
              flatShading={true}
            />
          </mesh>
        );

      case 'moonstone':
        return (
          <mesh geometry={cabochonGeometry}>
            <meshPhysicalMaterial
              color="#F0EAD6"
              roughness={0.15}
              clearcoat={1.0}
              emissive="#00BFFF"
              emissiveIntensity={0.35}
              flatShading={false}
            />
          </mesh>
        );

      case 'peridot':
        return (
          <mesh geometry={peridotGeometry}>
            <MeshTransmissionMaterial
              color="#9DC183"
              ior={1.65}
              transmission={0.9}
              thickness={1.2}
              roughness={0.05}
              attenuationColor="#556B2F"
              attenuationDistance={0.5}
              chromaticAberration={0.03}
              flatShading={true}
            />
          </mesh>
        );

      case 'sapphire':
        return (
          <mesh geometry={sapphireGeometry}>
            <MeshTransmissionMaterial
              color="#0F52BA"
              ior={1.762}
              transmission={0.9}
              thickness={1.5}
              roughness={0.05}
              attenuationColor="#20B2AA"
              attenuationDistance={0.4}
              chromaticAberration={0.018}
              flatShading={true}
            />
          </mesh>
        );

      case 'turquoise':
        return (
          <mesh geometry={cabochonGeometry}>
            <meshStandardMaterial
              color="#40E0D0"
              roughness={0.3}
              metalness={0.0}
              flatShading={false}
            />
          </mesh>
        );

      case 'topaz':
        return (
          <mesh geometry={topazGeometry}>
            <MeshTransmissionMaterial
              color="#FFC87C"
              ior={1.606}
              transmission={0.95}
              thickness={1.2}
              roughness={0.05}
              attenuationColor="#FF8C00"
              attenuationDistance={0.6}
              chromaticAberration={0.014}
              flatShading={true}
            />
          </mesh>
        );

      case 'amethyst':
        return (
          <mesh geometry={amethystGeometry}>
            <MeshTransmissionMaterial
              color="#9966CC"
              ior={1.544}
              transmission={0.95}
              thickness={1.2}
              roughness={0.04}
              attenuationColor="#DA70D6"
              attenuationDistance={0.5}
              chromaticAberration={0.015}
              flatShading={true}
            />
          </mesh>
        );

      default:
        return null;
    }
  };

  const gemRef = useRef<THREE.Group>(null);
  
  useLayoutEffect(() => {
    if (!gemRef.current) return;
    
    let mm = gsap.matchMedia();

    // Desktop: Cursor/pointer tracking animations
    mm.add("(min-width: 768px)", () => {
      const handleMouseMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth) - 0.5;
        const y = (e.clientY / window.innerHeight) - 0.5;
        gsap.to(gemRef.current!.rotation, {
          y: x * 1.5,
          x: y * 0.8,
          duration: 1,
          ease: "power2.out"
        });
      };
      
      window.addEventListener('mousemove', handleMouseMove);
      
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
      };
    });

    // Mobile: Automatic continuous rotation animation (No Cursor)
    mm.add("(max-width: 767px)", () => {
      const rotationTween = gsap.to(gemRef.current!.rotation, {
        y: "+=6.28319",
        duration: 15,
        repeat: -1,
        ease: "none"
      });

      return () => {
        rotationTween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <group>
      {/* 3-Point Dramatic Lighting */}
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2.0} color="#fdf4dc" />
      <pointLight position={[-10, -10, -10]} intensity={1.0} color="#b3c6ff" />
      <Environment preset="city" />

      <group ref={gemRef}>
        {renderGem()}
      </group>
    </group>
  );
}
