import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei/core/Environment";
import { Lightformer } from "@react-three/drei/core/Lightformer";
import {
  Box3,
  DataTexture,
  LinearMipmapLinearFilter,
  RedFormat,
  RepeatWrapping,
  Vector3,
  type Group,
  OrthographicCamera,
  WebGLRenderer,
} from "three";
import {
  ANGULAR_SPEED,
  PRESENTATION_TILT,
  createRibbonGeometry,
} from "./ribbonGeometry";

export type RibbonSceneProps = {
  running: boolean;
  onReady: () => void;
  onError: (error?: unknown) => void;
};

function createPaperGrain() {
  const size = 128;
  const data = new Uint8Array(size * size);
  let seed = 5749;
  for (let i = 0; i < data.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    data[i] = 105 + (seed % 46);
  }
  const texture = new DataTexture(data, size, size, RedFormat);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(48, 8);
  texture.generateMipmaps = true;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function WovenRibbon({ running, onReady, onError }: RibbonSceneProps) {
  const turntable = useRef<Group>(null);
  const ready = useRef(false);
  const skipFirstFrame = useRef(true);
  const { camera, size, gl, scene, invalidate } = useThree();
  const geometry = useMemo(() => createRibbonGeometry(), []);
  const grain = useMemo(createPaperGrain, []);

  useLayoutEffect(() => {
    const orthographic = camera as OrthographicCamera;
    orthographic.zoom = Math.min(size.width, size.height) / 5.5;
    orthographic.updateProjectionMatrix();
    invalidate();
  }, [camera, size.width, size.height, invalidate]);

  useLayoutEffect(() => {
    // A demand-rendered canvas can have a long idle delta. Discard only its first
    // resumed frame, then integrate every normal frame at exactly 2π / 25 rad/s.
    skipFirstFrame.current = true;
    invalidate();
  }, [running, invalidate]);

  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event: Event) => {
      event.preventDefault();
      onError(new Error("WebGL context lost"));
    };
    canvas.addEventListener("webglcontextlost", lost);
    const originalRender = gl.render.bind(gl);
    let renders = 0;
    // Catch failures outside React's render phase as well as context loss.
    gl.render = (...args: Parameters<WebGLRenderer["render"]>) => {
      try {
        originalRender(...args);
        if (args[0] === scene) renders++;
      } catch (error) {
        onError(error);
      }
    };
    // Read-only, on-request diagnostics of the real Three objects. No DOM/state
    // updates per frame; used by the browser checks and useful for GPU inspection.
    Object.defineProperty(canvas, "ribbonDiagnostics", {
      configurable: true,
      value: Object.freeze({
        snapshot: () => {
          const group = turntable.current;
          if (!group) return null;
          group.updateWorldMatrix(true, true);
          const box = new Box3().setFromObject(group, true);
          const projected = [];
          for (const x of [box.min.x, box.max.x])
            for (const y of [box.min.y, box.max.y])
              for (const z of [box.min.z, box.max.z])
                projected.push(new Vector3(x, y, z).project(camera));
          return {
            angle: group.rotation.y,
            position: group.position.toArray(),
            matrixWorld: group.matrixWorld.toArray(),
            cameraZoom: (camera as OrthographicCamera).zoom,
            cameraPosition: camera.position.toArray(),
            cameraQuaternion: camera.quaternion.toArray(),
            renders,
            triangles: gl.info.render.triangles,
            pixelRatio: gl.getPixelRatio(),
            bounds: {
              left: Math.min(...projected.map((p) => p.x)),
              right: Math.max(...projected.map((p) => p.x)),
              bottom: Math.min(...projected.map((p) => p.y)),
              top: Math.max(...projected.map((p) => p.y)),
            },
          };
        },
      }),
    });
    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      delete (canvas as HTMLCanvasElement & { ribbonDiagnostics?: unknown })
        .ribbonDiagnostics;
      gl.render = originalRender;
    };
  }, [gl, scene, camera, onError]);

  useEffect(
    () => () => {
      geometry.dispose();
      grain.dispose();
    },
    [geometry, grain],
  );

  useFrame((_, delta) => {
    if (!running || !turntable.current) return;
    if (skipFirstFrame.current) {
      skipFirstFrame.current = false;
      return;
    }
    turntable.current.rotation.y += ANGULAR_SPEED * delta;
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <hemisphereLight args={["#fff7eb", "#484039", 1.1]} />
      <directionalLight
        position={[-4, 6, 6]}
        intensity={2.3}
        castShadow
        shadow-mapSize={[512, 512]}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0005}
        shadow-normalBias={0.03}
      />
      <directionalLight position={[4, 1, -3]} intensity={1.2} color="#fff1df" />
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2}
          position={[-5, 5, 5]}
          scale={[5, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1}
          position={[5, 2, -4]}
          scale={[4, 6, 1]}
          rotation={[0, Math.PI / 2, 0]}
        />
      </Environment>
      <group name="ribbon-turntable" ref={turntable}>
        <group rotation={PRESENTATION_TILT}>
          <mesh
            name="woven-ribbon"
            geometry={geometry}
            castShadow
            receiveShadow
            onAfterRender={() => {
              if (!ready.current) {
                ready.current = true;
                queueMicrotask(onReady);
              }
            }}
          >
            <meshStandardMaterial
              attach="material-0"
              color="#FF5B35"
              roughness={0.73}
              metalness={0}
              bumpMap={grain}
              bumpScale={0.009}
            />
            <meshStandardMaterial
              attach="material-1"
              color="#F4F1EB"
              roughness={0.78}
              metalness={0}
              bumpMap={grain}
              bumpScale={0.009}
            />
            <meshStandardMaterial
              attach="material-2"
              color="#D6C2AE"
              roughness={0.8}
              metalness={0}
            />
          </mesh>
        </group>
      </group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -2.42, 0]}
        receiveShadow
      >
        <planeGeometry args={[20, 20]} />
        <shadowMaterial transparent opacity={0.2} />
      </mesh>
    </>
  );
}

export default function RibbonScene(props: RibbonSceneProps) {
  const camera = useMemo(() => {
    const value = new OrthographicCamera(-1, 1, 1, -1, 0.1, 40);
    value.position.set(0, 0, 10);
    return value;
  }, []);
  const createRenderer = useMemo(
    () => (canvas: HTMLCanvasElement | OffscreenCanvas) => {
      const renderer = new WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
      renderer.setClearColor("#151515", 0);
      renderer.debug.onShaderError = () =>
        props.onError(new Error("WebGL shader compilation failed"));
      return renderer;
    },
    [props.onError],
  );
  return (
    <Canvas
      orthographic
      camera={camera}
      dpr={[1, 1.5]}
      shadows
      frameloop={props.running ? "always" : "demand"}
      gl={createRenderer}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <WovenRibbon {...props} />
    </Canvas>
  );
}
