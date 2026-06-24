import{Schema, model} from "mongoose";

const Eskeleto_tabla = new Schema({
    edad: Number,
    genero: String,
    tiempo_uso: Number,
    tipo_dispositivo: String,
    genero_pelicula: String,
    duracion_pelicula: String,
    calificacion_otorgada: Number,
    vio_completa: Boolean,
});

export const Tabla = new model("Tabla de si veran la pelicula completa los usu :3", Eskeleto_tabla)