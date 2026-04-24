//Ladrar: Agrega un método ladrar() al objeto perro que retorne el texto "¡Guau!".

class Perro {
  constructor(nombre, raza, edad) {
    this.nombre = nombre
    this.raza = raza
    this.edad = edad
  }

  ladrar() {
    return "¡Guau!"
  }
}

const miPerro = new Perro("Max", "Labrador", 3)

console.log(miPerro.ladrar())