//Actualizar Stock: Crea un objeto producto con nombre, precio 
//y stock. Agrega
//un método vender(cantidad) que reste al stock.

class Producto {
  constructor(nombre, precio, stock) {
    this.nombre = nombre
    this.precio = precio
    this.stock = stock
  }

  vender(cantidad) {
    this.stock = this.stock - cantidad
  }
}

// Crear objeto
const producto1 = new Producto("Camisa", 20, 10)

// Ver stock inicial
console.log("Stock inicial:", producto1.stock)

// Vender productos
producto1.vender(3)

// Ver stock final
console.log("Stock final:", producto1.stock)