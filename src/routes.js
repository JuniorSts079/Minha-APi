const express = require('express');
const router = express.Router();
const AlunoController = require('./controllers/AlunoController');

router.get('/alunos', AlunoController.index);
router.post('/alunos', AlunoController.create);
router.put('/alunos/:id', AlunoController.update);
router.delete('/alunos/:id', AlunoController.delete);

module.exports = router;