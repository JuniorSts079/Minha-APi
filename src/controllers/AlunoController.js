const db = require('../database');

module.exports = {

    // Listar todos os alunos
    index(req, res) {
        db.all("SELECT * FROM alunos", [], (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(rows);
        });
    },

    // Criar um aluno
    create(req, res) {
        const { id, nome, matricula, nomeDaMae, sexo, turno } = req.body;
        if (!id || !nome || !matricula) {
            return res.status(400).json({ error: "ID, nome e matrícula são obrigatórios" });
        }

        db.run(
            `INSERT INTO alunos (id, nome, matricula, nomeDaMae, sexo, turno) VALUES (?, ?, ?, ?, ?, ?)`,
            [id, nome, matricula, nomeDaMae, sexo, turno],
            function(err) {
                if (err) return res.status(500).json({ error: err.message });
                res.status(201).json({ id, nome, matricula, nomeDaMae, sexo, turno });
            }
        );
    },

    // Atualizar um aluno
    update(req, res) {
        const { id } = req.params;
        const { nome, matricula, nomeDaMae, sexo, turno } = req.body;

        db.run(
            `UPDATE alunos SET nome = ?, matricula = ?, nomeDaMae = ?, sexo = ?, turno = ? WHERE id = ?`,
            [nome, matricula, nomeDaMae, sexo, turno, id],
            function(err) {
                if (err) return res.status(500).json({ error: err.message });
                if (this.changes === 0) return res.status(404).json({ error: "Aluno não encontrado" });
                res.json({ id, nome, matricula, nomeDaMae, sexo, turno });
            }
        );
    },

    // Deletar um aluno
    delete(req, res) {
        const { id } = req.params;

        db.run(
            `DELETE FROM alunos WHERE id = ?`,
            [id],
            function(err) {
                if (err) return res.status(500).json({ error: err.message });
                if (this.changes === 0) return res.status(404).json({ error: "Aluno não encontrado" });
                res.status(204).send();
            }
        );
    }

};