//Agregar Atributos: Al objeto libro, agrégale un atributo genero.

class Libro {
  constructor(titulo, autor, anio) {
    this.titulo = titulo
    this.autor = autor
    this.anio = anio
  }
}

const miLibro = new Libro("Cien años de soledad", "Gabriel García Márquez", 1967)

// Agregar nuevo atributo
miLibro.genero = "Realismo mágico";

console.log(miLibro)