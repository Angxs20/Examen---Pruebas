import '@testing-library/jest-dom'
import { server } from './mocks/server';
import { beforeAll,afterAll,afterEach } from 'vitest'

console.log("Entro en msw");

beforeAll(() => server.listen());

afterEach(() => server.resetHandlers());

afterAll(() => server.close());