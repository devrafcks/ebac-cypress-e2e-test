/// <reference types="cypress" />

describe('Testes de Funcionalidades na Agenda de Contatos', () => {
    
    const nomeOriginal = 'Usuario Teste Inclusao';
    const emailOriginal = 'teste.inclusao@ebac.com';
    const telefoneOriginal = '11998877665';
    const nomeAlterado = 'Usuario Teste ALTERADO';

    beforeEach(() => {
        cy.visit('/');
    });

    it('Deve testar o fluxo completo: Inclusão, Alteração e Remoção de um contato', () => {
        
        // 1. INCLUSÃO
        
        cy.get('input[placeholder="Nome"]').type(nomeOriginal);
        cy.get('input[placeholder="E-mail"]').type(emailOriginal);
        cy.get('input[placeholder="Telefone"]').type(telefoneOriginal); 

        cy.get('button[type="submit"]').click({ force: true }); 

        // 2. VERIFICAÇÃO
        cy.wait(500); 
        cy.contains(nomeOriginal).should('exist');
        
        // 3. ALTERAÇÃO
        
        cy.contains(nomeOriginal)
          .parents('.contato') 
          .find('.edit') 
          .click();
        
        cy.get('input[placeholder="Nome"]').clear().type(nomeAlterado);
        
        cy.get('button[type="submit"]').click({ force: true });

        // 4. VERIFICAÇÃO
        cy.wait(500);
        cy.contains(nomeAlterado).should('exist');
        cy.contains(nomeOriginal).should('not.exist');
        
        // 5. REMOÇÃO

        cy.contains(nomeAlterado)
          .parents('.contato') 
          .find('.delete') 
          .click();
        
        // 6. VERIFICAÇÃO FINAL
        cy.contains(nomeAlterado).should('not.exist');
    });
});