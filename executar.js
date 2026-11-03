const prompt = require("prompt-sync")();

console.log("Bem vindo ao banco do Thiago");
console.log()
let resp = prompt("Digite seu nome para continuarmos: ")

console.log("1 - Consultar saldo");
console.log("2 - Depositar");
console.log("3 - Sacar");
console.log("4 - Encerrar");
console.log("5 - Calcular IMC");
console.log("6 - Consultar idade");

console.log();

let respostaDoUsario = Number(prompt("Escolha um numero: "));

const { CalcularIdade, consultarSaldo, deposito, saque, Encerrar, calcularIMC  } = require("./validador.js");

if(respostaDoUsario === 1){
    consultarSaldo();
}

if(respostaDoUsario === 2){
    deposito()
}

if(respostaDoUsario === 3){
    saque()
}

if(respostaDoUsario === 4){
    Encerrar()
}

if (respostaDoUsario === 5){
    calcularIMC()
}

if (respostaDoUsario === 6) {
    CalcularIdade();
}