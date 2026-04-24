//El Libro: Crea un objeto libro con titulo, autor y año.
class Libro {
  constructor(titulo, autor, anio) {
    this.titulo = titulo;
    this.autor = autor;
    this.anio = anio;
  }
}

const miLibro = new Libro("Cien años de soledad", "Gabriel García Márquez", 1967);
console.log(miLibro);