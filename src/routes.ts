import { Request, Response, Router } from "express";

const router = Router();

router.get("/hello", (request: Request, response: Response) => {
  const { name } = request.query;

  response.send(`Hello, ${name}!`);
});

export { router };
