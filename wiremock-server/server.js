import pkg from 'wiremock';
const { WireMockServer } = pkg;

const server = new WireMockServer({ port: 8080 });
await server.start();
console.log("✅ WireMock rodando em http://localhost:8080");

// GET /users
await server.stubFor({
  request: {
    method: 'GET',
    url: '/users',
  },
  response: {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
    jsonBody: [
      { id: 1, name: 'João' },
      { id: 2, name: 'Maria' },
    ],
  },
});

// POST /login
await server.stubFor({
  request: {
    method: 'POST',
    url: '/login',
    bodyPatterns: [
      { matchesJsonPath: '$[?(@.username == "admin" && @.password == "1234")]' },
    ],
  },
  response: {
    status: 200,
    jsonBody: { token: 'mock_token_abc123' },
  },
});

// GET /posts/:id
await server.stubFor({
  request: {
    method: 'GET',
    urlPattern: '/posts/([0-9]+)',
  },
  response: {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      id: 1,
      title: "Exemplo de Post Mockado",
      content: "Esse é o conteúdo vindo do WireMock.",
    }),
  },
});
