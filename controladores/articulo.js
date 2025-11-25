const fs = require("fs");
const path = require("path");
const { validarArticulo } = require("../helpers/validar");
const Articulo = require("../modelos/Articulo");
const { error } = require("console");

const prueba = (req, res) => {
  return res.status(200).json({
    mensaje: "Soy una accion de prueba en mi controlador de articulos",
  });
};

const curso = (req, res) => {
  return res.status(200).json([
    {
      curso: "Master en React",
      autor: "Victor Robles Web",
      url: "victorroblesweb,es/master-react",
    },
    {
      curso: "Master en PHP",
      autor: "Victor Robles Web",
      url: "victorroblesweb,es/master-react",
    },
  ]);
};

// vamos a crear un metodo para guardar
const crear = async (req, res) => {
  // Recoger parametros por post a guardar
  let parametros = req.body;

  // crear el objeto a guardar
  const articulo = new Articulo(parametros);

  // Guardar el articulo en la base de datos
  try {
    const articuloGuardado = await articulo.save();

    // Devolver el resultado
    return res.status(200).json({
      status: "success",
      articulo: articuloGuardado,
      mensaje: "Articulo creado con exito!!",
    });
  } catch (error) {
    return res.status(400).json({
      status: "error",
      mensaje: "No se ha guardado el articulo",
      error: error.message,
    });
  }
};

const listar = async (req, res) => {
  try {
    const articulos = await Articulo.find({}).sort({ fecha: -1 }).limit(2);

    if (!articulos || articulos.length === 0) {
      return res.status(404).json({
        status: "error",
        mensaje: "No se han encontrado los artículos",
      });
    }

    return res.status(200).json({
      status: "success",

      articulos,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      mensaje: "Error al listar los artículos",
      error: error.message,
    });
  }
};

const uno = async (req, res) => {
  try {
    // recoger un id por la url
    let id = req.params.id;

    // buscar el artículo
    const articulo = await Articulo.findById(id);

    // si no existe devolver error
    if (!articulo) {
      return res.status(404).json({
        status: "error",
        mensaje: "No se ha encontrado el artículo",
      });
    }

    // y si existe devolver resultado
    return res.status(200).json({
      status: "success",
      articulo,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      mensaje: "Error al buscar el artículo",
      error: error.message,
    });
  }
};

const borrar = async (req, res) => {
  try {
    let articuloId = req.params.id;

    // eliminar el artículo
    const articuloBorrado = await Articulo.findOneAndDelete({
      _id: articuloId,
    });

    if (!articuloBorrado) {
      return res.status(404).json({
        status: "error",
        mensaje: "No se encontró el artículo para borrar",
      });
    }

    return res.status(200).json({
      status: "success",
      articulo: articuloBorrado,
      mensaje: "Artículo borrado correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      mensaje: "Error al borrar el artículo",
      error: error.message,
    });
  }
};
// // ruta de editar

// crear un helper

const editar = async (req, res) => {
  // recoger un id para editar
  let articuloId = req.params.id;
  // Recoger los datos del body
  let parametros = req.body;

  // validar datos

  validarArticulo(res, parametros);

  try {
    // Buscar y actualizar el articulo (sin callback)
    const articuloActualizado = await Articulo.findOneAndUpdate(
      { _id: articuloId },
      req.body,
      { new: true } // <-- devuelve el artículo ya actualizado
    );

    if (!articuloActualizado) {
      return res.status(404).json({
        status: "error",
        mensaje: "Artículo no encontrado",
      });
    }

    return res.status(200).json({
      status: "success",
      articulo: articuloActualizado,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      mensaje: "Error al actualizar el artículo",
      error: error.message,
    });
  }
};

// crear un metodo para subir imagenes
// crear un metodo para subir imagenes
const subir = async (req, res) => {
  try {
    // Verificar si llegó un archivo
    if (!req.file) {
      return res.status(400).json({
        status: "error",
        mensaje: "No se ha subido ningún archivo",
      });
    }

    // Nombre original
    let archivo = req.file.originalname;

    // Extensión
    let extension = archivo.split(".").pop().toLowerCase();

    // Extensiones permitidas
    if (!["png", "jpg", "jpeg", "gif"].includes(extension)) {
      fs.unlink(req.file.path, () => {
        return res.status(400).json({
          status: "error",
          mensaje: "Extensión no válida",
        });
      });
      return; // IMPORTANTE!
    }

    // Actualizar el artículo
    let articuloId = req.params.id;

    const articuloActualizado = await Articulo.findOneAndUpdate(
      { _id: articuloId },
      { imagen: req.file.filename },
      { new: true }
    );

    // Validar que exista
    if (!articuloActualizado) {
      return res.status(404).json({
        status: "error",
        mensaje: "Artículo no encontrado",
      });
    }

    // Respuesta final
    return res.status(200).json({
      status: "success",
      mensaje: "Imagen subida y artículo actualizado",
      articulo: articuloActualizado,
      fichero: req.file,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      mensaje: "Error al subir imagen",
      error: error.message,
    });
  }
};

const imagen = (req, res) => {
  let fichero = req.params.fichero;
  let ruta_fisica = "./imagenes/articulos/" + fichero;

  fs.access(ruta_fisica, fs.constants.F_OK, (err) => {
    if (err) {
      return res.status(404).json({
        status: "error",
        mensaje: "La imagen no existe",
      });
    }

    // Si no hay error, el archivo existe
    return res.sendFile(path.resolve(ruta_fisica));
  });
};

module.exports = {
  prueba,
  curso,
  crear,
  listar,
  uno,
  borrar,
  editar,
  subir,
  imagen,
};
