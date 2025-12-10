class LoginPage {
  acessar() {
    cy.visit('/minha-conta')
  }

  fazerLogin(email, senha) {
    cy.login(email, senha)
  }
}

export default new LoginPage()
