const Utilisateur = require("../models/Utilisateur")
const express = require('express')
const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken')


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

// Connecte un utilisateur et lui renvoie un jeton
router.post("/connexion", async (req, res) => {
    const email = req.body.email
    const motDePasse = req.body.motDePasse

    if (!email || !motDePasse) {
        return res.status(400).json({message : "Les champs email et motDePasse sont obligatoires"})
    }

    // fondOne qui retourne la première ligne qui respect le where, ou null
    const utilisateur = await Utilisateur.findOne({where : {email: email}})

    if(!utilisateur) {
        return res.status(401).json({message: 'email ou mot de passe incorrect'})
    }

    // compare() hashe le mot de passe recu puis le compare avec le hash en BDD
    const motDePasseCorrect = await bcrypt.compare(motDePasse, utilisateur.mot_de_passe)

    if (!motDePasseCorrect) {
        return res.status(401).json({message: 'email ou mot de passe incorrect'})
    }

    // sign (contenu, secret, options) => jeton
    const jeton = jwt.sign(
        {id: utilisateur.id, role : utilisateur.role},
        process.env.JWT_SECRET,
        {expiresIn: '1h'}
    )

    res.json({jeton: jeton})
})
module.exports = router