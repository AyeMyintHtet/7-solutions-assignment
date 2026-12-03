import assert from "node:assert/strict";
import { test } from "node:test";
import { summarizeDepartments } from "../src/summarize-departments.ts";
import type { DummyUser } from "../src/types.ts";

test("summarizes users by department", () => {
  const users: DummyUser[] = [
    {
      firstName: "Ava",
      lastName: "Patel",
      age: 32,
      gender: "female",
      hair: { color: "Brown" },
      address: { postalCode: "02108" },
      company: { department: "Engineering" },
    },
    {
      firstName: "Noah",
      lastName: "Kim",
      age: 45,
      gender: "male",
      hair: { color: "Black" },
      address: { postalCode: "10001" },
      company: { department: "Sales" },
    },
    {
      firstName: "Leo",
      lastName: "Lopez",
      age: 54,
      gender: "male",
      hair: { color: "Black" },
      address: { postalCode: "60601" },
      company: { department: "Engineering" },
    },
    {
      firstName: "Mia",
      lastName: "Jones",
      age: 24,
      gender: "female",
      hair: { color: "Brown" },
      address: { postalCode: "98101" },
      company: { department: "Engineering" },
    },
  ];

  assert.deepEqual(summarizeDepartments(users), {
    Engineering: {
      male: 1,
      female: 2,
      ageRange: "24-54",
      hair: { Brown: 2, Black: 1 },
      addressUser: { AvaPatel: "02108", LeoLopez: "60601", MiaJones: "98101" },
    },
    Sales: {
      male: 1,
      female: 0,
      ageRange: "45-45",
      hair: { Black: 1 },
      addressUser: { NoahKim: "10001" },
    },
  });
});

test("returns an empty object when there are no users", () => {
  assert.deepEqual(summarizeDepartments([]), {});
});
