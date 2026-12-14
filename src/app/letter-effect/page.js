"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import styles from "./letter-effect.module.css";

const MAX_EFFECT = 160;

function LetterCanvas({ strength }) {
  const mountRef = useRef(null);
  const strengthRef = useRef(strength / 100);

  useEffect(() => {
    strengthRef.current = strength / 100;
  }, [strength]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0xf2eee6, 1);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const pointer = new THREE.Vector2(0.5, 0.5);
    const pointerTarget = new THREE.Vector2(0.5, 0.5);

    const typeCanvas = document.createElement("canvas");
    typeCanvas.width = 1600;
    typeCanvas.height = 1600;
    const context = typeCanvas.getContext("2d");
    context.fillStyle = "#f2eee6";
    context.fillRect(0, 0, typeCanvas.width, typeCanvas.height);
    context.fillStyle = "#171714";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "900 1320px Arial Black, Arial, sans-serif";
    context.fillText("A", 800, 855);

    const texture = new THREE.CanvasTexture(typeCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: texture },
        uStrength: { value: strengthRef.current },
        uPointer: { value: pointer },
        uTime: { value: 0 },
        uAspect: { value: 1 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        uniform sampler2D uTexture;
        uniform float uStrength;
        uniform vec2 uPointer;
        uniform float uTime;
        uniform float uAspect;

        float hash(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
        }

        void main() {
          vec2 uv = vUv;
          vec2 centered = uv - 0.5;
          float r2 = dot(centered, centered);
          vec2 fishUv = centered * (1.0 - 1.12 * uStrength * r2) + 0.5;

          vec2 aspectPointer = vec2((uv.x - uPointer.x) * uAspect, uv.y - uPointer.y);
          float trail = exp(-dot(aspectPointer, aspectPointer) * 10.0);
          float pulse = 0.72 + 0.28 * sin(uTime * 1.8 + noise(uv * 4.0) * 6.2831);
          float rgbAmount = 0.022 * uStrength * trail * pulse;
          float blur = 0.008 * uStrength * trail;
          vec2 rgbOffset = vec2(rgbAmount, rgbAmount * 0.5);

          vec3 color = vec3(0.0);
          color.r = texture2D(uTexture, clamp(fishUv + rgbOffset, 0.0, 1.0)).r;
          color.g = texture2D(uTexture, clamp(fishUv, 0.0, 1.0)).g;
          color.b = texture2D(uTexture, clamp(fishUv - rgbOffset, 0.0, 1.0)).b;
          color += texture2D(uTexture, clamp(fishUv + vec2(blur, 0.0), 0.0, 1.0)).rgb;
          color += texture2D(uTexture, clamp(fishUv - vec2(blur, 0.0), 0.0, 1.0)).rgb;
          color += texture2D(uTexture, clamp(fishUv + vec2(0.0, blur), 0.0, 1.0)).rgb;
          color += texture2D(uTexture, clamp(fishUv - vec2(0.0, blur), 0.0, 1.0)).rgb;
          color /= 5.0;

          gl_FragColor = vec4(color, 1.0);
          #include <colorspace_fragment>
        }
      `,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    const resize = () => {
      const rect = mount.getBoundingClientRect();
      renderer.setSize(Math.max(1, rect.width), Math.max(1, rect.height), false);
      material.uniforms.uAspect.value = rect.width / Math.max(1, rect.height);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    const updatePointer = (event) => {
      const rect = mount.getBoundingClientRect();
      pointerTarget.set(
        (event.clientX - rect.left) / rect.width,
        1 - (event.clientY - rect.top) / rect.height,
      );
    };
    mount.addEventListener("pointermove", updatePointer);

    let animationFrame = 0;
    const animate = (now) => {
      pointer.lerp(pointerTarget, 0.08);
      material.uniforms.uStrength.value +=
        (strengthRef.current - material.uniforms.uStrength.value) * 0.1;
      material.uniforms.uTime.value = now * 0.001;
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(animate);
    };
    animationFrame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      mount.removeEventListener("pointermove", updatePointer);
      observer.disconnect();
      texture.dispose();
      material.dispose();
      quad.geometry.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className={styles.canvas} aria-hidden="true" />;
}

export default function LetterEffectPage() {
  const [strength, setStrength] = useState(100);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.back}>Home</Link>
        <p>Gallery effect study</p>
      </header>

      <section className={styles.stage} aria-label={`Letter A with effect at ${strength}%`}>
        <LetterCanvas strength={strength} />
      </section>

      <section className={styles.controls} aria-label="Effect controls">
        <label htmlFor="effect-strength">Effect</label>
        <input
          id="effect-strength"
          type="range"
          min="0"
          max={MAX_EFFECT}
          step="1"
          value={strength}
          onChange={(event) => setStrength(Number(event.target.value))}
        />
        <output htmlFor="effect-strength">{strength}%</output>
      </section>
    </main>
  );
}
