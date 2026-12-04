const fs = require("fs");
const path = require("path");

const dataset = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "entrenamiento", "dataset_entrenamiento.json"), "utf8"));
const vocabulario = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "datos", "vocabulario.json"), "utf8"));

const dominios = ["servicios", "casos", "nosotros", "contacto"];
const indicePalabra = new Map();

vocabulario.forEach((palabra, posicion) => {
    indicePalabra.set(palabra, posicion);
});

function vectorizarPregunta(tokens) {
    const vector = new Array(vocabulario.length).fill(0);
    tokens.forEach(token => {
        const posicion = indicePalabra.get(token);
        if (posicion !== undefined) {
            vector[posicion] = 1;
        }
    });
    return vector;
}

function vectorizarDominio(dominio) {
    const vector = new Array(dominios.length).fill(0);
    const posicion = dominios.indexOf(dominio);
    if (posicion === -1) {
        throw new Error("Dominio desconocido: " + dominio);
    }
    vector[posicion] = 1;
    return vector;
}

const X = [];
const y = [];

dataset.forEach(registro => {
    X.push(vectorizarPregunta(registro.tokens));
    y.push(vectorizarDominio(registro.dominio));
});

module.exports = { X, y, vocabulario, dominios };
