// brand.js - Injects complex SVG assets into the DOM

const SVGS = {
    mainLogo: `
        <svg viewBox="0 0 400 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#C9A84C" />
                    <stop offset="50%" stop-color="#E8CC7A" />
                    <stop offset="100%" stop-color="#C9A84C" />
                </linearGradient>
                <linearGradient id="cyanSmoke" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stop-color="#7DD4F0" stop-opacity="0" />
                    <stop offset="50%" stop-color="#7DD4F0" stop-opacity="0.8" />
                    <stop offset="100%" stop-color="#7DD4F0" stop-opacity="0" />
                </linearGradient>
                <filter id="glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>
            
            <!-- Cyan Calligraphy Smoke -->
            <path d="M180,30 Q190,10 200,20 T220,10 Q210,30 200,25 T180,30" fill="url(#cyanSmoke)" opacity="0.8">
                <animate attributeName="d" 
                         values="M180,30 Q190,10 200,20 T220,10 Q210,30 200,25 T180,30;
                                 M175,25 Q195,5 205,25 T215,5 Q205,25 195,20 T175,25;
                                 M180,30 Q190,10 200,20 T220,10 Q210,30 200,25 T180,30" 
                         dur="4s" repeatCount="indefinite"/>
            </path>
            
            <!-- Wordmark -->
            <text x="200" y="75" font-family="'Cormorant Garamond', serif" font-size="52" font-weight="600" text-anchor="middle" fill="url(#goldGrad)" style="text-shadow: 0 4px 15px rgba(201,168,76,0.2);">
                Veloura
            </text>
            
            <!-- Subtitle -->
            <text x="200" y="100" font-family="'Josefin Sans', sans-serif" font-size="12" font-weight="500" letter-spacing="4" text-anchor="middle" fill="#C9A84C">
                · GRILL & MANDI ·
            </text>
            
            <!-- Arabian Majlis Badge -->
            <g transform="translate(300, 25)">
                <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#C9A84C" stroke-width="1.5" />
                <text x="0" y="-6" font-family="'Cormorant Garamond', serif" font-size="8" font-style="italic" text-anchor="middle" fill="#0A1A3D">by</text>
                <text x="0" y="4" font-family="'Josefin Sans', sans-serif" font-size="6" font-weight="700" text-anchor="middle" fill="#0A1A3D">ARABIAN</text>
                <text x="0" y="12" font-family="'Josefin Sans', sans-serif" font-size="6" font-weight="700" text-anchor="middle" fill="#0A1A3D">MAJLIS</text>
            </g>
        </svg>
    `,

    lantern: `
        <svg viewBox="0 0 100 150" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <filter id="lanternGlow">
                    <feGaussianBlur stdDeviation="5" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>
            <g stroke="#C9A84C" stroke-width="2" fill="none">
                <!-- Chain -->
                <line x1="50" y1="0" x2="50" y2="20" />
                <!-- Top Cap -->
                <path d="M40,20 L60,20 L55,35 L45,35 Z" fill="#0A1A3D" />
                <circle cx="50" cy="18" r="3" fill="#C9A84C" />
                <!-- Main Body -->
                <path d="M35,35 L65,35 L75,80 L60,120 L40,120 L25,80 Z" fill="rgba(10,26,61,0.8)" />
                <!-- Inner Light -->
                <polygon points="40,40 60,40 65,80 55,115 45,115 35,80" fill="rgba(245,166,35,0.2)" stroke="none" filter="url(#lanternGlow)">
                    <animate attributeName="fill" values="rgba(245,166,35,0.1); rgba(245,166,35,0.4); rgba(245,166,35,0.1)" dur="3s" repeatCount="indefinite" />
                </polygon>
                <!-- Central Flame -->
                <path d="M50,90 Q45,80 50,70 Q55,80 50,90 Z" fill="#F5A623" stroke="none" filter="url(#lanternGlow)">
                    <animate attributeName="d" values="M50,90 Q45,80 50,70 Q55,80 50,90 Z; M50,90 Q48,78 50,65 Q52,78 50,90 Z; M50,90 Q45,80 50,70 Q55,80 50,90 Z" dur="1s" repeatCount="indefinite"/>
                </path>
                <!-- Base -->
                <path d="M35,120 L65,120 L55,130 L45,130 Z" fill="#0A1A3D" />
                <!-- Ornaments -->
                <line x1="25" y1="80" x2="75" y2="80" stroke-opacity="0.5" />
                <line x1="40" y1="120" x2="60" y2="120" stroke-width="4" />
            </g>
        </svg>
    `,

    heroDivider: `
        <svg viewBox="0 0 1200 100" preserveAspectRatio="none" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,100 L600,0 L1200,100 Z" fill="#112252" opacity="0.8"/>
            <path d="M0,100 L600,20 L1200,100 Z" fill="#112252" />
            <path d="M0,100 L600,20 L1200,100" stroke="#C9A84C" stroke-width="2" stroke-opacity="0.5" fill="none"/>
        </svg>
    `,

    mandala: `
        <svg viewBox="0 0 300 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <g stroke="#C9A84C" stroke-width="1" fill="none" opacity="0.6">
                <circle cx="150" cy="150" r="140" stroke-dasharray="4 4" />
                <circle cx="150" cy="150" r="120" />
                <path d="M150,30 L175,125 L270,150 L175,175 L150,270 L125,175 L30,150 L125,125 Z" />
                <path d="M65,65 L125,125 M235,65 L175,125 M65,235 L125,175 M235,235 L175,175" stroke-opacity="0.3" />
                <circle cx="150" cy="150" r="60" fill="#0A1A3D" />
                <circle cx="150" cy="150" r="50" stroke-width="2" />
            </g>
            <text x="150" y="145" font-family="'Cormorant Garamond', serif" font-size="14" font-weight="600" text-anchor="middle" fill="#E8CC7A">Veloura</text>
            <text x="150" y="160" font-family="'Josefin Sans', sans-serif" font-size="8" text-anchor="middle" fill="#C9A84C">CHARCOAL & FLAME</text>
            
            <!-- Orbiting elements -->
            <circle cx="150" cy="10" r="4" fill="#F5A623" filter="drop-shadow(0 0 5px #F5A623)" />
            <circle cx="150" cy="290" r="4" fill="#F5A623" filter="drop-shadow(0 0 5px #F5A623)" />
            <circle cx="10" cy="150" r="4" fill="#7DD4F0" filter="drop-shadow(0 0 5px #7DD4F0)" />
            <circle cx="290" cy="150" r="4" fill="#7DD4F0" filter="drop-shadow(0 0 5px #7DD4F0)" />
        </svg>
    `,

    locationArch: `
        <svg viewBox="0 0 400 100" preserveAspectRatio="none" width="100%" height="100px" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,0 L0,100 L400,100 L400,0 Q200,150 0,0 Z" fill="#060D1F" />
            <path d="M0,0 Q200,150 400,0" stroke="#C9A84C" stroke-width="2" stroke-opacity="0.5" fill="none"/>
            <circle cx="200" cy="75" r="4" fill="#C9A84C" />
            <circle cx="150" cy="65" r="3" fill="#C9A84C" opacity="0.6"/>
            <circle cx="250" cy="65" r="3" fill="#C9A84C" opacity="0.6"/>
        </svg>
    `
};

document.addEventListener('DOMContentLoaded', () => {
    // Inject SVGs into their respective containers
    
    // Navbar Logo
    const navLogo = document.getElementById('nav-logo');
    if (navLogo) navLogo.innerHTML = SVGS.mainLogo;
    
    // Hero Logo
    const heroLogo = document.getElementById('hero-logo');
    if (heroLogo) heroLogo.innerHTML = SVGS.mainLogo;
    
    // Footer Logo
    const footerLogo = document.getElementById('footer-logo');
    if (footerLogo) footerLogo.innerHTML = SVGS.mainLogo;
    
    // Hero Lantern
    const heroLantern = document.getElementById('hero-lantern');
    if (heroLantern) {
        heroLantern.innerHTML = SVGS.lantern;
        Object.assign(heroLantern.style, {
            position: 'absolute', bottom: '50px', right: '5vw', width: '150px', height: '225px', opacity: '0.8', zIndex: '10'
        });
    }

    // Hero Divider
    const heroDivider = document.getElementById('hero-divider');
    if (heroDivider) {
        heroDivider.innerHTML = SVGS.heroDivider;
        Object.assign(heroDivider.style, {
            position: 'absolute', bottom: '-2px', left: '0', width: '100%', height: '80px', zIndex: '10'
        });
    }

    // Mandala
    const mandala = document.getElementById('mandala-visual');
    if (mandala) mandala.innerHTML = SVGS.mandala;

    // Location Arches
    ['arch-nilambur', 'arch-edakkara'].forEach(id => {
        const arch = document.getElementById(id);
        if (arch) {
            arch.innerHTML = SVGS.locationArch;
            Object.assign(arch.style, {
                position: 'absolute', top: '0', left: '0', width: '100%', zIndex: '1'
            });
        }
    });

    // Location Lanterns
    ['lantern-nilambur', 'lantern-edakkara'].forEach(id => {
        const lantern = document.getElementById(id);
        if (lantern) {
            lantern.innerHTML = SVGS.lantern;
            Object.assign(lantern.style, {
                position: 'absolute', bottom: '20px', right: '20px', width: '60px', height: '90px', opacity: '0.3', zIndex: '1'
            });
        }
    });

    // Footer Lantern
    const footLantern = document.getElementById('footer-lantern');
    if (footLantern) {
        footLantern.innerHTML = SVGS.lantern;
        Object.assign(footLantern.style, {
            position: 'absolute', bottom: '20%', left: '5%', width: '100px', height: '150px', opacity: '0.2', zIndex: '1'
        });
    }
    
    // Empty State Lantern
    const emptyLantern = document.getElementById('empty-lantern');
    if (emptyLantern) {
        emptyLantern.innerHTML = SVGS.lantern;
        Object.assign(emptyLantern.style, {
            width: '80px', height: '120px', margin: '0 auto 1rem', opacity: '0.5'
        });
    }
});
