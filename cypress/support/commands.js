Cypress.Commands.add('login', (email, senha) => {
    cy.get('#username').type(email)
    cy.get('#password').type(senha, {log: false})
    cy.get('.woocommerce-form > .button').click()
});

Cypress.Commands.add('finalizarPedido', (dados) => {
  cy.get('#billing_first_name').clear().type(dados.nome)
  cy.get('#billing_last_name').clear().type(dados.sobrenome)
  cy.get('#billing_address_1').clear().type(dados.endereco)
  cy.get('#billing_city').clear().type(dados.cidade)
  cy.get('#billing_postcode').clear().type(dados.cep)
  cy.get('#billing_phone').clear().type(dados.telefone)
  cy.get('#place_order').click()
})

