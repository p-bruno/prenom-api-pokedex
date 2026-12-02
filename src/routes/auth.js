const Utilisateur = require("../models/Utilisateur")
const express = require('express')
const bcrypt = require("bcryptjs")


const router = express.Router()

//Crée un compte
router.post('/inscription', async (req, res) => {
    const email = req.body.email
    const motDePasse = req.body.motDePasse

    if (!email || !motDePasse) {
        return res.status(400).json({message: "Les champs email et mot_de_passe sont obligatoires"})
    }

    // 10 = cout de calcul , plus il est élevé et plus cela sera lent à cassser
    const hash = await bcrypt.hash(motDePasse, 10)

    const utilisateur = await Utilisateur.create({email: email, mot_de_passe: hash})

    res.status(201).json({id: utilisateur.id, email: utilisateur.email, role: utilisateur.role})
})

module.exports = router