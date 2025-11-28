const db = require('./database');

db.run(`
    CREATE TABLE IF NOT EXISTS alunos (
        id TEXT PRIMARY KEY,
        nome TEXT NOT NULL,
        matricula TEXT NOT NULL,
        nomeDaMae TEXT,
        sexo INTEGER,
        turno INTEGER
    )
`);

console.log("Tabela de alunos criada!");
