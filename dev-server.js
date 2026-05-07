const http = require("http");
const fs = require("fs");
const path = require("path");

const preferredPort = Number(process.env.PORT) || 5500;
const root = __dirname;

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml"
};

function resolveRequestPath(url) {
  const cleanUrl = decodeURIComponent(url.split("?")[0]);
  return path.join(root, cleanUrl);
}

const server = http.createServer((request, response) => {
  if (request.url === "/") {
    response.writeHead(302, { Location: "/source/pages/index.html" });
    response.end();
    return;
  }

  const filePath = resolveRequestPath(request.url);

  if (!filePath.startsWith(root)) {
    response.writeHead(403);
    response.end("Acceso denegado");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(404);
      response.end("Archivo no encontrado");
      return;
    }

    const contentType = mimeTypes[path.extname(filePath)] || "text/plain; charset=utf-8";
    response.writeHead(200, { "Content-Type": contentType });
    response.end(content);
  });
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.log(`El puerto ${preferredPort} esta ocupado. Probando con otro puerto disponible...`);
    server.listen(0);
    return;
  }

  throw error;
});

server.listen(preferredPort, () => {
  const address = server.address();
  console.log(`Servidor disponible en http://localhost:${address.port}`);
});
