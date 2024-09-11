module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: '"Props" suffix for interface names related to component props',
      recommended: 'warn',
    },
    fixable: 'code',
    schema: [],
  },
  create: function (context) {
    return {
      JSXOpeningElement(node) {
        const name = node.name.name
      },

      TSInterfaceDeclaration(node) {
        if (!node.id.name.endsWith('Props')) {
          context.report({
            node,
            message: '"Props" suffix for interface names related to component props',
            fix(fixer) {
              return fixer.replaceText(node.id, `${node.id.name}Props`)
            },
          })
        }
      },
    }
  },
}
