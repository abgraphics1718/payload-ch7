import { CollectionConfig } from 'payload';

export const Users: CollectionConfig = {
  slug: 'users',

  auth: true,

  fields: [
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'user',
      options: [
        { label: 'User', value: 'user' },
        { label: 'Admin', value: 'admin' },
      ],
    },
  ],
};