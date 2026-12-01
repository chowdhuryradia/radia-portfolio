
import { Canvas } from "@react-three/fiber";
import { Planet } from "../components/Planet";
import {
  Environment,
  Float,
  Lightformer,
} from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import "./Hero.css";

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });

  const text =
    "I HELP BRANDS AND BUSINESSES BRING THEIR IDEAS TO LIFE THROUGH MODERN, INTERACTIVE WEB EXPERIENCES";

  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <AnimatedHeaderSection
          subTitle="404 No Bugs Found"
          title="RADIA  CHOWDHURY"
          text={text}
          textColor="text-black"
        />
      </div>

      <figure className="hero-canvas">
        <Canvas
          shadows
          camera={{
            position: [0, 0, -10],
            fov: 17.5,
            near: 1,
            far: 20,
          }}
        >
          <ambientLight intensity={0.5} />

          <Float speed={0.5}>
            <Planet scale={isMobile ? 0.7 : 1} />
          </Float>

          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 4, 1]}>
              <Lightformer
                form="circle"
                intensity={2}
                position={[0, 5, -9]}
                scale={10}
              />

              <Lightformer
                form="circle"
                intensity={2}
                position={[0, 3, 1]}
                scale={10}
              />

              <Lightformer
                form="circle"
                intensity={2}
                position={[-5, -1, -1]}
                scale={10}
              />

              <Lightformer
                form="circle"
                intensity={2}
                position={[10, 1, 0]}
                scale={16}
              />
            </group>
          </Environment>
        </Canvas>
      </figure>
    </section>
  );
};

export default Hero;