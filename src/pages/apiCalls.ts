import { Page, defineConfig, request, expect } from "@playwright/test";

export class ApiCalls {
  private readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async listOfAllObjects() {
    const context = await request.newContext({
      baseURL: 'https://api.restful-api.dev',
    });
    const listOfObjects = await context.get(`/objects`);
    expect(listOfObjects.ok()).toBeTruthy();

    return listOfObjects
  }
}