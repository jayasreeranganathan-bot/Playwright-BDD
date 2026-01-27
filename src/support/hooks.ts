import { Before, After } from '@cucumber/cucumber';
import { request as playwrightRequest } from '@playwright/test';
import { CustomWorld } from './world';

Before(async function (this: CustomWorld) {
  this.request = await playwrightRequest.newContext({
    baseURL: 'https://api.restful-api.dev'
  });
});

After(async function (this: CustomWorld) {
  await this.request.dispose();
});
