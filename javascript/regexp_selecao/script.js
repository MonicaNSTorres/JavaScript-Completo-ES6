//Regular Expression
//Regexp ou Regex são expressões utilizadas para realizarmos buscas / substituições de padrões 
//em strings. Os padrões devem ser colocados entre //. 
//Geralmente vamos utilizá-las nos métodos .replace() e .split().
const texto = 'Curso Completo de JavaScript ES6';
const novoTexto = texto.replace(/a/, 'b');//com o replace eu troco o primeiro a que encontrar
console.log(novoTexto);


/*const novaFrase = texto.replaceAll(/a/, 'l');
console.log(novaFrase);*/


//Literal
//posso procurar pela palavra literal e substituir
console.log('JavaScript'.replace(/Java/, 'Type'));


//Flag: g
//é uma função para modificar a regular expression
//com o g significa que eu quero selecionar global
const flagG = /a/g;//quero selecionar todos os 'a' e substituir

console.log('JavaScript'.replace(flagG, 'i'));


//Flag: i
//faz com que o case seja ignorado, ou seja, não diferencia entre maiuscula e minuscula
const flagI = /O/gi;

console.log('O rapaza do caminhão do OVO veio deixar aqui na porta'.replace(flagI, 'w'));


//Character Class
//Se colocarmos os caracteres entre colchetes, estamos definindo uma 
//classe. /[ab]/ irá procurar por a ou por b.


//Character Class e Especiais
//Podemos utilizar caracteres que não são alfanuméricos dentro da classe. 
//Mas fique atento, pois existem diversos casos especiais para os mesmos.
const characterClassEsp = /[-.]/g;

console.log('488.495.188-38'.replace(characterClassEsp, ''));


//Um ou Outro
//posso combinar caracteres literais com uma classe para buscar as variações
const umOuoutro = /Bra[sz]il/g;

console.log('Brasil é com z: Brazil'.replace(umOuoutro, 'Prazer'));


//De A à Z
//quando colocamos o traço, ele vai fazer daquilo que eu determinei ate o final
//por exemplo, eu posso procurar de [a-z] ou [1-9]
const az = /[a-z]/g;

const varios = /[A-Za-z0-9]/g;//posso selecionar maiuscula, minuscula e numeros tudo de uma vez

console.log('JavaScript é uma linguagem de programação'.replace(varios, '0'));


//Negar
//Utilizando o acento circunflexo podemos negar caracteres. Ou seja, pegue tudo que não seja [^a]
const negar = /[^a-z]/g;

console.log('Brasil é com z: Brazil'.replace(negar, ''));


//Ponto
//seleciona qualquer caracter, menos quebra de linha
//Procura: todos os caracteres menos quebra de linha
const ponto = /./g;

console.log('JavaScript é a linguagem.'.replace(ponto, '0'));


//Word
//o \w irá selecionar qualquer caracter alfanumérico e o underline. É a mesma coisa que [A-Za-z0-9_]
const word = /\w/g;

console.log('O Guarda-Chuva custa R$ 23,00'.replace(word, '-'));


//Quantificador
//É possível selecionar caracteres seguidos, como /bbb/g irá selecionar apenas bbb. 
//Com as chaves podemos indicar a repetição /b{3}/g. 
//Agora ele está fazendo uma seleção completa e não caracter por caracter.

// Procura: 4 a's seguidos
const quantificador = /bbb/g;
const quantificadorpAlt = /b{3}/g;
const quantificadorMinMax = /b{1,3}/g;//min e max

console.log('Vamos assistir ao bbb?'.replace(quantificador, 'a'));
console.log('Vamos assistir ao bbb?'.replace(quantificadorpAlt, 'a'));
console.log('Vamos assistir ao bbb?'.replace(quantificadorMinMax, 'a'));


//+Mais
//o sinal de + significa que devemos selecionar quando existir pelo menos uma ou mais ocorrências
//procura: dígitos em ocorrência de um ou mais
const mais = /\d+/g;

'222.333.222.42'.replace(mais, 'X');

//procura: Começa com d, seguido por uma ou mais letras.
const regexpLetras = /d\w+/g;

'Dígitos, dados, desenhos, Dito, d'.replace(regexpLetras, 'X');


//Opcional
//o sinal ? significa que o caracter é opcional, pode ou não existir
const opcional = /regexp?/g;

console.log('Qual é o certo, regexp ou regex?'.replace(opcional, 'Regular Expression'));


//Alternado
//o sinal | irá selecionar um ou outro. java|php
const alternado = /java|php/gi;//case sensitive

console.log('PHP e Java são linguagens diferentes'.replace(alternado, 'X'));


//Word Boundary
//o sinal \b irá indicar que pretendemos fazer uma seleção que 
//deve ter início e fim de não caracteres \w
const regexp = /java/gi;
'Java não é JavaScript.'.replace(regexp, 'X');

//procura: java (case insensitive)
const regexpBoundary = /\bjava\b/gi;
'Java não é JavaScript.'.replace(regexpBoundary, 'X');

//procura: Dígitos em sequência, que estejam isolados
const regexpDigito = /\b\d+\b/gi;
'O Restaurante25 na Rua 3, custa R$ 32,00'.replace(regexpDigito, 'X');

'11_22 33-44 55é66 77e88'.replace(regexpDigito, 'X');


//Anchor Beginning
//com o ^ é possível informar que a busca deve ser iniciada no início da linha
const anchorBeginning = /^\w+/g;

console.log(`andre@origamid.com
contato@origamid.com`.replace(anchorBeginning, 'X'));


//Anchor End
//com o $ é possível informar que a busca deve ser iniciada no final da linha
const anchorEnd = /\w+$/g;

console.log(`andre@origamid.com
contato@origamid.com`.replace(anchorEnd, 'X'));


//Line Feed
//o \n irá selecionar o final de uma linha, quando criamos uma nova
const lineFeed = /\n/g;

console.log(`andre@origamid.com\ncontato@origamid.com`.replace(lineFeed, '---'));

console.log(`andre@origamid.com
contato@origamid.com`.replace(lineFeed, 'X'));


//Unicode
//O \u irá selecionar o respectivo caracter unicode, de acordo com o código passado em \uXXXX. 
//Ex: \u0040 seleciona o @.
const unicode = /\u0040|\u00A9/g;//procura: @ ou ©

console.log('andre@origamid.com ©'.replace(unicode, '---'));
