class Globe3D {
    constructor() {
        this.canvas = document.getElementById('globe-canvas');
        if (!this.canvas) return;

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(45, this.canvas.clientWidth / this.canvas.clientHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            alpha: true,
            antialias: true
        });

        this.init();
    }

    init() {
        this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);

        // Camera position
        this.camera.position.z = 18;
        this.camera.position.y = 5;
        this.camera.lookAt(0, 0, 0);

        // Create Globe Group
        this.globeGroup = new THREE.Group();
        this.scene.add(this.globeGroup);

        // 1. Sphere Wireframe (Latitude/Longitude lines)
        const geometry = new THREE.WireframeGeometry(new THREE.SphereGeometry(6, 24, 24));
        const material = new THREE.LineBasicMaterial({
            color: 0xffffff, // White for better visibility
            transparent: true,
            opacity: 0.3 // Increased from 0.05 to 0.3
        });
        const sphere = new THREE.LineSegments(geometry, material);
        this.globeGroup.add(sphere);

        // 2. Dots Layer
        const pointsGeo = new THREE.BufferGeometry();
        const particlesCount = 2000;
        const posArray = new Float32Array(particlesCount * 3);

        for (let i = 0; i < particlesCount * 3; i += 3) {
            const r = 6.05;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos((Math.random() * 2) - 1);

            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);

            posArray[i] = x;
            posArray[i + 1] = y;
            posArray[i + 2] = z;
        }

        pointsGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const pointsMat = new THREE.PointsMaterial({
            size: 0.06,
            color: 0xffffff,
            transparent: true,
            opacity: 0.8
        });
        const pointsMesh = new THREE.Points(pointsGeo, pointsMat);
        this.globeGroup.add(pointsMesh);

        // 3. Highlight Dot (India)
        const indiaGeo = new THREE.SphereGeometry(0.25, 16, 16); // Slightly larger
        const indiaMat = new THREE.MeshBasicMaterial({ color: 0x4ade80 }); // Keep Green
        this.indiaDot = new THREE.Mesh(indiaGeo, indiaMat);

        // Position roughly for India (approx lat/lon calculation converted to Cartesian)
        // Lat: 20.59N, Lon: 78.96E
        const lat = 20.59 * (Math.PI / 180);
        const lon = 78.96 * (Math.PI / 180);
        const r = 6.1;

        this.indiaDot.position.x = r * Math.cos(lat) * Math.sin(lon); // y in 3D is up
        this.indiaDot.position.y = r * Math.sin(lat);
        this.indiaDot.position.z = r * Math.cos(lat) * Math.cos(lon);

        this.globeGroup.add(this.indiaDot);

        // Animation Loop
        this.animate();

        // Resize Listener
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

        // Slow Rotation
        this.globeGroup.rotation.y += 0.002;

        // Pulse effect for India dot
        const scale = 1 + Math.sin(Date.now() * 0.003) * 0.3;
        this.indiaDot.scale.set(scale, scale, scale);

        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Globe3D();
});
