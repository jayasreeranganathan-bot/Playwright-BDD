import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber';
import {
  APIRequestContext,
  Browser,
  BrowserContext,
  Page
} from '@playwright/test';

export class CustomWorld extends World {
  // UI context
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  // API context
  request!: APIRequestContext;

  // shared scenario state
  loggedInUser?: string;
  loginResponse?: unknown;
  
  orderId?: string;
  response?: any;          // API response body (JSON)
  newObject?: Record<string, any>;
  updatedName?: string;
  updatedYear?: string;
  updatedColor?: string;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);
