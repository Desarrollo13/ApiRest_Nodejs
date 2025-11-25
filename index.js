const { conexion } = require("./basedatos/conexion");
const express = require("express");
const cors = require("cors");

// iniciar app
console.log("App de node arrancada");
// Conectar a la base de datos
conexion();
// Crear un servidor
const app = express();
const puerto = 3900;
// configurar el cors
app.use(cors());
// Convertir body a objeto js
app.use(express.json()); //recibir datos con content-type/app/json
app.use(express.urlencoded({ extended: true })); //form-urlcoded

// rutas de pruebas
const rutas_articulo = require("./rutas/articulo");

// cargo las rutas
app.use("/api", rutas_articulo);

// pruebas rutas harcodeadas
app.get("/probando", (req, res) => {
  console.log("se ha ejecutado el endpoint probando");
  return res.status(200).json({
    curso: "Master en React",
    titulo: "Victor Robles Web",
    url: "victorroblesweb.es/master-react",
  });
});
app.get("/", (req, res) => {
  return res
    .status(200)
    .send(`<h1>Empezando a crear un api rest con node js</h1>`);
});
// crear servidor y escuchar peticiones de http
app.listen(puerto, () => {
  console.log("servidor corriendo en el puerto" + puerto);
});
