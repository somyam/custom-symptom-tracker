import Anthropic from "@anthropic-ai/sdk";
import { Hono } from "hono";
import { parseTasks, RefusalError } from "./parseTasks.js";
import { ParseRequestSchema } from "./schema.js";

export const app = new Hono();

app.get("/health", (c) => c.json({ ok: true }));

app.post("/v1/tasks/parse", async (c) => {
  const body = ParseRequestSchema.safeParse(await c.req.json().catch(() => null));
  if (!body.success) {
    return c.json({ error: "Expected JSON like { \"text\": \"...\" } (1-2000 characters)." }, 400);
  }

  try {
    return c.json(await parseTasks(body.data.text));
  } catch (error) {
    if (error instanceof RefusalError) {
      return c.json({ error: error.message }, 422);
    }
    if (error instanceof Anthropic.RateLimitError) {
      return c.json({ error: "Busy right now, try again shortly." }, 503);
    }
    if (error instanceof Anthropic.APIError) {
      console.error(`Anthropic API error ${error.status}:`, error.message);
      return c.json({ error: "Could not reach the task parser." }, 502);
    }
    console.error(error);
    return c.json({ error: "Something went wrong." }, 500);
  }
});
