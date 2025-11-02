/*
NÃO (NOT) — o operador lógico que inverte o valor lógico de uma expressão.

RESULTADO TRUE -> FALSE
RESUTALDO FALSE -> TRUE

SINAL !() not
*/ 

const a = 3
const b = 3

console.log(!(a===b))//A é identico a B: true, e ao negar a expressão com !(), passa a ser false.
console.log(!(a<b))//A é menor que B: false, e ao negar a expressão com !(), passa a ser true.