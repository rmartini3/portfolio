// =================================================================================
// FUNÇÃO GENÉRICA PARA FUNDO ANIMADO
// =================================================================================

// =================================================================================
// LÓGICA DO TEMA (APLICAÇÃO IMEDIATA)
// =================================================================================
const themeManager = {
  apply(theme) {
    document.body.dataset.theme = theme;
    sessionStorage.setItem('theme', theme);
    this.updateIcons(theme);
  },

  toggle() {
    const newTheme = document.body.dataset.theme === 'light' ? 'dark' : 'light';
    this.apply(newTheme);
  },

  updateIcons(theme) {
    document.querySelectorAll('#theme-toggle').forEach(button => {
      const sunIcon = button.querySelector('.sun');
      const moonIcon = button.querySelector('.moon');
      if (!sunIcon || !moonIcon) return;

      if (theme === 'dark') {
        sunIcon.classList.remove('visible');
        moonIcon.classList.add('visible');
      } else {
        sunIcon.classList.add('visible');
        moonIcon.classList.remove('visible');
      }
      button.setAttribute('aria-pressed', theme === 'dark');
      button.setAttribute('aria-label', theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro');
    });
  },

  listenForClicks() {
    // Usa delegação de eventos para funcionar com botões clonados
    document.body.addEventListener('click', (event) => {
      if (event.target.closest('#theme-toggle')) {
        this.toggle();
      }
    });
  }
};

// Uma nova sessão começa no escuro; a escolha permanece ao navegar nesta aba.
(() => {
  const savedTheme = sessionStorage.getItem('theme');
  const initialTheme = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark';
  themeManager.apply(initialTheme);
})();


// =================================================================================
// ANIMAÇÕES GLOBAIS E EVENT LISTENERS
// =================================================================================
document.addEventListener('DOMContentLoaded', () => {
  /**
   * Animação de fade-in para seções ao rolar a página.
   */
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('main > section, .sobre-info, .timeline-item, .habilidade, .cert-card, .card-projeto').forEach(el => el.classList.add('visible'));
  }

  const fadeInObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeInObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 }) : null;

  document.querySelectorAll('main > section, .sobre-info, .timeline-item, .habilidade, .cert-card, .card-projeto').forEach(el => {
    if (fadeInObserver) fadeInObserver.observe(el);
  });

  // =================================================================================
  // SELETOR DE TEMA (INICIALIZAÇÃO)
  // =================================================================================
  themeManager.listenForClicks();
  themeManager.updateIcons(document.body.dataset.theme); // Garante que os ícones estejam corretos no carregamento

});

/*
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    const sunIcon = themeToggle.querySelector('.sun');
    const moonIcon = themeToggle.querySelector('.moon');

    const updateIcons = (theme) => {
        if(!sunIcon || !moonIcon) return;
        if (theme === 'light') {
            sunIcon.classList.remove('visible');
            moonIcon.classList.add('visible');
        } else {
            sunIcon.classList.add('visible');
            moonIcon.classList.remove('visible');
        }
    };

    // Update icons on initial load
    updateIcons(document.body.dataset.theme);

    themeToggle.addEventListener('click', () => {
        const newTheme = document.body.dataset.theme === 'light' ? 'dark' : 'light';
        applyTheme(newTheme);
        updateIcons(newTheme);
    });
  }
*/
