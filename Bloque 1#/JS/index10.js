//Usuario: Crea un objeto usuario que contenga 
//otro objeto llamado direccion (con calle y ciudad).

class Usuario {
  constructor(nombre, direccion) {
    this.nombre = nombre;
    this.direccion = direccion
  }
}

const usuario1 = new Usuario("Ana", {
  calle: "Avenida Central 123",
  ciudad: "Guatemala"
})

console.log(usuario1)