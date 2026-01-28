import { APIRequestContext, expect } from '@playwright/test';

export class ApiCalls {
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async listOfAllObjects() {
    const response = await this.request.get('/objects');
    expect(response.ok()).toBeTruthy();
    return await response.json();
  }

  async createNewObject(requestBody: Record<string, any>) {
    const response = await this.request.post('/objects', {
      data: requestBody
    });
    expect(response.ok()).toBeTruthy();
    return await response.json();
  }

  async getObjectById(id: string) {
    const response = await this.request.get(`/objects/${id}`);
    expect(response.ok()).toBeTruthy();
    return await response.json();
  }

  async updateObjectName(id: string, newName: string) {
    const response = await this.request.patch(`/objects/${id}`, {
      data: {
        name: newName
      }
    });

    expect(response.ok()).toBeTruthy();
    return await response.json();
  }
}
