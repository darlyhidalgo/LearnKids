const vocales = require('../data/vocales');

// Consultar todas las vocales
const obtenerVocales = (req, res) => {
    res.status(200).json(vocales);
};

// Consultar una vocal por su ID
const obtenerVocalPorId = (req, res) => {
    const id = parseInt(req.params.id);

    const vocal = vocales.find(item => item.id === id);

    if (!vocal) {
        return res.status(404).json({
            mensaje: "Vocal no encontrada"
        });
    }

    res.status(200).json(vocal);
};

module.exports = {
    obtenerVocales,
    obtenerVocalPorId
};