//Subir Volumen: Crea un objeto radio con atributo 
//volumen y un método subir() que aumente el volumen en 1.
class Radio {
  constructor(volumen) {
    this.volumen = volumen
  }

  subir() {
    this.volumen = this.volumen + 1
  }
}

// Crear objeto (instancia)
const miRadio = new Radio(5)

console.log("Volumen inicial:", miRadio.volumen)

// Subir volumen
miRadio.subir()

console.log("Volumen después de subir:", miRadio.volumen)