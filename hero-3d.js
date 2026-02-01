class Hero3D {
    constructor() {
        this.canvas = document.getElementById('hero-canvas');
        if (!this.canvas) return;

        this.scene = new THREE.Scene();
        // Camera positioned to view object on the right
        this.camera = new THREE.PerspectiveCamera(45, this.canvas.clientWidth / this.canvas.clientHeight, 0.1, 100);
        this.camera.position.z = 10;
        this.camera.position.x = 0; // Centered camera, object will be offset

        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            alpha: true,
            antialias: true
        });

        // Tone mapping for realistic lighting
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.25;

        this.init();
    }

    init() {
        this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);

        // 1. Lighting Setup (Crucial for metallic look)
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(ambientLight);

        // Key light (Brand Green from right)
        const spotLight = new THREE.SpotLight(0x4ade80, 20); // Brand Green
        spotLight.position.set(10, 10, 10);
        spotLight.angle = Math.PI / 6;
        spotLight.penumbra = 1;
        this.scene.add(spotLight);

        // Fill light (Cool Green/Blue from left for contrast)
        const fillLight = new THREE.SpotLight(0x4ade80, 5); // Green (Brand)
        fillLight.position.set(-10, 0, 10);
        this.scene.add(fillLight);

        // Rim light (White from back)
        const rimLight = new THREE.DirectionalLight(0xffffff, 2);
        rimLight.position.set(0, 5, -5);
        this.scene.add(rimLight);


        // 2. Object: Interlocked Rings (Chain-like structure)
        this.mesh = new THREE.Group();

        const material = new THREE.MeshStandardMaterial({
            color: 0x111111,    // Dark base
            metalness: 0.95,    // Fully metallic
            roughness: 0.15,    // Very polished
        });

        // Ring 1 (Vertical)
        const geo1 = new THREE.TorusGeometry(1.6, 0.4, 32, 100);
        const ring1 = new THREE.Mesh(geo1, material);
        ring1.rotation.y = Math.PI / 4;
        this.mesh.add(ring1);

        // Ring 2 (Horizontal Interlocked)
        const geo2 = new THREE.TorusGeometry(1.2, 0.35, 32, 100);
        const ring2 = new THREE.Mesh(geo2, material);
        ring2.rotation.x = Math.PI / 2;
        ring2.rotation.z = Math.PI / 6;
        this.mesh.add(ring2);

        this.scene.add(this.mesh);

        // Animation Loop
        this.animate();

        // Resize
        window.addEventListener('resize', () => this.onWindowResize());
    }

    onWindowResize() {
        if (!this.canvas) return;
        this.camera.aspect = this.canvas.clientWidth / this.canvas.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // Slow complex rotation
        this.mesh.rotation.x += 0.003;
        this.mesh.rotation.y += 0.005;

        // Gentle Floating
        this.mesh.position.y = Math.sin(Date.now() * 0.001) * 0.2;

        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new Hero3D();
});
