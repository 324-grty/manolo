//Estado de Batería: Crea un objeto celular con atributo bateria (número).
//Agrega un método que diga "Carga baja" si es menor a 20.
class Celular {
  constructor(bateria) {
    this.bateria = bateria
  }

  verificarBateria() {
    if (this.bateria < 20) {
      console.log("Carga baja")
    } else {
      console.log("Batería suficiente")
    }
  }
}

// Crear objeto (instancia)
const miCelular = new Celular(15)

// Verificar batería
miCelular.verificarBateria()