import React, { useEffect, useMemo, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

export default function GlobalParticleBackground() {
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    let mounted = true;

    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      if (mounted) setInitialized(true);
    });

    return () => {
      mounted = false;
    };
  }, []);

  const options = useMemo(
    () => ({
      fullScreen: {
        enable: false,
      },

      fpsLimit: 45,
      detectRetina: true,

      particles: {
        number: {
          value: 48,
          density: {
            enable: true,
            width: 1000,
            height: 800,
          },
        },

        color: {
          value: ['#8fe5d5', '#42dbc0', '#efbd86'],
        },

        shape: {
          type: 'circle',
        },

        opacity: {
          value: {
            min: 0.12,
            max: 0.42,
          },
          animation: {
            enable: true,
            speed: 0.6,
            minimumValue: 0.08,
            sync: false,
          },
        },

        size: {
          value: {
            min: 1,
            max: 2.8,
          },
        },

        links: {
          enable: true,
          distance: 145,
          color: '#8fe5d5',
          opacity: 0.13,
          width: 0.7,
          triangles: {
            enable: false,
          },
        },

        move: {
          enable: true,
          speed: 0.55,
          direction: 'none',
          random: true,
          straight: false,
          outModes: {
            default: 'out',
          },
        },
      },

      interactivity: {
        detectsOn: 'window',

        events: {
          onHover: {
            enable: true,
            mode: 'grab',
          },

          onClick: {
            enable: true,
            mode: 'push',
          },

          resize: {
            enable: true,
          },
        },

        modes: {
          grab: {
            distance: 150,
            links: {
              opacity: 0.32,
            },
          },

          push: {
            quantity: 4,
          },
        },
      },

      responsive: [
        {
          maxWidth: 768,
          options: {
            fpsLimit: 30,

            particles: {
              number: {
                value: 24,
              },

              links: {
                distance: 105,
                opacity: 0.09,
              },

              move: {
                speed: 0.35,
              },
            },

            interactivity: {
              events: {
                onHover: {
                  enable: false,
                },

                onClick: {
                  enable: true,
                  mode: 'push',
                },
              },
            },
          },
        },
      ],

      smooth: true,
    }),
    []
  );

  if (!initialized) return null;

  return (
    <div className="global-particle-background" aria-hidden="true">
      <Particles
        id="quantumx-global-particles"
        options={options}
      />
    </div>
  );
}