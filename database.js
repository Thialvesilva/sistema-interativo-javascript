const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

async function conectarAoBanco() {
  const db = await open({
    filename: "./banco.db",
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS conta (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER NOT NULL,
        saldo INTEGER NOT NULL DEFAULT 45000,
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
    )
`);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        idade INTEGER NOT NULL
    )
`);

  return db;
} 

module.exports = conectarAoBanco;