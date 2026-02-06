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
            email: 'email'
          }
        },
      ],
      logoutUrls: ['http://localhost:3000/', 'https://main.d2jo168x6sosoe.amplifyapp.com/'],
      callbackUrls: ['http://localhost:3000/', 'https://main.d2jo168x6sosoe.amplifyapp.com'],
    },
  },
});
