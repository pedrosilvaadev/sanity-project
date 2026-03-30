import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'customer',
  title: 'Cliente',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nome',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'phone',
      title: 'Telefone',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
  ],
})
