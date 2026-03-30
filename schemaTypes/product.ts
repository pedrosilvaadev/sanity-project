import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'product',
  title: 'Bolo',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nome',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'name'},
    }),

    defineField({
      name: 'description',
      title: 'Descrição',
      type: 'text',
    }),

    defineField({
      name: 'price',
      title: 'Preço',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    }),

    defineField({
      name: 'images',
      title: 'Imagens',
      type: 'array',
      of: [{type: 'image'}],
    }),

    defineField({
      name: 'stock',
      title: 'Quantidade em estoque',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    }),

    defineField({
      name: 'available',
      title: 'Disponível',
      type: 'boolean',
      initialValue: true,
    }),
  ],
})
