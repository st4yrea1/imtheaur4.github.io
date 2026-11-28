/*
 * Glass fold — shader WebGL portado do componente GlassFold (GradFlow,
 * https://gradflow.meerbahadin.dev) para JavaScript puro, sem dependências.
 * Uso: <canvas data-glass-fold data-color1="#..." data-color2="#..." data-color3="#..."
 *              data-speed="0.5" data-scale="1" data-noise="0.12"></canvas>
 */
(function () {
  var VERTEX = [
    'attribute vec2 position;',
    'varying vec2 vUv;',
    'void main() {',
    '  vUv = position * 0.5 + 0.5;',
    '  gl_Position = vec4(position, 0.0, 1.0);',
    '}'
  ].join('\n');

  var FRAGMENT = [
    'precision highp float;',
    'uniform float u_time;',
    'uniform vec3 u_color1;',
    'uniform vec3 u_color2;',
    'uniform vec3 u_color3;',
    'uniform float u_scale;',
    'uniform float u_noise;',
    'uniform vec2 u_resolution;',
    'varying vec2 vUv;',
    'float grain(vec2 st) { return fract(sin(dot(st, vec2(12.9898, 78.233))) * 43758.5453); }',
    'vec2 centered(vec2 uv) {',
    '  vec2 p = uv - 0.5;',
    '  p.x *= u_resolution.x / max(u_resolution.y, 1.0);',
    '  return p;',
    '}',
    'mat2 rot(float a) { float s = sin(a); float c = cos(a); return mat2(c, -s, s, c); }',
    'vec3 shade(vec2 uv, float time) {',
    '  vec2 q = rot(0.6) * centered(uv) * 2.0 * u_scale;',
    '  float t = time * 0.6;',
    '  float pixel = 2.0 * u_scale / max(u_resolution.y, 1.0);',
    '  vec3 color = mix(u_color2, u_color2 * 0.45, clamp(length(centered(uv)) * 1.3, 0.0, 1.0));',
    '  for (int i = 0; i < 6; i++) {',
    '    float fi = float(i);',
    '    float bend = mod(fi, 2.0) * 2.0 - 1.0;',
    '    float crease = (fi - 2.5) * 0.4',
    '                 + 0.26 * sin(q.x * (1.05 + 0.12 * fi) + fi * 1.9 + t * (0.25 + 0.05 * fi))',
    '                 + 0.1 * bend * q.x * q.x;',
    '    float s = q.y - crease;',
    '    float pane = smoothstep(-pixel, pixel, s);',
    '    float back = max(s, 0.0);',
    '    float body = exp(-back * 1.7);',
    '    float fresnel = exp(-back * 8.0);',
    '    float rim = exp(-back * 80.0);',
    '    float inner = exp(-pow((back - 0.045) / 0.014, 2.0));',
    '    float bloom = exp(-abs(s) * 20.0);',
    '    vec3 tint = mix(u_color1, u_color3, clamp(fresnel * 0.6 + 0.08 + 0.14 * sin(fi * 2.1 + q.x * 0.8 + t * 0.2), 0.0, 1.0));',
    '    vec3 light = tint * pane * (body * 0.42 + fresnel * 0.4)',
    '               + u_color3 * (pane * (rim * 0.6 + inner * 0.12) + bloom * 0.1);',
    '    color += light * (1.0 - color);',
    '  }',
    '  return clamp(color, 0.0, 1.0);',
    '}',
    'void main() {',
    '  vec3 color = shade(vUv, u_time);',
    '  if (u_noise > 0.001) {',
    '    float g = grain(vUv * 200.0 + u_time * 0.1);',
    '    color *= 1.0 - u_noise * 0.4 + u_noise * g * 0.4;',
    '  }',
    '  gl_FragColor = vec4(color, 1.0);',
    '}'
  ].join('\n');

  function hexToVec3(hex) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(h, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  function compile(gl, type, source) {
    var shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;
    return shader;
  }

  function mount(canvas) {
    var gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return;

    var vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
    var fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    if (!vs || !fs) return;

    var program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    var buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    var position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    var d = canvas.dataset;
    var p = {
      color1: hexToVec3(d.color1 || '#1e3cc8'),
      color2: hexToVec3(d.color2 || '#06081e'),
      color3: hexToVec3(d.color3 || '#96d7ff'),
      speed: parseFloat(d.speed || '0.5'),
      scale: parseFloat(d.scale || '1'),
      noise: parseFloat(d.noise || '0.12')
    };
    var u = {};
    ['time', 'color1', 'color2', 'color3', 'scale', 'noise', 'resolution'].forEach(function (n) {
      u[n] = gl.getUniformLocation(program, 'u_' + n);
    });

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      var h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
    }

    var elapsed = 0, last = null, frame = 0, visible = true;
    function draw(now) {
      if (last !== null) elapsed += Math.min((now - last) / 1000, 0.1) * p.speed;
      last = now;
      resize();
      gl.uniform1f(u.time, elapsed);
      gl.uniform3fv(u.color1, p.color1);
      gl.uniform3fv(u.color2, p.color2);
      gl.uniform3fv(u.color3, p.color3);
      gl.uniform1f(u.scale, p.scale);
      gl.uniform1f(u.noise, p.noise);
      gl.uniform2f(u.resolution, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    // com "reduzir movimento" ligado, desenha um quadro parado
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function loop(now) {
      draw(now);
      if (!still && visible) frame = requestAnimationFrame(loop);
    }
    frame = requestAnimationFrame(loop);

    if (window.ResizeObserver) {
      new ResizeObserver(function () { if (still) draw(performance.now()); }).observe(canvas);
    }
    // não gasta bateria quando a capa saiu da tela
    if (!still && window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        var now = entries[0].isIntersecting;
        if (now && !visible) { last = null; frame = requestAnimationFrame(loop); }
        if (!now) cancelAnimationFrame(frame);
        visible = now;
      }).observe(canvas);
    }
    canvas.classList.add('pronto');
  }

  document.querySelectorAll('canvas[data-glass-fold]').forEach(mount);
})();
