//Eliminar Atributos: Usa la palabra clave delete para 
//eliminar el atributo año del objeto libro.

class Libro {
  constructor(titulo, autor, anio) {
    this.titulo = titulo
    this.autor = autor
    this.anio = anio
  }
}

const miLibro = new Libro("Cien años de soledad", "Gabriel García Márquez", 1967)

// Eliminar el atributo anio
delete miLibro.anio

console.log(miLibro)
