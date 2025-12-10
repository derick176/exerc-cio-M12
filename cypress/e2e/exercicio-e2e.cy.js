/// <reference types="cypress" />

import LoginPage from '../../support/pages/LoginPage'
import ProdutoPage from '../../support/pages/ProdutoPage'
import CheckoutPage from '../../support/pages/CheckoutPage'
import { faker } from '@sinonjs/fake-timers'

describe('Fluxo E2E - EBAC Shop', () => {

  let dados

  before(() => {
    cy.fixture('usuario').then((u) => {
      dados = u
    })
  })

  it('Deve realizar uma compra completa com sucesso', () => {

    // LOGIN
    LoginPage.acessar()
    LoginPage.fazerLogin(dados.email, dados.senha)

    // ACESSAR PRODUTO
    ProdutoPage.acessarProduto()
    ProdutoPage.selecionarTamanho('M')
    ProdutoPage.selecionarCor('Azul')
    ProdutoPage.selecionarQuantidade(2)
    ProdutoPage.adicionarCarrinho()
    ProdutoPage.irParaCarrinho()

    // CHECKOUT
    CheckoutPage.irParaFinalizar()

    dados.nome = faker.person.firstName()

    CheckoutPage.finalizarCompra(dados)

    // VALIDA MENSAGEM
    CheckoutPage.validarMensagem()
  })
})
