/** @resolution */
uniform vec2 u_resolution;

/**  @backdrop */
uniform sampler2D u_backdrop;

/** @sdf */
uniform sampler2D u_sdf;

/**
 * @label Index of Refraction
 * @default 1.2
 * @range 1.0, 2.0
 */
uniform float u_ior;

/**
 * @label Chromatic Aberration
 * @default 0.02
 * @range 0.0, 0.2
 */
uniform float u_chromatic;

/**
 * @label Edge Width
 * @default 24
 * @range 1, 200
 */
uniform float u_edgeWidth;

/**
 * @label Specular Power
 * @default 32.0
 * @range 1.0, 128.0
 */
uniform float u_specPower;

/**
 * @label Specular Intensity
 * @default 0.6
 * @range 0.0, 2.0
 */
uniform float u_specIntensity;

/**
 * @label Fresnel Intensity
 * @default 0.3
 * @range 0.0, 2.0
 */
uniform float u_fresnelIntensity;

/**
 * @mouse
 * @label Light Position
 */
uniform vec2 u_mouse;

vec2 g_invRes;

float surfaceHeight(float t) {
  float s = 1.0 - t;
  float s4 = s * s * s * s;
  return pow(1.0 - s4, 0.25);
}

// Snell displacement with the trig identities folded out:
// sinI = sin(atan(slope)), tanI = tan(atan(slope)) = slope,
// tan(asin(y)) = y * inversesqrt(1 - y*y).
float refractDisp(float sinI, float slope, float n) {
  float sinR = clamp(sinI / n, -0.9999, 0.9999);
  return sinR * inversesqrt(1.0 - sinR * sinR) - slope;
}

vec3 sampleBg(vec2 coord) {
  return texture2D(u_backdrop, coord * g_invRes).rgb;
}

void main() {
  g_invRes = 1.0 / u_resolution;
  vec2 coord = gl_FragCoord.xy;

  vec4 sdf = texture2D(u_sdf, coord * g_invRes);
  float sd = sdf.r;

  // Fully outside the shape: nothing to draw.
  if (sd < -1.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float edge = smoothstep(-1.0, 1.0, sd);
  float ew = max(u_edgeWidth, 1.0);
  float t = clamp(sd / ew, 0.0, 1.0);

  // outward, shape-following surface direction from the SDF gradient
  vec2 borderDir = -normalize(sdf.gb + 1e-6);

  float delta = 0.001;
  float h1 = surfaceHeight(clamp(t - delta, 0.0, 1.0));
  float h2 = surfaceHeight(clamp(t + delta, 0.0, 1.0));
  float slope = (h2 - h1) * (0.5 / delta);

  float sinI = slope * inversesqrt(1.0 + slope * slope);

  float dispG = refractDisp(sinI, slope, u_ior) * ew;

  vec3 refracted;
  if (u_chromatic == 0.0) {
    refracted = sampleBg(coord + borderDir * dispG);
  } else {
    float dispR = refractDisp(sinI, slope, u_ior - u_chromatic) * ew;
    float dispB = refractDisp(sinI, slope, u_ior + u_chromatic) * ew;
    refracted = vec3(
      sampleBg(coord + borderDir * dispR).r,
      sampleBg(coord + borderDir * dispG).g,
      sampleBg(coord + borderDir * dispB).b
    );
  }

  vec3 N = normalize(vec3(-slope * borderDir, 1.0));
  vec2 d = u_resolution * 0.5 - u_mouse;
  d.y -= 0.1;
  d = normalize(d) * max(length(d), 1);
  vec3 L = normalize(vec3(d, length(d)));
  vec3 R = reflect(-L, N);
  float spec = pow(max(R.z, 0.0), u_specPower);
  float fresnel = pow(1.0 - N.z, 3.0);

  vec3 col = refracted + vec3(spec * u_specIntensity + fresnel * u_fresnelIntensity);

  gl_FragColor = vec4(col * edge, edge);
}
