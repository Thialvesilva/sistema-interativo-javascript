const prompt = require("prompt-sync")();
//saldo

async function consultarSaldo(db, usuarioId) {
  const conta = await db.get("SELECT saldo FROM conta WHERE  usuario_id = ?", [
    usuarioId,
  ]);
  console.log(`Saldo: ${conta.saldo} reais`);
}

async function deposito(db, usuarioId) {
  let valor = Number(prompt("Qual o valor que deseja depositar: "));
  if (isNaN(valor) || valor <= 0) {
    console.log("valor de deposito inválido");
    return;
  }

  const conta = await db.get("SELECT saldo FROM conta WHERE usuario_id = ?", [
    usuarioId,
  ]);
  const novoSaldo = conta.saldo + valor;

  await db.run("UPDATE conta SET saldo = ? WHERE usuario_id = ?", [
    novoSaldo,
    usuarioId,
  ]);
  console.log("Depósito realizado: ", novoSaldo);
}

async function saque(db, usuarioId) {
  let sacar = Number(prompt("Quanto você deseja sacar do seu saldo: "));
  if (isNaN(sacar) || sacar <= 0) {
    console.log("Você não possui esse valor para saque");
    return;
  }

  const conta = await db.get("SELECT saldo FROM conta WHERE usuario_id = ?", [
    usuarioId,
  ]);
  if (sacar > conta.saldo) {
    console.log("Você não possui esse valor para saque");
    return;
  }

  const novoSaldo = conta.saldo - sacar;
  await db.run("UPDATE conta SET saldo = ? WHERE usuario_id = ?", [
    novoSaldo,
    usuarioId,
  ]);
  console.log("Saque realizado: ", novoSaldo);
}

function Encerrar() {
  console.log("Encerrado!");
}

// calculando seu imc
function calcularIMC() {
  let peso = Number(prompt("Digite seu Peso: "));
  let altura = parseFloat(prompt("Digite sua Altura: "));
  let IMC = peso / (altura * altura);
  if (IMC <= 18.5) {
    console.log("abaixo do Peso");
  } else if (IMC <= 25) {
    console.log("Peso Normal");
  } else if (IMC <= 30) {
    console.log("Sobrepeso");
  } else if (IMC <= 35) {
    console.log("Obesidade grau I");
  } else if (IMC <= 40) {
    console.log("Obesidade grau II");
  } else {
    console.log("Obesidade grau III");
  }
  console.log(`seu imc é de: ${IMC}`);
}

//Calular Idade
async function CalcularIdade(db, usuarioId) {
  const hoje = new Date();

  const usuario = await db.get(
    "SELECT idade FROM usuarios WHERE id = ?",
    [usuarioId]
  );

  let dia, mes, ano;

  if (usuario.idade) {
    // já tem salva (formato aaaa-mm-dd)
    [ano, mes, dia] = usuario.idade.split("-");
  } else {
    // primeira vez: pede e valida
    const dataDigitada = prompt("Digite sua data de Nascimento (dd/mm/aaaa): ");
    [dia, mes, ano] = dataDigitada.split("/");

    const teste = new Date(ano, mes - 1, dia);
    const valida =
      Number(dia) === teste.getDate() &&
      Number(mes) === teste.getMonth() + 1 &&
      Number(ano) === teste.getFullYear();

    if (!valida) {
      console.log("Erro: Por favor insira uma data válida");
      return;
    }

    await db.run("UPDATE usuarios SET idade = ? WHERE id = ?", [
      `${ano}-${mes.padStart(2, "0")}-${dia.padStart(2, "0")}`,
      usuarioId,
    ]);
  }

  const dataNascimento = new Date(ano, mes - 1, dia);
  console.log(dataNascimento.toLocaleDateString("pt-BR"));

  let idade = hoje.getFullYear() - dataNascimento.getFullYear();
  let meses = hoje.getMonth() - dataNascimento.getMonth();
  let dias = hoje.getDate() - dataNascimento.getDate();

  if (dias < 0) {
    meses--;
    dias += 30;
  }

  if (meses < 0) {
    meses += 12;
    idade--;
  }

  console.log(idade < 18 ? "Menor de Idade" : "Maior de Idade");
  console.log(`Você tem ${idade} anos, ${meses} meses e ${dias} dias`);
}

module.exports = {
  consultarSaldo,
  deposito,
  saque,
  Encerrar,
  calcularIMC,
  CalcularIdade,
};
