import { Given, When, Then } from "@cucumber/cucumber";
import { page } from "../config/global-setup";
import { ApiCalls } from "../pages/apiCalls";
import { CustomWorld } from '../support/world';
import { expect } from "@playwright/test";

let apiCalls: ApiCalls;

Given('I am a user on the REST API Demo Server', function () {
  // authentication / token generation
  return ;
});

When('make a GET call to see all objects', async function (this: CustomWorld) {
  apiCalls = new ApiCalls(page);
  
  const response = await apiCalls.listOfAllObjects();
  this.response = response;
  
  return;
});

Then('I get a list of {int} objects', async function (this: CustomWorld, objectsTotal: number ) {
  const jsonResponse = await this.response?.json()
  expect(jsonResponse.length).toEqual(objectsTotal);

  return ;
});