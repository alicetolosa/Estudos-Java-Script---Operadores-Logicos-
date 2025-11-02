/*
TABELA E (END): SÓ SERA VERDADEIRO QUANDO AS DUAS CONDIÇOES FOREM VERDADEIRAS

TRUE + TRUE = TRUE
TRUE + FALSE= FALSE
FALSE + TRUE = FALSE
FALSE + FALSE = FALSE 

SINAL : && E
*/



const a = 2
const b = 2

console.log(a === b && a <= b)// A é identico a B = TRUE, e, A é menor ou igual a  B - RESULTADO:TRUE
console.log(a === b && a < b) // A é identico a B = TRUE, e, A é menor que B = FALSE - RESULTADO: FALSE
console.log(a > b && a === b) // A é menor que B = FALSE, e, A é identico a B = TRUE - RESULTADO: FALSE
console.log(a > b && a < b) // A é menor que B = FALSE, e, A é maior que B= FALSE - RESULTADO: FALSE 
