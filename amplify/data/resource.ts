import { type ClientSchema, a, defineData } from '@aws-amplify/backend';
import { sayHello } from "../functions/say-hello/resource";

const schema = a.schema({
  sayHello: a.query()
    .arguments({ name: a.string() })
    .returns(a.string())
    .handler(a.handler.function(sayHello))
    // 1. Authorize the specific query for public access
    .authorization(allow => [allow.publicApiKey()]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
    apiKeyAuthorizationMode: {
      expiresInDays: 7, 
      description: 'Temporary testing'
    },
  },
});
