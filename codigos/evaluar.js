const tf = require("@tensorflow/tfjs");
const fs = require("fs");
const path = require("path");

const datasetPrueba = JSON.parse(
    fs.readFileSync(path.join(__dirname, "..", "prueba", "dataset_prueba.json"), "utf8")
);

const vocabulario = JSON.parse(
    fs.readFileSync(path.join(__dirname, "..", "datos", "vocabulario.json"), "utf8")
);

const dominios = ["servicios", "casos", "nosotros", "contacto"];
const indicePalabra = new Map();
vocabulario.forEach((palabra, posicion) => indicePalabra.set(palabra, posicion));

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


console.log("Registros en el conjunto de prueba listos para evaluar:", datasetPrueba.length);