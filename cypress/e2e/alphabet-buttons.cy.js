describe('Alphabet Buttons App', () => {
  it('should allow clicking alphabet buttons to update output', () => {
    cy.visit('/')
    cy.contains('button.key', /^A$/).click()
    cy.contains('button.key', /^B$/).click()

    cy.get('input.output').should('have.value', 'AB')
  })
})
