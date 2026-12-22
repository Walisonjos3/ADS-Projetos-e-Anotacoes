// --- 4. EVENT LISTENER ---

const botaoTema = document.querySelector('#alternar-tema');

if (botaoTema) {
  // addEventListener(evento, callback):
  // - 1º argumento: nome do evento ('click', 'submit', 'change'...)
  // - 2º argumento: função executada toda vez que o evento acontece.
  botaoTema.addEventListener('click', () => {
    console.log('Botão de tema clicado.'); // Feedback simples para testar no console
  });
}