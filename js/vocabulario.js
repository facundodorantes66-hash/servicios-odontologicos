const fs = require('fs');
const path = require('path');

const entrada = path.join(__dirname, '..', 'datos', 'dataset_limpio.json');
const salida = path.join(__dirname, '..', 'datos', 'vocabulario.json');

const dataset = JSON.parse(fs.readFileSync(entrada, 'utf8'));
const palabras = new Set();

dataset.forEach(registro => {
    registro.tokens.forEach(token => palabras.add(token));
});

const vocabulario = Array.from(palabras).sort();
fs.writeFileSync(salida, JSON.stringify(vocabulario, null, 2), 'utf8');
console.log("Vocabulario generado. Palabras únicas:", vocabulario.length);