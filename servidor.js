const http = require("http");
const fs = require("fs");
const path = require("path");

const preguntas = JSON.parse(
  fs.readFileSync(path.join(__dirname, "datos", "dataset_limpio.json"), "utf8")
);

const respuestas = JSON.parse(
  fs.readFileSync(path.join(__dirname, "datos", "respuestas.json"), "utf8")
);

const stopwords = new Set([
  "a", "al", "de", "del", "el", "la", "las", "los", "un", "una", "unos", "unas",
  "y", "o", "en", "por", "para", "con", "se", "su", "sus", "es", "son",
  "que", "como", "cual", "cuales", "cuanto", "me", "mi", "mis", "si", "hay"
]);

function limpiarTokens(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(t => t && !stopwords.has(t));
}

function consultarAgente(consultaUsuario) {
  const tokensUsuario = new Set(limpiarTokens(consultaUsuario));

  if (tokensUsuario.size === 0) {
    return {
      encontrada: false,
      confianza: 0,
      dominio: "fuera_de_distribucion",
      respuesta: "No te manejo esa respuesta."
    };
  }

  let mejorPregunta = null;
  let mejorPuntaje = 0;

  for (const item of preguntas) {
    const tokensBase = new Set(
      (item.tokens || limpiarTokens(item.pregunta)).filter(t => !stopwords.has(t))
    );

    let coincidencias = 0;
    for (const token of tokensUsuario) {
      if (tokensBase.has(token)) coincidencias++;
    }

    const union = new Set([...tokensUsuario, ...tokensBase]).size;
    const jaccard = union > 0 ? coincidencias / union : 0;
    const cobertura = coincidencias / tokensUsuario.size;
    const puntaje = (jaccard * 0.6) + (cobertura * 0.4);

    if (puntaje > mejorPuntaje) {
      mejorPuntaje = puntaje;
      mejorPregunta = item;
    }
  }

  if (!mejorPregunta || mejorPuntaje < 0.35) {
    return {
      encontrada: false,
      confianza: Number(mejorPuntaje.toFixed(2)),
      dominio: "fuera_de_distribucion",
      respuesta: "No te manejo esa respuesta."
    };
  }

  return {
    encontrada: true,
    id: mejorPregunta.id,
    dominio: mejorPregunta.dominio,
    preguntaCoincidente: mejorPregunta.pregunta,
    confianza: Number(mejorPuntaje.toFixed(2)),
    respuesta: respuestas[String(mejorPregunta.id)] || "No te manejo esa respuesta."
  };
}

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(fs.readFileSync(path.join(__dirname, "index.html"), "utf8"));
    return;
  }

  if (req.method === "GET" && req.url === "/api/preguntas") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(preguntas));
    return;
  }

  if (req.method === "POST" && req.url === "/api/preguntar") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const { pregunta } = JSON.parse(body || "{}");
        const resultado = consultarAgente(pregunta || "");
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(resultado));
      } catch {
        res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({
          encontrada: false,
          confianza: 0,
          dominio: "error",
          respuesta: "No te manejo esa respuesta."
        }));
      }
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Ruta no encontrada");
});

server.listen(3000, () => {
  console.log("Aplicación web inteligente ejecutándose en http://localhost:3000");
});