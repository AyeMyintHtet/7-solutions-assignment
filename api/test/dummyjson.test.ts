import assert from "node:assert/strict";
import { test } from "node:test";
import { fetchUsers } from "../src/dummyjson.ts";
import type { DummyUser } from "../src/types.ts";

const user: DummyUser = {
  firstName: "Ava",
  lastName: "Patel",
  age: 32,
  gender: "female",
  hair: { color: "Brown" },
  address: { postalCode: "02108" },
  company: { department: "Engineering" },
};

test("requests all users and selects only the summary fields", async (context) => {
  const fakeFetch = context.mock.fn<typeof fetch>(async (input, options) => {
    assert.ok(input instanceof URL);
    assert.equal(input.origin, "https://dummyjson.com");
    assert.equal(input.pathname, "/users");
    assert.equal(input.searchParams.get("limit"), "0");
    assert.equal(
      input.searchParams.get("select"),
      "firstName,lastName,age,gender,hair,address,company",
    );
    assert.ok(options?.signal instanceof AbortSignal);

    return Response.json({ users: [user], total: 1 });
  });

  assert.deepEqual(await fetchUsers(fakeFetch), [user]);
  assert.equal(fakeFetch.mock.callCount(), 1);
});

test("rejects a failed upstream response", async () => {
  await assert.rejects(
    fetchUsers(async () => new Response(null, { status: 503 })),
    /DummyJSON returned HTTP 503/,
  );
});

test("rejects a partial list so the summary cannot undercount users", async () => {
  await assert.rejects(
    fetchUsers(async () => Response.json({ users: [user], total: 2 })),
    /incomplete or invalid list/,
  );
});

test("rejects an invalid user record", async () => {
  const invalidUser = { ...user, address: { postalCode: 2108 } };

  await assert.rejects(
    fetchUsers(async () => Response.json({ users: [invalidUser], total: 1 })),
    /incomplete or invalid list/,
  );
});
