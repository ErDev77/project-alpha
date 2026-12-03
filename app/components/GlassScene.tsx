'use client'

import { useMemo, useRef, type ReactNode, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
	Environment,
	Lightformer,
	MeshTransmissionMaterial,
} from '@react-three/drei'
import * as THREE from 'three'

export type PointerState = { x: number; y: number; active: boolean }

// Цвета «тёмного» и «светлого» стекла. Рядом с курсором стекло светлеет.
const DARK = new THREE.Color('#0c0c0e')
const LIGHT = new THREE.Color('#c4c5cc') // серебристое стекло: не белое пятно, а блик с глубиной

type ObjectProps = {
	/** позиция центра в долях ширины/высоты сцены: от -0.5 до 0.5 */
	anchor: [number, number]
	/** размер относительно ширины сцены */
	size: number
	/** скорость вращения вокруг осей X и Y */
	spin: [number, number]
	pointer: RefObject<PointerState>
	reduceMotion: boolean
	children: ReactNode
}

function GlassObject({
	anchor,
	size,
	spin,
	pointer,
	reduceMotion,
	children,
}: ObjectProps) {
	const group = useRef<THREE.Group>(null)
	const mesh = useRef<THREE.Mesh>(null)
	const hover = useRef(0)
	const intro = useRef(0)
	const ndc = useMemo(() => new THREE.Vector3(), [])

	useFrame((state, delta) => {
		const g = group.current
		const m = mesh.current
		if (!g || !m) return
		const mat = m.material as THREE.MeshPhysicalMaterial

		const { viewport, camera, gl } = state

		// Позиция и размер зависят от размера сцены (адаптив)
		g.position.set(anchor[0] * viewport.width, anchor[1] * viewport.height, 0)
		intro.current = Math.min(1, intro.current + delta / 1.2)
		const eased = 1 - Math.pow(1 - intro.current, 3)
		g.scale.setScalar(size * viewport.width * 0.1 * (0.55 + 0.45 * eased))

		// Курсор относительно сцены, в диапазоне -1..1
		const p = pointer.current
		const rect = gl.domElement.getBoundingClientRect()
		const px = p.active ? ((p.x - rect.left) / rect.width) * 2 - 1 : 0
		const py = p.active ? -(((p.y - rect.top) / rect.height) * 2 - 1) : 0

		// Насколько курсор близко к объекту
		ndc.copy(g.position).project(camera)
		const aspect = rect.width / rect.height
		const dist = Math.hypot((px - ndc.x) * aspect, py - ndc.y)
		const target = p.active
			? 1 - THREE.MathUtils.smoothstep(dist, 0.12, 0.6)
			: 0
		hover.current = THREE.MathUtils.damp(hover.current, target, 4, delta)

		// Тёмное стекло → светлое матовое рядом с курсором
		mat.color.lerpColors(DARK, LIGHT, hover.current)
		mat.roughness = 0.03 + 0.1 * hover.current

		// Лёгкий наклон к курсору + медленное вращение
		g.rotation.x = THREE.MathUtils.damp(
			g.rotation.x,
			p.active ? -py * 0.4 : 0,
			3,
			delta,
		)
		g.rotation.y = THREE.MathUtils.damp(
			g.rotation.y,
			p.active ? px * 0.5 : 0,
			3,
			delta,
		)
		if (!reduceMotion) {
			m.rotation.x += delta * spin[0]
			m.rotation.y += delta * spin[1]
		}
	})

	return (
		<group ref={group}>
			<mesh ref={mesh}>
				{children}
				<MeshTransmissionMaterial
					color='#0c0c0e'
					transmission={1}
					thickness={0.9}
					roughness={0.03}
					ior={1.3}
					chromaticAberration={0.08}
					anisotropicBlur={0.15}
					distortion={0.3}
					distortionScale={0.4}
					temporalDistortion={0.12}
					samples={6}
					resolution={512}
				/>
			</mesh>
		</group>
	)
}

function Scene({ pointer }: { pointer: RefObject<PointerState> }) {
	const width = useThree(s => s.size.width)
	const mobile = width < 768
	const reduceMotion = useMemo(
		() => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
		[],
	)
	// На средних экранах объекты меньше, чтобы не залезать на текст
	const k = width < 1200 ? 0.8 : 1
	const common = { pointer, reduceMotion }

	return (
		<>
			<color attach='background' args={['#ffffff']} />
			<ambientLight intensity={0.5} />

			{/* Студийный свет: белые «софтбоксы» дают на стекле длинные блики */}
			<Environment resolution={256}>
				<Lightformer
					form='rect'
					intensity={6}
					position={[0, 5, -6]}
					scale={[14, 4, 1]}
				/>
				<Lightformer
					form='rect'
					intensity={4}
					position={[-7, 1, 2]}
					rotation-y={Math.PI / 2}
					scale={[8, 6, 1]}
				/>
				<Lightformer
					form='rect'
					intensity={4}
					position={[7, 0, 2]}
					rotation-y={-Math.PI / 2}
					scale={[8, 6, 1]}
				/>
				<Lightformer
					form='ring'
					intensity={2}
					position={[0, -3, 4]}
					scale={6}
				/>
			</Environment>

			{/* Узел-«жидкая лента» слева */}
			<GlassObject
				{...common}
				anchor={mobile ? [-0.36, 0.36] : [-0.37, 0.3]}
				size={mobile ? 1.3 : k}
				spin={[0.12, 0.2]}
			>
				<torusKnotGeometry args={[1, 0.34, 256, 48, 2, 3]} />
			</GlassObject>

			{!mobile && (
				<>
					{/* Большая линза-шар справа */}
					<GlassObject
						{...common}
						anchor={[0.37, 0.12]}
						size={1.1 * k}
						spin={[0.05, 0.1]}
					>
						<sphereGeometry args={[1.25, 96, 96]} />
					</GlassObject>
					{/* Маленький шар рядом */}
					<GlassObject
						{...common}
						anchor={[0.27, -0.1]}
						size={0.5 * k}
						spin={[0.1, 0.15]}
					>
						<sphereGeometry args={[1.25, 64, 64]} />
					</GlassObject>
				</>
			)}
		</>
	)
}

export default function GlassScene({
	pointer,
	visible,
}: {
	pointer: RefObject<PointerState>
	visible: boolean
}) {
	return (
		<Canvas
			camera={{ position: [0, 0, 8], fov: 35 }}
			dpr={[1, 1.75]}
			frameloop={visible ? 'always' : 'never'}
			gl={{ antialias: true }}
		>
			<Scene pointer={pointer} />
		</Canvas>
	)
}
