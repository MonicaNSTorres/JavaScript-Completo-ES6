//Iterable
//são objetos que possuem o metodo [Symbol.iterator]
const api = fetch('https://thesimpsonsapi.com/api/characters/1');

api.then((headers)=>{
    console.log(headers);//se eu olhar no console, vai aparecer: Symbol(Symbol.iterator)
});


//For Of
//por isso é importante saber se um objeto é interavel ou não, para conseguir
//usar o for of. Ele faz um loop por cada um dos valores desse objeto
const frutas = ['Banana', 'Maça', 'Laranja'];

for (const fruta of frutas){
    console.log(fruta);
};


//Spread e For Of
//podemos manipular cada um dos elementos do objeto iteravel
const btns = document.querySelectorAll('button');

for (const btn of btns){
    btn.style.color = 'white';
    btn.style.backgroundColor = 'teal';
    btn.style.border = '2px solid teal';
    btn.style.padding = '10px 40px';     
};

console.log(...btns);//com spread eu faço o console log em cada um dos botoes


//For In
//é uma forma de fazer um loop por um objeto que não é interavel
for(const ap in api){
    console.log(ap);
};

const carros = {
    marca: 'Honda',
    modelo: 'HRV',
    ano: 2019
};

for(const carro in carros){
    console.log(carros[carro]);
};


//Arrays e For In
//uma Array é um objeto, porém a chave de cada valor é igual ao seu index
for(const f in frutas){
    console.log(frutas[f]);
};


//com for in eu posso mostrar chave e valor:
const btnUnico = document.querySelector('button');
const btnStyles = getComputedStyle(btnUnico);//pega a estilização desse botao

for(const style in btnStyles){
    console.log(`${style}: ${btnStyles[style]}`);//vai me retornar a propriedade e valor
};


//EXERCICIOS
// Crie 4 li's na página
// Utilizando o for...of
// adicione uma classe a cada li
const li = document.querySelectorAll('li');

for(const l of li){
    l.classList.add('ativa');
};

console.log(li);

// Utilize o for...in para listar
// todos as propriedades e valores
// do objeto window
const objetoWin = window;

for(const propriedade in objetoWin){
    console.log(`Exercicio: ${propriedade}: ${objetoWin[propriedade]}`);
};
