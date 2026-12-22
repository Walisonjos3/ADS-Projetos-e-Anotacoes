// --- 1. TIPOS DE DADOS ---

// Primitivos: string, number, boolean, null, undefined
const nome = "Walison"; // Aspas simples/duplas para texto simples
const idade = 19;
const ativo = true;
let valorNulo = null; // Ausência intencional de valor
let naoDefinido; // Declarada, mas sem valor atribuído

// Template literals (crase): interpolação e quebra de linha
const apresentacao = `Aluno: ${nome}
Idade: ${idade}`;
console.log(apresentacao);

// Objeto (chave-valor)
const aluno = {
  nome: "Walison",
  curso: "ADS",
  semestre: 2,
};
console.log("Objeto aluno:", aluno);
console.log("Curso:", aluno.curso);

// Array (lista)
const linguagens = ["Python", "Java", "JavaScript"];
linguagens.push("SQL");
console.log("Array linguagens:", linguagens);
console.log("Primeiro item:", linguagens[0]);
