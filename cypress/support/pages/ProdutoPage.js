class ProdutoPage {
  acessarProduto() {
    cy.visit('/produto/camiseta-masculina')
  }

  selecionarTamanho(tamanho) {
    cy.get('.button-variable-item-' + tamanho).click()
  }

  selecionarCor(cor) {
    cy.get('.button-variable-item-' + cor).click()
  }

  selecionarQuantidade(qtd) {
    cy.get('.input-text.qty').clear().type(qtd)
  }

  adicionarCarrinho() {
    cy.get('.single_add_to_cart_button').click()
  }

  irParaCarrinho() {
    cy.get('.woocommerce-message > .button').click()
  }
}

export default new ProdutoPage()
