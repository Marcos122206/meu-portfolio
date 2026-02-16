// Espera o DOM carregar completamente
document.addEventListener('DOMContentLoaded', () => {

    // 1. Efeito de Navbar Fixa com Sombra ao rolar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '1rem 10%';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.padding = '1.5rem 10%';
            navbar.style.background = '#fff';
        }
    });

    // 2. Animação de Revelação (Reveal) ao rolar a página
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Seleciona seções e cards para animar
    const animatedElements = document.querySelectorAll('.section, .project-card');
    animatedElements.forEach(el => {
        el.classList.add('hidden'); // Começa invisível
        observer.observe(el);
    });

    // 3. Log de boas-vindas no console (um toque de dev!)
    console.log("%c Portfólio carregado com sucesso! 🚀", "color: #ff0000; font-weight: bold; font-size: 14px;");
});

const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

