const Customer = require('./Customer');
const Rental = require('./Rental');

// Relación: Un cliente tiene muchos alquileres
Customer.hasMany(Rental, { foreignKey: 'customer_id' });
Rental.belongsTo(Customer, { foreignKey: 'customer_id' });

module.exports = { Customer, Rental };