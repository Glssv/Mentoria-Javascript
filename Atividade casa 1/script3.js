const precoDoJogo = 150;
let economiaAtual = 40;
const depositoSemanal = 15;
let semanas = 0;

 while(economiaAtual < precoDoJogo){
    economiaAtual += depositoSemanal
    semanas++
 }
console.log(`semnaas necessarias: ${semanas}`)
 console.log(`valor economizado: ${economiaAtual}`)