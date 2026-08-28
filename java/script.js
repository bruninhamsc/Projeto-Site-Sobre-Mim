// Alternar Modo Escuro / Claro
const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Mensagem ao enviar o formulário (exemplo simples)
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Impede o envio real do formulário
    alert("Mensagem enviada com sucesso! (Isso é apenas um exemplo local).");
    contactForm.reset();
});

// Fechar janelas (exemplo simples, sem persistência)
const closeButtons = document.querySelectorAll('.close');

closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        button.closest('.window').style.display = 'none';
    });
});