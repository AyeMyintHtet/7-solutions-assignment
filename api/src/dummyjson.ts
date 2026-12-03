import type { DummyUser, DummyUsersPayload } from "./types.ts";

const USERS_URL = "https://dummyjson.com/users";
const USER_FIELDS = "firstName,lastName,age,gender,hair,address,company";
const REQUEST_TIMEOUT_MS = 5_000;

// Tests can pass a fake fetch function to supply their own API responses.
export async function fetchUsers(fetchFromApi = fetch): Promise<DummyUser[]> {
  const url = new URL(USERS_URL);
  // Fetch all users in one request and ask only for fields used by the summary.
  url.searchParams.set("limit", "0");
  url.searchParams.set("select", USER_FIELDS);

  const response = await fetchFromApi(url, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`DummyJSON returned HTTP ${response.status}.`);
  }

  const data = (await response.json()) as DummyUsersPayload | null;
  const users = data?.users;

  // Compare with DummyJSON's total to avoid summarizing only part of the list.
  if (
    !Array.isArray(users) ||
    users.length !== data?.total ||
    !users.every(isDummyUser)
  ) {
    throw new Error("DummyJSON returned an incomplete or invalid list of users.");
  }

  return users;
}

// Check the fields used by the summary before treating the record as a DummyUser.
function isDummyUser(value: unknown): value is DummyUser {
  if (typeof value !== "object" || value === null) return false;

  const user = value as Partial<DummyUser>;
  return (
    typeof user.firstName === "string" &&
    typeof user.lastName === "string" &&
    typeof user.age === "number" &&
    Number.isFinite(user.age) &&
    (user.gender === "male" || user.gender === "female") &&
    typeof user.hair?.color === "string" &&
    typeof user.address?.postalCode === "string" &&
    typeof user.company?.department === "string"
  );
}
