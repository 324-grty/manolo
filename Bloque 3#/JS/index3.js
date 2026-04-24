class Perfil {
  constructor(username, password) {
    this.username = username
    this.password = password
  }

  login(usuarioIngresado, passwordIngresada) {
    if (
      usuarioIngresado === this.username &&
      passwordIngresada === this.password
    ) {
      console.log("Acceso permitido")
    } else {
      console.log("Usuario o contraseña incorrectos")
    }
  }
}

// Crear objeto
const miPerfil = new Perfil("admin", "1234")

// Probar login
miPerfil.login("admin", "1234")
miPerfil.login("admin", "0000")