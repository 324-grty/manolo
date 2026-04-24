class Estudiante {
  constructor(nombre, notas) {
    this.nombre = nombre
    this.notas = notas
  }

  saludar() {
    console.log("Hola, soy " + this.nombre)
  }
}

const estudiante1 = new Estudiante("Carlos", [85, 90, 78])

estudiante1.saludar()