//Referencia da Seleção
//é possível utilizarmos o $& durante o momento da substituição para fazermos uma referência a seleção
const referenciaSelecao = /Java/g;

console.log('PHP e Java são linguagens diferentes'.replace(referenciaSelecao, '--$&Script'));