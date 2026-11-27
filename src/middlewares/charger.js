const pokemons = require('../data/pokemons')
const dresseurs = require('../data/dresseurs')
const db = require("../config/database")

// Cherche le Pokémon correspondant à req.id
const chargerPokemon = async (req, res, next) => {
    const [pokemons] = await db.execute('SELECT * FROM pokemons WHERE id = ?', [req.id])
    // 🎙️ Tableau de lignes : 1 ligne si le Pokémon existe, 0 sinon
    const pokemon = pokemons[0]

    if (!pokemon) {
        return res.status(404).json({ message: 'Pokémon introuvable' })
    }

    req.pokemon = pokemon
    next()
}

// Cherche le dresseur correspondant à req.id
const chargerDresseur = (req, res, next) => {
    const dresseur = dresseurs.find(d => d.id === req.id)

    if (!dresseur) {
        return res.status(404).json({ message: 'Dresseur introuvable' })
    }

    req.dresseur = dresseur
    next()
}

module.exports = {chargerPokemon, chargerDresseur}