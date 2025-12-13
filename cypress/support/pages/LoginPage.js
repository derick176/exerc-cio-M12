class LoginPage {

  visitarPagina() {
    cy.visit('/minha-conta/')
  }

  preencherLogin(usuario, senha) {
    cy.get('#username').clear().type(usuario)
    cy.get('#password').clear().type(senha)
  }

  submeterLogin() {
    cy.get('.woocommerce-form > .button').click
  }
}

export default new LoginPage()
