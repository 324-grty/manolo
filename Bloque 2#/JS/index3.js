//Arrancar: Al objeto coche, agrega un método que 
//cambie el atributo encendido a true.

class Coche {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
    this.encendido = false;
  }

  arrancar() {
    this.encendido = true;
  }
}

const miCoche = new Coche("Toyota", "Corolla");

miCoche.arrancar();

console.log(miCoche);