const prompt = require("prompt-sync")();

console.log("Bem vindo ao banco do Thiago")

console.log()

console.log("Se você deseja vizualizar seu Saldo digite: 1")

console.log("Se você deseja fazer um deposito digite: 2")

console.log("Se você deseja efetuar um saque digite: 3")

console.log("Encerrar Digite: 4")

console.log("Se você deseja descubrir seu IMC Digite: 5")

console.log("Se deseja vizualizar sua idade digite: 6")


let respostaDoUsario = Number(prompt("Escolha um numero: "))
let saldo = 450
if (respostaDoUsario === 1) {
    console.log(`Seu Saldo é: ${saldo}`)
} else if (respostaDoUsario === 2) {
    let resp = Number(prompt("Digite o Valor que você deseja depositar: "))
    console.log(saldo + resp)
} else if (respostaDoUsario === 3) {
    let valor = Number(prompt("Digite qual o valor de saque: "))
    if (valor > saldo) {
        console.log("Você não tem esse valor em saldo")
        return
    }
    console.log(saldo - valor)
} else if (respostaDoUsario === 4) {
    console.log("Encerrado")
}
// calculando seu imc
if (respostaDoUsario === 5) {
    let peso = Number(prompt("Digite seu Peso: "));
    let altura = parseFloat(prompt("Digite sua Altura: "))
    let IMC = peso / (altura * altura)
    if (IMC <= 18.5) {
        console.log("abaixo do Peso")
    } else if (IMC <= 25) {
        console.log('Peso Normal')
    } else if (IMC <= 30) {
        console.log('Sobrepeso')
    } else if (IMC <= 35) {
        console.log('Obesidade grau I')
    } else if (IMC <= 40) {
        console.log('Obesidade grau II')
    } else {
        console.log('Obesidade grau III')
    }
    console.log(`seu imc é de: ${IMC}`)
}
async function verificar() {
    if (respostaDoUsario === 6) {
        const hoje = new Date()
        const dataDigitada = prompt("Digite sua data de Nascimento: ")
        const [dia, mes, ano] = dataDigitada.split("/")
        const dataNascimento = new Date(ano, mes - 1, dia);
        console.log(dataNascimento.toLocaleDateString("pt-BR"));

        let idade = hoje.getFullYear() - dataNascimento.getFullYear()

        let mesAtual = hoje.getMonth() + 1;
        let mesNascimento = dataNascimento.getMonth() + 1;

        let diaAtual = hoje.getDate()
        let diaNascimento = dataNascimento.getDate()

        let meses = hoje.getMonth() - dataNascimento.getMonth()
        let dias = hoje.getDate() - dataNascimento.getDate()

        const verificarIdade = new Promise((resolve, reject) => {
            if (
                Number(dia) === dataNascimento.getDate() &&
                Number(mes) === dataNascimento.getMonth() + 1 &&
                Number(ano) === dataNascimento.getFullYear()
            ) {
                resolve("Sucesso");
            } else {
                reject("Erro: Por favor, insira uma data de nascimento válida");
                return
            }
        });
        try {
            const resultado = await verificarIdade
            console.log(resultado)
            if (mesAtual < mesNascimento) {
                idade--;
            } else if (mesAtual === mesNascimento) {
                if (diaAtual < diaNascimento) {
                    idade--;
                }
            }

            if (idade < 18) {
                console.log("Menor de Idade")
            } else {
                console.log("Maior de Idade")
            }

            console.log(`Você tem ${idade} anos, ${meses} meses e ${dias} dias`)
        } catch (erro) {
            console.log(erro)
        }
    }
}
verificar()
