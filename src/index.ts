import { serve } from "bun";
import app from "./api/routes";

const port = process.env.PORT ?? 3000;

console.log(
  `🍹 Cocktail Barman Middleware running on http://localhost:${port}`,
);

export default {
  port,
  fetch: app.fetch,
};
