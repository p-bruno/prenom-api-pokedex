const jwt = require("jsonwebtoken")

//Vérifier le jeton envoyé dans l'entête authorization
const verifierJeton = (req, res, next) => {
    const entete = req.headers.authorization

    // format attendu "Bearer zee45121sqd132"
    if (!entete || !entete.startsWith('Bearer ')) {
        return res.status(401).json({message: "jeton manquant"})
    }

    // split(' ') => ["Bearer", "ersd521"]
    const jeton = entete.split(' ')[1]

    // verify() lève une erreure si le jeton est faux
    try {
        // si jeton valide alors verify renvoie son contenu {id, role , iat, exp}
        req.utilisateur = jwt.verify(jeton, process.env.JWT_SECRET)
    } catch (error) {
        return res.status(401).json({message: "Jeton invalide ou expiré"})
    }

    next()
}

module.exports = verifierJeton