import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { createApp } from '../server';
import http from 'http';

let server: http.Server;

beforeAll(async () => {
  const app = createApp();
  await new Promise<void>((resolve) => {
    server = app.listen(0, resolve);
  });
});

afterAll(async () => {
  await new Promise<void>((resolve) => {
    server.close(() => resolve());
  });
});

describe('Backend API', () => {
  it('GET /api/checklist returns 200', async () => {
    const response = await request(server).get('/api/checklist');
    expect(response.status).toBe(200);
  });

  it('POST /api/checklist with valid data returns 200', async () => {
    const testData = {
      projectInfo: { projectName: 'Test', websiteUrl: 'https://test.com', devTeam: 'Team', deliveryDate: '01/01/2025', version: 'v1' },
      checklistResults: [],
    };
    const response = await request(server)
      .post('/api/checklist')
      .send(testData);
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Datos guardados exitosamente');
  });

  it('POST /api/checklist with missing data returns 400', async () => {
    const response = await request(server)
      .post('/api/checklist')
      .send({ projectInfo: null });
    expect(response.status).toBe(400);
  });

  it('PUT /api/checklist with valid data returns 200', async () => {
    const testData = {
      projectInfo: { projectName: 'Updated', websiteUrl: 'https://test.com', devTeam: 'Team', deliveryDate: '01/01/2025', version: 'v1' },
      checklistResults: [],
    };
    const response = await request(server)
      .put('/api/checklist')
      .send(testData);
    expect(response.status).toBe(200);
  });
});
