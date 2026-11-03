const conectarAoBanco = require("./database.js");

async function apagar() {
    const db = await conectarAoBanco();

    const r1 = await db.run("DELETE FROM conta WHERE usuario_id = 4");
    console.log("Contas apagadas:", r1.changes);

    const r2 = await db.run("DELETE FROM usuarios WHERE id = 4");
    console.log("Usuários apagados:", r2.changes);

    await db.close();
}

apagar();