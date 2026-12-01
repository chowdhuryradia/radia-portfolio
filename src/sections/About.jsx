
import { useRef } from "react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { AnimatedTextLines } from "../components/AnimatedTextLines";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "./About.css";

const About = () => {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);

  const text = `Passionate about clean architecture
I build scalable, high-performance solutions
from prototype to production`;

  const aboutText = `Obsessed with building fast, intuitive apps—from pixel-perfect React UIs to bulletproof serverless backends. Every line of code is a promise: quality that users feel.
When I’m not shipping:
⚡️ Open-sourcing my latest experiment (or hacking on yours)
🎥 Teaching devs on Twitch/YouTube—because rising tides lift all ships
🧗 Rock climbing (problem-solving with real stakes)
🎸 Strumming chords while CI pipelines pass (multitasking at its finest)`;

  useGSAP(() => {
    gsap.to(sectionRef.current, {
      /*shrink animation*/
      scale: 0.95,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "bottom 80%",
        end: "bottom 20%",
        scrub: true,
        markers: false,
      },
      ease: "power1.inOut",
    });

    gsap.set(imgRef.current, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)",
    });

    gsap.to(imgRef.current, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      duration: 2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: imgRef.current,
      },
    });
  }, { scope: sectionRef });

  return (
    <section id="about" ref={sectionRef} className="about-section">
      <AnimatedHeaderSection
        subTitle="Code with purpose, Built to scale"
        title="About"
        text={text}
        textColor="text-white"
        withScrollTrigger={true}
      />

      <div className="about-content">
        <img
          ref={imgRef}
          src="images/woman.jpg"
          alt="About me"
          className="about-image"
        />

        <div className="about-description">
          <AnimatedTextLines
            text={aboutText}
            className="about-text-lines"
          />
        </div>
      </div>
    </section>
  );
};

export default About;