const notas = [
  [6.5, 7.2, 6.8],
  [4.3, 5.6, 6.0],
  [7.8, 8.1, 9.3],
];

let soma =0;
let media = 0

for (let i = 0; i < notas.length; i++){
    soma = notas[i].reduce((acumulador, valor) => acumulador + valor, 0)
    media = soma / 3
    console.log(media.toFixed(1))
}
