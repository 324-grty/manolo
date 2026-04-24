//Promedio: Al objeto estudiante, agrega un método que 
//recorra su arreglo de notas con un for y devuelva el promedio.
class Estudiante {
  constructor(nombre, notas) {
    this.nombre = nombre;
    this.notas = notas;
  }

  promedio() {
    let suma = 0;

    for (let i = 0; i < this.notas.length; i++) {
      suma += this.notas[i]
    }

    return suma / this.notas.length
  }
}

const estudiante1 = new Estudiante("Carlos", [85, 90, 78])

console.log(estudiante1.promedio())