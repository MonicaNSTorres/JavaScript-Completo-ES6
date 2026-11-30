//Parametro
//muito comum ver codigo assim
function perimetroForma(lado, totalLados = 4){
    return lado * totalLados;
};

console.log(perimetroForma(10));
console.log(perimetroForma(10, 2));//ainda posso definir dois argumentos


//Arguments
//é um objeto array like
function perimetro(lado, totalLados = 4){
    const argArray = Array.from(arguments);
    argArray.forEach((arg)=>{
        console.log(arg);
    });
    return lado * totalLados;
};

console.log(perimetro(10));


//Parametro Rest
//colocando os tres pontos na frente, ele recebe todos os parametros que eu definir
function anunciaGanhadores(premios, ...ganhadores){//como n sei quantos ganhadores sao, eu passo assim
    ganhadores.forEach((ganhador)=>{
        console.log(`${ganhador} ganhou um ${premios}`)
    })
}

console.log(anunciaGanhadores('carro', 'pedro', 'nathalia', 'maria'));


//Spread
//a diferença é que não utilizamos ele como parametro
const fruta = ['Banana', 'Maça', 'Laranja'];
const legumes = ['Alface', 'Tomate'];

const comida = [...fruta, ...legumes];
console.log(comida);


//Spread Argument
//o Spread pode ser muito útil para funções que recebem uma lista de argumentos ao invés de uma array
const listaNumeros = [1,13,21,12,55,2,3,43];

const numeroMaxLista = Math.max(...listaNumeros);

console.log(numeroMaxLista);


//Transformar em Array
//posso transformar sem passar o Array.from
const btns = document.querySelectorAll('button');

const btnsArray = [...btns];

console.log(btnsArray);



//EXERCICIOS
// Reescreva a função utilizando
// valores iniciais de parâmetros com ES6
function createButton(background = 'blue', color = 'red') {
  const buttonElement = document.createElement('button');
  buttonElement.style.background = background;
  buttonElement.style.color = color;
  return buttonElement;
} 

const redButton = createButton();
console.log(redButton);

// Utilize o método push para inserir as frutas ao final de comidas.
const frutas = ['Banana', 'Uva', 'Morango'];
const comidas = ['Pizza', 'Batata'];

comidas.push('Cenoura', 'Batata', ...frutas);

console.log(comidas);