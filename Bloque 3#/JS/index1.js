//**Bloque 3: Lógica y Objetos (21 - 25)**
//Validar Retiro: Al objeto cuenta, agrega un
//método retirar(cantidad) que reste al saldo solo si 
//hay dinero suficiente (usa if).

class Cuenta {
  constructor(titular, saldo) {
    this.titular = titular
    this.saldo = saldo
  }

  depositar(cantidad) {
    this.saldo = this.saldo + cantidad
  }

  retirar(cantidad) {
    if (cantidad <= this.saldo) {
      this.saldo = this.saldo - cantidad
      console.log("Retiro exitoso")
    } else {
      console.log("Fondos insuficientes")
    }
  }
}

// Crear objeto
const miCuenta = new Cuenta("Ana", 100)

// Probar retiros
miCuenta.retirar(50)
console.log("Saldo:", miCuenta.saldo)

miCuenta.retirar(100)
console.log("Saldo:", miCuenta.saldo)