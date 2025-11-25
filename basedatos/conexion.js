const mongoose = require("mongoose");

const conexion = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/mi_blog");
    // parmetros pasar dentro de objeto/solo en caso de aviso
    // useNewUrlParser:true
    // useUnifieldTopoLogy:true
    // useCreateIndex:true
    console.log("conexion exitosa");
  } catch (error) {
    console.log(error);
    throw new Error("No se ha podido conectar a la base de datos");
  }
};
module.exports = {
  conexion,
};
