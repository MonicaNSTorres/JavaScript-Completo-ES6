//Destructuring
//permite a desestruturação de Arrays e Objetos
//atribuindo suas propriedades a novas variáveis
const carro = {
    modelo: 'HRV',
    marca: 'Honda',
    ano: 2019
}

const {modelo, marca} = carro;//com a desestruturação, eu posso passar o que quero sem repetir 'carro'

console.log(modelo, marca);

//vantagem de usar destructuring na pratica
const cliente = {
    nome: 'Mônica',
    compras: {
        digitais: {
            livros: ['Livro 1', 'Livro 2'],
            videos: ['Videos JS', 'Videos HTML']
        },
        fisicas: {
            cadernos: ['Caderno 1']
        }
    }
};

//const {livros, videos} = cliente.compras.digitais;

//console.log(videos);


//é possivel alinhar a desestruturação com nesting
const {digitais, fisicas, digitais:{livros, videos}} = cliente.compras;

console.log(digitais);

//para caso de undefined, eu posso atribuir um valor na hora do destructing
const {nome, email = 'monica@monica.com'} = cliente;
console.log(email);


//Destructing Arrays
//podemos desestruturar arrays
const frutas = ['Manga', 'Maça', 'Laranja'];

const [primeira, segunda] = frutas;

console.log(primeira);


//Declaração de Variaveis
const [primeiro, segundo, terceiro] = ['item 1', 'item 2', 'item 3'];
console.log(primeiro);


//Argumento Desestruturado
//se uma função espera receber como argumento um objeto, 
//podemos desestruturar ele no momento da declaração
function handleKeyboard({key}) {
  console.log(key);
}

document.addEventListener('keyup', handleKeyboard);


//EXERCICIOS
// Extraia o backgroundColor, color e margin do btn
const btn = document.querySelector('button');
const btnStyles = getComputedStyle(btn);

const {backgroundColor, color, margin} = btnStyles;

console.log(backgroundColor, color, margin);

// Troque os valores das variáveis abaixo
let cursoAtivo = 'JavaScript';
let cursoInativo = 'HTML';

[cursoAtivo, cursoInativo] = [cursoInativo, cursoAtivo];

console.log(cursoAtivo, cursoInativo);

// Corrija o erro abaixo
const cachorro = {
  nome: 'Bob',
  raca: 'Labrador',
  cor: 'Amarelo'
}

const {cor: bobcor} = cachorro;

console.log(bobcor);