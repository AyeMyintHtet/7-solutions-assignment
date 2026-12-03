export type DummyUser = {
  firstName: string;
  lastName: string;
  age: number;
  gender: "male" | "female";
  hair: { color: string };
  address: { postalCode: string };
  company: { department: string };
};

export type DummyUsersPayload = {
  users?: unknown;
  total?: unknown;
};

export type DepartmentSummary = {
  male: number;
  female: number;
  ageRange: string;
  hair: Record<string, number>;
  addressUser: Record<string, string>;
};

export type DepartmentSummaries = Record<string, DepartmentSummary>;

export type DepartmentTotals = {
  male: number;
  female: number;
  minAge: number;
  maxAge: number;
  hair: Map<string, number>;
  addressUser: Map<string, string>;
};
