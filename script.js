const container = document.getElementById('cat-3d-stage');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 100);
camera.position.set(0, 0, 4.5);

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
dirLight.position.set(4, 6, 4);
scene.add(dirLight);

let mixer;
let catModel = null;
const clock = new THREE.Clock();

const loader = new THREE.GLTFLoader();
loader.load(
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/Horse.glb',
    function (gltf) {
        catModel = gltf.scene;
        catModel.scale.set(0.0022, 0.0022, 0.0022);
        catModel.position.set(0, -0.6, 0);
        catModel.rotation.y = -Math.PI / 3; 
        scene.add(catModel);

        mixer = new THREE.AnimationMixer(catModel);
        const action = mixer.clipAction(gltf.animations[0]);
        action.play();
    }
);

let waveTime = 0;
function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();
    if (mixer) mixer.update(delta);

    if (catModel) {
        waveTime += delta * 2;
        catModel.position.y = -0.6 + Math.abs(Math.sin(waveTime)) * 0.06;
    }

    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
})

// ==========================================
// EFEK BINTANG BERGERAK (THREE.JS PARTICLES)
// ==========================================
const starsContainer = document.getElementById('stars-background');
const starsScene = new THREE.Scene();

const starsCamera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
starsCamera.position.z = 1;

const starsRenderer = new THREE.WebGLRenderer({ alpha: true }); // alpha true agar background asli tidak tertutup
starsRenderer.setSize(window.innerWidth, window.innerHeight);
starsContainer.appendChild(starsRenderer.domElement);

// Membuat Butiran Bintang
const starsGeometry = new THREE.BufferGeometry();
const starsCount = 1500; // Jumlah bintang (bisa kamu tambah/kurang)
const starPositions = new Float32Array(starsCount * 3);

for (let i = 0; i < starsCount * 3; i++) {
    // Menyebar posisi bintang secara acak di ruang 3D
    starPositions[i] = (Math.random() - 0.5) * 10;
}

starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));

// Mengatur Warna dan Ukuran Bintang
const starsMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.005, // Ukuran butiran bintang
    transparent: true,
    opacity: 0.8
});

const starPoints = new THREE.Points(starsGeometry, starsMaterial);
starsScene.add(starPoints);

// Animasi Pergerakan Bintang
function animateStars() {
    requestAnimationFrame(animateStars);

    // Membuat bintang berputar perlahan
    starPoints.rotation.y += 0.0005; 
    starPoints.rotation.x += 0.0002;

    starsRenderer.render(starsScene, starsCamera);
}
animateStars();

// Mengatasi Perubahan Ukuran Layar Browser
window.addEventListener('resize', () => {
    starsCamera.aspect = window.innerWidth / window.innerHeight;
    starsCamera.updateProjectionMatrix();
    starsRenderer.setSize(window.innerWidth, window.innerHeight);
});

// ==========================================
// EFEK BINTANG BERGERAK (THREE.JS PARTICLES)
// ==========================================
const starsContainer = document.getElementById('stars-background');
const starsScene = new THREE.Scene();

const starsCamera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
starsCamera.position.z = 1;

const starsRenderer = new THREE.WebGLRenderer({ alpha: true }); // alpha true agar background asli tidak tertutup
starsRenderer.setSize(window.innerWidth, window.innerHeight);
starsContainer.appendChild(starsRenderer.domElement);

// Membuat Butiran Bintang
const starsGeometry = new THREE.BufferGeometry();
const starsCount = 1500; // Jumlah bintang (bisa kamu tambah/kurang)
const starPositions = new Float32Array(starsCount * 3);

for (let i = 0; i < starsCount * 3; i++) {
    // Menyebar posisi bintang secara acak di ruang 3D
    starPositions[i] = (Math.random() - 0.5) * 10;
}

starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));

// Mengatur Warna dan Ukuran Bintang
const starsMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.003, // Ukuran butiran bintang
    transparent: true,
    opacity: 0.8
});

const starPoints = new THREE.Points(starsGeometry, starsMaterial);
starsScene.add(starPoints);

// Animasi Pergerakan Bintang
function animateStars() {
    requestAnimationFrame(animateStars);

    // Membuat bintang berputar perlahan
    starPoints.rotation.y += 0.0005; 
    starPoints.rotation.x += 0.0002;

    starsRenderer.render(starsScene, starsCamera);
}
animateStars();

// Mengatasi Perubahan Ukuran Layar Browser
window.addEventListener('resize', () => {
    starsCamera.aspect = window.innerWidth / window.innerHeight;
    starsCamera.updateProjectionMatrix();
    starsRenderer.setSize(window.innerWidth, window.innerHeight);
});
