const express = require("express");
const router = express.Router();
const multer = require("multer");
const almacenamiento = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./imagenes/articulos/");
  },
  filename: (req, file, cb) => {
    cb(null, "articulo" + Date.now(), file.originalname);
  },
});

const subidas = multer({ storage: almacenamiento });

const ArticuloControlador = require("../controladores/articulo");

// Rutas de prueba
router.get("/ruta-de-prueba", ArticuloControlador.prueba);
router.get("/curso", ArticuloControlador.curso);
// ruta util
router.post("/crear", ArticuloControlador.crear);
router.get("/articulos/", ArticuloControlador.listar);
router.get("/articulo/:id", ArticuloControlador.uno);
router.delete("/articulo/:id", ArticuloControlador.borrar);
router.put("/articulo/:id", ArticuloControlador.editar);
router.post(
  "/subir-imagen/:id",
  [subidas.single("file0")],
  ArticuloControlador.subir
); //paso mediwer que se ejecuta antes

router.get("/imagen/:fichero", ArticuloControlador.imagen);
router;
module.exports = router;
