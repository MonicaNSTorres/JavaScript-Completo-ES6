import ValidarCPF from "./validar_cpf.js";

const cpf = document.querySelector('#cpf');
const validar = new ValidarCPF(cpf).iniciar();

console.log(validar.validar('488.495.188-38'));

console.log(validar);