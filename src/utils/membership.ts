import type { Client, Membership, MembershipStatus, Plan } from "../types";

import { getToday, getEndDate } from "./date";

export const membershipStatusLabels: Record<MembershipStatus, string> = {
  active: "Активен",
  expired: "Истёк",
  exhausted: "Занятия закончились",
  none: "Нет абонемента",
};

export function getMembershipStatus(
  membership: Membership | null,
): MembershipStatus {
  if (!membership) {
    return "none";
  }

  if (membership.endDate < getToday()) {
    return "expired";
  }

  if (membership.visitsLeft !== null && membership.visitsLeft <= 0) {
    return "exhausted";
  }

  return "active";
}

export function isMembershipActive(membership: Membership | null): boolean {
  return getMembershipStatus(membership) === "active";
}

export function registerVisit(client: Client): Client {
  const membership = client.membership;

  if (!membership || !isMembershipActive(membership)) {
    return client;
  }

  return {
    ...client,
    membership: {
      ...membership,
      visitsLeft:
        membership.visitsLeft === null ? null : membership.visitsLeft - 1,
    },
    visits: [getToday(), ...client.visits],
  };
}

export function sellMembership(client: Client, plan: Plan): Client {
  if (isMembershipActive(client.membership)) {
    return client;
  }

  return {
    ...client,
    membership: {
      planId: plan.id,
      endDate: getEndDate(plan.days),
      visitsLeft: plan.visits,
    },
  };
}
