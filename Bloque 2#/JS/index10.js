//Cuenta Bancaria: Crea un objeto cuenta con titular y saldo. Agrega un 
//método depositar(cantidad) que sume al saldo.

class Cuenta {
  constructor(titular, saldo) {
    this.titular = titular
    this.saldo = saldo
  }

  depositar(cantidad) {
    this.saldo = this.saldo + cantidad
  }
}

// Crear objeto (instancia)
const miCuenta = new Cuenta("Juan", 100)

// Ver saldo inicial
console.log("Saldo inicial:", miCuenta.saldo)

// Depositar dinero
miCuenta.depositar(50)

// Ver saldo final
console.log("Saldo final:", miCuenta.saldo)