class Coche {
  constructor(velocidad) {
    this.velocidad = velocidad
  }

  acelerar() {
    this.velocidad = this.velocidad + 10
  }
}

// Crear objeto
const miCoche = new Coche(0)

// Ver velocidad inicial
console.log("Velocidad inicial:", miCoche.velocidad)

// Acelerar varias veces
miCoche.acelerar()
miCoche.acelerar()

// Ver velocidad final
console.log("Velocidad final:", miCoche.velocidad)