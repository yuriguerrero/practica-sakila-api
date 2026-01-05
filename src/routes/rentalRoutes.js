const express = require('express');
const router = express.Router();
const { Rental } = require('../models');

// 6. POST: Crear Alquiler
router.post('/', async (req, res) => {
    try {
        // Necesitas enviar inventory_id y customer_id en el JSON
        const newRental = await Rental.create(req.body);
        res.status(201).json(newRental);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// 10. GET: Listar todos los alquileres
router.get('/', async (req, res) => {
    try {
        const rentals = await Rental.findAll({ limit: 50 });
        res.json(rentals);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 7. GET: Alquiler por ID
router.get('/:id', async (req, res) => {
    try {
        const rental = await Rental.findByPk(req.params.id);
        if (!rental) return res.status(404).json({ message: 'Alquiler no encontrado' });
        res.json(rental);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 8. PUT: Devolver película (Marcar return_date)
router.put('/:id/return', async (req, res) => {
    try {
        const rental = await Rental.findByPk(req.params.id);
        if (!rental) return res.status(404).json({ message: 'Alquiler no encontrado' });

        // Actualizamos fecha de devolución a "AHORA"
        await rental.update({ return_date: new Date() });
        res.json({ message: 'Película devuelta', rental });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;