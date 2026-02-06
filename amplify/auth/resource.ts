import { defineAuth, secret } from '@aws-amplify/backend';

export const auth = defineAuth({
  loginWith: {
    email: true,
    externalProviders: {
      oidc: [
        {
          name: 'MicrosoftEntra', // Must match the name you used in the Cognito Console
          issuerUrl: 'https://login.microsoftonline.com',
          clientId: secret('OIDC_CLIENT_ID'),
          clientSecret: secret('OIDC_CLIENT_SECRET'),
        },
      ],
      logoutUrls: ['http://localhost:3000/', 'https://main.ddof90ratupd1.amplifyapp.com/'],
      callbackUrls: ['http://localhost:3000/', 'https://main.ddof90ratupd1.amplifyapp.com'],
    },
  },
});
