import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment, useGLTF } from '@react-three/drei'
import { Suspense, useRef } from 'react'
import './Car3DViewer.css'

function CarModel({ modelPath, autoRotate = true, rotationSpeed = 0.5, scale = 1, position = [0, 0, 0] }) {
  const groupRef = useRef()
  
  useFrame((state, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * rotationSpeed
    }
  })

  // Nếu có modelPath, load model từ file
  if (modelPath) {
    const { scene } = useGLTF(modelPath)
    
    // Clone scene để tránh lỗi khi sử dụng nhiều lần
    const clonedScene = scene.clone()
    
    // Áp dụng scale và position
    clonedScene.scale.set(scale, scale, scale)
    clonedScene.position.set(...position)
    
    // Đảm bảo tất cả mesh có shadow
    clonedScene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })
    
    // Wrap trong group để có thể quay
    return (
      <group ref={groupRef}>
        <primitive object={clonedScene} />
      </group>
    )
  }

  // Demo với hình hộp có texture giống xe (fallback)
  return (
    <group ref={groupRef} position={position} scale={scale}>
      <mesh castShadow receiveShadow>
      <boxGeometry args={[4, 1.5, 2]} />
      <meshStandardMaterial color="#ffffff" metalness={0.8} roughness={0.2} />
    </mesh>
    </group>
  )
}

const Car3DViewer = ({ 
  modelPath, 
  sketchfabUrl,
  autoRotate = true, 
  rotationSpeed = 0.5, 
  enableControls = true,
  scale = 1,
  position = [0, 0, 0],
  cameraPosition = [0, 2, 8],
  fov = 50
}) => {
  // Nếu có sketchfabUrl, hiển thị Sketchfab embed
  if (sketchfabUrl) {
    return (
      <div className="car-3d-viewer sketchfab-embed-wrapper">
        <iframe
          title="3D Model"
          frameBorder="0"
          allowFullScreen
          mozAllowFullScreen="true"
          webkitAllowFullScreen="true"
          allow="autoplay; fullscreen; xr-spatial-tracking"
          xr-spatial-tracking
          execution-while-out-of-viewport
          execution-while-not-rendered
          web-share
          src={sketchfabUrl}
        ></iframe>
      </div>
    )
  }

  // Nếu không có sketchfabUrl, sử dụng Canvas với GLB model
  return (
    <div className="car-3d-viewer">
      <Suspense fallback={<div className="loading-3d">Đang tải mô hình 3D...</div>}>
        <Canvas>
          <PerspectiveCamera makeDefault position={cameraPosition} fov={fov} />
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1.2} />
          <directionalLight position={[-10, 5, -5]} intensity={0.5} />
          <pointLight position={[0, 5, 0]} intensity={0.3} />
          <Environment preset="sunset" />
          
          <CarModel 
            modelPath={modelPath} 
            autoRotate={autoRotate} 
            rotationSpeed={rotationSpeed}
            scale={scale}
            position={position}
          />
          
          {enableControls && (
            <OrbitControls
              enablePan={false}
              enableRotate={true}
              enableZoom={true}
              minDistance={5}
              maxDistance={18}
              minPolarAngle={0}
              maxPolarAngle={Math.PI}
              target={[0, 0, 0]}
              autoRotate={false}
            />
          )}
        </Canvas>
      </Suspense>
    </div>
  )
}

export default Car3DViewer
