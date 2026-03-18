import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Forma central (Icosaedro complejo)
// Aumentamos el detalle para que se vea más suave y complejo
const geometryCenter = new THREE.IcosahedronGeometry(1.5, 3);
const materialCenter = new THREE.MeshStandardMaterial({ color: 0xff0000, flatShading: true }); // Usamos flatShading para resaltar las caras
const meshCenter = new THREE.Mesh(geometryCenter, materialCenter);
scene.add(meshCenter);

// Forma izquierda (Dodecaedro distorsionado)
const geometryLeft = new THREE.DodecahedronGeometry(1, 1);
const materialLeft = new THREE.MeshStandardMaterial({ color: 0x00ff00, flatShading: true });
const meshLeft = new THREE.Mesh(geometryLeft, materialLeft);
meshLeft.position.x = -4; // Separamos un poco más para que no se superpongan debido al mayor tamaño
scene.add(meshLeft);

// Forma derecha (Toroide con nudos)
// Parámetros: radio, radio_tubo, segmentos_tubulares, segmentos_radiales, p, q
const geometryRight = new THREE.TorusKnotGeometry(0.7, 0.2, 100, 16);
const materialRight = new THREE.MeshStandardMaterial({ color: 0x0000ff });
const meshRight = new THREE.Mesh(geometryRight, materialRight);
meshRight.position.x = 4;
scene.add(meshRight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(1, 1, 5).normalize();
scene.add(directionalLight);

camera.position.z = 7; // Alejamientos un poco más la cámara para ver todas las formas

function animate() {
    meshCenter.rotation.x += 0.005; // Rotación más lenta para apreciar las formas complejas
    meshCenter.rotation.y += 0.005;

    meshLeft.rotation.x += 0.007;
    meshLeft.rotation.y += 0.003;

    meshRight.rotation.x += 0.004;
    meshRight.rotation.y += 0.008;

    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);