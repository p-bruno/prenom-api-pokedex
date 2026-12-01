const { DataTypes, Model} = require('sequelize')
const sequelize = require('../config/sequelize')

// Décrire la table Pokemons
const Pokemon = sequelize.define('Pokemon', {
    nom: {
        type: DataTypes.STRING(50), // = VARCHAR(50)
        allowNull: false // = NOT NULL
    },
    type: {
        type: DataTypes.STRING(30),
        allowNull: false
    }
}, {
    tableName: 'pokemons',
    timestamps: false
})

module.exports = Pokemon