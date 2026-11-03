const prompt = require("prompt-sync")();
const conectarAoBanco = require("./database.js");
const { CalcularIdade, consultarSaldo, deposito, saque, Encerrar, calcularIMC } = require("./validador.js");

async function main() {
    const db = await conectarAoBanco();

    console.log("Bem vindo ao banco do Thiago\n");
    let nome = prompt("Digite seu nome para continuarmos: ").trim();
    nome = nome.charAt(0).toUpperCase() + nome.slice(1).toLowerCase(); // "gabriel" vira "Gabriel"

    // Procura o usuário; se não existir, cadastra
    let usuario = await db.get("SELECT * FROM usuarios WHERE nome = ?", [nome]);

    if (!usuario) {
        const resultado = await db.run("INSERT INTO usuarios (nome) VALUES (?)", [nome]);
        await db.run("INSERT INTO conta (usuario_id, saldo) VALUES (?, 0)", [resultado.lastID]);
        usuario = { id: resultado.lastID, nome };
        console.log(`Cadastro realizado! Bem-vindo, ${nome}.`);
    } else {
        console.log(`Que bom te ver de novo, ${nome}!`);
    }

    let opcao = 0;

    while (opcao !== 4) {
        console.log("\n1 - Consultar saldo");
        console.log("2 - Depositar");
        console.log("3 - Sacar");
        console.log("4 - Encerrar");
        console.log("5 - Calcular IMC");
        console.log("6 - Consultar idade\n");

        opcao = Number(prompt("Escolha um numero: "));

        if (opcao === 1) await consultarSaldo(db, usuario.id);
        else if (opcao === 2) await deposito(db, usuario.id);
        else if (opcao === 3) await saque(db, usuario.id);
        else if (opcao === 4) Encerrar();
        else if (opcao === 5) calcularIMC();
        else if (opcao === 6) CalcularIdade();
        else console.log("Opção inválida");
    }

    await db.close();
}

main();