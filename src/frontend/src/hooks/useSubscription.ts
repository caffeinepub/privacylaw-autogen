import { useState, useEffect, useCallback } from "react";
import { useInternetIdentity } from "./useInternetIdentity";
import { useActor } from "./useActor";
import type { Subscription } from "../backend.d";
import { type PlanTier } from "../lib/planConfig";

export interface SubscriptionState {
  plan: Subscription | null;
  planTier: PlanTier;
  isLoading: boolean;
  canGenerate: boolean;
  usageCount: bigint;
  refreshPlan: () => Promise<void>;
  isExpired: boolean;
}

function parsePlanTier(tier: string): PlanTier {
  const valid: PlanTier[] = ["free", "starter", "professional", "team", "enterprise"];
  return valid.includes(tier as PlanTier) ? (tier as PlanTier) : "free";
}

function isSubscriptionExpired(sub: Subscription): boolean {
  if (sub.expiryTimestamp === BigInt(0)) return false; // Free plan, no expiry
  return BigInt(Date.now()) * BigInt(1_000_000) > sub.expiryTimestamp;
}

export function useSubscription(): SubscriptionState {
  const { identity } = useInternetIdentity();
  const { actor, isFetching: actorLoading } = useActor();
  const [plan, setPlan] = useState<Subscription | null>(null);
  const [canGenerate, setCanGenerate] = useState(true);
  const [usageCount, setUsageCount] = useState<bigint>(BigInt(0));
  const [isLoading, setIsLoading] = useState(false);

  const isLoggedIn = !!identity && !identity.getPrincipal().isAnonymous();

  const refreshPlan = useCallback(async () => {
    if (!actor || !isLoggedIn || actorLoading) return;

    setIsLoading(true);
    try {
      await Promise.all([
        actor.registerUser().catch(() => {
          // User may already be registered, ignore error
        }),
      ]);

      const [sub, canGen, usage] = await Promise.all([
        actor.getMyPlan(),
        actor.canGenerate(),
        actor.getUsageCount(),
      ]);

      setPlan(sub);
      setCanGenerate(canGen);
      setUsageCount(usage);
    } catch {
      // Graceful fallback
      setPlan(null);
      setCanGenerate(true);
      setUsageCount(BigInt(0));
    } finally {
      setIsLoading(false);
    }
  }, [actor, isLoggedIn, actorLoading]);

  useEffect(() => {
    if (isLoggedIn && actor && !actorLoading) {
      void refreshPlan();
    } else if (!isLoggedIn) {
      setPlan(null);
      setCanGenerate(true);
      setUsageCount(BigInt(0));
    }
  }, [isLoggedIn, actor, actorLoading, refreshPlan]);

  const planTier: PlanTier = plan ? parsePlanTier(plan.planTier) : "free";
  const isExpired = plan ? isSubscriptionExpired(plan) : false;

  return {
    plan,
    planTier,
    isLoading,
    canGenerate: isLoggedIn ? canGenerate : true,
    usageCount,
    refreshPlan,
    isExpired,
  };
}
