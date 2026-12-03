import express from "express";
import { fetchUsers } from "./dummyjson.ts";
import { summarizeDepartments } from "./summarize-departments.ts";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.get("/departments", async (_request, response) => {
  try {
    const users = await fetchUsers();
    const departments = summarizeDepartments(users);
    response.json(departments);
  } catch (error) {
    // A timeout gets its own status so clients can tell why the request failed.
    if (error instanceof Error && error.name === "TimeoutError") {
      response.status(504).json({ error: "DummyJSON took too long to respond." });
      return;
    }

    response.status(502).json({ error: "Could not load users from DummyJSON." });
  }
});

app.listen(port, (error) => {
  if (error) throw error;
  console.log(`Department API listening on port ${port}.`);
});
