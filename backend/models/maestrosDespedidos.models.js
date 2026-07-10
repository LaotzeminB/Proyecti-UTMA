import { Schema, model } from "mongoose"

const Esquema = new Schema({
    name = String,
    apepat = String,
    age = Number,
    wage = Number,
    subject = String
})

const Esquema1 = new Schema({
    name = String,
    apepat = String,
    grade = Number
})

export const Tabla = new model("Maestros despedidos", Esquema)
export const Tabla1 = new model("Alumnos reprobados", Esquema1)
