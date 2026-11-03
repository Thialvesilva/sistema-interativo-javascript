const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

async function conectarAoBanco() {
  const db = await open({
    filename: "./banco.db",
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL UNIQUE,
        idade INTEGER
    )
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS conta (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER NOT NULL,
        saldo REAL NOT NULL DEFAULT 0,
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
    )
  `);

    await db.run("DELETE FROM conta WHERE usuario_id = 4");
    
  return db;
}

module.exports = conectarAoBanco;