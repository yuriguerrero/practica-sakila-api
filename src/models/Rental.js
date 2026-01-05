const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Rental = sequelize.define('Rental', {
    rental_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    rental_date: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    inventory_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    customer_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    return_date: {
        type: DataTypes.DATE,
        allowNull: true
    },
    staff_id: {
        type: DataTypes.TINYINT,
        defaultValue: 1
    }
}, {
    tableName: 'rental',
    timestamps: false
});

module.exports = Rental;