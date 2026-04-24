//Coche: Crea un objeto coche con marca, 
//modelo y un booleano encendido (inicialmente false).

class Coche {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
    this.encendido = false; // inicialmente apagado
  }
}

const miCoche = new Coche("Toyota", "Corolla");
console.log(miCoche);