const prompt = require("prompt-sync")();

console.log("Bem vindo ao banco do Thiago");

console.log("Se você deseja visualizar seu Saldo digite: 1");
console.log("Se você deseja fazer um deposito digite: 2");
console.log("Se você deseja efetuar um saque digite: 3");
console.log("Encerrar Digite: 4");
console.log("Se você deseja descobrir seu IMC Digite: 5");
console.log("Se deseja visualizar sua idade digite: 6");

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