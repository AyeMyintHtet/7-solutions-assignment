import type {
  DepartmentSummaries,
  DepartmentSummary,
  DepartmentTotals,
  DummyUser,
} from "./types.ts";

export function summarizeDepartments(
  users: readonly DummyUser[],
): DepartmentSummaries {
  const departments = new Map<string, DepartmentTotals>();

  // Update counts and age limits together in a single pass over the users.
  for (const user of users) {
    const departmentName = user.company.department;
    let totals = departments.get(departmentName);

    // Start the age range with the first user's age for this department.
    if (totals === undefined) {
      totals = {
        male: 0,
        female: 0,
        minAge: user.age,
        maxAge: user.age,
        hair: new Map(),
        addressUser: new Map(),
      };
      departments.set(departmentName, totals);
    }

    // The gender value selects which count to increase, male or female.
    totals[user.gender] += 1;
    totals.minAge = Math.min(totals.minAge, user.age);
    totals.maxAge = Math.max(totals.maxAge, user.age);

    const hairColor = user.hair.color;
    const hairCount = totals.hair.get(hairColor) ?? 0;
    totals.hair.set(hairColor, hairCount + 1);

    // The assignment uses first and last names joined without a space.
    const fullNameKey = `${user.firstName}${user.lastName}`;
    totals.addressUser.set(fullNameKey, user.address.postalCode);
  }

  const summaries = new Map<string, DepartmentSummary>();

  // Format each age range and turn the maps into objects for the JSON response.
  for (const [departmentName, totals] of departments) {
    summaries.set(departmentName, {
      male: totals.male,
      female: totals.female,
      ageRange: `${totals.minAge}-${totals.maxAge}`,
      hair: Object.fromEntries(totals.hair),
      addressUser: Object.fromEntries(totals.addressUser),
    });
  }

  return Object.fromEntries(summaries);
}
