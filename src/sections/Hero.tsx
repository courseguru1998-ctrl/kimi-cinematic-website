import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let W = window.innerWidth;
    let H = window.innerHeight;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(42, W / H, 0.1, 100);
    cam.position.set(0, 0, 6);

    // Lighting
    scene.add(new THREE.AmbientLight(0xF4ECD8, 0.3));
    const key = new THREE.PointLight(0xD4862B, 5, 12);
    key.position.set(3, 2, 3);
    scene.add(key);
    const fill = new THREE.PointLight(0xEAB96A, 1.5, 10);
    fill.position.set(-3, -1, 2);
    scene.add(fill);
    const rim = new THREE.PointLight(0xffffff, 0.8, 8);
    rim.position.set(0, 4, -2);
    scene.add(rim);

    // Lens flare glow sprite
    const spriteMat = new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(generateGlowTexture()),
      color: 0xD4862B,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.position.set(2.2, 1.2, 0.5);
    sprite.scale.set(3, 3, 1);
    scene.add(sprite);

    function generateGlowTexture() {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d')!;
      const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.3, 'rgba(212,134,43,0.5)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 128);
      return c;
    }

    // Cup Group
    const cup = new THREE.Group();

    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const r = 0.38 + t * 0.28 + Math.sin(t * Math.PI * 0.9) * 0.04;
      pts.push(new THREE.Vector2(r, t - 0.5));
    }
    const bodyGeo = new THREE.LatheGeometry(pts, 64);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x2A1508, roughness: 0.35, metalness: 0.15 });
    cup.add(new THREE.Mesh(bodyGeo, bodyMat));

    const rimGeo = new THREE.TorusGeometry(0.66, 0.028, 12, 64);
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xD4862B, roughness: 0.2, metalness: 0.5 });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    rimMesh.position.y = 0.5;
    cup.add(rimMesh);

    const liqGeo = new THREE.CircleGeometry(0.63, 64);
    const liqMat = new THREE.MeshStandardMaterial({ color: 0x180A02, roughness: 0.05, metalness: 0.2 });
    const liq = new THREE.Mesh(liqGeo, liqMat);
    liq.rotation.x = -Math.PI / 2;
    liq.position.y = 0.48;
    cup.add(liq);

    const foamGeo = new THREE.TorusGeometry(0.45, 0.12, 6, 32);
    const foamMat = new THREE.MeshStandardMaterial({ color: 0x5C3010, roughness: 0.9, metalness: 0 });
    const foam = new THREE.Mesh(foamGeo, foamMat);
    foam.rotation.x = -Math.PI / 2;
    foam.position.y = 0.49;
    cup.add(foam);

    const hCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.66, 0.18, 0),
      new THREE.Vector3(1.05, 0.18, 0),
      new THREE.Vector3(1.12, 0, 0),
      new THREE.Vector3(1.05, -0.18, 0),
      new THREE.Vector3(0.66, -0.18, 0),
    ]);
    const hGeo = new THREE.TubeGeometry(hCurve, 24, 0.038, 8, false);
    cup.add(new THREE.Mesh(hGeo, rimMat));

    const sGeo = new THREE.CylinderGeometry(1.1, 0.88, 0.07, 48);
    const sMat = new THREE.MeshStandardMaterial({ color: 0x2A1508, roughness: 0.4, metalness: 0.1 });
    const saucer = new THREE.Mesh(sGeo, sMat);
    saucer.position.y = -0.52;
    cup.add(saucer);

    const srGeo = new THREE.TorusGeometry(1.05, 0.025, 8, 48);
    const srMesh = new THREE.Mesh(srGeo, rimMat);
    srMesh.position.y = -0.52;
    srMesh.rotation.x = Math.PI / 2;
    cup.add(srMesh);

    cup.position.set(2.2, -0.2, 0);
    cup.scale.set(1.3, 1.3, 1.3);
    scene.add(cup);

    // Steam
    const steamGroup = new THREE.Group();
    const steamMat = new THREE.MeshBasicMaterial({ color: 0xF4ECD8, transparent: true, opacity: 0.18, side: THREE.DoubleSide });
    for (let i = 0; i < 5; i++) {
      const sg = new THREE.PlaneGeometry(0.06, 1.1);
      const sm = new THREE.Mesh(sg, steamMat.clone());
      sm.position.set(2.1 + (Math.random() - 0.5) * 0.25, 0.9 + Math.random() * 0.3, 0);
      sm.userData = { sp: 0.012 + Math.random() * 0.008, off: Math.random() * Math.PI * 2, phase: i / 5 };
      scene.add(sm);
      steamGroup.add(sm);
    }

    // Particles
    const pGeo = new THREE.BufferGeometry();
    const pCount = 400;
    const pPos = new Float32Array(pCount * 3);
    const pSpd = new Float32Array(pCount);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 14;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 7;
      pSpd[i] = 0.002 + Math.random() * 0.003;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({ color: 0xD4862B, size: 0.032, transparent: true, opacity: 0.35, sizeAttenuation: true });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Decorative wire sphere
    const wsGeo = new THREE.SphereGeometry(3.5, 18, 18);
    const wsMat = new THREE.MeshBasicMaterial({ color: 0xD4862B, wireframe: true, transparent: true, opacity: 0.04 });
    const ws = new THREE.Mesh(wsGeo, wsMat);
    scene.add(ws);

    // Decorative torus rings
    const dGeo = new THREE.TorusGeometry(2.2, 0.008, 4, 120);
    const dMat = new THREE.MeshBasicMaterial({ color: 0xD4862B, transparent: true, opacity: 0.12 });
    const dTorus = new THREE.Mesh(dGeo, dMat);
    dTorus.rotation.x = Math.PI / 4;
    scene.add(dTorus);

    const dGeo2 = new THREE.TorusGeometry(2.8, 0.005, 4, 120);
    const dMat2 = new THREE.MeshBasicMaterial({ color: 0xEAB96A, transparent: true, opacity: 0.07 });
    const dTorus2 = new THREE.Mesh(dGeo2, dMat2);
    dTorus2.rotation.x = -Math.PI / 6;
    dTorus2.rotation.y = Math.PI / 3;
    scene.add(dTorus2);

    // Scroll & mouse
    let scrollY = 0;
    const onScroll = () => (scrollY = window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });

    let tmx = 0,
      tmy = 0;
    const onMouse = (e: MouseEvent) => {
      tmx = (e.clientX / W - 0.5) * 2;
      tmy = (e.clientY / H - 0.5) * 2;
      // Move lens flare towards mouse slightly
      sprite.position.x += ((2.2 + tmx * 0.6) - sprite.position.x) * 0.02;
      sprite.position.y += ((1.2 - tmy * 0.4) - sprite.position.y) * 0.02;
    };
    document.addEventListener('mousemove', onMouse);

    let t = 0;
    let raf: number;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      t += 0.012;

      cup.position.y = -0.2 + Math.sin(t * 0.45) * 0.12;
      cup.rotation.y = Math.sin(t * 0.3) * 0.18 - scrollY * 0.001;
      cup.position.z = Math.cos(t * 0.35) * 0.06;

      steamGroup.children.forEach((s: any) => {
        s.position.y += s.userData.sp;
        s.material.opacity = Math.max(0, 0.2 * (1 - (s.position.y - (0.9 + s.userData.phase))));
        s.position.x += Math.sin(t + s.userData.off) * 0.0015;
        if (s.position.y > 2.2) {
          s.position.y = 0.9;
          s.material.opacity = 0.18;
        }
      });

      const pArr = pGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < pCount; i++) {
        pArr[i * 3 + 1] += pSpd[i];
        if (pArr[i * 3 + 1] > 4) pArr[i * 3 + 1] = -4;
      }
      pGeo.attributes.position.needsUpdate = true;
      particles.rotation.y = t * 0.008;

      ws.rotation.y = t * 0.04;
      ws.rotation.x = t * 0.02;
      dTorus.rotation.z = t * 0.015;
      dTorus2.rotation.y = t * 0.01;
      dTorus2.rotation.z = -t * 0.008;

      cam.position.x += (tmx * 0.4 - cam.position.x) * 0.03;
      cam.position.y += (-tmy * 0.25 - cam.position.y) * 0.03;
      cam.lookAt(1, 0, 0);

      renderer.domElement.style.opacity = `${Math.max(0, 1 - scrollY * 0.0015)}`;
      renderer.render(scene, cam);
    };
    animate();

    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      cam.aspect = W / H;
      cam.updateProjectionMatrix();
      renderer.setSize(W, H);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  // GSAP hero text entrance with kinetic animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.6 });

      // Eyebrow text with fade
      tl.from('.hero-eyebrow', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      // Kinetic text - each word reveals with character stagger
      const words = document.querySelectorAll('.hero-word');
      words.forEach((word, idx) => {
        const chars = word.textContent?.split('') || [];
        word.innerHTML = chars.map(c =>
          `<span class="char" style="display:inline-block;opacity:0;">${c === ' ' ? '&nbsp;' : c}</span>`
        ).join('');

        const charSpans = word.querySelectorAll('.char');
        tl.to(charSpans, {
          opacity: 1,
          y: 0,
          rotateX: 0,
          stagger: 0.04,
          duration: 0.6,
          ease: 'power4.out',
        }, idx === 0 ? '-=0.3' : '-=0.4');
      });

      // Subtitle with mask reveal
      tl.from('.hero-sub', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clipPath: 'inset(0 100% 0 0)',
      }, '-=0.3')
      .to('.hero-sub', {
        clipPath: 'inset(0 0 0 0)',
        duration: 0.8,
        ease: 'power4.out',
      }, '<');

      // Actions with stagger
      tl.from('.hero-actions', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.5')
      .from('.hero-scroll', {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
      }, '-=0.3');
    }, contentRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      className="pt-20"
      style={{
        height: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        id="hero-canvas"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />
      <div
        className="hero-vignette"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 60% 40%, transparent 20%, rgba(8,5,3,.6) 70%, rgba(8,5,3,.95) 100%), linear-gradient(to top, rgba(8,5,3,1) 0%, transparent 40%)',
        }}
      />
      <div
        ref={contentRef}
        className="hero-content"
        style={{ position: 'relative', zIndex: 10, padding: '0 5vw 8vh', width: '100%' }}
      >
        <p
          className="hero-eyebrow"
          style={{
            fontFamily: 'var(--ff-sans)',
            fontSize: '0.65rem',
            fontWeight: 600,
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: 'var(--amber)',
            marginBottom: '1.5rem',
          }}
        >
          Bangalore · Est. 2024 · A new kind of space
        </p>
        <h1
          className="hero-h1"
          style={{
            fontFamily: 'var(--ff-display)',
            fontSize: 'clamp(4.5rem, 11vw, 10.5rem)',
            fontWeight: 900,
            lineHeight: 0.88,
            color: 'var(--parch)',
            letterSpacing: '-0.02em',
          }}
        >
          <span className="hero-word" style={{ display: 'block' }}>
            Work.
          </span>
          <span className="hero-word" style={{ display: 'block' }}>
            Connect.
          </span>
          <em className="hero-word" style={{ display: 'block', color: 'var(--amber)' }}>
            With Coffee.
          </em>
        </h1>
        <p
          className="hero-sub"
          style={{
            fontFamily: 'var(--ff-italic)',
            fontSize: 'clamp(1.1rem, 2.2vw, 1.6rem)',
            fontStyle: 'italic',
            color: 'var(--parch)',
            marginTop: '1.8rem',
            maxWidth: '520px',
            lineHeight: 1.55,
            fontWeight: 400,
          }}
        >
          Where <span style={{ color: 'var(--gold)' }}>deep focus</span> meets great espresso —
          <br />
          and Claude AI sits at every seat.
        </p>
        <div className="hero-actions" style={{ marginTop: '2.8rem', display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
          <a href="#experience" className="btn-fill">
            Explore the Space
          </a>
          <a href="#community" className="btn-line">
            Join Community
          </a>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="hero-scroll hidden md:flex"
        style={{
          position: 'absolute',
          bottom: '3rem',
          right: '5vw',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.8rem',
        }}
      >
        <div
          style={{
            width: '1px',
            height: '70px',
            background: 'linear-gradient(to bottom, var(--amber), transparent)',
            animation: 'pulse 2s ease infinite',
          }}
        />
        <span
          style={{
            fontFamily: 'var(--ff-sans)',
            fontSize: '0.6rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--parch)',
            opacity: 0.4,
            writingMode: 'vertical-rl',
          }}
        >
          Scroll
        </span>
      </div>
    </section>
  );
}
