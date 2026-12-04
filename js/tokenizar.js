const fs = require('fs');
const path = require('path');

const entrada = path.join(__dirname, '..', 'datos', 'dataset_normalizado.csv');
const salida = path.join(__dirname, '..', 'datos', 'dataset_tokens.json');

const archivo = fs.readFileSync(entrada, 'utf8');
const lineas = archivo.split('\n').slice(1).filter(l => l.trim() !== '');

const tokenizado = lineas.map(linea => {
    const partes = linea.match(/(".*?"|[^",]+)/g);
    if (!partes) return null;
    const id = partes[0];
    const pregunta = partes[1].replace(/"/g, '');
    const textoLimpio = partes[2].replace(/"/g, '');
    const dominio = partes[3].replace(/"/g, '');
    const tokens = textoLimpio.split(' ').filter(t => t.length > 0);
    return { id: parseInt(id), pregunta, tokens, dominio };
}).filter(Boolean);

fs.writeFileSync(salida, JSON.stringify(tokenizado, null, 2), 'utf8');
console.log("Tokenización completada. Registros:", tokenizado.length);