import { http, HttpResponse } from 'msw'
import { demoSessionFixture } from './fixtures/session.fixture'

export const handlers = [
  http.get('/api/v1/health', () => {
    return HttpResponse.json({ status: 'ok' })
  }),

  http.get('/api/v1/auth/me', () => {
    return HttpResponse.json({ data: demoSessionFixture })
  }),

  http.post('/api/v1/auth/login', async () => {
    return HttpResponse.json({ data: demoSessionFixture })
  }),

  http.post('/api/v1/auth/logout', () => {
    return new HttpResponse(null, { status: 204 })
  }),
]
