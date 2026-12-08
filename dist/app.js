"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const calcularEdad = (fechaNacimiento) => {
    const fechaActual = new Date();
    const nacimiento = new Date(`${fechaNacimiento}T00:00:00`);
    let edad = fechaActual.getFullYear() - nacimiento.getFullYear();
    if (fechaActual.getMonth() < nacimiento.getMonth() || (fechaActual.getMonth() === nacimiento.getMonth() && fechaActual.getDate() < nacimiento.getDate())) {
        edad--;
    }
    return edad;
};
console.log(calcularEdad("2003-06-30"));
console.log(calcularEdad("2003-12-25"));
console.log(calcularEdad("2003-12-07"));
console.log(calcularEdad("2003-12-01"));
console.log(calcularEdad("2026-12-07"));
