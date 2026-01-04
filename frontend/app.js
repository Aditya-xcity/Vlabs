
/*
Question:
This file implements the frontend logic for an interactive periodic table
and chemical reaction simulator.

Name - ADITYA BHARDWAJ
Section - D2
Roll No - 08
Course – B TECH
Branch – CSE

Description:
This JavaScript file controls the entire frontend behavior of the application.

Major Responsibilities:
1. Defines the complete periodic table layout using grid coordinates.
2. Stores metadata for elements such as:
   - atomic numbers
   - element names
   - chemical classifications (metal, nonmetal, noble gas, etc.)
3. Dynamically renders the periodic table on page load.
4. Allows users to select two elements using interactive slots.
5. Manages quantity selection for each element.
6. Sends reaction requests to the Python Flask backend using HTTP (fetch API).
7. Displays reaction results or error messages returned from the backend.
8. Maintains UI state such as active selection slots.
9. Adds a Three.js-based animated “ghost mouse” background for visual enhancement.

The file cleanly separates frontend interaction logic from backend computation,
making the system modular, interactive, and scalable.
*/



// Periodic table layout: [symbol, row, col]
const periodicTableLayout = [
    ['H', 0, 0], ['He', 0, 17],
    ['Li', 1, 0], ['Be', 1, 1], ['B', 1, 12], ['C', 1, 13], ['N', 1, 14], ['O', 1, 15], ['F', 1, 16], ['Ne', 1, 17],
    ['Na', 2, 0], ['Mg', 2, 1], ['Al', 2, 12], ['Si', 2, 13], ['P', 2, 14], ['S', 2, 15], ['Cl', 2, 16], ['Ar', 2, 17],
    ['K', 3, 0], ['Ca', 3, 1], ['Sc', 3, 2], ['Ti', 3, 3], ['V', 3, 4], ['Cr', 3, 5], ['Mn', 3, 6], ['Fe', 3, 7], ['Co', 3, 8], ['Ni', 3, 9], ['Cu', 3, 10], ['Zn', 3, 11], ['Ga', 3, 12], ['Ge', 3, 13], ['As', 3, 14], ['Se', 3, 15], ['Br', 3, 16], ['Kr', 3, 17],
    ['Rb', 4, 0], ['Sr', 4, 1], ['Y', 4, 2], ['Zr', 4, 3], ['Nb', 4, 4], ['Mo', 4, 5], ['Tc', 4, 6], ['Ru', 4, 7], ['Rh', 4, 8], ['Pd', 4, 9], ['Ag', 4, 10], ['Cd', 4, 11], ['In', 4, 12], ['Sn', 4, 13], ['Sb', 4, 14], ['Te', 4, 15], ['I', 4, 16], ['Xe', 4, 17],
    ['Cs', 5, 0], ['Ba', 5, 1], ['La', 5, 2], ['Hf', 5, 3], ['Ta', 5, 4], ['W', 5, 5], ['Re', 5, 6], ['Os', 5, 7], ['Ir', 5, 8], ['Pt', 5, 9], ['Au', 5, 10], ['Hg', 5, 11], ['Tl', 5, 12], ['Pb', 5, 13], ['Bi', 5, 14], ['Po', 5, 15], ['At', 5, 16], ['Rn', 5, 17],
    ['Fr', 6, 0], ['Ra', 6, 1], ['Ac', 6, 2], ['Rf', 6, 3], ['Db', 6, 4], ['Sg', 6, 5], ['Bh', 6, 6], ['Hs', 6, 7], ['Mt', 6, 8], ['Ds', 6, 9], ['Rg', 6, 10], ['Cn', 6, 11], ['Nh', 6, 12], ['Fl', 6, 13], ['Mc', 6, 14], ['Lv', 6, 15], ['Ts', 6, 16], ['Og', 6, 17],
    ['Ce', 8, 3], ['Pr', 8, 4], ['Nd', 8, 5], ['Pm', 8, 6], ['Sm', 8, 7], ['Eu', 8, 8], ['Gd', 8, 9], ['Tb', 8, 10], ['Dy', 8, 11], ['Ho', 8, 12], ['Er', 8, 13], ['Tm', 8, 14], ['Yb', 8, 15], ['Lu', 8, 16],
    ['Th', 9, 3], ['Pa', 9, 4], ['U', 9, 5], ['Np', 9, 6], ['Pu', 9, 7], ['Am', 9, 8], ['Cm', 9, 9], ['Bk', 9, 10], ['Cf', 9, 11], ['Es', 9, 12], ['Fm', 9, 13], ['Md', 9, 14], ['No', 9, 15], ['Lr', 9, 16]
];

const elementTypes = {
    'H': 'nonmetal', 'He': 'noble-gas', 'Li': 'alkali-metal', 'Be': 'alkaline-earth-metal', 'B': 'metalloid', 'C': 'nonmetal', 'N': 'nonmetal', 'O': 'nonmetal', 'F': 'nonmetal', 'Ne': 'noble-gas',
    'Na': 'alkali-metal', 'Mg': 'alkaline-earth-metal', 'Al': 'post-transition-metal', 'Si': 'metalloid', 'P': 'nonmetal', 'S': 'nonmetal', 'Cl': 'nonmetal', 'Ar': 'noble-gas',
    'K': 'alkali-metal', 'Ca': 'alkaline-earth-metal', 'Sc': 'transition-metal', 'Ti': 'transition-metal', 'V': 'transition-metal', 'Cr': 'transition-metal', 'Mn': 'transition-metal', 'Fe': 'transition-metal', 'Co': 'transition-metal', 'Ni': 'transition-metal', 'Cu': 'transition-metal', 'Zn': 'transition-metal', 'Ga': 'post-transition-metal', 'Ge': 'metalloid', 'As': 'metalloid', 'Se': 'nonmetal', 'Br': 'nonmetal', 'Kr': 'noble-gas',
    'Rb': 'alkali-metal', 'Sr': 'alkaline-earth-metal', 'Y': 'transition-metal', 'Zr': 'transition-metal', 'Nb': 'transition-metal', 'Mo': 'transition-metal', 'Tc': 'transition-metal', 'Ru': 'transition-metal', 'Rh': 'transition-metal', 'Pd': 'transition-metal', 'Ag': 'transition-metal', 'Cd': 'post-transition-metal', 'In': 'post-transition-metal', 'Sn': 'post-transition-metal', 'Sb': 'metalloid', 'Te': 'metalloid', 'I': 'nonmetal', 'Xe': 'noble-gas',
    'Cs': 'alkali-metal', 'Ba': 'alkaline-earth-metal', 'La': 'lanthanide', 'Hf': 'transition-metal', 'Ta': 'transition-metal', 'W': 'transition-metal', 'Re': 'transition-metal', 'Os': 'transition-metal', 'Ir': 'transition-metal', 'Pt': 'transition-metal', 'Au': 'transition-metal', 'Hg': 'post-transition-metal', 'Tl': 'post-transition-metal', 'Pb': 'post-transition-metal', 'Bi': 'post-transition-metal', 'Po': 'metalloid', 'At': 'metalloid', 'Rn': 'noble-gas',
    'Fr': 'alkali-metal', 'Ra': 'alkaline-earth-metal', 'Ac': 'actinide', 'Rf': 'transition-metal', 'Db': 'transition-metal', 'Sg': 'transition-metal', 'Bh': 'transition-metal', 'Hs': 'transition-metal', 'Mt': 'transition-metal', 'Ds': 'transition-metal', 'Rg': 'transition-metal', 'Cn': 'transition-metal', 'Nh': 'post-transition-metal', 'Fl': 'post-transition-metal', 'Mc': 'post-transition-metal', 'Lv': 'post-transition-metal', 'Ts': 'post-transition-metal', 'Og': 'unknown',
    'Ce': 'lanthanide', 'Pr': 'lanthanide', 'Nd': 'lanthanide', 'Pm': 'lanthanide', 'Sm': 'lanthanide', 'Eu': 'lanthanide', 'Gd': 'lanthanide', 'Tb': 'lanthanide', 'Dy': 'lanthanide', 'Ho': 'lanthanide', 'Er': 'lanthanide', 'Tm': 'lanthanide', 'Yb': 'lanthanide', 'Lu': 'lanthanide',
    'Th': 'actinide', 'Pa': 'actinide', 'U': 'actinide', 'Np': 'actinide', 'Pu': 'actinide', 'Am': 'actinide', 'Cm': 'actinide', 'Bk': 'actinide', 'Cf': 'actinide', 'Es': 'actinide', 'Fm': 'actinide', 'Md': 'actinide', 'No': 'actinide', 'Lr': 'actinide'
};

// State
let activeSlot = 1;

// Element atomic numbers
const atomicNumbers = {
    'H': 1, 'He': 2, 'Li': 3, 'Be': 4, 'B': 5, 'C': 6, 'N': 7, 'O': 8, 'F': 9, 'Ne': 10,
    'Na': 11, 'Mg': 12, 'Al': 13, 'Si': 14, 'P': 15, 'S': 16, 'Cl': 17, 'Ar': 18,
    'K': 19, 'Ca': 20, 'Sc': 21, 'Ti': 22, 'V': 23, 'Cr': 24, 'Mn': 25, 'Fe': 26, 'Co': 27,
    'Ni': 28, 'Cu': 29, 'Zn': 30, 'Ga': 31, 'Ge': 32, 'As': 33, 'Se': 34, 'Br': 35, 'Kr': 36,
    'Rb': 37, 'Sr': 38, 'Y': 39, 'Zr': 40, 'Nb': 41, 'Mo': 42, 'Tc': 43, 'Ru': 44, 'Rh': 45,
    'Pd': 46, 'Ag': 47, 'Cd': 48, 'In': 49, 'Sn': 50, 'Sb': 51, 'Te': 52, 'I': 53, 'Xe': 54,
    'Cs': 55, 'Ba': 56, 'La': 57, 'Hf': 72, 'Ta': 73, 'W': 74, 'Re': 75, 'Os': 76, 'Ir': 77,
    'Pt': 78, 'Au': 79, 'Hg': 80, 'Tl': 81, 'Pb': 82, 'Bi': 83, 'Po': 84, 'At': 85, 'Rn': 86,
    'Fr': 87, 'Ra': 88, 'Ac': 89, 'Rf': 104, 'Db': 105, 'Sg': 106, 'Bh': 107, 'Hs': 108,
    'Mt': 109, 'Ds': 110, 'Rg': 111, 'Cn': 112, 'Nh': 113, 'Fl': 114, 'Mc': 115, 'Lv': 116,
    'Ts': 117, 'Og': 118, 'Ce': 58, 'Pr': 59, 'Nd': 60, 'Pm': 61, 'Sm': 62, 'Eu': 63,
    'Gd': 64, 'Tb': 65, 'Dy': 66, 'Ho': 67, 'Er': 68, 'Tm': 69, 'Yb': 70, 'Lu': 71,
    'Th': 90, 'Pa': 91, 'U': 92, 'Np': 93, 'Pu': 94, 'Am': 95, 'Cm': 96, 'Bk': 97,
    'Cf': 98, 'Es': 99, 'Fm': 100, 'Md': 101, 'No': 102, 'Lr': 103
};

const elementNames = {
    'H': 'Hydrogen', 'He': 'Helium', 'Li': 'Lithium', 'Be': 'Beryllium', 'B': 'Boron',
    'C': 'Carbon', 'N': 'Nitrogen', 'O': 'Oxygen', 'F': 'Fluorine', 'Ne': 'Neon',
    'Na': 'Sodium', 'Mg': 'Magnesium', 'Al': 'Aluminum', 'Si': 'Silicon', 'P': 'Phosphorus',
    'S': 'Sulfur', 'Cl': 'Chlorine', 'Ar': 'Argon', 'K': 'Potassium', 'Ca': 'Calcium',
    'Sc': 'Scandium', 'Ti': 'Titanium', 'V': 'Vanadium', 'Cr': 'Chromium', 'Mn': 'Manganese',
    'Fe': 'Iron', 'Co': 'Cobalt', 'Ni': 'Nickel', 'Cu': 'Copper', 'Zn': 'Zinc',
    'Ga': 'Gallium', 'Ge': 'Germanium', 'As': 'Arsenic', 'Se': 'Selenium', 'Br': 'Bromine',
    'Kr': 'Krypton', 'Rb': 'Rubidium', 'Sr': 'Strontium', 'Y': 'Yttrium', 'Zr': 'Zirconium',
    'Nb': 'Niobium', 'Mo': 'Molybdenum', 'Tc': 'Technetium', 'Ru': 'Ruthenium', 'Rh': 'Rhodium',
    'Pd': 'Palladium', 'Ag': 'Silver', 'Cd': 'Cadmium', 'In': 'Indium', 'Sn': 'Tin',
    'Sb': 'Antimony', 'Te': 'Tellurium', 'I': 'Iodine', 'Xe': 'Xenon', 'Cs': 'Cesium',
    'Ba': 'Barium', 'La': 'Lanthanum', 'Ce': 'Cerium', 'Pr': 'Praseodymium', 'Nd': 'Neodymium',
    'Pm': 'Promethium', 'Sm': 'Samarium', 'Eu': 'Europium', 'Gd': 'Gadolinium', 'Tb': 'Terbium',
    'Dy': 'Dysprosium', 'Ho': 'Holmium', 'Er': 'Erbium', 'Tm': 'Thulium', 'Yb': 'Ytterbium',
    'Lu': 'Lutetium', 'Hf': 'Hafnium', 'Ta': 'Tantalum', 'W': 'Tungsten', 'Re': 'Rhenium',
    'Os': 'Osmium', 'Ir': 'Iridium', 'Pt': 'Platinum', 'Au': 'Gold', 'Hg': 'Mercury',
    'Tl': 'Thallium', 'Pb': 'Lead', 'Bi': 'Bismuth', 'Po': 'Polonium', 'At': 'Astatine',
    'Rn': 'Radon', 'Fr': 'Francium', 'Ra': 'Radium', 'Ac': 'Actinium', 'Th': 'Thorium',
    'Pa': 'Protactinium', 'U': 'Uranium', 'Np': 'Neptunium', 'Pu': 'Plutonium', 'Am': 'Americium',
    'Cm': 'Curium', 'Bk': 'Berkelium', 'Cf': 'Californium', 'Es': 'Einsteinium', 'Fm': 'Fermium',
    'Md': 'Mendelevium', 'No': 'Nobelium', 'Lr': 'Lawrencium', 'Rf': 'Rutherfordium',
    'Db': 'Dubnium', 'Sg': 'Seaborgium', 'Bh': 'Bohrium', 'Hs': 'Hassium', 'Mt': 'Meitnerium',
    'Ds': 'Darmstadtium', 'Rg': 'Roentgenium', 'Cn': 'Copernicium', 'Nh': 'Nihonium',
    'Fl': 'Flerovium', 'Mc': 'Moscovium', 'Lv': 'Livermorium', 'Ts': 'Tennessine', 'Og': 'Oganesson'
};

// Initialize periodic table
function initPeriodicTable() {
    const table = document.getElementById('periodic-table');
    
    periodicTableLayout.forEach(([symbol, row, col]) => {
        const element = document.createElement('div');
        element.className = `element ${elementTypes[symbol] || 'unknown'}`;
        element.style.gridColumn = col + 1;
        element.style.gridRow = row + 1;
        element.onclick = () => selectElement(symbol);
        
        // Atomic number
        const atomicNumber = document.createElement('div');
        atomicNumber.className = 'atomic-number';
        atomicNumber.textContent = atomicNumbers[symbol] || '';
        element.appendChild(atomicNumber);
        
        // Symbol
        const symbolEl = document.createElement('div');
        symbolEl.className = 'symbol';
        symbolEl.textContent = symbol;
        element.appendChild(symbolEl);
        
        // Name
        const name = document.createElement('div');
        name.className = 'name';
        name.textContent = elementNames[symbol] || symbol;
        element.appendChild(name);
        
        table.appendChild(element);
    });
}

// Select element and place in active slot
function selectElement(symbol) {
    if (activeSlot === 1) {
        document.getElementById('el1-symbol').textContent = symbol;
        setActiveSlot(2);
    } else {
        document.getElementById('el2-symbol').textContent = symbol;
        setActiveSlot(1);
    }
}

// Set which slot is active
function setActiveSlot(slotNumber) {
    activeSlot = slotNumber;
    
    const slot1 = document.getElementById('slot1');
    const slot2 = document.getElementById('slot2');
    
    if (slotNumber === 1) {
        slot1.classList.add('active');
        slot2.classList.remove('active');
    } else {
        slot1.classList.remove('active');
        slot2.classList.add('active');
    }
}

// Change quantity with arrow buttons
function changeQty(inputId, delta) {
    const input = document.getElementById(inputId);
    let value = parseInt(input.value) || 1;
    value = Math.max(1, value + delta);
    input.value = value;
}

// Perform reaction via Python backend
async function performReaction() {
    const el1 = document.getElementById('el1-symbol').textContent;
    const el2 = document.getElementById('el2-symbol').textContent;
    const qty1 = document.getElementById('qty1').value;
    const qty2 = document.getElementById('qty2').value;
    const resultBox = document.getElementById('result');
    
    // Validation
    if (el1 === '?' || el2 === '?') {
        resultBox.textContent = 'Error: Please select two elements.';
        return;
    }
    
    if (!qty1 || !qty2 || parseInt(qty1) <= 0 || parseInt(qty2) <= 0) {
        resultBox.textContent = 'Error: Enter valid, positive numbers.';
        return;
    }
    
    resultBox.textContent = 'Calculating...';
    
    try {
        // Call Python backend via HTTP
        const response = await fetch('http://localhost:5000/react', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                el1: el1,
                qty1: parseInt(qty1),
                el2: el2,
                qty2: parseInt(qty2)
            })
        });
        
        const data = await response.json();
        resultBox.textContent = data.result;
    } catch (error) {
        resultBox.textContent = 'Error: Could not connect to backend. Make sure the Python server is running.';
        console.error('Error:', error);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initPeriodicTable();
    initGhostMouse();
});

// Ghost Mouse Background (Three.js)
function initGhostMouse() {
    const vertexShader = `
        void main() {
            gl_Position = vec4( position, 1.0 );
        }
    `;

    const fragmentShader = `
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      uniform float u_time;
      uniform sampler2D u_noise;
      uniform sampler2D u_buffer;
      uniform bool u_renderpass;
      
      const float blurMultiplier = 0.95;
      const float circleSize = .25;
      const float blurStrength = .98;
      const float threshold = .5;
      const float scale = 4.;
      
      #define PI 3.141592653589793
      #define TAU 6.283185307179586

      vec3 hsb2rgb( in vec3 c ){
        vec3 rgb = clamp(abs(mod(c.x*6.0+vec3(0.0,4.0,2.0),
                                 6.0)-3.0)-1.0,
                         0.0,
                         1.0 );
        rgb = rgb*rgb*(3.0-2.0*rgb);
        return c.z * mix( vec3(1.0), rgb, c.y);
      }
      
      vec3 domain(vec2 z){
        return vec3(hsb2rgb(vec3(atan(z.y,z.x)/TAU,1.,1.)));
      }

      #define pow2(x) (x * x)
      const int samples = 8;
      const float sigma = float(samples) * 0.25;
      float gaussian(vec2 i) { return 1.0 / (2.0 * PI * pow2(sigma)) * exp(-((pow2(i.x) + pow2(i.y)) / (2.0 * pow2(sigma)))); }

      vec3 blur(sampler2D sp, vec2 uv, vec2 scale) {
          vec3 col = vec3(0.0);
          float accum = 0.0;
          float weight; vec2 offset;
          for (int x = -samples / 2; x < samples / 2; ++x) {
              for (int y = -samples / 2; y < samples / 2; ++y) {
                  offset = vec2(x, y);
                  weight = gaussian(offset);
                  col += texture2D(sp, uv + scale * offset).rgb * weight;
                  accum += weight;
              }
          }
          return col / accum;
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / u_resolution.y;
        uv *= scale;
        vec2 mouse = u_mouse * scale;
        
        vec2 ps = vec2(1.0) / u_resolution.xy;
        vec2 sample = gl_FragCoord.xy / u_resolution.xy;
        vec2 o = mouse*.2+vec2(.65, .5);
        float d = .98;
        sample = d * (sample - o);
        sample += o;
        sample += vec2(sin((u_time+uv.y * .5)*10.)*.001, -.00);
        
        vec3 fragcolour;
        vec4 tex;
        if(u_renderpass) {
          tex = vec4(blur(u_buffer, sample, ps*blurStrength) * blurMultiplier, 1.);
          float df = length(mouse - uv);
          fragcolour = vec3( smoothstep( circleSize, 0., df ) );
        } else {
          tex = texture2D(u_buffer, sample, 2.) * .98;
          tex = vec4(
            smoothstep(0.0, threshold - fwidth(tex.x), tex.x),
            smoothstep(0.2, threshold - fwidth(tex.y) + .2, tex.y),
            smoothstep(-0.05, threshold - fwidth(tex.z) - .2, tex.z),
            1.);
        }
        gl_FragColor = vec4(fragcolour,1.0);
        gl_FragColor += tex;
      }
    `;

    const container = document.getElementById('ghost-container');
    if (!container || !window.THREE) return;

    const camera = new THREE.Camera();
    camera.position.z = 1;

    const scene = new THREE.Scene();
    const geometry = new THREE.PlaneBufferGeometry(2, 2);

    let rtTexture = new THREE.WebGLRenderTarget(window.innerWidth * .2, window.innerHeight * .2);
    let rtTexture2 = new THREE.WebGLRenderTarget(window.innerWidth * .2, window.innerHeight * .2);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');

    loader.load('https://s3-us-west-2.amazonaws.com/s.cdpn.io/982762/noise.png', (tex) => {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.minFilter = THREE.LinearFilter;

        const uniforms = {
            u_time: { value: 1.0 },
            u_resolution: { value: new THREE.Vector2() },
            u_noise: { value: tex },
            u_buffer: { value: rtTexture.texture },
            u_mouse: { value: new THREE.Vector2() },
            u_renderpass: { value: false }
        };

        const material = new THREE.ShaderMaterial({
            uniforms,
            vertexShader,
            fragmentShader
        });
        material.extensions = { derivatives: true };

        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        const renderer = new THREE.WebGLRenderer({ alpha: true });
        renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(renderer.domElement);

        function onResize() {
            renderer.setSize(window.innerWidth, window.innerHeight);
            uniforms.u_resolution.value.x = renderer.domElement.width;
            uniforms.u_resolution.value.y = renderer.domElement.height;
            rtTexture = new THREE.WebGLRenderTarget(window.innerWidth * .2, window.innerHeight * .2);
            rtTexture2 = new THREE.WebGLRenderTarget(window.innerWidth * .2, window.innerHeight * .2);
        }
        window.addEventListener('resize', onResize);
        onResize();

        const divisor = 0.1;
        const newmouse = { x: 0, y: 0 };
        document.addEventListener('pointermove', (e) => {
            const ratio = window.innerHeight / window.innerWidth;
            newmouse.x = (e.pageX - window.innerWidth / 2) / window.innerWidth / ratio;
            newmouse.y = (e.pageY - window.innerHeight / 2) / window.innerHeight * -1;
        }, { passive: true });

        function renderTexture() {
            const odims = uniforms.u_resolution.value.clone();
            uniforms.u_resolution.value.x = window.innerWidth * .2;
            uniforms.u_resolution.value.y = window.innerHeight * .2;
            uniforms.u_buffer.value = rtTexture2.texture;
            uniforms.u_renderpass.value = true;

            renderer.setRenderTarget(rtTexture);
            renderer.render(scene, camera, rtTexture, true);
            let buffer = rtTexture; rtTexture = rtTexture2; rtTexture2 = buffer;
            uniforms.u_buffer.value = rtTexture.texture;
            uniforms.u_resolution.value = odims;
            uniforms.u_renderpass.value = false;
        }

        function animate(delta) {
            requestAnimationFrame(animate);
            uniforms.u_mouse.value.x += (newmouse.x - uniforms.u_mouse.value.x) * divisor;
            uniforms.u_mouse.value.y += (newmouse.y - uniforms.u_mouse.value.y) * divisor;
            uniforms.u_time.value = delta * 0.0005;
            renderer.render(scene, camera);
            renderTexture();
        }
        animate(0);
    });
}
