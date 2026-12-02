const { DataTypes } = require("sequelize");
const sequelize = require('../config/sequelize')


const Utilisateur = sequelize.define('Utilisateur', {
    email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },
    mot_de_passe : {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    role: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: 'utilisateur'
    }
}, {
    tableName: 'utilisateurs',
    timestamps: false
})

module.exports = Utilisateur