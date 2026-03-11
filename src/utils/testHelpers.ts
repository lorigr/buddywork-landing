import { ObjectId } from "mongoose";

/**
 * Creates a mock user for testing purposes
 *
 * @param overrides - Optional properties to override in the default mock user
 * @returns A mock User object
 */
export function mockUser(overrides: Partial<User> = {}): User {
  return {
    email: "test@example.com",
    _id: "user_" + Math.random().toString(36).substr(2, 9),
    name: "John",
    surname: "Doe",
    company_id: "company_" + Math.random().toString(36).substr(2, 9),
    dept: "Engineering",
    lastAccess: new Date().toISOString(),
    role: "U",
    firstName: "John",
    lastName: "Doe",
    personalInfo: [
      { label: "Age", type: "number", value: 30 },
      { label: "Location", type: "string", value: "New York" },
    ],
    consulted_companies: [],
    language: "en",
    notification_subscription: null,
    ...overrides,
  };
}

/**
 * Creates multiple mock users for testing purposes
 *
 * @param count - Number of mock users to create
 * @param baseOverrides - Optional properties to override in all mock users
 * @returns An array of mock User objects
 */
export function mockUsers(
  count: number,
  baseOverrides: Partial<User> = {},
): User[] {
  return Array.from({ length: count }, (_, i) =>
    mockUser({
      ...baseOverrides,
      email: `user${i}@example.com`,
      _id: `user_${i}_${Math.random().toString(36).substr(2, 6)}`,
      name: `User${i}`,
      surname: `Test${i}`,
    }),
  );
}
