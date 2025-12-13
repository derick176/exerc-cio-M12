import { faker } from '@faker-js/faker'

class CheckoutPage {

  preencherCheckout() {
    cy.get('#billing_first_name').type(faker.person.firstName())
    cy.get('#billing_last_name').type(faker.person.lastName())
    cy.get('#billing_address_1').type(faker.location.streetAddress())
    cy.get('#billing_city').type(faker.location.city())
    cy.get('#billing_postcode').type('12345-678')
    cy.get('#billing_phone').type(faker.phone.number())
    cy.get('#billing_email').type(faker.internet.email())
  }

  finalizarCompra() {
    cy.get('#terms').check()
    cy.get('#place_order').click()
  }
}

export default new CheckoutPage()
