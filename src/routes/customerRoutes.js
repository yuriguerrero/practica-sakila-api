const express = require('express');
const router = express.Router();
// Importamos AMBOS modelos porque usaremos los dos aquí
const { Customer, Rental } = require('../models'); 

// 1. POST: Crear Cliente
router.post('/', async (req, res) => {
    try {
        const newCustomer = await Customer.create(req.body);
        res.status(201).json(newCustomer);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// 2. GET: Listar Clientes (Ponemos límite 50 para no saturar)
router.get('/', async (req, res) => {
    try {
        const customers = await Customer.findAll({ limit: 50 });
        res.json(customers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 3. GET: Cliente por ID
router.get('/:id', async (req, res) => {
    try {
        const customer = await Customer.findByPk(req.params.id);
        if (!customer) return res.status(404).json({ message: 'Cliente no encontrado' });
        res.json(customer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4. PUT: Actualizar Cliente
router.put('/:id', async (req, res) => {
    try {
        const customer = await Customer.findByPk(req.params.id);
        if (!customer) return res.status(404).json({ message: 'Cliente no encontrado' });
        
        await customer.update(req.body);
        res.json(customer);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// 5. DELETE: Borrar Cliente
router.delete('/:id', async (req, res) => {
    try {
        const customer = await Customer.findByPk(req.params.id);
        if (!customer) return res.status(404).json({ message: 'Cliente no encontrado' });
        
        await customer.destroy();
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 9. GET: Obtener Alquileres de un Cliente específico
router.get('/:id/rentals', async (req, res) => {
    try {
        const rentals = await Rental.findAll({
            where: { customer_id: req.params.id }
        });
        res.json(rentals);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;