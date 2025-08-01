import { rest } from 'msw';

export const handlers = [
  rest.get('https://jsonplaceholder.typicode.com', (req, res, ctx) => {
    const listTodoMockData = [
      {
        userId: 1,
        id: 1,
        title: "Bring coffee",
        body: "quia et suscipit...",
      },
      {
        userId: 1,
        id: 2,
        title: "Focus on javascript",
        body: "est rerum tempore vitae...",
      },
      {
        userId: 1,
        id: 3,
        title: "Learn to cook",
        body: "et iusto sed quo iure...",
      },
    ];

    return res(
      ctx.status(200),
      ctx.json(listTodoMockData)
    );
  }),

  rest.post('https://jsonplaceholder.typicode.com', (req, res, ctx) => {
    console.log("Petición interceptada");

    return res(
      ctx.status(201),
      ctx.json({
        data: {
          title: "ideas",
          body: "testing",
          userId: 1,
          id: 101
        },
        success: true
      })
    );
  })
];
