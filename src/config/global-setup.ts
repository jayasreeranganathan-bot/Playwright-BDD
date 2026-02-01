import { After, Before } from "@cucumber/cucumber";
import { Page, Browser, chromium, BrowserContext, expect } from "@playwright/test";
import { CustomWorld } from "../support/world";

let browser: Browser;
let context: BrowserContext;
let page: Page;

Before(async function (this: CustomWorld) {
  // Skip browser launch for API-only tests
  const hasApiTag = (this as any).pickle?.tags?.some((tag: any) => tag.name === '@api');
  if (hasApiTag) {
    return;
  }
  
  browser = await chromium.launch({ headless: false });
  context = await browser.newContext();
  page = await context.newPage();
});

After(async function (this: CustomWorld) {
  // Skip browser cleanup for API-only tests
  const hasApiTag = (this as any).pickle?.tags?.some((tag: any) => tag.name === '@api');
  if (hasApiTag) {
    return;
  }
  
  if (context) await context.close();
  if (browser) await browser.close();
});

export { page, expect, browser };
