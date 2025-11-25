import { auth } from "@clerk/nextjs/server";
import { RateLimiterPrisma } from "rate-limiter-flexible";

import { prisma } from "@/lib/db";

const FREE_POINTS = 2;
const PRO_POINTS = 100;
const UNLIMITED_POINTS = 999999;
const DURATION = 30 * 24 * 60 * 60; // 30 days
const GENERATION_COST = 1;

function hasUnlimitedCredits(userId: string): boolean {
  const unlimitedUserIds = process.env.UNLIMITED_CREDITS_USER_IDS?.split(",").map(id => id.trim()) || [];
  return unlimitedUserIds.includes(userId);
}

export async function getUsageTracker() {
  const { has, userId } = await auth();
  const hasProAccess = has({ plan: "pro" });
  const isUnlimited = userId ? hasUnlimitedCredits(userId) : false;

  const usageTracker = new RateLimiterPrisma({
    storeClient: prisma,
    tableName: "Usage",
    points: isUnlimited ? UNLIMITED_POINTS : (hasProAccess ? PRO_POINTS : FREE_POINTS),
    duration: DURATION,
  });

  return usageTracker;
};

export async function consumeCredits() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("User not authenticated");
  }

  const usageTracker = await getUsageTracker();
  const result = await usageTracker.consume(userId, GENERATION_COST);
  return result;
};

export async function getUsageStatus() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("User not authenticated");
  }

  const usageTracker = await getUsageTracker();
  const result = await usageTracker.get(userId);
  return result;
};
