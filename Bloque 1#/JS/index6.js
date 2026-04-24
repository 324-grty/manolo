//El Estudiante: Crea un objeto estudiante con nombre y un arreglo de 3 notas.

class Estudiante {
  constructor(nombre, notas) {
    this.nombre = nombre;
    this.notas = notas;
  }
}

const estudiante1 = new Estudiante("Carlos", [85, 90, 78]);
console.log(estudiante1);