# API Pokédex

API REST pour gérer des Pokémon, des dresseurs et des comptes utilisateurs.

**Démo en ligne :** https://bruno2.alwaysdata.net/api-docs

## Fonctionnalités

- CRUD des Pokémon et des dresseurs
- Inscription et connexion avec un jeton JWT
- Routes protégées, suppression réservée aux administrateurs
- Documentation interactive avec Swagger UI

## Technologies

Node.js, Express, MySQL, Sequelize, JWT, bcrypt, OpenAPI / Swagger UI, hébergement alwaysdata

## Installation en local

1. Cloner le dépôt, puis `npm install`
2. Exécuter `sql/pokedex.sql` dans MySQL
3. Copier `.env.example` en `.env` et le compléter
4. `npm run dev`, puis ouvrir http://localhost:3000/api-docs