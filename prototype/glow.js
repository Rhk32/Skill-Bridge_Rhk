/* The light on the bridge: the glowing ropes, the cars and the northern lights, drawn over our own pictures of the scene.
   The bridge of the first page (bridge.js) and the scenes above the other pages (scenes.js) use the same ones.
   All numbers are metres of the 3D scene in tools/art/bridge.py; the depth picture hides a light where something stands in front. */
const SkillGlow = (() => {
    if (typeof document === 'undefined') return null;
    const AURORA = `float hash(float n){return fract(sin(n*12.9898)*43758.5453);}
    float soft(float x){float i=floor(x),f=x-i;return mix(hash(i),hash(i+1.),f*f*(3.-2.*f));}
    /* northern lights: three curtains, each with a sharp lower edge, tall fading rays, green below and violet above.
       tools/art/aurora.py draws the same ones into the opening film, so change both together. */
    vec3 aurora(vec3 d){
      float e=asin(d.z),a=atan(d.x,d.y);vec3 sum=vec3(0.);
      for(int i=0;i<3;i++){float n=float(i),w=a*(2.4+n*.8)+n*2.1;
        float fold=.060*sin(w+time*.06*(1.+n*.3))+.030*sin(w*2.7-time*.09+n)+.012*sin(w*6.1+time*.14);
        float h=e-(.150+n*.085+fold),tall=.085+.090*soft(a*5.+time*.08+n*9.+40.);
        float rays=.42+.38*soft(a*34.+fold*46.+time*.16+n*17.+90.)+.20*soft(a*97.+fold*90.-time*.22+n*31.+200.);
        float part=smoothstep(.12,.75,soft(a*2.6-time*.045+n*5.3+20.));
        float glow=smoothstep(-.016,.022,h)*exp(-max(h,0.)/tall)*rays*(.25+.75*part)*(1.-n*.22);
        sum+=mix(mix(vec3(.16,.95,.52),vec3(.10,.66,.78),smoothstep(.02,.14,h)),vec3(.62,.30,.92),smoothstep(.10,.30,h))*glow;}
      return sum*smoothstep(.02,.12,e);}`;

    const DECK = 26, TOP = 100, SPAN = 280, SIDE = 98, SEG = 14;
    const ropeAt = y => { const t = y < 0 ? -y / SIDE : y > SPAN ? (y - SPAN) / SIDE : 0; if (t) return TOP + (DECK + 3 - TOP) * t - 8.8 * t * (1 - t); const m = (y / SPAN - .5) * 2; return DECK + 8 + (TOP - DECK - 8) * m * m; };
    function ropeShape() { // every point: place, the way the rope runs, side of the band, main cable or hanger
        const out = [], band = (line, kind) => { for (let i = 0; i < line.length - 1; i++) { const corner = (j, side) => { const a = line[Math.max(0, j - 1)], b = line[Math.min(line.length - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); out.push(...line[j], (b[0] - a[0]) / l, (b[1] - a[1]) / l, (b[2] - a[2]) / l, side, kind); }; for (const [j, side] of [[i, -1], [i, 1], [i + 1, -1], [i + 1, -1], [i, 1], [i + 1, 1]]) corner(j, side); } };
        for (const x of [-11.1, 11.1]) {
            const line = []; for (let y = -SIDE; y <= SPAN + SIDE; y += 4) line.push([x, y, ropeAt(y)]); band(line, 1);
            for (let i = -7; i <= 27; i++) { const y = i * SEG, z = ropeAt(y); if (Math.min(Math.abs(y), Math.abs(y - SPAN)) < 5 || z - DECK < 3) continue; band([0, .25, .5, .75, 1].map(k => [x, y, DECK + (z - DECK) * k]), 0); }
        }
        return new Float32Array(out);
    }
    const ROPE_VERT = `precision highp float;attribute vec3 at,way;attribute vec2 is;uniform vec3 cam;uniform mat3 rot;uniform vec2 fov,look,page;uniform vec4 fit;varying vec3 Q,P;varying float side,wide,z,kind;
    vec3 seen(vec3 p){vec3 c=(p-cam)*rot;return vec3(c.xy/-c.z/fov+.5,-c.z);}
    vec2 onPage(vec3 s){return (s.xy-look*(clamp(150./s.z,0.,1.6)-.5)-fit.xy)/fit.zw;}
    void main(){vec3 a=seen(at);vec2 m=onPage(a),d=normalize((onPage(seen(at+way))-m)*page);kind=is.y;z=a.z;Q=vec3(a.xy*z,z);P=at;side=is.x;wide=clamp(mix(620.,1900.,kind)/z,3.5,17.)*page.y/620.;gl_Position=vec4(((m+vec2(-d.y,d.x)*side*wide/page)*2.-1.)*z,0.,z);}`;   // with its distance as w, what lies behind the camera is cut off
    // The light runs from the road up each hanger and on to the main cable; what it has passed keeps glowing softly.
    const ROPE_FRAG = `precision highp float;varying vec3 Q,P;varying float side,wide,z,kind;uniform sampler2D nd;uniform vec2 range;uniform float here,rush,time,port,beat;uniform vec3 pick;
    void main(){vec2 q=Q.xy/Q.z;float far=range.x*pow(range.y/range.x,dot(texture2D(nd,q).rgb,pick));if(z>far*1.05+2.||z<2.)discard;
      float gone=here-P.y-max(P.z-26.,0.)*.26,on=smoothstep(-5.,16.,gone),front=exp(-pow((gone-7.)/20.,2.))*rush,x=abs(side);
      float pass=exp(-pow((beat-P.y)/(P.y>beat?5.:24.),2.))*on*kind;   // a pulse of light on its way along the main cable
      float bead=mix(1.,.72+.5*pow(.5+.5*cos(P.y*1.571),4.),kind*smoothstep(330.,150.,z)),run=.94+.06*sin(P.y*.07-time*1.7);
      float core=exp(-pow(x*wide/1.15,2.)),halo=exp(-x*x*5.)*(1.-x);
      float glow=on*run*mix(.62,1.35,kind)*bead+front*1.1+pass*1.5;
      vec3 c=mix(vec3(1.,.56,.20),vec3(1.,.86,.62),clamp(front+kind*.25+pass*.6,0.,1.))*core*glow+vec3(1.,.46,.13)*halo*(on*mix(.16,.62,kind)+front*.6+pass*.9);
      c*=mix(mix(.70,1.,max(smoothstep(.34,.46,q.x),smoothstep(.56,.44,q.y))),1.,port);   // quieter behind the words
      gl_FragColor=vec4(min(c,1.),1.);}`;

    /* ---- cars: a white trail comes towards the learner, a red one drives away, on the left like in Bangladesh. They drive only where the road is joined. ---- */
    const START = -112, ROAD = 1010;
    function carShape() { // every corner: lane, direction, start on the road, speed, along the trail, side
        const out = [], dice = n => { const x = Math.sin(n * 91.7) * 4375.5; return x - Math.floor(x); };
        for (let i = 0; i < 46; i++) { const way = i % 2 ? 1 : -1, lane = -way * (i % 4 < 2 ? 1.9 : 5.5), car = [lane, way, dice(i + 1), (i % 4 < 2 ? 27 : 20) + dice(i + 60) * 6]; for (const [u, v] of [[0, -1], [0, 1], [1, -1], [1, -1], [0, 1], [1, 1]]) out.push(...car, u, v); }
        return new Float32Array(out);
    }
    const CAR_VERT = `precision highp float;attribute vec4 car;attribute vec2 is;uniform vec3 cam;uniform mat3 rot;uniform vec2 fov,look,page;uniform vec4 fit;uniform float time;varying vec2 q;varying float z,wide,side,back,way,Y,nose;
    vec3 seen(vec3 p){vec3 c=(p-cam)*rot;return vec3(c.xy/max(-c.z,.1)/fov+.5,-c.z);}
    vec2 onPage(vec3 s){return (s.xy-look*(clamp(150./s.z,0.,1.6)-.5)-fit.xy)/fit.zw;}
    void main(){way=car.y;float y=mod(car.z*${ROAD}.+way*time*car.w,${ROAD}.)+${START}.,len=way>0.?17.:11.;Y=y;
      vec3 a=seen(vec3(car.x,y,${DECK}.9)),b=seen(vec3(car.x,y-way*len,${DECK}.9));vec2 m=onPage(a),n=onPage(b),d=(n-m)*page,e=length(d)<.01?vec2(0.,1.):normalize(d);
      z=mix(a.z,b.z,is.x);wide=clamp(2100./z,4.6,26.)*page.y/620.;side=is.y;back=is.x;vec2 at=mix(m,n,is.x)+(vec2(-e.y,e.x)*side-e*(1.-is.x)*1.1+e*is.x*.4)*wide/page;nose=is.x*(length(d)/wide+1.5);q=at*fit.zw+fit.xy;
      gl_Position=min(a.z,b.z)<9.?vec4(3.,3.,0.,1.):vec4(at*2.-1.,0.,1.);}`;
    const CAR_FRAG = `precision highp float;varying vec2 q;varying float z,wide,side,back,way,Y,nose;uniform sampler2D nd;uniform vec2 range;uniform float here,power;uniform vec3 pick;
    void main(){float far=range.x*pow(range.y/range.x,dot(texture2D(nd,q).rgb,pick));float free=smoothstep(far*1.30+9.,far*1.10+3.,z);if(free<=0.)discard;   // soft, because a wide halo also lies on road that is a little nearer than its car
     
      float on=smoothstep(2.,26.,here-Y)*smoothstep(${START + ROAD}.,${START + ROAD - 160}.,Y)*smoothstep(${START}.,${START + 26}.,Y),x=side*wide,h=back*(1.+7.*back);
      float core=exp(-x*x/2.6)*exp(-back*3.2),halo=exp(-side*side*4.6)*(1.-side*side)*exp(-h)*smoothstep(0.,1.5,nose);core*=smoothstep(.5,1.2,nose);   // the front of the light is round, not cut
     
      vec3 tint=way>0.?vec3(1.,.13,.05):vec3(1.,.90,.70);gl_FragColor=vec4(min((mix(tint,vec3(1.),way>0.?.12:.5)*core+tint*halo*.95)*on*power*free,1.),1.);}`;

    const make = (gl, type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); return s; };
    /* Drawing programs take a graphics card up to a few hundred milliseconds to build. prepare() lets it build them beside the page, so
       nothing that moves has to stop; program() then finds them finished. Browsers that cannot do this build them at once, as before. */
    const built = new WeakMap(), link = (gl, vert, frag, names) => { const p = gl.createProgram(); gl.attachShader(p, make(gl, gl.VERTEX_SHADER, vert)); gl.attachShader(p, make(gl, gl.FRAGMENT_SHADER, frag)); names.forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); return p; };
    async function prepare(gl, own) {
        const ask = gl?.getExtension('KHR_parallel_shader_compile'); if (!ask) return; const all = new Map(built.get(gl)); built.set(gl, all);
        for (const [vert, frag, names] of [...own, [ROPE_VERT, ROPE_FRAG, ['at', 'way', 'is']], [CAR_VERT, CAR_FRAG, ['car', 'is']]]) all.set(vert + frag, link(gl, vert, frag, names));
        for (const until = performance.now() + 6000; performance.now() < until && !gl.isContextLost() && [...all.values()].some(p => !gl.getProgramParameter(p, ask.COMPLETION_STATUS_KHR));) await new Promise(done => setTimeout(done, 16));
    }
    const program = (gl, vert, frag, names) => { const p = built.get(gl)?.get(vert + frag) || link(gl, vert, frag, names); return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null; };
    const buffer = (gl, data) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b; };
    /* Gives back a function that lays ropes and cars over the picture; light only adds to what is there.
       m: camera (at, turn, fov, range). see: look, fit, here (the light has come this far), rush, beat (place of the pulse), time, port, cars (0 to 1),
       page (size in pixels), unit (texture with the depth) and pick (its channel). */
    function lights(gl) {
        const layer = (vert, frag, names, parts, shape) => { const p = program(gl, vert, frag, names); return p && { p, parts, n: shape.length / parts.reduce((a, b) => a + b), b: buffer(gl, shape), u: name => gl.getUniformLocation(p, name), at: {} }; };
        const rope = layer(ROPE_VERT, ROPE_FRAG, ['at', 'way', 'is'], [3, 3, 2], ropeShape()), cars = layer(CAR_VERT, CAR_FRAG, ['car', 'is'], [4, 2], carShape());
        return (m, see) => {
            gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR);
            for (const l of [cars, rope]) {
                if (!l || l === cars && !see.cars) continue; const u = name => l.at[name] ??= l.u(name); gl.useProgram(l.p); gl.bindBuffer(gl.ARRAY_BUFFER, l.b); const wide = l.parts.reduce((a, b) => a + b) * 4; let from = 0;
                for (let i = 0; i < 3; i++) if (l.parts[i]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, l.parts[i], gl.FLOAT, false, wide, from); from += l.parts[i] * 4; } else gl.disableVertexAttribArray(i);
                gl.uniform3fv(u('cam'), m.at); gl.uniformMatrix3fv(u('rot'), false, m.turn); gl.uniform2fv(u('fov'), m.fov); gl.uniform2fv(u('range'), m.range); gl.uniform2fv(u('look'), see.look); gl.uniform2fv(u('page'), see.page); gl.uniform4fv(u('fit'), see.fit); gl.uniform1i(u('nd'), see.unit); gl.uniform3fv(u('pick'), see.pick || [0, 0, 1]);
                gl.uniform1f(u('here'), see.here); gl.uniform1f(u('rush'), see.rush); gl.uniform1f(u('beat'), see.beat ?? -9999); gl.uniform1f(u('time'), see.time); gl.uniform1f(u('port'), see.port); gl.uniform1f(u('power'), see.cars || 0); gl.drawArrays(gl.TRIANGLES, 0, l.n);
            }
            gl.disable(gl.BLEND);
        };
    }
    return { AURORA, DECK, prepare, program, buffer, lights };
})();
