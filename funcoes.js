/* =========================================
   QUADCORE - Scroll Animations
   Arquivo: scroll-animations.js
   Adicione ao final do <body>:
   <script src="scroll-animations.js"></script>
========================================= */

/* ----------------------------------------
   1. INTERSECTION OBSERVER - Reveal geral
---------------------------------------- */
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visivel');
            revealObserver.unobserve(entry.target); // anima só uma vez
        }
    });
}, observerOptions);

/* ----------------------------------------
   2. ELEMENTOS QUE SERÃO ANIMADOS
---------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {

    // --- Seções de conteúdo (O que Fazemos, Quem Somos, etc.) ---
    document.querySelectorAll('.secao-conteudo h1, .secao-conteudo p').forEach((el, i) => {
        el.classList.add('reveal-fade-up');
        el.style.transitionDelay = `${i * 0.12}s`;
        revealObserver.observe(el);
    });

    // --- Cards de Serviços (entram em cascata) ---
    document.querySelectorAll('.card').forEach((card, i) => {
        card.classList.add('reveal-card');
        card.style.transitionDelay = `${i * 0.15}s`;
        revealObserver.observe(card);
    });

    // --- Título da seção de serviços ---
    const servicosTitulo = document.querySelector('.servicos h1');
    if (servicosTitulo) {
        servicosTitulo.classList.add('reveal-fade-up');
        revealObserver.observe(servicosTitulo);
    }

    // --- Seção de contato ---
    document.querySelectorAll('.formulario-content h1, .formulario-content p').forEach((el, i) => {
        el.classList.add('reveal-fade-up');
        el.style.transitionDelay = `${i * 0.15}s`;
        revealObserver.observe(el);
    });

    const formBox = document.querySelector('.formulario-box');
    if (formBox) {
        formBox.classList.add('reveal-slide-right');
        revealObserver.observe(formBox);
    }

    // --- Footer ---
    document.querySelectorAll('.footer-col').forEach((col, i) => {
        col.classList.add('reveal-fade-up');
        col.style.transitionDelay = `${i * 0.1}s`;
        revealObserver.observe(col);
    });
});

/* ----------------------------------------
   3. PARALLAX SUAVE NO HERO
---------------------------------------- */
const hero = document.querySelector('.inicio');
const heroTexto = document.querySelector('.inicio-texto');
const heroImg = document.querySelector('.inicio-img');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Parallax no texto do hero
    if (heroTexto && scrollY < window.innerHeight) {
        heroTexto.style.transform = `translateY(${scrollY * 0.25}px)`;
        heroTexto.style.opacity = 1 - (scrollY / (window.innerHeight * 0.8));
    }

    // Parallax na imagem (direção oposta, mais lento)
    if (heroImg && scrollY < window.innerHeight) {
        heroImg.style.transform = `translateY(${scrollY * 0.12}px)`;
    }
});

/* ----------------------------------------
   4. INDICADOR DE PROGRESSO DE SCROLL
---------------------------------------- */
const progressBar = document.createElement('div');
progressBar.id = 'scroll-progress';
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / total) * 100;
    progressBar.style.width = `${progress}%`;
});

/* ----------------------------------------
   5. HEADER: encolhe ao scrollar
---------------------------------------- */
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        header.classList.add('header-compacto');
    } else {
        header.classList.remove('header-compacto');
    }
});

/* ----------------------------------------
   6. CONTADOR ANIMADO (seção "Quem Somos")
      Adiciona contadores opcionais
---------------------------------------- */
function animarContador(el) {
    const alvo = parseInt(el.dataset.alvo);
    const duracao = 1800;
    const inicio = performance.now();

    function atualizar(agora) {
        const progresso = Math.min((agora - inicio) / duracao, 1);
        const easeOut = 1 - Math.pow(1 - progresso, 3);
        el.textContent = Math.floor(easeOut * alvo) + (el.dataset.sufixo || '');
        if (progresso < 1) requestAnimationFrame(atualizar);
    }
    requestAnimationFrame(atualizar);
}

const contadorObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animarContador(entry.target);
            contadorObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('[data-alvo]').forEach(el => {
    contadorObserver.observe(el);
});

/* ----------------------------------------
   7. EFEITO MAGNÉTICO NOS BOTÕES
---------------------------------------- */
document.querySelectorAll('.btn-cta, .btn-header, button[type="submit"]').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
        btn.style.transition = 'transform 0.4s ease';
    });
});

/* ----------------------------------------
   8. INJEÇÃO DE ESTILOS DAS ANIMAÇÕES
---------------------------------------- */
const style = document.createElement('style');
style.textContent = `

/* --- Barra de Progresso de Scroll --- */
#scroll-progress {
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    width: 0%;
    background: linear-gradient(90deg, #2FA39A, #4A7FB5);
    z-index: 9999;
    transition: width 0.1s linear;
    box-shadow: 0 0 8px rgba(47, 163, 154, 0.6);
}

/* --- Header Compacto --- */
header {
    transition: height 0.35s ease, background 0.35s ease, box-shadow 0.35s ease;
}
header.header-compacto {
    height: 70px !important;
    background: rgba(5, 25, 60, 0.97) !important;
    box-shadow: 0 4px 24px rgba(0,0,0,0.4) !important;
}
header.header-compacto img {
    height: 55px !important;
}

/* --- Classes base para reveal --- */
.reveal-fade-up {
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 0.75s ease, transform 0.75s ease;
}
.reveal-card {
    opacity: 0;
    transform: translateY(50px) scale(0.97);
    transition: opacity 0.6s ease, transform 0.6s ease;
}
.reveal-slide-right {
    opacity: 0;
    transform: translateX(60px);
    transition: opacity 0.8s ease, transform 0.8s ease;
}

/* --- Estado visível (ativado pelo Observer) --- */
.reveal-fade-up.visivel,
.reveal-card.visivel,
.reveal-slide-right.visivel {
    opacity: 1;
    transform: none;
}

/* --- Hover nos cards (reforço) --- */
.card {
    transition: border-color 0.3s, transform 0.35s cubic-bezier(.22,.61,.36,1), box-shadow 0.35s ease, opacity 0.6s ease;
}

/* --- Suavidade geral no hero parallax --- */
.inicio-texto {
    will-change: transform, opacity;
}
.inicio-img {
    will-change: transform;
}

`;
document.head.appendChild(style);
