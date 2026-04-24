//Modificar Atributos: Al objeto perro del ejercicio 1, cámbiale la edad a un valor nuevo.

class Perro {
  constructor(nombre, raza, edad) {
    this.nombre = nombre
    this.raza = raza
    this.edad = edad
  }
}

const miPerro = new Perro("Max", "Labrador", 3);

// Modificar la edad
miPerro.edad = 5

console.log(miPerro)