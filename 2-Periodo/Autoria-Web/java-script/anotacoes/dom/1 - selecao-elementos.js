// --- 3. SELEÇÃO DE ELEMENTOS (DOM) ---
// Aqui o objetivo é "achar" elementos que já existem no HTML para poder ler ou alterar depois.

// querySelector: recebe um seletor CSS (classe, tag, id, descendente) e retorna o PRIMEIRO elemento encontrado.
// Se não achar nada, retorna null.
const menuLista = document.querySelector('.navegacao ul'); // Busca a <ul> dentro de .navegacao
const botaoMenu = document.querySelector('.menu-toggle'); // Busca o primeiro elemento com classe menu-toggle

// getElementById: busca direto pelo atributo id (não precisa colocar '#').
// É bem direto quando você já tem um id único no HTML.
const tituloPrincipal = document.getElementById('tituloPrincipal');

// Guarda de segurança: evita TypeError caso o script rode em uma página que não tem esse elemento.
if (tituloPrincipal) {
  // textContent lê ou altera apenas o texto interno (sem interpretar tags HTML).
  console.log('Título encontrado:', tituloPrincipal.textContent);
}