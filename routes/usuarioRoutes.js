

const express = require('express');
const router = express.Router();
const userController = require('../controllers/usuarioController');

router.get('/saludo', userController.getSaludo);
router.post('/usuario', userController.createUser);
router.put('/usuario/:id', userController.updateUser);
router.delete('/usuario/:id', userController.deleteUser);
router.get('/params/:parametro', userController.getUserByParams);
router.get('/query', userController.getUserByQuery);

module.exports = router;