const fs = require('fs');
const path = require('path');

// 1. Crear carpetas
const directorios = ['datos', 'entrenamiento', 'prueba', 'codigos'];
directorios.forEach(dir => {
    const rutaDir = path.join(__dirname, dir);
    if (!fs.existsSync(rutaDir)) {
        fs.mkdirSync(rutaDir, { recursive: true });
        console.log(`Carpeta creada: ${dir}`);
    }
});

// 2. Crear datos/dataset_limpio.json
const dataset = [
  { "id": 1, "pregunta": "¿Cuánto cuestan los implantes dentales?", "tokens": ["cuanto", "cuestan", "los", "implantes", "dentales"], "dominio": "servicios" },
  { "id": 2, "pregunta": "¿Duele el procedimiento para colocar un implante dental?", "tokens": ["duele", "el", "procedimiento", "para", "colocar", "un", "implante", "dental"], "dominio": "servicios" },
  { "id": 3, "pregunta": "¿En qué consiste exactamente el tratamiento de implantes dentales?", "tokens": ["en", "que", "consiste", "exactamente", "el", "tratamiento", "de", "implantes", "dentales"], "dominio": "servicios" },
  { "id": 4, "pregunta": "¿Cuánto tiempo dura un implante dental en la boca?", "tokens": ["cuanto", "tiempo", "dura", "un", "implante", "dental", "en", "la", "boca"], "dominio": "servicios" },
  { "id": 5, "pregunta": "¿Cómo sé si soy un candidato apto para recibir implantes dentales?", "tokens": ["como", "se", "si", "soy", "un", "candidato", "apto", "para", "recibir", "implantes", "dentales"], "dominio": "servicios" },
  { "id": 6, "pregunta": "¿Qué diferencia hay entre un puente dental y un implante dental?", "tokens": ["que", "diferencia", "hay", "entre", "un", "puente", "dental", "y", "un", "implante", "dental"], "dominio": "servicios" },
  { "id": 7, "pregunta": "¿Tienen opciones de financiamiento o meses sin intereses para implantes dentales?", "tokens": ["tienen", "opciones", "de", "financiamiento", "o", "meses", "sin", "intereses", "para", "implantes", "dentales"], "dominio": "servicios" },
  { "id": 8, "pregunta": "¿Cada cuánto tiempo se recomienda realizar una limpieza dental profesional?", "tokens": ["cada", "cuanto", "tiempo", "se", "recomienda", "realizar", "una", "limpieza", "dental", "profesional"], "dominio": "servicios" },
  { "id": 9, "pregunta": "¿Cuál es el precio de una limpieza dental?", "tokens": ["cual", "es", "el", "precio", "de", "una", "limpieza", "dental"], "dominio": "servicios" },
  { "id": 10, "pregunta": "¿La limpieza dental remueve todo el sarro acumulado?", "tokens": ["la", "limpieza", "dental", "remueve", "todo", "el", "sarro", "acumulado"], "dominio": "servicios" },
  { "id": 11, "pregunta": "¿Es dolorosa la limpieza dental?", "tokens": ["es", "dolorosa", "la", "limpieza", "dental"], "dominio": "servicios" },
  { "id": 12, "pregunta": "¿Cuánto dura una sesión de limpieza dental en el consultorio?", "tokens": ["cuanto", "dura", "una", "sesion", "de", "limpieza", "dental", "en", "el", "consultorio"], "dominio": "servicios" },
  { "id": 13, "pregunta": "¿La limpieza dental incluye algún tipo de blanqueamiento?", "tokens": ["la", "limpieza", "dental", "incluye", "algun", "tipo", "de", "blanqueamiento"], "dominio": "servicios" },
  { "id": 14, "pregunta": "¿Qué cuidados debo seguir después de hacerme una limpieza dental?", "tokens": ["que", "cuidados", "debo", "seguir", "despues", "de", "hacerme", "una", "limpieza", "dental"], "dominio": "servicios" },
  { "id": 15, "pregunta": "¿Qué es la rehabilitación oral y a quién está dirigida?", "tokens": ["que", "es", "la", "rehabilitacion", "oral", "y", "a", "quien", "esta", "dirigida"], "dominio": "servicios" },
  { "id": 16, "pregunta": "¿Qué problemas dentales se solucionan con la rehabilitación oral?", "tokens": ["que", "problemas", "dentales", "se", "solucionan", "con", "la", "rehabilitacion", "oral"], "dominio": "servicios" },
  { "id": 17, "pregunta": "¿Cuánto tiempo toma completar un tratamiento de rehabilitación oral?", "tokens": ["cuanto", "tiempo", "toma", "completar", "un", "tratamiento", "de", "rehabilitacion", "oral"], "dominio": "servicios" },
  { "id": 18, "pregunta": "¿Qué procedimientos específicos incluye una rehabilitación oral?", "tokens": ["que", "procedimientos", "especificos", "incluye", "una", "rehabilitacion", "oral"], "dominio": "servicios" },
  { "id": 19, "pregunta": "Necesito reconstruir varios dientes dañados, ¿entra en la categoría de rehabilitación oral?", "tokens": ["necesito", "reconstruir", "varios", "dientes", "danados", "entra", "en", "la", "categoria", "de", "rehabilitacion", "oral"], "dominio": "servicios" },
  { "id": 20, "pregunta": "¿Cuáles son los principales beneficios de la rehabilitación oral?", "tokens": ["cuales", "son", "los", "principales", "beneficios", "de", "la", "rehabilitacion", "oral"], "dominio": "servicios" },
  { "id": 21, "pregunta": "¿Cómo se realiza el diagnóstico para iniciar una rehabilitación oral?", "tokens": ["como", "se", "realiza", "el", "diagnostico", "para", "iniciar", "una", "rehabilitacion", "oral"], "dominio": "servicios" },
  { "id": 22, "pregunta": "¿Qué tipos de ortodoncia manejan (brackets metálicos, estéticos, alineadores invisibles)?", "tokens": ["que", "tipos", "de", "ortodoncia", "manejan", "brackets", "metalicos", "esteticos", "alineadores", "invisibles"], "dominio": "servicios" },
  { "id": 23, "pregunta": "¿A qué edad es recomendable que los niños comiencen con la ortodoncia?", "tokens": ["a", "que", "edad", "es", "recomendable", "que", "los", "ninos", "comiencen", "con", "la", "ortodoncia"], "dominio": "servicios" },
  { "id": 24, "pregunta": "¿Cuánto dura en promedio un tratamiento de ortodoncia?", "tokens": ["cuanto", "dura", "en", "promedio", "un", "tratamiento", "de", "ortodoncia"], "dominio": "servicios" },
  { "id": 25, "pregunta": "¿Cuánto cuesta la ortodoncia o los brackets?", "tokens": ["cuanto", "cuesta", "la", "ortodoncia", "o", "los", "brackets"], "dominio": "servicios" },
  { "id": 26, "pregunta": "¿Duele cuando ajustan los brackets mes a mes?", "tokens": ["duele", "cuando", "ajustan", "los", "brackets", "mes", "a", "mes"], "dominio": "servicios" },
  { "id": 27, "pregunta": "¿Qué debo hacer si se me cae o se afloja un bracket?", "tokens": ["que", "debo", "hacer", "si", "se", "me", "cae", "o", "se", "afloja", "un", "bracket"], "dominio": "servicios" },
  { "id": 28, "pregunta": "¿Los alineadores transparentes son igual de efectivos que los brackets tradicionales?", "tokens": ["los", "alineadores", "transparentes", "son", "igual", "de", "efectivos", "que", "los", "brackets", "tradicionales"], "dominio": "servicios" },
  { "id": 29, "pregunta": "¿Qué tipos de prótesis dentales existen (fijas y removibles)?", "tokens": ["que", "tipos", "de", "protesis", "dentales", "existen", "fijas", "y", "removibles"], "dominio": "servicios" },
  { "id": 30, "pregunta": "¿Cuánto cuesta una prótesis dental total o parcial?", "tokens": ["cuanto", "cuesta", "una", "protesis", "dental", "total", "o", "parcial"], "dominio": "servicios" },
  { "id": 31, "pregunta": "¿Cómo debo limpiar y dar mantenimiento a mi prótesis dental en casa?", "tokens": ["como", "debo", "limpiar", "y", "dar", "mantenimiento", "a", "mi", "protesis", "dental", "en", "casa"], "dominio": "servicios" },
  { "id": 32, "pregunta": "¿Las prótesis dentales se sienten naturales al masticar los alimentos?", "tokens": ["las", "protesis", "dentales", "se", "sienten", "naturales", "al", "masticar", "los", "alimentos"], "dominio": "servicios" },
  { "id": 33, "pregunta": "¿Cuánto tardan en fabricar y entregar una prótesis dental personalizada?", "tokens": ["cuanto", "tardan", "en", "fabricar", "y", "entregar", "una", "protesis", "dental", "personalizada"], "dominio": "servicios" },
  { "id": 34, "pregunta": "¿Qué pasa si mi prótesis dental se rompe o se afloja con el uso?", "tokens": ["que", "pasa", "si", "mi", "protesis", "dental", "se", "rompe", "o", "se", "afloja", "con", "el", "uso"], "dominio": "servicios" },
  { "id": 35, "pregunta": "¿Cuál es la diferencia principal entre una prótesis fija y una removible?", "tokens": ["cual", "es", "la", "diferencia", "principal", "entre", "una", "protesis", "fija", "y", "una", "removible"], "dominio": "servicios" },
  { "id": 36, "pregunta": "¿Qué padecimientos trata la periodoncia?", "tokens": ["que", "padecimientos", "trata", "la", "periodoncia"], "dominio": "servicios" },
  { "id": 37, "pregunta": "¿Es normal que me sangren las encías al cepillarme o necesito periodoncia?", "tokens": ["es", "normal", "que", "me", "sangren", "las", "encias", "al", "cepillarme", "o", "necesito", "periodoncia"], "dominio": "servicios" },
  { "id": 38, "pregunta": "¿Qué es la gingivitis y cómo se trata en el consultorio?", "tokens": ["que", "es", "la", "gingivitis", "y", "como", "se", "trata", "en", "el", "consultorio"], "dominio": "servicios" },
  { "id": 39, "pregunta": "¿Qué es la periodontitis y cuáles son sus riesgos para la salud dental?", "tokens": ["que", "es", "la", "periodontitis", "y", "cuales", "son", "sus", "riesgos", "para", "la", "salud", "dental"], "dominio": "servicios" },
  { "id": 40, "pregunta": "¿En qué consiste un raspado y alisado radicular (tratamiento periodontal)?", "tokens": ["en", "que", "consiste", "un", "raspado", "y", "alisado", "radicular", "tratamiento", "periodontal"], "dominio": "servicios" },
  { "id": 41, "pregunta": "¿Duele el tratamiento para las encías?", "tokens": ["duele", "el", "tratamiento", "para", "las", "encias"], "dominio": "servicios" },
  { "id": 42, "pregunta": "¿Cada cuánto tiempo debo revisar mis encías con el especialista en periodoncia?", "tokens": ["cada", "cuanto", "tiempo", "debo", "revisar", "mis", "encias", "con", "el", "especialista", "en", "periodoncia"], "dominio": "servicios" },
  { "id": 43, "pregunta": "¿Qué es el diseño de sonrisa y qué procedimientos engloba?", "tokens": ["que", "es", "el", "diseno", "de", "sonrisa", "y", "que", "procedimientos", "engloba"], "dominio": "servicios" },
  { "id": 44, "pregunta": "¿Se utilizan carillas dentales durante un diseño de sonrisa?", "tokens": ["se", "utilizan", "carillas", "dentales", "durante", "un", "diseno", "de", "sonrisa"], "dominio": "servicios" },
  { "id": 45, "pregunta": "¿Cuánto cuesta un diseño de sonrisa completo?", "tokens": ["cuanto", "cuesta", "un", "diseno", "de", "sonrisa", "completo"], "dominio": "servicios" },
  { "id": 46, "pregunta": "¿Puedo ver una simulación previa de cómo quedará mi diseño de sonrisa?", "tokens": ["puedo", "ver", "una", "simulacion", "previa", "de", "como", "quedara", "mi", "diseno", "de", "sonrisa"], "dominio": "servicios" },
  { "id": 47, "pregunta": "¿El diseño de sonrisa daña o desgasta mis dientes naturales?", "tokens": ["el", "diseno", "de", "sonrisa", "dana", "o", "desgasta", "mis", "dientes", "naturales"], "dominio": "servicios" },
  { "id": 48, "pregunta": "¿Cuánto tiempo se mantienen los resultados de un diseño de sonrisa?", "tokens": ["cuanto", "tiempo", "se", "mantienen", "los", "resultados", "de", "un", "diseno", "de", "sonrisa"], "dominio": "servicios" },
  { "id": 49, "pregunta": "¿Qué otros servicios dentales ofrecen además de los tratamientos principales?", "tokens": ["que", "otros", "servicios", "dentales", "ofrecen", "ademas", "de", "los", "tratamientos", "principales"], "dominio": "servicios" },
  { "id": 50, "pregunta": "¿Realizan extracciones de muelas del juicio o atienden urgencias dentales?", "tokens": ["realizan", "extracciones", "de", "muelas", "del", "juicio", "o", "atienden", "urgencias", "dentales"], "dominio": "servicios" }
];

fs.writeFileSync(path.join(__dirname, 'datos', 'dataset_limpio.json'), JSON.stringify(dataset, null, 2), 'utf8');
console.log('Creado: datos/dataset_limpio.json');

// 3. Crear codigos/separar_dataset.js
fs.writeFileSync(path.join(__dirname, 'codigos', 'separar_dataset.js'), `const fs = require("fs");
const path = require("path");

const rutaDataset = path.join(__dirname, "..", "datos", "dataset_limpio.json");
const carpetaEntrenamiento = path.join(__dirname, "..", "entrenamiento");
const carpetaPrueba = path.join(__dirname, "..", "prueba");

const dataset = JSON.parse(fs.readFileSync(rutaDataset, "utf8"));
const dominios = ["servicios", "casos", "nosotros", "contacto"];

function mezclar(datos) {
    const copia = [...datos];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

const entrenamiento = [];
const prueba = [];

for (const dominio of dominios) {
    const registros = dataset.filter(r => r.dominio === dominio);
    const mezclados = mezclar(registros);
    const corte = Math.floor(mezclados.length * 0.80);

    entrenamiento.push(...mezclados.slice(0, corte));
    prueba.push(...mezclados.slice(corte));
}

fs.mkdirSync(carpetaEntrenamiento, { recursive: true });
fs.mkdirSync(carpetaPrueba, { recursive: true });

fs.writeFileSync(path.join(carpetaEntrenamiento, "dataset_entrenamiento.json"), JSON.stringify(mezclar(entrenamiento), null, 2));
fs.writeFileSync(path.join(carpetaPrueba, "dataset_prueba.json"), JSON.stringify(mezclar(prueba), null, 2));

console.log("Dataset original:", dataset.length);
console.log("Entrenamiento:", entrenamiento.length);
console.log("Prueba:", prueba.length);
`, 'utf8');

// 4. Crear codigos/vocabulario.js
fs.writeFileSync(path.join(__dirname, 'codigos', 'vocabulario.js'), `const fs = require("fs");
const path = require("path");

const entrada = path.join(__dirname, "..", "entrenamiento", "dataset_entrenamiento.json");
const salida = path.join(__dirname, "..", "datos", "vocabulario.json");

const dataset = JSON.parse(fs.readFileSync(entrada, "utf8"));
const palabras = new Set();

dataset.forEach(registro => {
    registro.tokens.forEach(token => {
        const palabra = token.trim();
        if (palabra !== "") {
            palabras.add(palabra);
        }
    });
});

const vocabulario = Array.from(palabras).sort();
fs.writeFileSync(salida, JSON.stringify(vocabulario, null, 2), "utf8");

console.log("Preguntas de entrenamiento:", dataset.length);
console.log("Palabras unicas:", vocabulario.length);
console.log("Dimension de entrada:", vocabulario.length);
`, 'utf8');

// 5. Crear codigos/vectorizar.js
fs.writeFileSync(path.join(__dirname, 'codigos', 'vectorizar.js'), `const fs = require("fs");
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
`, 'utf8');

// 6. Crear codigos/entrenar.js
fs.writeFileSync(path.join(__dirname, 'codigos', 'entrenar.js'), `const tf = require("@tensorflow/tfjs");
const { X, y, vocabulario, dominios } = require("./vectorizar");

const tensorX = tf.tensor2d(X);
const tensorY = tf.tensor2d(y);

const modelo = tf.sequential();
modelo.add(tf.layers.dense({ inputShape: [vocabulario.length], units: 32, activation: "relu" }));
modelo.add(tf.layers.dense({ units: dominios.length, activation: "softmax" }));

modelo.compile({ optimizer: "adam", loss: "categoricalCrossentropy", metrics: ["accuracy"] });

async function entrenar() {
    await modelo.fit(tensorX, tensorY, {
        epochs: 50,
        batchSize: 8,
        shuffle: true,
        callbacks: {
            onEpochEnd: (epoch, logs) => {
                const precision = logs.acc ?? logs.accuracy ?? 0;
                console.log("Epoca:", epoch + 1, "| Perdida:", logs.loss.toFixed(4), "| Precision:", precision.toFixed(4));
            }
        }
    });
    tensorX.dispose();
    tensorY.dispose();
}

entrenar();
`, 'utf8');

console.log('¡TODO CREADO CON ÉXITO! Ya puedes borrar o usar los scripts.');