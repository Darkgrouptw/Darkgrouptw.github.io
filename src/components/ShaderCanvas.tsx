import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Sparkles } from 'lucide-react';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform int u_mode;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);

    float dist = length(p - m);
    float mouseGlow = exp(-dist * 3.2) * 0.35;

    float t = u_time * 0.16;
    vec3 baseColor = vec3(0.067, 0.075, 0.090); // #111317
    vec3 cyanAccent = vec3(0.314, 0.706, 0.784); // #50b4c8
    vec3 amberAccent = vec3(0.914, 0.769, 0.416); // #e9c46a

    float pattern = 0.0;
    float highlight = 0.0;

    if (u_mode == 0) {
      // Domain-warped FBM flow field
      vec2 q = vec2(fbm(p * 1.6 + vec2(0.0, t)), fbm(p * 1.6 + vec2(5.2, 1.3 - t * 0.8)));
      vec2 r = vec2(fbm(p * 1.6 + 2.2 * q + vec2(1.7, 9.2) + 0.15 * t), fbm(p * 1.6 + 2.2 * q + vec2(8.3, 2.8) - 0.12 * t));
      float f = fbm(p * 1.5 + 1.8 * r + m * 0.25);
      pattern = smoothstep(0.32, 0.85, f);
      highlight = smoothstep(0.62, 0.92, length(r)) * 0.55;
    } else {
      // Wave interference / caustic field
      float w1 = sin(length(p - vec2(-0.35, 0.15)) * 12.0 - t * 3.5);
      float w2 = sin(length(p - m) * 14.0 - t * 4.0);
      float w3 = cos((p.x + p.y) * 6.0 + t * 2.0);
      float w = (w1 + w2 + w3) / 3.0;
      pattern = smoothstep(0.15, 0.9, w * 0.5 + 0.5);
      highlight = smoothstep(0.75, 0.98, w * 0.5 + 0.5) * 0.6;
    }

    vec3 col = baseColor;
    col += cyanAccent * pattern * 0.13;
    col += amberAccent * highlight * 0.07;
    col += cyanAccent * mouseGlow * 0.22;

    // Soft radial vignette
    float vignette = 1.0 - smoothstep(0.45, 1.25, length(p));
    col *= mix(0.65, 1.0, vignette);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function ShaderCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [mode, setMode] = useState<0 | 1>(0);
  const [webglReady, setWebglReady] = useState(true);
  const pausedRef = useRef(paused);
  const modeRef = useRef(mode);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
    if (!gl) {
      setWebglReady(false);
      return;
    }

    const compileShader = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglReady(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglReady(false);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const positionLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const modeLoc = gl.getUniformLocation(program, 'u_mode');

    let mouseX = 0.6;
    let mouseY = 0.5;
    let targetX = 0.6;
    let targetY = 0.5;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        targetX = (e.clientX - rect.left) / rect.width;
        targetY = 1.0 - (e.clientY - rect.top) / rect.height;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.floor(canvas.clientWidth * dpr);
      const height = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      if (!pausedRef.current) {
        elapsed += dt;
      }
      mouseX += (targetX - mouseX) * 0.06;
      mouseY += (targetY - mouseY) * 0.06;

      resize();
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(mouseLoc, mouseX, mouseY);
      gl.uniform1i(modeLoc, modeRef.current);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', resize);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, []);

  if (!webglReady) {
    return (
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(80,180,200,0.12),transparent_60%)]" />
    );
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <div className="absolute right-4 bottom-4 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-[#161920]/80 px-3 py-1.5 font-mono text-xs text-slate-400 backdrop-blur-md sm:right-6 sm:bottom-6">
        <Sparkles className="h-3.5 w-3.5 text-[#50b4c8]" />
        <span className="hidden sm:inline">GLSL</span>
        <button
          type="button"
          onClick={() => setMode((m) => (m === 0 ? 1 : 0))}
          className="cursor-pointer rounded px-1.5 py-0.5 text-slate-200 transition hover:bg-white/10"
          title="Switch shader mode"
        >
          {mode === 0 ? 'FBM Flow' : 'Wave Field'}
        </button>
        <span className="text-white/20">|</span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="cursor-pointer rounded p-1 text-slate-300 transition hover:bg-white/10 hover:text-white"
          aria-label={paused ? 'Play shader' : 'Pause shader'}
          title={paused ? 'Play shader' : 'Pause shader'}
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>
      </div>
    </>
  );
}
