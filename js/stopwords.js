const fs = require('fs');
const path = require('path');

const entrada = path.join(__dirname, '..', 'datos', 'dataset_tokens.json');
const salida = path.join(__dirname, '..', 'datos', 'dataset_limpio.json');

const stopwords = new Set([
    "a", "al", "de", "del", "el", "la", "las", "los", "un", "una", "unos", "unas", 
    "y", "o", "en", "por", "para", "con", "se", "su", "sus", "es", "son"
]);

const dataset = JSON.parse(fs.readFileSync(entrada, 'utf8'));

const resultado = dataset.map(registro => {
    const tokensLimpios = registro.tokens.filter(token => !stopwords.has(token));
    return {
        id: registro.id,
        pregunta: registro.pregunta,
        tokens: tokensLimpios,
        dominio: registro.dominio
    };
});

fs.writeFileSync(salida, JSON.stringify(resultado, null, 2), 'utf8');
console.log("Eliminación de stopwords completada. Registros:", resultado.length);