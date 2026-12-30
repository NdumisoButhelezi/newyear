export const CAMERA_HEIGHT = 12

export const skyFragment = `
varying vec3 d; uniform float T; uniform vec3 F,fp;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float h3(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec3 v=normalize(d); float y=max(v.y,0.);
  vec3 c=mix(vec3(1.,.36,.07),vec3(.62,.12,.10),smoothstep(0.,.09,y));
  c=mix(c,vec3(.085,.026,.105),smoothstep(.05,.19,y));
  c=mix(c,vec3(.012,.017,.075),smoothstep(.15,.38,y));
  c=mix(c,vec3(.004,.008,.04),smoothstep(.36,.8,y));
  vec3 q=v*170., g=floor(q); float s=h3(g);
  c+=step(.9945,s)*smoothstep(.34,0.,length(fract(q)-.5))*(.6+.4*sin(T*1.7+s*900.))*smoothstep(.22,.5,y)*vec3(.9,.92,1.08);
  vec2 p=v.xz/(y+.2); p=vec2(p.x*.8+p.y*.55,p.y*1.5-p.x*.5)+vec2(T*.006,0.);
  float k=n2(p*vec2(1.1,2.2))*.48+n2(p*vec2(2.6,5.4)+7.)*.28+n2(p*vec2(6.,12.)+3.)*.15+n2(p*vec2(13.,25.))*.09;
  float cloud=smoothstep(.42,.72,k)*smoothstep(0.,.05,y);
  float rim=smoothstep(.36,.5,k)*(1.-smoothstep(.5,.68,k));
  vec3 lit=mix(vec3(1.,.34,.10),vec3(.34,.045,.10),smoothstep(.04,.2,y)); lit=mix(lit,vec3(.03,.02,.08),smoothstep(.18,.42,y));
  vec3 body=mix(vec3(.24,.05,.10),vec3(.012,.018,.07),smoothstep(.04,.3,y));
  c=mix(c,body,cloud*.72); c+=lit*rim*.5*smoothstep(0.,.06,y);
  float near=pow(max(dot(v,normalize(fp-vec3(0.,${CAMERA_HEIGHT}.,64.))),0.),9.);
  c+=F*(near*.03+.0015)*(1.+cloud*3.);
  gl_FragColor=vec4(c,1.);
}`

// Beachfront hotels: [x, z, width, depth, height, facade style, colour, turn, flood light]
const HOTELS = [
  [-29.5, -68, 12, 9, 7, 1, 0xd9c08f, 0.08, 0.8],
  [-30, -69, 7, 7, 25, 0, 0xd8bd86, 0.08, 0.75],
  [-18.5, -70, 9.5, 6, 21, 1, 0xf3efe4, 0.16, 0.9],
  [-10.6, -71, 5.2, 6.5, 27, 5, 0xf6f3ea, 0.05, 0.95],
  [-5, -72, 6.4, 7, 30, 1, 0xf8f5ee, 0.05, 1],
  [2.2, -84, 5, 6, 21, 2, 0x3c4a5e, 0, 0.6],
  [0.4, -78, 4.6, 5, 11, 0, 0xc39a68, 0.05, 0.6],
  [36, -72, 7, 7, 13, 1, 0xe2d2b4, -0.1, 0.5],
  [44, -70, 7, 7, 17, 0, 0xcdb892, -0.1, 0.5],
  [53, -72, 8, 7, 12, 6, 0xb98a6a, -0.1, 0.5],
  [62, -70, 7, 7, 15, 1, 0xefe7d8, -0.12, 0.5],
  [72, -72, 8, 7, 10, 5, 0xd0b48a, -0.1, 0.5],
  [83, -70, 8, 7, 13, 1, 0xe6dcc6, -0.1, 0.5],
  [95, -72, 9, 7, 9, 0, 0xc9a27c, -0.1, 0.5],
  [-41, -68, 7, 7, 22, 6, 0xe8dcc4, 0.1, 0.6],
  [-50, -70, 8, 7, 31, 1, 0xf1ebdf, 0.1, 0.6],
  [-60, -68, 7, 7, 24, 5, 0xc98f63, 0.12, 0.5],
  [-70, -70, 8, 7, 35, 1, 0xeee6d6, 0.1, 0.6],
  [-81, -68, 8, 7, 26, 0, 0xdcc7a0, 0.1, 0.5],
  [-92, -70, 9, 7, 30, 5, 0xe9e2d2, 0.1, 0.5],
  [-105, -68, 9, 7, 22, 1, 0xd2b893, 0.1, 0.5],
]

export function addHotels(addBlock, random) {
  for (const [x, z, w, depth, h, style, colour, turn, flood] of HOTELS) {
    addBlock(x, 0, z, w, depth, h, style, random() * 90, 0.34 + random() * 0.14, colour, turn, { flood })
    if (h > 14) addBlock(x, h, z, w * 0.45, depth * 0.5, 1.6, 4, 0, 0, colour, turn, { flood: 0.4 })
  }
}

const SURF_GLSL = `
uniform float T;
float wob(float x){return .16*sin(x*.13)+.10*sin(x*.31+1.7)+.05*sin(x*.73+T*.2);}
float phase(float x,float s){return s*3.+T*.075+wob(x);}
`
const SHORE_Z = -32
const SURF_DEPTH = 24
const wobble = (x, t) => 0.16 * Math.sin(x * 0.13) + 0.1 * Math.sin(x * 0.31 + 1.7) + 0.05 * Math.sin(x * 0.73 + t * 0.2)

const PIER = { x: 8.5, z: -9, length: 50, turn: -0.62, deck: 2.7, width: 3.2 }
const FLAG_COLOURS = [0xe03c31, 0x1f9d5b, 0xffb81c, 0x2457c5, 0xf4f4f4]

export function buildBeach({ T, scene, random, matrix, paint, merge, standard, uniforms, lights }) {
  const box = (w, h, d) => new T.Box(w, h, d)
  const pole = (r, h, sides = 6) => new T.Cylinder(r, r, h, sides)
  const parts = []
  const add = (geometry, transform, colour) => parts.push(paint(geometry, transform, colour))
  const addMesh = (mesh) => {
    mesh.frustumCulled = false
    scene.add(mesh)
    return mesh
  }

  // Sand, wet and mirror-like where the last wave ran out
  const sand = new T.Plane(420, 27, 120, 12)
  sand.rotateX(-Math.PI / 2)
  const sandPoints = sand.attributes.position
  for (let i = 0; i < sandPoints.count; i++) {
    const inland = (13.5 - sandPoints.getZ(i)) / 27
    sandPoints.setY(i, -0.35 + inland * 1.9)
    sandPoints.setZ(i, sandPoints.getZ(i) - 39.5)
  }
  addMesh(
    new T.Mesh(
      sand,
      new T.Shader({
        uniforms: { T: uniforms.time, F: uniforms.flash },
        vertexShader: 'varying vec3 w; void main(){ w=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
        fragmentShader: `varying vec3 w; uniform float T; uniform vec3 F;
        float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        void main(){
          float grain=n(w.xz*vec2(.35,.9))*.6+n(w.xz*vec2(1.4,3.))*.4;
          float wet=1.-smoothstep(-37.+3.*n(w.xz*.12),-30.,-w.z-68.+1.2*sin(T*.45+w.x*.09));
          vec3 dry=vec3(.40,.215,.10)*(.72+.45*grain);
          vec3 sheen=mix(vec3(.62,.17,.08),vec3(.24,.07,.17),n(vec2(w.x*.12,w.z*.6)));
          vec3 c=mix(dry,sheen*(.55+.5*grain),wet);
          gl_FragColor=vec4(c+F*.012*c,1.);
        }`,
      }),
    ),
  )

  // Promenade paving, lawns and the round amphitheatre
  add(box(420, 1.6, 7), matrix(0, 0.85, -56), 0xa5533f)
  add(box(420, 0.3, 0.5), matrix(0, 1.75, -52.6), 0xd9c7a8)
  add(box(420, 1, 14), matrix(0, 1.5, -65.5, 0.09), 0x3f7a35)
  for (let i = 0; i < 90; i++) {
    const x = -110 + i * 2.5 + random() * 1.5
    const size = 0.7 + random() * 0.9
    add(new T.Icosahedron(size, 1), matrix(x, 2 + size * 0.5, -60 - random() * 3, random() * 3, random() * 3, 0, [1.3, 0.85, 1]), i % 3 ? 0x2f6a34 : 0x4b8a3c)
  }
  for (let i = 0; i <= 14; i++) {
    const angle = Math.PI * (i / 14)
    const x = 13 - Math.cos(angle) * 9
    const z = -58 - Math.sin(angle) * 5
    add(pole(0.13, 2.4), matrix(x, 2.8, z), 0xe9dcc4)
    if (i < 14) add(box(2.2, 0.22, 1.1), matrix(x + 0.9 * Math.sin(angle), 4.05, z - 0.4 * Math.cos(angle), 0, Math.cos(angle) * 0.9), 0xc56f50)
  }

  // Beach kiosks, umbrellas and people
  for (const [x, colour] of [[-22, 0x1b9a8f], [-3, 0xf0eee6], [27, 0x1b9a8f], [-52, 0xf0eee6], [58, 0x1b9a8f]]) {
    add(box(4.6, 1.9, 2.4), matrix(x, 2.4, -50.6), colour)
    add(box(5.4, 0.22, 3.2), matrix(x, 3.45, -50.4), 0xf6f1e4)
    for (let i = -1; i <= 1; i++) lights.push([x + i * 1.6, 3.1, -48.8, 1.1, 1, 0.72, 0.36])
  }
  for (let i = 0; i < 26; i++) {
    const x = -62 + i * 5 + random() * 3
    const z = -41 - random() * 7
    const ground = 1.55 + ((z + 53) / -27) * 1.9
    add(pole(0.05, 2), matrix(x, ground + 1, z), 0xece6da)
    add(new T.Cylinder(0.04, 1.25, 0.55, 8), matrix(x, ground + 2, z), [0xe8483f, 0xffc93c, 0x2e86de, 0xf5f5f0][i % 4])
  }
  for (let i = 0; i < 44; i++) {
    const x = (random() - 0.5) * 110
    const z = -34 - random() * 15
    const ground = 1.55 + ((z + 53) / -27) * 1.9
    add(new T.Cylinder(0.13, 0.2, 1.05, 6), matrix(x, ground + 0.55, z), [0x1d2233, 0xb8433b, 0x2d6f9e, 0xe9d9b8][i % 4])
    add(new T.Icosahedron(0.17, 1), matrix(x, ground + 1.25, z), 0x4a2d1e)
  }

  // Pier with lamps and flags, running from the surf back to the sand
  const pierDirection = { x: -Math.sin(PIER.turn), z: -Math.cos(PIER.turn) }
  const onPier = (along, across = 0) => [
    PIER.x + pierDirection.x * along - pierDirection.z * across,
    PIER.z + pierDirection.z * along + pierDirection.x * across,
  ]
  const pierBox = (w, h, d, along, across, y, colour) => {
    const [x, z] = onPier(along, across)
    add(box(w, h, d), matrix(x, y, z, 0, PIER.turn), colour)
  }
  const middle = PIER.length / 2
  const half = PIER.width / 2
  pierBox(PIER.width, 0.38, PIER.length, middle, 0, PIER.deck, 0x8a6a52)
  for (const side of [-1, 1]) {
    pierBox(0.18, 0.5, PIER.length, middle, side * half, PIER.deck - 0.4, 0x3a2b27)
    pierBox(0.07, 0.08, PIER.length, middle, side * half, PIER.deck + 1.2, 0xe4dccf)
    pierBox(0.05, 0.05, PIER.length, middle, side * half, PIER.deck + 0.75, 0xe4dccf)
  }
  pierBox(PIER.width, 0.08, 0.07, 0, 0, PIER.deck + 1.2, 0xe4dccf)
  const flags = { position: [], colour: [], across: [] }
  for (let along = 0; along <= PIER.length; along += 2) {
    for (const side of [-1, 1]) {
      const [x, z] = onPier(along, side * half)
      add(pole(0.045, 1.1, 4), matrix(x, PIER.deck + 0.65, z), 0xe4dccf)
      add(pole(0.2, PIER.deck + 1, 7), matrix(x, (PIER.deck - 1) / 2, z), 0x2f2524)
    }
    if (along % 6 === 2) {
      const [x, z] = onPier(along, half)
      add(pole(0.05, 3.2), matrix(x, PIER.deck + 1.7, z), 0x2a2a30)
      lights.push([x, PIER.deck + 3.4, z, 2, 1, 0.62, 0.26])
    }
    if (along % 6 === 4) {
      const [x, z] = onPier(along, -half)
      add(pole(0.05, 5), matrix(x, PIER.deck + 2.5, z), 0xd8d8dc)
      const colour = new T.Color(FLAG_COLOURS[((along - 4) / 6) % FLAG_COLOURS.length])
      const steps = 6
      for (let i = 0; i < steps; i++) {
        const [a, b] = [i / steps, (i + 1) / steps]
        for (const [u, v] of [[a, 0], [b, 0], [a, 1], [a, 1], [b, 0], [b, 1]]) {
          flags.position.push(x + u * 1.7, PIER.deck + 3.7 + v * 1.15, z)
          flags.colour.push(colour.r, colour.g, colour.b)
          flags.across.push(u)
        }
      }
    }
  }
  const flagGeometry = new T.Geometry()
  flagGeometry.setAttribute('position', new T.Floats(flags.position, 3))
  flagGeometry.setAttribute('tint', new T.Floats(flags.colour, 3))
  flagGeometry.setAttribute('across', new T.Floats(flags.across, 1))
  addMesh(
    new T.Mesh(
      flagGeometry,
      new T.Shader({
        side: T.DoubleSide,
        uniforms: { T: uniforms.time },
        vertexShader: `attribute vec3 tint; attribute float across; uniform float T; varying vec3 c;
        void main(){ vec3 p=position; float a=across*4.5-T*5.+position.z*.7; p.z+=sin(a)*.28*across; p.y+=cos(a*.8)*.10*across-.18*across*across;
          c=tint*(.55+.22*cos(a)); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
        fragmentShader: 'varying vec3 c; void main(){ gl_FragColor=vec4(c,1.); }',
      }),
    ),
  )

  addMesh(new T.Mesh(merge(parts), standard({ vertexColors: true, roughness: 0.75, emissive: 0x3a1a18, emissiveIntensity: 0.35 })))

  // Breaking waves rolling towards the sand
  const surf = new T.Plane(300, SURF_DEPTH, 130, 44)
  surf.rotateX(-Math.PI / 2)
  const surfMesh = addMesh(
    new T.Mesh(
      surf,
      new T.Shader({
        transparent: true,
        depthWrite: false,
        uniforms: { T: uniforms.time, F: uniforms.flash },
        vertexShader: `${SURF_GLSL} varying vec2 p; varying float s;
        void main(){ vec3 q=position; s=(q.z+${SURF_DEPTH / 2}.)/${SURF_DEPTH}.; float w=fract(phase(q.x,s)), size=smoothstep(1.,.6,s)*smoothstep(0.,.2,s);
          q.y=.12+size*1.05*(exp(-w*w*60.)+exp(-(1.-w)*(1.-w)*200.)); p=q.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.); }`,
        fragmentShader: `${SURF_GLSL} varying vec2 p; varying float s; uniform vec3 F;
        float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        void main(){ float w=fract(phase(p.x,s)); float size=smoothstep(1.,.62,s);
          float lace=n(p*vec2(.9,2.2)+vec2(0.,T*.3))*.6+n(p*vec2(2.6,5.))*.4;
          float crest=smoothstep(.13,.02,w)+smoothstep(.97,1.,w);
          float trail=smoothstep(.62,.05,w)*smoothstep(.34,.66,lace+.22*(1.-w)-.08);
          float wash=smoothstep(.16,.0,s)*smoothstep(.3,.55,lace+.12*sin(T*.45+p.x*.09));
          float foam=clamp((crest*(.55+.6*lace)+trail*.75)*size+wash*.8,0.,1.);
          float face=smoothstep(.8,.97,w)*size;
          vec3 c=mix(vec3(.03,.10,.12),mix(vec3(.62,.40,.40),vec3(.50,.50,.62),lace),foam);
          float edge=smoothstep(0.,.05,s+.04*sin(p.x*.4+T*.4));
          gl_FragColor=vec4(c*(1.+F*.05),max(foam*.92,face*.6)*edge); }`,
      }),
    ),
  )
  surfMesh.position.z = SHORE_Z + SURF_DEPTH / 2
  surfMesh.renderOrder = 1

  // Surfers waiting behind the break, plus two riding it
  const surferMaterial = standard({ vertexColors: true, roughness: 0.6, emissive: 0x2a1416, emissiveIntensity: 0.4 })
  const surfer = (boardColour, standing) => {
    const board = paint(new T.Icosahedron(1, 2), matrix(0, 0.06, 0, 0, 0, 0, [1.25, 0.07, 0.3]), boardColour)
    const suit = 0x11131c
    const skin = 0x6b4430
    const body = standing
      ? [
          paint(box(0.18, 0.75, 0.2), matrix(-0.25, 0.45, 0, 0, 0, -0.3), suit),
          paint(box(0.18, 0.75, 0.2), matrix(0.25, 0.45, 0, 0, 0, 0.3), suit),
          paint(box(0.36, 0.75, 0.26), matrix(0, 1.1, 0, 0.2), suit),
          paint(box(1.5, 0.12, 0.13), matrix(0, 1.32, 0, 0, 0, 0.15), skin),
          paint(new T.Icosahedron(0.17, 1), matrix(0, 1.7, 0), skin),
        ]
      : [
          paint(new T.Cylinder(0.2, 0.17, 0.75, 7), matrix(-0.1, 0.48, 0), suit),
          paint(box(0.6, 0.14, 0.42), matrix(0.2, 0.16, 0), suit),
          paint(new T.Icosahedron(0.17, 1), matrix(-0.08, 1.02, 0), skin),
        ]
    const mesh = new T.Mesh(merge([board, ...body]), surferMaterial)
    scene.add(mesh)
    return mesh
  }
  const waiting = [
    [-7.5, -3, 0xf2d21b, 0.5], [6.6, 4, 0xf4f4f4, 2.4], [-11.5, -8, 0x3aa0e8, 0.2], [3.5, -10, 0xf4f4f4, 2.9],
    [-22, -6, 0xe8574b, 0.7], [-34, -2, 0xf2d21b, 2.7], [34, -4, 0xf4f4f4, 0.4],
  ].map(([x, z, colour, turn]) => {
    const mesh = surfer(colour, false)
    mesh.position.set(x, 0, z)
    mesh.rotation.y = turn
    return mesh
  })
  const riders = [[-12, 4, 0xf4f4f4, 0], [-30, 9, 0xf2d21b, 1]].map(([x, travel, colour, wave]) => ({
    mesh: surfer(colour, true), x, travel, wave,
  }))

  return (time) => {
    waiting.forEach((mesh, i) => {
      mesh.position.y = Math.sin(time * 1.1 + i * 1.9) * 0.12
      mesh.rotation.z = Math.sin(time * 0.9 + i) * 0.06
    })
    for (const { mesh, x, travel, wave } of riders) {
      // Follow one crest from the outer break until it reaches the shallows
      const drift = (((wave - time * 0.075) % 3) + 3) % 3
      const riderX = x + (1 - drift / 3) * travel
      const s = (drift - wobble(riderX, time)) / 3
      mesh.visible = s > 0.34 && s < 0.8
      mesh.position.set(riderX, 0.95 * Math.min(1, (s - 0.1) * 5), SHORE_Z + s * SURF_DEPTH - 0.5)
      mesh.rotation.set(0.12, 0.35, Math.sin(time * 2) * 0.08)
    }
  }
}
