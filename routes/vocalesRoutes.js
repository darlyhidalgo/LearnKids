
const express = require('express');
const router = express.Router();

const {
    obtenerVocales,
    obtenerVocalPorId
} = require('../controllers/vocalesController');

// Consultar todas las vocales
router.get('/', obtenerVocales);

// Consultar una vocal por su ID
router.get('/:id', obtenerVocalPorId);

module.exports = router;
