/* Verdant to Rose — Procedural 3D Botanical Bouquet (Three.js) */
(function (global) {
    let activeCleanup = null;

    function mount(canvas, options = {}) {
        if (activeCleanup) {
            activeCleanup();
            activeCleanup = null;
        }
        if (!canvas || typeof global.THREE === "undefined") {
            return () => {};
        }

        const THREE = global.THREE;
        const container = canvas.parentElement;
        const width = (container && container.clientWidth) || 800;
        const height = (container && container.clientHeight) || 480;

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(width, height, false);
        renderer.outputEncoding = THREE.sRGBEncoding;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
        camera.position.set(0, 1.35, 5.2);
        camera.lookAt(0, 0.65, 0);

        const shaderUniforms = { uColorReveal: { value: 0.0 } };

        function attachVerdantToRoseShader(material) {
            material.onBeforeCompile = (shader) => {
                shader.uniforms.uColorReveal = shaderUniforms.uColorReveal;
                shader.fragmentShader = "uniform float uColorReveal;\n" + shader.fragmentShader;
                shader.fragmentShader = shader.fragmentShader.replace(
                    "#include <dithering_fragment>",
                    `
                    float lum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
                    vec3 verdantTone = mix(vec3(0.494, 0.549, 0.412), vec3(0.612, 0.678, 0.549), clamp(lum * 1.15, 0.0, 1.0));
                    gl_FragColor.rgb = mix(verdantTone, gl_FragColor.rgb, uColorReveal);
                    #include <dithering_fragment>
                    `
                );
            };
            return material;
        }

        // Lighting
        scene.add(new THREE.AmbientLight(0xECE0DA, 0.85));
        const keyLight = new THREE.DirectionalLight(0xFFF5F7, 1.15);
        keyLight.position.set(3.2, 5.0, 4.0);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0x9CAD8C, 0.65);
        rimLight.position.set(-3.5, 2.0, -3.0);
        scene.add(rimLight);

        const root = new THREE.Group();
        root.position.y = -0.35;
        scene.add(root);

        const swayTargets = [];

        function createPetalGeo(w, h, cup) {
            const geo = new THREE.PlaneGeometry(w, h, 8, 12);
            const pos = geo.attributes.position;
            for (let i = 0; i < pos.count; i++) {
                const x = pos.getX(i);
                const y = pos.getY(i) + h * 0.5;
                const v = y / h;
                const u = x / (w * 0.5);
                const taper = Math.sin(v * Math.PI);
                pos.setX(i, x * (0.35 + 0.85 * taper));
                const z = Math.sin(v * Math.PI) * cup - (u * u) * cup * 0.45;
                pos.setZ(i, z);
                pos.setY(i, y);
            }
            geo.computeVertexNormals();
            return geo;
        }

        function buildRose(colorHex, scale) {
            const group = new THREE.Group();
            const mat = attachVerdantToRoseShader(
                new THREE.MeshStandardMaterial({
                    color: colorHex,
                    roughness: 0.52,
                    metalness: 0.04,
                    side: THREE.DoubleSide
                })
            );
            const rings = [
                { count: 5, radius: 0.07, tilt: 0.32, w: 0.24, h: 0.34, cup: 0.12 },
                { count: 7, radius: 0.14, tilt: 0.62, w: 0.34, h: 0.44, cup: 0.16 },
                { count: 9, radius: 0.21, tilt: 0.96, w: 0.42, h: 0.50, cup: 0.18 }
            ];
            rings.forEach((ring, rIdx) => {
                const geo = createPetalGeo(ring.w, ring.h, ring.cup);
                for (let i = 0; i < ring.count; i++) {
                    const angle = (i / ring.count) * Math.PI * 2 + rIdx * 0.45;
                    const petal = new THREE.Mesh(geo, mat);
                    petal.position.set(Math.cos(angle) * ring.radius, 0, Math.sin(angle) * ring.radius);
                    petal.rotation.y = -angle + Math.PI * 0.5;
                    petal.rotation.x = ring.tilt;
                    group.add(petal);
                }
            });
            group.scale.setScalar(scale);
            return group;
        }

        function buildLeaf(scale) {
            const geo = createPetalGeo(0.32, 0.85, 0.12);
            const mat = attachVerdantToRoseShader(
                new THREE.MeshStandardMaterial({
                    color: 0x7E8C69,
                    roughness: 0.65,
                    side: THREE.DoubleSide
                })
            );
            const mesh = new THREE.Mesh(geo, mat);
            mesh.scale.setScalar(scale);
            return mesh;
        }

        // Bouquet Wrap Cone (Champagne Pink)
        const wrapGeo = new THREE.ConeGeometry(0.95, 1.9, 28, 1, true);
        const wrapMat = attachVerdantToRoseShader(
            new THREE.MeshStandardMaterial({
                color: 0xECE0DA,
                roughness: 0.78,
                side: THREE.DoubleSide
            })
        );
        const wrap = new THREE.Mesh(wrapGeo, wrapMat);
        wrap.rotation.x = Math.PI;
        wrap.position.y = 0.05;
        root.add(wrap);

        // Ribbon Band (Cherry Blossom)
        const ribbonGeo = new THREE.TorusGeometry(0.36, 0.045, 12, 32);
        const ribbonMat = attachVerdantToRoseShader(
            new THREE.MeshStandardMaterial({ color: 0xF6B0BB, roughness: 0.4 })
        );
        const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);
        ribbon.rotation.x = Math.PI * 0.5;
        ribbon.position.y = -0.25;
        root.add(ribbon);

        // Place Roses
        const flowerSpecs = [
            { pos: [0, 1.32, 0.05], rot: [0.08, 0, 0], color: 0xF6B0BB, scale: 1.15 },
            { pos: [-0.52, 1.16, 0.25], rot: [0.32, 0.4, 0.25], color: 0xF1C8CB, scale: 0.96 },
            { pos: [0.54, 1.14, 0.22], rot: [0.28, -0.4, -0.24], color: 0xECE0DA, scale: 0.98 },
            { pos: [-0.36, 1.24, -0.38], rot: [-0.26, 0.2, 0.22], color: 0xF1C8CB, scale: 0.92 },
            { pos: [0.38, 1.22, -0.35], rot: [-0.25, -0.2, -0.2], color: 0xF6B0BB, scale: 0.95 },
            { pos: [0, 0.96, 0.52], rot: [0.55, 0, 0], color: 0xF1C8CB, scale: 0.88 }
        ];

        flowerSpecs.forEach((spec, idx) => {
            const rose = buildRose(spec.color, spec.scale);
            rose.position.set(...spec.pos);
            rose.rotation.set(...spec.rot);
            root.add(rose);
            swayTargets.push({ mesh: rose, baseRot: rose.rotation.clone(), phase: idx * 0.9 });
        });

        // Place Foliage Leaves
        for (let i = 0; i < 9; i++) {
            const angle = (i / 9) * Math.PI * 2;
            const leaf = buildLeaf(0.95 + (i % 3) * 0.12);
            leaf.position.set(Math.cos(angle) * 0.62, 0.72, Math.sin(angle) * 0.62);
            leaf.rotation.y = -angle + Math.PI * 0.5;
            leaf.rotation.x = 0.75;
            root.add(leaf);
            swayTargets.push({ mesh: leaf, baseRot: leaf.rotation.clone(), phase: i * 0.7 });
        }

        // Floating Petals / Fireflies
        const particleCount = 65;
        const pGeo = new THREE.BufferGeometry();
        const pPos = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
            pPos[i * 3] = (Math.random() - 0.5) * 4.8;
            pPos[i * 3 + 1] = Math.random() * 3.2 - 0.4;
            pPos[i * 3 + 2] = (Math.random() - 0.5) * 4.0;
        }
        pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
        const pMat = attachVerdantToRoseShader(
            new THREE.PointsMaterial({ color: 0xF6B0BB, size: 0.055, transparent: true, opacity: 0.75 })
        );
        const particles = new THREE.Points(pGeo, pMat);
        scene.add(particles);

        // Drag-to-rotate Orbit
        let isDragging = false;
        let prevX = 0;
        let prevY = 0;
        let targetRotY = 0.25;
        let targetRotX = 0.08;

        const onPointerDown = (e) => {
            isDragging = true;
            prevX = e.clientX;
            prevY = e.clientY;
        };
        const onPointerMove = (e) => {
            if (!isDragging) return;
            const dx = e.clientX - prevX;
            const dy = e.clientY - prevY;
            prevX = e.clientX;
            prevY = e.clientY;
            targetRotY += dx * 0.009;
            targetRotX = Math.max(-0.45, Math.min(0.45, targetRotX + dy * 0.006));
        };
        const onPointerUp = () => { isDragging = false; };

        canvas.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);

        const onResize = () => {
            if (!container) return;
            const w = container.clientWidth;
            const h = container.clientHeight || 480;
            if (!w) return;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
        };
        window.addEventListener("resize", onResize);
        requestAnimationFrame(onResize);

        let bloomStart = performance.now();
        let rafId = 0;
        let isInView = true;
        let isPageVisible = !document.hidden;

        function resetBloom() {
            bloomStart = performance.now();
            shaderUniforms.uColorReveal.value = 0.0;
            root.scale.setScalar(0.35);
            if (options.onReset) options.onReset();
        }

        resetBloom();

        function animate(now) {
            if (!isInView || !isPageVisible) {
                rafId = 0;
                return;
            }
            rafId = requestAnimationFrame(animate);
            const elapsed = (now - bloomStart) * 0.001;

            // 1) Bloom scale + Verdant -> Rose color reveal over 4.2s
            const growProgress = Math.min(1, elapsed / 2.6);
            const easeOut = 1 - Math.pow(1 - growProgress, 3);
            root.scale.setScalar(0.35 + 0.65 * easeOut);

            const colorProgress = Math.min(1, Math.max(0, (elapsed - 0.8) / 3.4));
            shaderUniforms.uColorReveal.value = colorProgress * colorProgress * (3 - 2 * colorProgress);

            if (options.onProgress) options.onProgress(elapsed, shaderUniforms.uColorReveal.value);

            // 2) Gentle idle rotation & drag damping
            if (!isDragging) targetRotY += 0.0022;
            root.rotation.y += (targetRotY - root.rotation.y) * 0.08;
            root.rotation.x += (targetRotX - root.rotation.x) * 0.08;

            swayTargets.forEach((item) => {
                item.mesh.rotation.z = item.baseRot.z + Math.sin(elapsed * 1.4 + item.phase) * 0.03;
            });

            particles.rotation.y = elapsed * 0.06;
            renderer.render(scene, camera);
        }

        const ensureLoop = () => {
            if (isInView && isPageVisible && !rafId) {
                rafId = requestAnimationFrame(animate);
            }
        };

        const onVisibilityChange = () => {
            isPageVisible = !document.hidden;
            ensureLoop();
        };
        document.addEventListener("visibilitychange", onVisibilityChange);

        let observer = null;
        if (typeof IntersectionObserver !== "undefined") {
            observer = new IntersectionObserver((entries) => {
                isInView = entries[0]?.isIntersecting !== false;
                ensureLoop();
            }, { threshold: 0.05 });
            observer.observe(canvas);
        }

        ensureLoop();

        activeCleanup = () => {
            if (rafId) cancelAnimationFrame(rafId);
            if (observer) observer.disconnect();
            document.removeEventListener("visibilitychange", onVisibilityChange);
            canvas.removeEventListener("pointerdown", onPointerDown);
            window.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("pointerup", onPointerUp);
            window.removeEventListener("resize", onResize);
            renderer.dispose();
        };

        return { resetBloom, destroy: activeCleanup };
    }

    global.VTRBouquet = { mount };
})(window);
