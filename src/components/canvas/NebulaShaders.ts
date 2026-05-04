// Reliable, bright BlueYard-style nebula shader
// Core principle: fragment values MUST exceed bloom threshold (>0.1 in HDR)

export const nebulaVertexShader = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  uniform float uReveal;
  uniform float uVelocity;

  attribute float aScale;
  attribute vec3  aColor;

  varying vec3  vColor;
  varying float vAlpha;

  void main(){
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);

    // Warp stretch toward camera on hyperspace
    mvPos.z += uVelocity * aScale * 10.0;

    gl_Position   = projectionMatrix * mvPos;
    gl_PointSize  = uSize * aScale * uPixelRatio / -mvPos.z;

    vColor = aColor;
    // brightness falls off with distance from ring centre
    float dist = length(position.xz) / 70.0;
    vAlpha = uReveal * clamp(1.0 - dist * 0.5, 0.1, 1.0) * (0.4 + aScale * 0.6);
  }
`;

export const nebulaFragmentShader = `
  varying vec3  vColor;
  varying float vAlpha;

  void main(){
    float d = distance(gl_PointCoord, vec2(0.5));
    if(d > 0.5) discard;

    float s    = 1.0 - d * 2.0;          // 0→1 from edge to centre
    float halo = pow(s, 1.8);            // soft outer glow
    float core = pow(s, 6.0);            // tiny bright core

    // Multiply WAY above 1.0 so the HDR bloom pass catches it
    vec3 col = vColor * (halo * 2.0 + core * 6.0);

    gl_FragColor = vec4(col, halo * vAlpha);
  }
`;
