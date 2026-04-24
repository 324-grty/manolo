//Calculadora Simple: Crea un objeto calculadora con atributos 
// a y b, y un método sumar() que devuelva la suma de ambos.
class Calculadora {
  constructor(a, b) {
    this.a = a
    this.b = b
  }

  sumar() {
    return this.a + this.b
  }
}

const calc = new Calculadora(10, 5)

console.log(calc.sumar())