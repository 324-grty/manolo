//Interruptor: Crea un objeto lampara con atributo estado ("apagado"). Agrega un método presionarBoton() que cambie de "apagado" a 
//"encendido" y viceversa cada vez que se use.

class Lampara {
  constructor() {
    this.estado = "apagado"
  }

  presionarBoton() {
    if (this.estado === "apagado") {
      this.estado = "encendido"
    } else {
      this.estado = "apagado"
    }
  }
}

// Crear objeto
const miLampara = new Lampara()

// Ver estado inicial
console.log("Estado inicial:", miLampara.estado)

// Cambiar estado varias veces
miLampara.presionarBoton()
console.log("Estado:", miLampara.estado)

miLampara.presionarBoton()
console.log("Estado:", miLampara.estado)