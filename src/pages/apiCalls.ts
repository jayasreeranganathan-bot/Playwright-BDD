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
    const body = await response.json();
    console.log('GET /objects/' + id + ' response:', JSON.stringify(body));
    return body;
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

  async updateYearAndColor(id: string, year: string, colorName: string) {
    // First get the current object to preserve other fields
    const currentObject = await this.getObjectById(id);
    
    // Send the full object structure back (without the data wrapper in the request body)
    const response = await this.request.put(`/objects/${id}`, {
      data: {
        name: currentObject.name,
        data: {
          ...currentObject.data,
          year: year,
          color: colorName
        }
      }
    });

    expect(response.ok()).toBeTruthy();
    const responseBody = await response.json();
    console.log('PUT response:', JSON.stringify(responseBody));
    return responseBody;
  }

  async deleteObject(id: string) {
    const response = await this.request.delete(`/objects/${id}`);
    expect(response.ok()).toBeTruthy();
    return await response.json();
  }

  
}
