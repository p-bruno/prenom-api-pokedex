const express = require('express')
const { randomInt } = require('crypto')
const pokemons = require('../data/pokemons')
const verifierId = require('../middlewares/verifierId')
const {chargerPokemon} = require('../middlewares/charger')
const router = express.Router()
const db = require("../config/database")
const Pokemon = require('../models/Pokemon')
const verifierJeton = require("../middlewares/verifierJeton")

// Renvoie la liste des pokémons
router.get('/', async (req, res) => {
    const type = req.query.type

    if (type) {
        const resultat = await Pokemon.findAll({where: {type: type}}) // where type = type
        return res.json(resultat)
    }

    // pokemons = [lignes, colonnes]
    /*
    déstructuration de tableau
    consta tableau = [a,b,c]
    const [x] = tableau // x =a
    const [x,y] = tabeau // x = a et y = b
    const [,y] = tableau // y = b
    */
    const pokemons = await Pokemon.findAll()
    res.json(pokemons)
})

// Ajoute un pokémon
router.post('/', verifierJeton,  async (req, res) => {
    const nom = req.body.nom
    const type = req.body.type

    if (!nom || !type) {
        res.status(400).json({message: "Le champ nom et type sont obligatoires"})
    }

    const nouveauPokemon = await Pokemon.create({nom: nom, type: type})

    res.status(201).json(nouveauPokemon)
})

// Renvoie un pokemon choisi au hasard
router.get('/aleatoire', (req, res) => {
    const index = randomInt(pokemons.length)

    res.json(pokemons[index])
})

// Renvoie un pokemon a partir de son id
router.get('/:id', verifierId, chargerPokemon,  (req, res) => {

    const pokemon = pokemons.find(p => p.id === req.id)

    if(!pokemon) {
       return res.status(404).json({message: 'Pokemon introuvable'})
    }
    res.json(pokemon)
})

// Modifie un pokémon
router.put('/:id', verifierJeton, verifierId, chargerPokemon, async (req, res) => {
    const nom = req.body.nom
    const type = req.body.type

    if (!nom || !type) {
        return res.status(400).json({message: "Les champes nom et type sont obligatoire"})
    }

    // 1er objet, SET (nouvelles valeurs), 2eme objet = where (quelle ligne)
    // sans where, toutes les lignes de la table Pokemon seront modifées
    await Pokemon.update({nom: nom, type: type}, {where: {id: req.id}})

    res.json({id:req.id, nom:nom, type:type})
})

// Supprime un pokémon
router.delete('/:id', verifierJeton, verifierId, async (req, res) =>{
    const nombre = await Pokemon.destroy({where: {id: req.id}})

    if(nombre === 0) {
        return res.status(404).json({message: "Pokemon introuvable"})
    }

    res.status(204).json()
} )



module.exports = router