/// <reference types="cypress" />

import LoginPage from '../support/pages/LoginPage'
import ProdutoPage from '../support/pages/ProdutoPage'
import CheckoutPage from '../support/pages/CheckoutPage'

describe('Fluxo E2E EBAC - Compra completa', () => {

  it('Deve realizar login, adicionar produto ao carrinho e finalizar compra', () => {

    // LOGIN
    LoginPage.visitarPagina()
    LoginPage.preencherLogin('derick.texte@gmail.com', 'senha12345@')
    LoginPage.submeterLogin()

    // PRODUTO
    ProdutoPage.acessarProduto()
    ProdutoPage.configurarProduto()
    ProdutoPage.adicionarAoCarrinho()
    ProdutoPage.irParaCarrinho()

    // CHECKOUT
    cy.visit('/checkout/')
    CheckoutPage.preencherCheckout()
    CheckoutPage.finalizarCompra()

    // VALIDAÇÃO FINAL
    cy.contains('Pedido recebido').should('be.visible')

  })
})
