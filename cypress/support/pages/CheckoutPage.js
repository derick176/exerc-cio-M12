class CheckoutPage {
  irParaFinalizar() {
    cy.get('.checkout-button').click()
  }

  finalizarCompra(dados) {
    cy.finalizarPedido(dados)
  }

  validarMensagem() {
    cy.get('.woocommerce-notice').should('contain', 'pedido foi recebido')
  }
}

export default new CheckoutPage()
