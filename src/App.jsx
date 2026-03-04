import { useState, useEffect, useRef } from 'react';

const FEATURES = [
  {
    title: 'Always Webflow-ready',
    desc: 'Every script wrapped in &lt;script&gt; + DOMContentLoaded. No exceptions.',
  },
  {
    title: 'Asks before it assumes',
    desc: 'Confirms exact class names and data-attributes first. Never invents selectors.',
  },
  {
    title: 'autoAlpha, not opacity',
    desc: 'Knows the FOUC trap cold. Defaults to autoAlpha so animations never flash.',
  },
  {
    title: 'ScrollTrigger gotchas',
    desc: "Warns pin/scrub won't work in Designer preview. Uses markers: true to debug.",
  },
  {
    title: 'Zero styling creep',
    desc: 'No CSS unless asked. Never touches w-* classes. No console.logs.',
  },
  {
    title: 'CMS-safe by default',
    desc: 'Always querySelectorAll + loops. No IDs, ever.',
  },
];


function ParticleCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const particlesRef = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    particlesRef.current = Array.from({ length: 400 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.1 + 0.3,
      opacity: Math.random() * 0.28 + 0.04,
    }));

    const handleMouse = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouse);

    const animate = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const { x: mx, y: my } = mouseRef.current;
      const RADIUS = 150;
      const FORCE = 0.011;

      for (const p of particlesRef.current) {
        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < RADIUS && dist > 0) {
          const factor = (RADIUS - dist) / RADIUS;
          p.vx += (dx / dist) * factor * FORCE;
          p.vy += (dy / dist) * factor * FORCE;
        }
        p.vx += (Math.random() - 0.5) * 0.006;
        p.vy += (Math.random() - 0.5) * 0.006;
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(110, 125, 255, ${p.opacity})`;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" />;
}

function handleDownload() {
  const a = document.createElement('a');
  a.href = import.meta.env.BASE_URL + 'webflow-custom-code.skill';
  a.download = 'webflow-custom-code.skill';
  a.click();
}

function AiIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
      <rect x="7.3" y="1.5" width="1.4" height="4.5" rx="0.7" fill="#5a6aee" />
      <rect x="7.3" y="1.5" width="1.4" height="3.2" rx="0.7" fill="#5a6aee" opacity="0.55" transform="rotate(45 8 8)" />
      <rect x="7.3" y="1.5" width="1.4" height="4.5" rx="0.7" fill="#5a6aee" opacity="0.4" transform="rotate(90 8 8)" />
      <rect x="7.3" y="1.5" width="1.4" height="3.2" rx="0.7" fill="#5a6aee" opacity="0.55" transform="rotate(135 8 8)" />
      <rect x="7.3" y="1.5" width="1.4" height="4.5" rx="0.7" fill="#5a6aee" opacity="0.8" transform="rotate(180 8 8)" />
      <rect x="7.3" y="1.5" width="1.4" height="3.2" rx="0.7" fill="#5a6aee" opacity="0.5" transform="rotate(225 8 8)" />
      <rect x="7.3" y="1.5" width="1.4" height="4.5" rx="0.7" fill="#5a6aee" opacity="0.9" transform="rotate(270 8 8)" />
      <rect x="7.3" y="1.5" width="1.4" height="3.2" rx="0.7" fill="#5a6aee" opacity="0.45" transform="rotate(315 8 8)" />
      <circle cx="8" cy="8" r="2" fill="#5a6aee" />
    </svg>
  );
}

function DragDotsIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
      <circle cx="4.5" cy="3.5" r="1.2" fill="white" opacity="0.3" />
      <circle cx="9.5" cy="3.5" r="1.2" fill="white" opacity="0.3" />
      <circle cx="4.5" cy="7" r="1.2" fill="white" opacity="0.3" />
      <circle cx="9.5" cy="7" r="1.2" fill="white" opacity="0.3" />
      <circle cx="4.5" cy="10.5" r="1.2" fill="white" opacity="0.3" />
      <circle cx="9.5" cy="10.5" r="1.2" fill="white" opacity="0.3" />
    </svg>
  );
}

function WebflowLogo() {
  return (
    <svg
      style={{ opacity: 0.3, flexShrink: 0 }}
      width="80"
      height="23"
      viewBox="0 0 466 135"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M83.22 0.970154C83.22 0.77031 83.2987 0.578492 83.4391 0.436249C83.5794 0.294005 83.7702 0.212774 83.97 0.210144L101.62 0.160156C101.774 0.160156 101.921 0.221246 102.03 0.330017C102.139 0.438788 102.2 0.586317 102.2 0.740143L102.34 106.66C102.343 107.065 102.265 107.467 102.111 107.841C101.956 108.216 101.728 108.555 101.44 108.84L76.86 133.28C76.6129 133.528 76.3196 133.724 75.997 133.858C75.6744 133.992 75.3288 134.06 74.98 134.06L28.06 134.09C27.3163 134.09 26.6049 133.799 26.08 133.28L0.529999 107.94C0.367134 107.778 0.238172 107.585 0.15062 107.374C0.0630668 107.163 0.0186751 106.937 0.0200043 106.71L0 55.7001C1.89432e-05 55.4376 0.104328 55.1858 0.289993 55.0002L26.19 29.1901C26.5102 28.8756 26.9412 28.6997 27.39 28.7001L82.35 28.6802C82.5684 28.6775 82.777 28.5889 82.9305 28.4335C83.0839 28.2782 83.17 28.0686 83.17 27.8502L83.22 0.970154ZM68.03 114.74C68.1154 114.74 68.2 114.724 68.2789 114.691C68.3578 114.658 68.4296 114.611 68.49 114.55L83.01 100.03C83.0703 99.9697 83.1182 99.898 83.1508 99.819C83.1834 99.7401 83.2001 99.6555 83.2 99.5701V48.7202C83.2 48.6348 83.1832 48.5503 83.1505 48.4714C83.1178 48.3926 83.07 48.3209 83.0096 48.2606C82.9493 48.2002 82.8776 48.1523 82.7987 48.1196C82.7199 48.087 82.6353 48.0701 82.55 48.0701H34.9C34.8146 48.07 34.73 48.0868 34.6511 48.1194C34.5722 48.152 34.5004 48.1998 34.44 48.2601L19.53 63.1802C19.4697 63.2406 19.4218 63.3123 19.3892 63.3912C19.3566 63.4702 19.3399 63.5547 19.34 63.6401V99.1102C19.3399 99.1956 19.3566 99.2801 19.3892 99.3591C19.4218 99.438 19.4697 99.5097 19.53 99.5701L34.51 114.55C34.5704 114.611 34.6422 114.658 34.7211 114.691C34.8 114.724 34.8846 114.74 34.97 114.74H68.03Z" fill="#d0cee8" />
      <path d="M172.322 28.4598C187.142 28.4732 195.176 28.4732 196.422 28.4598C196.769 28.459 197.112 28.5267 197.431 28.6589C197.75 28.7911 198.04 28.9851 198.282 29.2298L223.662 54.6098C223.991 54.9356 224.177 55.3774 224.182 55.8398C224.189 57.1931 224.182 65.6832 224.162 81.3098C224.142 96.9365 224.129 105.426 224.122 106.78C224.117 107.242 223.931 107.684 223.602 108.01L198.162 133.33C197.918 133.574 197.626 133.767 197.305 133.897C196.984 134.028 196.64 134.093 196.292 134.09C195.046 134.076 187.016 134.06 172.202 134.04C157.389 134.02 149.359 134.016 148.112 134.03C147.765 134.033 147.421 133.968 147.099 133.837C146.778 133.707 146.487 133.514 146.242 133.27L120.862 107.89C120.534 107.564 120.347 107.122 120.342 106.66C120.336 105.306 120.342 96.8165 120.362 81.1898C120.382 65.5632 120.396 57.0731 120.402 55.7198C120.407 55.2574 120.594 54.8156 120.922 54.4898L146.362 29.1698C146.607 28.9257 146.898 28.7328 147.219 28.6023C147.541 28.4718 147.885 28.4064 148.232 28.4098C149.479 28.4231 157.509 28.4398 172.322 28.4598ZM139.562 81.3298C139.576 92.6965 139.586 98.4965 139.592 98.7298C139.598 99.1773 139.777 99.6043 140.092 99.9198L154.252 114.17C154.561 114.477 154.972 114.655 155.402 114.67C156.922 114.723 162.559 114.743 172.312 114.73C182.072 114.723 187.709 114.693 189.222 114.64C189.652 114.625 190.063 114.447 190.372 114.14L204.502 99.8598C204.817 99.5443 204.997 99.1174 205.002 98.6698C205.009 98.4365 205.006 92.6332 204.992 81.2598C204.986 69.8865 204.979 64.0831 204.972 63.8498C204.964 63.4057 204.785 62.9829 204.472 62.6698L190.312 48.4198C190.005 48.1092 189.594 47.9269 189.162 47.9098C187.642 47.8631 182.006 47.8431 172.252 47.8498C162.492 47.8631 156.856 47.8965 155.342 47.9498C154.912 47.9642 154.501 48.1429 154.192 48.4498L140.052 62.7298C139.737 63.0453 139.558 63.4723 139.552 63.9198C139.552 64.1531 139.556 69.9565 139.562 81.3298Z" fill="#d0cee8" />
      <path d="M325.766 0.769989C325.766 0.570145 325.844 0.378358 325.985 0.236115C326.125 0.0938709 326.316 0.0126393 326.516 0.0100098L344.206 0C344.359 0 344.507 0.0610897 344.616 0.169861C344.724 0.278632 344.786 0.426161 344.786 0.579987L344.696 106.7C344.697 107.106 344.617 107.508 344.461 107.882C344.305 108.256 344.075 108.596 343.786 108.88L319.116 133.31C318.867 133.558 318.572 133.755 318.248 133.889C317.923 134.023 317.576 134.091 317.226 134.09L270.226 134.02C269.482 134.017 268.77 133.722 268.246 133.2L242.696 107.76C242.533 107.598 242.404 107.405 242.316 107.194C242.229 106.983 242.184 106.757 242.186 106.53L242.276 55.43C242.276 55.1675 242.38 54.9157 242.566 54.73L268.576 28.93C268.896 28.6165 269.327 28.4406 269.776 28.44L324.836 28.53C325.054 28.5274 325.263 28.4388 325.416 28.2834C325.57 28.128 325.656 27.9184 325.656 27.7L325.766 0.769989ZM325.636 48.24C325.633 48.1463 325.595 48.0573 325.53 47.992C325.464 47.9266 325.377 47.89 325.286 47.89L277.586 47.78C277.381 47.7789 277.179 47.8181 276.99 47.8953C276.801 47.9725 276.63 48.0863 276.486 48.23L261.956 62.71C261.706 62.9605 261.566 63.2984 261.566 63.65L261.496 98.22C261.495 98.5132 261.552 98.8036 261.663 99.0747C261.775 99.3458 261.939 99.5923 262.146 99.8L276.366 114.23C276.499 114.369 276.66 114.479 276.839 114.555C277.017 114.63 277.21 114.67 277.406 114.67L310.016 114.72C310.349 114.713 310.671 114.578 310.916 114.34L325.176 100.24C325.311 100.107 325.418 99.9484 325.49 99.7731C325.562 99.5978 325.598 99.4096 325.596 99.22L325.636 48.24Z" fill="#d0cee8" />
      <path d="M465.085 0.869873V107.65C465.086 107.748 465.066 107.846 465.029 107.937C464.991 108.028 464.935 108.111 464.865 108.18L439.165 133.87C439.096 133.94 439.013 133.996 438.922 134.033C438.831 134.071 438.734 134.09 438.635 134.09H389.875C389.777 134.09 389.679 134.071 389.588 134.033C389.497 133.996 389.414 133.94 389.345 133.87L363.005 107.53C362.935 107.461 362.88 107.378 362.842 107.287C362.804 107.196 362.785 107.098 362.785 107V55.6299C362.785 55.5314 362.804 55.4337 362.842 55.3427C362.88 55.2517 362.935 55.1691 363.005 55.0999L389.225 28.8799C389.294 28.8098 389.377 28.7542 389.468 28.7164C389.559 28.6786 389.657 28.6594 389.755 28.6599H445.245C445.441 28.6599 445.63 28.5819 445.768 28.4431C445.907 28.3044 445.985 28.1162 445.985 27.9199V0.869873C445.985 0.772695 446.004 0.676481 446.042 0.5867C446.079 0.49692 446.133 0.415334 446.202 0.346619C446.271 0.277903 446.352 0.223407 446.442 0.186218C446.532 0.14903 446.628 0.129883 446.725 0.129883H464.345C464.442 0.129883 464.539 0.14903 464.628 0.186218C464.718 0.223407 464.8 0.277903 464.868 0.346619C464.937 0.415334 464.992 0.49692 465.029 0.5867C465.066 0.676481 465.085 0.772695 465.085 0.869873ZM446.035 48.3399C446.034 48.2926 446.024 48.246 446.005 48.2029C445.986 48.1597 445.959 48.1207 445.926 48.0882C445.892 48.0557 445.853 48.0303 445.81 48.0134C445.767 47.9965 445.721 47.9886 445.675 47.9899L398.015 47.9799C397.811 47.9788 397.608 48.0179 397.42 48.0952C397.231 48.1724 397.059 48.2862 396.915 48.4299L382.425 62.9199C382.176 63.1704 382.036 63.5083 382.035 63.8599V98.4099C382.036 98.9995 382.27 99.5641 382.685 99.9799L396.925 114.38C397.058 114.516 397.218 114.624 397.395 114.697C397.572 114.771 397.762 114.809 397.955 114.81L430.545 114.8C430.882 114.796 431.208 114.66 431.455 114.42L445.675 100.3C445.811 100.167 445.918 100.008 445.99 99.833C446.062 99.6576 446.098 99.4695 446.095 99.2799L446.035 48.3399Z" fill="#d0cee8" />
    </svg>
  );
}

const CMD_TEXT = 'cat SKILL.md';
const OUTPUT_LINES = [
  [{ cls: 'tg', text: '---' }],
  [{ cls: 'tk', text: 'name:' }, { cls: 'tv', text: ' webflow-custom-code' }],
  [{ cls: 'tk', text: 'description:' }, { cls: 'ts', text: ' Use whenever writing or debugging' }],
  [{ cls: 'ts', text: '  custom code for Webflow \u2014 GSAP,' }],
  [{ cls: 'ts', text: '  ScrollTrigger, embed scripts.' }],
  [{ cls: 'tg', text: '---' }],
];

function InnerTerminal() {
  // phase 0 = idle, 1 = typing command, 2 = revealing output, 3 = done
  const [phase, setPhase] = useState(0);
  const [cmdChars, setCmdChars] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);

  // Wait for card entrance animation before starting
  useEffect(() => {
    const t = setTimeout(() => setPhase(1), 850);
    return () => clearTimeout(t);
  }, []);

  // Type the command character by character
  useEffect(() => {
    if (phase !== 1) return;
    if (cmdChars < CMD_TEXT.length) {
      const t = setTimeout(() => setCmdChars(c => c + 1), 55);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPhase(2), 280);
    return () => clearTimeout(t);
  }, [phase, cmdChars]);

  // Reveal output lines one by one
  useEffect(() => {
    if (phase !== 2) return;
    if (visibleLines < OUTPUT_LINES.length) {
      const t = setTimeout(() => setVisibleLines(l => l + 1), 110);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPhase(3), 180);
    return () => clearTimeout(t);
  }, [phase, visibleLines]);

  return (
    <div className="inner-terminal">
      <div className="inner-bar">
        <div className="inner-dots">
          <div className="idot idot-r" />
          <div className="idot idot-y" />
          <div className="idot idot-g" />
        </div>
        <span className="inner-filename">SKILL.md — webflow-custom-code</span>
        <div className="inner-ai">
          <AiIcon />
          <span className="inner-ai-label">claude</span>
        </div>
      </div>
      <div className="inner-body">
        <div>
          <span className="tp">$ </span>
          <span className="tc">{CMD_TEXT.slice(0, cmdChars)}</span>
          {phase <= 1 && <span className="cursor" />}
        </div>
        {phase >= 2 && OUTPUT_LINES.slice(0, visibleLines).map((line, i) => (
          <div key={i}>
            {line.map((seg, j) => (
              <span key={j} className={seg.cls}>{seg.text}</span>
            ))}
          </div>
        ))}
        {phase === 3 && (
          <div><span className="tp">$</span><span className="cursor" /></div>
        )}
      </div>
    </div>
  );
}

function FeatureList() {
  return (
    <>
      <p className="section-label">{'// behaviours'}</p>
      <div className="feature-list">
        {FEATURES.map((f) => (
          <div key={f.title} className="feature-row">
            <div className="feature-circle" />
            <div className="feature-text">
              <div className="feature-title">{f.title}</div>
              <p className="feature-desc" dangerouslySetInnerHTML={{ __html: f.desc }} />
            </div>
            <DragDotsIcon />
          </div>
        ))}
      </div>
    </>
  );
}

export default function App() {
  return (
    <>
      <ParticleCanvas />

      <div className="embed-modal">
        {/* Content */}
        <div className="card-content">
          <InnerTerminal />
          <FeatureList />
        </div>

        {/* Footer */}
        <div className="modal-actions">
          <button className="download-btn" onClick={handleDownload}>
            Download Now
          </button>
          <WebflowLogo />
        </div>
      </div>
    </>
  );
}
