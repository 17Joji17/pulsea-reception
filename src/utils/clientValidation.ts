import type { Client, Membership } from "../types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isDateString(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function isMembership(value: unknown): value is Membership {
  return (
    isRecord(value) &&
    typeof value.planId === "number" &&
    Number.isInteger(value.planId) &&
    isDateString(value.endDate) &&
    (value.visitsLeft === null ||
      (typeof value.visitsLeft === "number" &&
        Number.isInteger(value.visitsLeft) &&
        value.visitsLeft >= 0))
  );
}

function isClient(value: unknown): value is Client {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    Number.isInteger(value.id) &&
    typeof value.name === "string" &&
    typeof value.phone === "string" &&
    (value.membership === null || isMembership(value.membership)) &&
    Array.isArray(value.visits) &&
    value.visits.every(isDateString)
  );
}

export function isClientArray(value: unknown): value is Client[] {
  return Array.isArray(value) && value.every(isClient);
}
