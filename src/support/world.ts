import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber';
import { APIRequest, APIResponse, Browser, BrowserContext, Page } from '@playwright/test';

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  // 🔑 shared scenario state
  loggedInUser?: string;
  loginResponse?: any;
  orderId?: string;
  response?: APIResponse;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);