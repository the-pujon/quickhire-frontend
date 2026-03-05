
import { useGetUserLimitsQuery, useGetCurrentSubscriptionQuery } from "@/redux/api/subscriptionApi";

export const useSubscription = () => {
  const { data: limits, isLoading: isLoadingLimits } = useGetUserLimitsQuery();
  const { data: subscription, isLoading: isLoadingSub } = useGetCurrentSubscriptionQuery();

  const isLoading = isLoadingLimits || isLoadingSub;

  const isFree = subscription?.isFree ?? true;
  const isPersonal = subscription?.plan?.slug === "personal";
  const isActive = subscription?.isActive ?? false;

  return {
    isLoading,
    planName: subscription?.plan?.name || "Free",
    isFree,
    isPersonal,
    isActive,
    
    // Job Limits
    jobLimits: {
      used: limits?.jobs.used ?? 0,
      limit: limits?.jobs.limit ?? 10,
      remaining: limits?.jobs.remaining ?? 0,
      unlimited: limits?.jobs.unlimited ?? false,
    },
    canCreateJob: limits?.jobs.unlimited || (limits?.jobs.remaining ?? 0) > 0,

    // AI Limits
    aiLimits: {
      used: limits?.aiUsage.used ?? 0,
      limit: limits?.aiUsage.limit ?? 5,
      remaining: limits?.aiUsage.remaining ?? 0,
      unlimited: limits?.aiUsage.unlimited ?? false,
    },
    canUseAi: limits?.aiUsage.unlimited || (limits?.aiUsage.remaining ?? 0) > 0,

    // Feature Flags
    canExport: isPersonal || (isActive && !isFree),
    canUseAdvancedAnalytics: isPersonal || (isActive && !isFree),
    canAddNote: isPersonal || (isActive && !isFree),
  };
};
