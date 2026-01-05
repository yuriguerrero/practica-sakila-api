const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Customer = sequelize.define('Customer', {
    customer_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    store_id: {
        type: DataTypes.TINYINT,
        defaultValue: 1 // Valor por defecto para facilitar la práctica
    },
    first_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    last_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING
    },
    address_id: {
        type: DataTypes.SMALLINT,
        defaultValue: 1 // Valor por defecto (necesario en Sakila)
    },
    active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    create_date: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'customer',
    timestamps: false
});

module.exports = Customer;