import { useEffect } from "react";
import Particles from "@tsparticles/react";
import { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

let initialized = false;

export function ParticleField() {
  useEffect(() => {
    if (!initialized) {
      void initParticlesEngine(async (engine) => {
        await loadSlim(engine);
      });
      initialized = true;
    }
  }, []);

  return (
    <Particles
      className="pointer-events-none absolute inset-0 -z-10"
      options={{
        fullScreen: false,
        particles: {
          color: {
            value: ["#56d5ff", "#ff845d", "#b6ff8a"]
          },
          move: {
            direction: "none",
            enable: true,
            speed: 0.5
          },
          number: {
            value: 60
          },
          opacity: {
            value: 0.4
          },
          size: {
            value: { min: 1, max: 3 }
          },
          links: {
            enable: true,
            distance: 150,
            opacity: 0.12,
            color: "#56d5ff"
          }
        },
        detectRetina: true
      }}
    />
  );
}
