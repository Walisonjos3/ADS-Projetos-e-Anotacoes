// --- 5. CLASSES (classList) E PERSISTÊNCIA (localStorage) ---

const CHAVE_TEMA = 'tema_preferido'; // Nome da chave usada no armazenamento local do navegador
const botaoToggle = document.querySelector('.menu-toggle'); // Botão que abre/fecha o menu
const listaNavegacao = document.querySelector('.navegacao ul'); // Lista que recebe ou perde a classe

if (botaoToggle && listaNavegacao) {
  botaoToggle.addEventListener('click', () => {
    // classList.toggle('active'):
    // - Se 'active' NÃO estiver na lista, adiciona e retorna true.
    // - Se 'active' JÁ estiver, remove e retorna false.
    const estaAtivo = listaNavegacao.classList.toggle('active');

    // try/catch: protege contra erros de permissão ou bloqueio de storage (ex.: modo restrito/iframe).
    try {
      // localStorage.setItem(chave, valor): salva uma string que sobrevive ao recarregar a página.
      localStorage.setItem(CHAVE_TEMA, estaAtivo ? 'ativo' : 'inativo');
    } catch (erro) {
      console.warn('Não foi possível salvar no localStorage:', erro);
    }
  });
}