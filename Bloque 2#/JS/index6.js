//Edad Humana: Al objeto perro, agrega un método 
//que multiplique su edad por 7 y devuelva el resultado.

class Perro {
  constructor(nombre, raza, edad) {
    this.nombre = nombre
    this.raza = raza
    this.edad = edad
  }

  edadHumana() {
    return this.edad * 7
  }
}

const miPerro = new Perro("Max", "Labrador", 3)

console.log(miPerro.edadHumana())