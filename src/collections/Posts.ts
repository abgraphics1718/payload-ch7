import { CollectionConfig } from 'payload';

export const Posts: CollectionConfig = {
  slug: 'posts',

  access: {
    read: () => true, // saglyanna read allowed

    create: ({ req }) => {
      return !!req.user; // login asel tar allowed
    },



update: ({ req }) => {
  return (req.user as any)?.role === 'admin';
},

delete: ({ req }) => {
  return (req.user as any)?.role === 'admin';
},
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'content',
      type: 'textarea',
    },
  ],
};