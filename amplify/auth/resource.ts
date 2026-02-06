import { defineAuth, secret } from '@aws-amplify/backend';

export const auth = defineAuth({
  loginWith: {
    email: true,
    externalProviders: {
      oidc: [
        {
          name: 'MicrosoftEntra', // Must match the name you used in the Cognito Console
          issuerUrl: 'https://login.microsoftonline.com/common/v2.0',
          clientId: secret('OIDC_CLIENT_ID'),
          clientSecret: secret('OIDC_CLIENT_SECRET'),
          scopes: ['openid', 'email', 'profile'], 
          // Optional: Map the Microsoft 'email' claim to the Cognito email attribute
          attributeMapping: {
            email: 'email',
            custom: {
              'entra_roles' : 'roles', // Map 'roles' claim to a custom attribute 'entra_roles'
            }
          }
        },
      ],
      logoutUrls: [ 'https://main.d2jo168x6sosoe.amplifyapp.com/'],
      callbackUrls: ['https://main.d2jo168x6sosoe.amplifyapp.com'],
    },
  },
});
