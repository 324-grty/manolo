//Presentación: Al objeto libro, agrega un método resumen() 
//que diga: "El libro [titulo] fue escrito por [autor]".

class Libro {
  constructor(titulo, autor, anio) {
    this.titulo = titulo
    this.autor = autor
    this.anio = anio
  }

  resumen() {
    return "El libro " + this.titulo + " fue escrito por " + this.autor
  }
}

const miLibro = new Libro("Cien años de soledad", "Gabriel García Márquez", 1967)

console.log(miLibro.resumen())