import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'order',
  title: 'Pedido',
  type: 'document',
  fields: [
    defineField({
      name: 'customer',
      title: 'Cliente',
      type: 'reference',
      to: [{ type: 'customer' }],
      validation: Rule => Rule.required()
    }),
    
    defineField({
      name: 'items',
      title: 'Itens',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'product',
              title: 'Produto',
              type: 'reference',
              to: [{ type: 'product' }]
            },
            {
              name: 'quantity',
              title: 'Quantidade',
              type: 'number',
              validation: Rule => Rule.required().min(1)
            },
            {
              name: 'price',
              title: 'Preço no momento da compra',
              type: 'number'
            }
          ]
        }
      ]
    }),

    defineField({
      name: 'total',
      title: 'Total do pedido',
      type: 'number'
    }),

    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Pendente', value: 'pending' },
          { title: 'Pago', value: 'paid' },
          { title: 'Entregue', value: 'delivered' }
        ]
      },
      initialValue: 'pending'
    }),

    defineField({
      name: 'createdAt',
      title: 'Data do pedido',
      type: 'datetime',
      initialValue: () => new Date().toISOString()
    })
  ]
})