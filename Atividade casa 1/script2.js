const estoque = [
  { nome: "Caderno A4 ", quantidade: 35 },
  { nome: "Caneta Azul ", quantidade: 8 },
  { nome: "Clipes Médios ", quantidade: 120 },
  { nome: "Bloco de Notas ", quantidade: 4 },
  { nome: "Borracha Branca ", quantidade: 58 },
  { nome: "Lápis HB ", quantidade: 9 },
];

let ProdutosParaReabastecer = [];

for (let i = 0; i < estoque.length; i++) {
  if (estoque[i].quantidade < 10) {
    ProdutosParaReabastecer += estoque[i].nome;
  }
}

console.log(ProdutosParaReabastecer);
