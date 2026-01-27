import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ApiCalls } from '../pages/apiCalls';
import { CustomWorld } from '../support/world';
import { loadJson } from '../support/jsonLoader';

Given(
  'I am a user on the REST API Demo Server',
  async function (this: CustomWorld) {
    // Auth / token setup would go here if needed
  }
);

When('make a GET call to see all objects', async function (this: CustomWorld) {
    const apiCalls = new ApiCalls(this.request);
    this.response = await apiCalls.listOfAllObjects();
  }
);

Then('I get a list of {int} objects', async function (this: CustomWorld, objectsTotal: number) {
    expect(Array.isArray(this.response)).toBeTruthy();
    expect(this.response.length).toBe(objectsTotal);
  }
);

When('I create a new object with my specific details called {string}', 
  async function (this: CustomWorld, jsonFileName: string) {
    const apiCalls = new ApiCalls(this.request);
    const requestBody = loadJson<any>(`src/data/${jsonFileName}.json`);

    const responseBody = await apiCalls.createNewObject(requestBody);

    this.orderId = responseBody.id;
    this.response = responseBody;

    console.log('OrderID:', this.orderId);
  }
);

Then('the object gets created', async function (this: CustomWorld) {
    expect(this.orderId).toBeDefined();
  }
);

Then('I am able to see its details via ID created', async function (this: CustomWorld) {
    const apiCalls = new ApiCalls(this.request);

    const object = await this.request.get(`/objects/${this.orderId}`);
    expect(object.ok()).toBeTruthy();

    const body = await object.json();
    expect(body.id).toBe(this.orderId);
  }
);
