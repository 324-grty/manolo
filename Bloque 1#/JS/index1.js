//***Bloque 1: Creación y Atributos (1 - 10)**
//El Perro: Crea un objeto perro con atributos nombre, raza y edad.

class Perro {
  constructor(nombre, raza, edad) {
    this.nombre = nombre;
    this.raza = raza;
    this.edad = edad;
  }
}

const miPerro = new Perro("Max", "Labrador", 3);
console.log(miPerro)

