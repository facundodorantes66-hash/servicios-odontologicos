const fs = require('fs');
const path = require('path');

const entrada = path.join(__dirname, '..', 'datos', 'dataset.csv');
const salida = path.join(__dirname, '..', 'datos', 'dataset_normalizado.csv');

if (!fs.existsSync(entrada)) {
    console.error("ERROR: No se encontró dataset.csv");
    process.exit(1);
}

const csv = fs.readFileSync(entrada, 'utf8');
const lineas = csv.split('\n').slice(1).filter(l => l.trim() !== '');

const normalizados = lineas.map(linea => {
    const partes = linea.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g);
    if (!partes) return null;
    const id = partes[0];
    const pregunta = partes[1].replace(/"/g, '');
    const dominio = partes[2].replace(/"/g, '');
    
    const textoLimpio = pregunta.toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ").trim();
        
    return { id: parseInt(id), pregunta, textoLimpio, dominio };
}).filter(Boolean);

let contenidoCsv = "id,pregunta,textoLimpio,dominio\n";
normalizados.forEach(n => {
    contenidoCsv += `${n.id},"${n.pregunta}","${n.textoLimpio}","${n.dominio}"\n`;
});

fs.writeFileSync(salida, contenidoCsv, 'utf8');
console.log("Normalización completada. Registros:", normalizados.length);