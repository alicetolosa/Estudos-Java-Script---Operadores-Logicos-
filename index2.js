/*A operação OU (OR) retorna verdadeiro se pelo menos uma das condições for verdadeira.
Só será falsa quando as duas forem falsas.

TRUE + TRUE =  TRUE
TRUE + FALSE = TRUE 
FALSE + TRUE = TRUE 
FALSE + FALSE = FALSE

SINAL : || OU
*/ 

const a = 2
const b = 2
console.log(a===b || a<=b) //A é identico á B: TRUE, E, A é menor ou igual a B: TRUE : VERDADEIRO
console.log(a ===b || a<b)//A é identico a B: true, e, A é menor que B: false = TRUE 
console.log(a > b || a ===b)//A é maior que B: false, e, A é identico a B: true = TRUE
console.log(a > b || a < b)//A é maior que B: false, e, A é menor que B: False = FALSE
