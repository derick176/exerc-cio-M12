class ProdutoPage {

  acessarProduto() {
    cy.visit('/produto/Eos-V-Neck-Hoodie/')
  }

  configurarProduto() {
    cy.get('.button-variable-item-M').click()
    cy.get('.button-variable-item-Green').click()
    cy.get('.input-text.qty').clear().type('1')
  }

  adicionarAoCarrinho() {
    cy.get('.single_add_to_cart_button').click()
  }

  irParaCarrinho() {
    cy.get('.woocommerce-message a').click()
  }
}

export default new ProdutoPage()
