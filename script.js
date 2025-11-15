gsap.registerPlugin(ScrollTrigger);

// ==== START SCREEN, AUDIO & TRANSICIÓN ==== //
const startScreen = document.getElementById('start-screen');
const startButton = document.getElementById('start-button');
const musicToggle = document.getElementById('music-toggle');
const musicIcon = document.getElementById('music-icon');
const backgroundMusic = document.getElementById('background-music');
let musicPlaying = false;

// Función para mostrar el control de música y reproducir la pista
function showMusicControl() {
    if (musicToggle) musicToggle.classList.remove('hidden');
}

// Transición principal al hacer click en INICIAR
if (startButton) {
    startButton.addEventListener('click', () => {
        // Efecto de explosión breve para la transición
        createStartExplosion();
        // Pequeña animación de botón, luego una gran transición
        const tl = gsap.timeline();

        tl.to('.start-btn', { duration: 0.25, scale: 1.12, ease: 'power2.out' })
          .to('.start-btn', { duration: 0.25, scale: 0, ease: 'power2.in' })
          .to('.diamond-logo', { duration: 0.8, scale: 3, rotation: 1440, opacity: 0, ease: 'power2.in' }, '-=0.35')
          .to('.start-title', { duration: 0.8, opacity: 0, y: -100, ease: 'power2.in' }, '-=0.6')
          .to('#start-screen', { duration: 1.2, opacity: 0, scale: 1.5, ease: 'power2.in', onComplete: () => {
                // Remover start-screen del flujo y permitir scroll
                if (startScreen) startScreen.style.display = 'none';
                showMusicControl();
          } }, '-=0.6');

        // Reproducir música (manejar autoplay bloqueado)
        if (backgroundMusic) {
            backgroundMusic.currentTime = 0;
            const promise = backgroundMusic.play();
            if (promise !== undefined) {
                promise.then(() => {
                    musicPlaying = true;
                    console.log('[AUDIO] Reproduciendo asriel.mp3');
                }).catch(err => {
                    console.warn('[AUDIO] Autoplay bloqueado:', err);
                });
            }
        }

        function createStartExplosion() {
            const colors = ['#ffd700', '#66a6ff', '#ffffff', '#ffaa00'];
            for (let i = 0; i < 80; i++) {
                const particle = document.createElement('div');
                particle.style.position = 'fixed';
                particle.style.left = '50%';
                particle.style.top = '50%';
                const size = Math.random() * 10 + 4;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.borderRadius = '50%';
                particle.style.background = colors[Math.floor(Math.random() * colors.length)];
                particle.style.boxShadow = `0 0 20px ${particle.style.background}`;
                particle.style.zIndex = '100000';
                particle.style.pointerEvents = 'none';
                startScreen.appendChild(particle);

                const angle = (Math.PI * 2 * i) / 80;
                const velocity = Math.random() * 600 + 300;

                gsap.to(particle, {
                    duration: 1.5,
                    x: Math.cos(angle) * velocity,
                    y: Math.sin(angle) * velocity,
                    opacity: 0,
                    ease: 'power2.out',
                    onComplete: () => particle.remove()
                });
            }
        }

        // Después de la transición, hacer scroll suave a la historia
        setTimeout(() => {
            const scene1 = document.getElementById('scene1');
            if (scene1) window.scrollTo({ top: scene1.offsetTop, behavior: 'smooth' });
        }, 1100);
    });
} else {
    console.warn('[START] No existe #start-button en el DOM.');
}

// Control de música: reproducir/pausar
if (musicToggle) {
    musicToggle.addEventListener('click', () => {
        if (!backgroundMusic) return;
        if (musicPlaying) {
            backgroundMusic.pause();
            musicIcon.textContent = '▶';
            musicPlaying = false;
        } else {
            backgroundMusic.play().then(() => {
                musicIcon.textContent = '⏸';
                musicPlaying = true;
            }).catch(err => {
                console.warn('[AUDIO] Error al reproducir:', err);
            });
        }
    });
}

// ==== Developers buttons: Back to top and accessibility ====
const backToTop = document.getElementById('back-to-top');
const devIg1 = document.getElementById('dev-ig-1');
const devIg2 = document.getElementById('dev-ig-2');

if (backToTop) {
    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// GSAP: animar el bloque de developers cuando entra en vista para hacerlo más visible
try {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        gsap.from('.developers', {
            scrollTrigger: {
                trigger: '.developers',
                start: 'top 95%'
            },
            opacity: 0,
            y: 80,
            duration: 1.2,
            ease: 'power3.out'
        });
    }
} catch (err) {
    console.warn('[GSAP] Developers animation failed:', err);
}

// placeholders: open link in new tab when user sets href
[devIg1, devIg2].forEach(btn => {
    if (btn) {
        btn.addEventListener('click', (e) => {
            const href = btn.getAttribute('href');
            if (!href || href === '#') {
                e.preventDefault();
                alert('Por favor añade el enlace de Instagram del desarrollador en el atributo href.');
            }
        });
    }
});

// Canvas de estrellas
const canvas = document.getElementById('stars-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = document.body.scrollHeight;

const stars = [];
for (let i = 0; i < 600; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 3,
        speed: Math.random() * 1.2 + 0.2,
        twinkle: Math.random() * Math.PI * 2
    });
}

function animateStars() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        
        const twinkleOpacity = Math.sin(star.twinkle) * 0.5 + 0.5;
        ctx.fillStyle = `rgba(255, 255, 255, ${twinkleOpacity})`;
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#ffffff';
        ctx.fill();
        
        star.y += star.speed;
        star.twinkle += 0.02;
        
        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }
    });
    
    requestAnimationFrame(animateStars);
}
animateStars();

// Redimensionar canvas cuando cambia el tamaño de la ventana
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = document.body.scrollHeight;
});

// Animación de entrada del título
gsap.from('.title', {
    duration: 2.5,
    scale: 0,
    rotation: 720,
    ease: 'back.out(2)'
});

gsap.from('.intro-text', {
    duration: 2,
    opacity: 0,
    y: 80,
    delay: 1.5
});

// Configurar animaciones de scroll para todos los elementos
const revealElements = document.querySelectorAll('.reveal-text');

revealElements.forEach((element, index) => {
    gsap.from(element, {
        scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            end: 'top 20%',
            toggleActions: 'play none none reverse',
            markers: false
        },
        opacity: 0,
        y: 100,
        duration: 1.2,
        ease: 'power3.out',
        delay: index % 3 * 0.2
    });
});

// Animaciones especiales para cada escena
const scenes = document.querySelectorAll('.scroll-section');

scenes.forEach((scene, index) => {
    const sceneNum = index + 1;
    
    // Animación de entrada general de la escena
    gsap.from(scene, {
        scrollTrigger: {
            trigger: scene,
            start: 'top 80%',
            end: 'top 20%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: 'power2.out'
    });

    // Efectos especiales según la escena
    if (sceneNum === 2) {
        const darkEnergy = scene.querySelector('.dark-energy');
        const distortion = scene.querySelector('.distortion-wave');
        
        gsap.to(darkEnergy, {
            scrollTrigger: {
                trigger: scene,
                start: 'top 70%',
                end: 'bottom 30%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0.3,
            duration: 2,
            ease: 'power2.inOut'
        });

        gsap.to(distortion, {
            scrollTrigger: {
                trigger: scene,
                start: 'top 70%',
                end: 'bottom 30%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0.15,
            duration: 2,
            ease: 'power2.inOut'
        });

        ScrollTrigger.create({
            trigger: scene,
            start: 'top 50%',
            onEnter: () => {
                createParticles(scene, 15, '#8b0000');
                createShockwave(scene, '#8b0000');
            }
        });
    }

    if (sceneNum === 3) {
        const flash = scene.querySelector('.revelation-flash');
        const darkEnergy = scene.querySelector('.dark-energy');
        
        gsap.to(darkEnergy, {
            scrollTrigger: {
                trigger: scene,
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0.4,
            duration: 2
        });

        ScrollTrigger.create({
            trigger: scene,
            start: 'top 50%',
            onEnter: () => {
                gsap.to(flash, {
                    duration: 0.2,
                    opacity: 1,
                    onComplete: () => {
                        gsap.to(flash, { duration: 1, opacity: 0 });
                    }
                });
                createParticles(scene, 20, '#ffd700');
            }
        });
    }

    if (sceneNum === 4 || sceneNum === 9 || sceneNum === 10) {
        const crystal = scene.querySelector('.crystal');
        
        if (crystal) {
            gsap.to(crystal, {
                scrollTrigger: {
                    trigger: scene,
                    start: 'top 60%',
                    toggleActions: 'play none none reverse'
                },
                width: sceneNum === 10 ? 600 : sceneNum === 9 ? 500 : 300,
                height: sceneNum === 10 ? 600 : sceneNum === 9 ? 500 : 300,
                opacity: sceneNum === 10 ? 0.3 : sceneNum === 9 ? 1 : 0.9,
                duration: 3,
                ease: 'power4.out'
            });

            ScrollTrigger.create({
                trigger: scene,
                start: 'top 50%',
                onEnter: () => {
                    const color = sceneNum === 10 ? '#00ffff' : sceneNum === 9 ? '#ffffff' : '#66a6ff';
                    const count = sceneNum === 10 ? 50 : 30;
                    createParticles(scene, count, color);
                    createShockwave(scene, color);
                }
            });
        }
    }

    if (sceneNum === 6) {
        const darkEnergy = scene.querySelector('.dark-energy');
        
        gsap.to(darkEnergy, {
            scrollTrigger: {
                trigger: scene,
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0.7,
            duration: 2
        });

        ScrollTrigger.create({
            trigger: scene,
            start: 'top 50%',
            onEnter: () => {
                createLightning(scene);
                createParticles(scene, 20, '#ff0000');
                createShockwave(scene, '#ff0000');
            }
        });
    }

    if (sceneNum === 7 || sceneNum === 14) {
        ScrollTrigger.create({
            trigger: scene,
            start: 'top 50%',
            onEnter: () => {
                for (let i = 0; i < 15; i++) {
                    setTimeout(() => {
                        createCodeStream(scene);
                    }, i * 200);
                }
                createParticles(scene, 15, '#4a90e2');
            }
        });
    }

    if (sceneNum === 13 || sceneNum === 16 || sceneNum === 18) {
        const logo = scene.querySelector('.team-logo');
        
        if (logo) {
            gsap.to(logo, {
                scrollTrigger: {
                    trigger: scene,
                    start: 'top 60%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 1,
                scale: sceneNum === 18 ? 1.5 : sceneNum === 16 ? 1.3 : 1.2,
                rotation: sceneNum === 18 ? 1080 : sceneNum === 16 ? 720 : 360,
                duration: 3,
                ease: 'back.out(1.5)'
            });

            ScrollTrigger.create({
                trigger: scene,
                start: 'top 50%',
                onEnter: () => {
                    createShockwave(scene, '#ffd700');
                    createParticles(scene, 25, '#ffd700');
                }
            });
        }
    }

    if (sceneNum === 5 || sceneNum === 11 || sceneNum === 17) {
        ScrollTrigger.create({
            trigger: scene,
            start: 'top 50%',
            onEnter: () => {
                for (let i = 0; i < 20; i++) {
                    setTimeout(() => {
                        createHopeSparkRising(scene);
                    }, i * 150);
                }
            }
        });
    }
});

// Funciones de efectos de partículas
function createParticles(scene, count, color) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.background = color;
        particle.style.boxShadow = `0 0 15px ${color}`;
        particle.style.width = (Math.random() * 6 + 2) + 'px';
        particle.style.height = particle.style.width;
        scene.appendChild(particle);

        gsap.to(particle, {
            duration: 2 + Math.random() * 3,
            y: -600 - Math.random() * 400,
            x: (Math.random() - 0.5) * 300,
            opacity: 0,
            rotation: Math.random() * 360,
            ease: 'power1.out',
            onComplete: () => particle.remove()
        });
    }
}

function createLightning(scene) {
    const lightning = document.createElement('div');
    lightning.className = 'lightning';
    lightning.style.left = Math.random() * 100 + '%';
    scene.appendChild(lightning);

    gsap.to(lightning, {
        duration: 0.1,
        opacity: 1,
        repeat: 5,
        yoyo: true,
        onComplete: () => lightning.remove()
    });
}

function createShockwave(scene, color) {
    const shockwave = document.createElement('div');
    shockwave.className = 'shockwave';
    shockwave.style.borderColor = color;
    scene.appendChild(shockwave);

    gsap.to(shockwave, {
        duration: 1.5,
        width: 1000,
        height: 1000,
        opacity: 0,
        ease: 'power2.out',
        onComplete: () => shockwave.remove()
    });
}

function createCodeStream(scene) {
    const codeTexts = [
        'function unite()', 'const hope = true', 'while(fighting)',
        'if(together)', 'return victory', 'async saveWorld()',
        'let courage = infinity', 'const team = diamond', 'export hope'
    ];
    
    const code = document.createElement('div');
    code.className = 'code-stream';
    code.textContent = codeTexts[Math.floor(Math.random() * codeTexts.length)];
    code.style.left = Math.random() * 100 + '%';
    code.style.top = Math.random() * 100 + '%';
    scene.appendChild(code);

    gsap.to(code, {
        duration: 2 + Math.random() * 2,
        y: -400,
        opacity: 0,
        ease: 'power1.out',
        onComplete: () => code.remove()
    });
    
    gsap.to(code, {
        duration: 0.1,
        opacity: 1,
        repeat: 20,
        yoyo: true
    });
}

function createHopeSparkRising(scene) {
    const spark = document.createElement('div');
    spark.className = 'hope-spark';
    spark.style.left = Math.random() * 100 + '%';
    spark.style.top = '100%';
    scene.appendChild(spark);

    gsap.to(spark, {
        duration: 2 + Math.random() * 2,
        y: -window.innerHeight,
        x: (Math.random() - 0.5) * 200,
        opacity: 0,
        ease: 'power1.out',
        onComplete: () => spark.remove()
    });
}
