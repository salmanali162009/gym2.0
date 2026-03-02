// Three.js Hero Animation with Dumbbells
function initThreeJS() {
    const canvas = document.getElementById('three-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
        canvas: canvas, 
        alpha: true,
        antialias: true 
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Create floating particles - mainly in viewport
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 100;
    const posArray = new Float32Array(particlesCount * 3);
    
    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 12;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.02,
        color: 0xff4d00,
        transparent: true,
        opacity: 0.5
    });
    
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Create dumbbell shapes
    const dumbbells = [];
    
    function createDumbbell(scale = 1) {
        const group = new THREE.Group();
        
        // Handle (cylinder)
        const handleGeometry = new THREE.CylinderGeometry(0.05 * scale, 0.05 * scale, 0.4 * scale, 16);
        const handleMaterial = new THREE.MeshPhongMaterial({
            color: 0x555555,
            shininess: 100
        });
        const handle = new THREE.Mesh(handleGeometry, handleMaterial);
        handle.rotation.z = Math.PI / 2;
        group.add(handle);
        
        // Left weight
        const weightGeometry = new THREE.CylinderGeometry(0.15 * scale, 0.15 * scale, 0.1 * scale, 32);
        const weightMaterial = new THREE.MeshPhongMaterial({
            color: 0xff4d00,
            shininess: 80,
            transparent: true,
            opacity: 0.9
        });
        const leftWeight = new THREE.Mesh(weightGeometry, weightMaterial);
        leftWeight.rotation.z = Math.PI / 2;
        leftWeight.position.x = -0.22 * scale;
        group.add(leftWeight);
        
        // Right weight
        const rightWeight = new THREE.Mesh(weightGeometry, weightMaterial);
        rightWeight.rotation.z = Math.PI / 2;
        rightWeight.position.x = 0.22 * scale;
        group.add(rightWeight);
        
        // Wireframe
        const wireframeMaterial = new THREE.MeshBasicMaterial({
            color: 0xff6600,
            wireframe: true,
            transparent: true,
            opacity: 0.2
        });
        
        const leftWire = new THREE.Mesh(weightGeometry.clone(), wireframeMaterial);
        leftWire.rotation.z = Math.PI / 2;
        leftWire.position.x = -0.22 * scale;
        group.add(leftWire);
        
        const rightWire = new THREE.Mesh(weightGeometry.clone(), wireframeMaterial);
        rightWire.rotation.z = Math.PI / 2;
        rightWire.position.x = 0.22 * scale;
        group.add(rightWire);
        
        return group;
    }

    // Add dumbbells - more in hero (first) and contact (last) section
    // Positions relative to viewport (fixed on screen)
    const dumbbellPositions = [
        // Hero section (first) - more dumbbells
        { x: -4, y: 2.5, z: -3, scale: 1.5 },
        { x: 4.5, y: 2, z: -2.5, scale: 1.3 },
        { x: -3, y: -1.5, z: -3.5, scale: 1.6 },
        { x: 3.5, y: -2.5, z: -4, scale: 1.4 },
        { x: 0, y: 3, z: -5, scale: 1.8 },
        { x: -5, y: 0, z: -3, scale: 1.2 },
        { x: 5, y: 0.5, z: -3.5, scale: 1.4 },
        
        // Contact section (last) - more dumbbells
        { x: -3, y: 2, z: -3, scale: 1.4 },
        { x: 4, y: 1.5, z: -2.5, scale: 1.5 },
        { x: -4, y: -1, z: -3.5, scale: 1.3 },
        { x: 3, y: -2, z: -4, scale: 1.6 },
    ];

    dumbbellPositions.forEach(pos => {
        const dumbbell = createDumbbell(pos.scale);
        dumbbell.position.set(pos.x, pos.y, pos.z);
        
        // Random rotation
        dumbbell.rotation.x = Math.random() * Math.PI;
        dumbbell.rotation.y = Math.random() * Math.PI;
        dumbbell.rotation.z = Math.random() * Math.PI;
        
        dumbbell.userData = {
            rotationSpeed: {
                x: (Math.random() - 0.5) * 0.015,
                y: (Math.random() - 0.5) * 0.012,
                z: (Math.random() - 0.5) * 0.01
            },
            floatOffset: Math.random() * Math.PI * 2,
            floatSpeed: 0.6 + Math.random() * 0.4,
            floatRange: 0.2 + Math.random() * 0.15,
            baseY: pos.y,
            baseX: pos.x
        };
        
        dumbbells.push(dumbbell);
        scene.add(dumbbell);
    });

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const pointLight1 = new THREE.PointLight(0xff4d00, 0.6);
    pointLight1.position.set(5, 3, 5);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0xff6b35, 0.4);
    pointLight2.position.set(-5, -3, 5);
    scene.add(pointLight2);

    camera.position.z = 5;

    // Animation
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (event) => {
        mouseX = event.clientX / window.innerWidth - 0.5;
        mouseY = event.clientY / window.innerHeight - 0.5;
    });

    function animate() {
        requestAnimationFrame(animate);
        
        const time = Date.now() * 0.001;
        
        // Rotate particles
        particlesMesh.rotation.y = time * 0.03;
        
        // Animate dumbbells - stay in viewport
        dumbbells.forEach((dumbbell, i) => {
            // Rotation
            dumbbell.rotation.x += dumbbell.userData.rotationSpeed.x;
            dumbbell.rotation.y += dumbbell.userData.rotationSpeed.y;
            dumbbell.rotation.z += dumbbell.userData.rotationSpeed.z;
            
            // Subtle float animation (stay in viewport)
            const floatY = Math.sin(time * dumbbell.userData.floatSpeed + dumbbell.userData.floatOffset) * dumbbell.userData.floatRange;
            const floatX = Math.cos(time * dumbbell.userData.floatSpeed * 0.7 + dumbbell.userData.floatOffset) * 0.08;
            
            dumbbell.position.y = dumbbell.userData.baseY + floatY;
            dumbbell.position.x = dumbbell.userData.baseX + floatX;
        });
        
        // Mouse interaction
        camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.05;
        
        camera.lookAt(scene.position);
        
        renderer.render(scene, camera);
    }
    
    animate();

    // Handle resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// Initialize Three.js when DOM is ready
document.addEventListener('DOMContentLoaded', initThreeJS);
