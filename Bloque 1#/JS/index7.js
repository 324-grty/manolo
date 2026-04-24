//Acceso con Corchetes: Pide al usuario mediante un prompt qué atributo del libro quiere 
// ver (titulo o autor) y muéstralo usando objeto[variable].

class Libro {
  constructor(titulo, autor, anio) {
    this.titulo = titulo
    this.autor = autor
    this.anio = anio
  }
}

const miLibro = new Libro("Cien años de soledad", "Gabriel García Márquez", 1967)

// Pedir al usuario qué atributo quiere ver
var atributo = prompt("¿Qué atributo quieres ver? (titulo o autor)")

// Mostrar el valor usando corchetes
console.log(miLibro[atributo])