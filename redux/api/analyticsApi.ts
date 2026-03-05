import { baseApi } from "./baseApi";
import {
  JobStatus,
  JobLocationType,
  ResponseStatus,
  AppliedVia,
} from "./jobApi";

// Analytics types
export interface OverviewStats {
  totalApplications: number;
  activeApplications: number;
  totalInterviews: number;
  totalOffers: number;
  totalRejections: number;
  responseRate: number;
  interviewRate: number;
  offerRate: number;
  avgTimeToResponse: number | null;
  avgTimeToInterview: number | null;
  avgTimeToOffer: number | null;
}

export interface StatusDistribution {
  status: JobStatus;
  count: number;
  percentage: number;
}

export interface ResponseAnalysis {
  status: ResponseStatus;
  count: number;
  percentage: number;
  avgResponseTime: number | null;
}

export interface ApplicationTrend {
  period: string;
  applications: number;
  responses: number;
  interviews: number;
  offers: number;
}

export interface SourcePerformance {
  source: AppliedVia;
  totalApplications: number;
  responses: number;
  interviews: number;
  offers: number;
  responseRate: number;
  interviewRate: number;
  offerRate: number;
}

export interface SalaryInsights {
  avgOfferedSalary: number | null;
  minOfferedSalary: number | null;
  maxOfferedSalary: number | null;
  avgExpectedSalaryMin: number | null;
  avgExpectedSalaryMax: number | null;
  salaryByLocationType: {
    locationType: JobLocationType;
    avgSalary: number | null;
    minSalary: number | null;
    maxSalary: number | null;
    count: number;
  }[];
}

export interface InterviewMetrics {
  totalInterviews: number;
  completedInterviews: number;
  upcomingInterviews: number;
  interviewsByType: {
    type: string;
    count: number;
    percentage: number;
  }[];
  interviewSuccessRate: number;
  avgInterviewsPerOffer: number | null;
}

export interface TimelineMetrics {
  avgDaysInPipeline: number | null;
  avgDaysByStatus: {
    status: JobStatus;
    avgDays: number | null;
  }[];
  fastestOffer: number | null;
  slowestOffer: number | null;
}

export interface TopCompany {
  company: string;
  applications: number;
  interviews: number;
  offers: number;
  responseRate: number;
}

export interface TopSkill {
  skill: string;
  frequency: number;
  matchRate: number;
}

export interface JobAnalytics {
  overview: OverviewStats;
  statusDistribution: StatusDistribution[];
  responseAnalysis: ResponseAnalysis[];
  applicationTrends: ApplicationTrend[];
  sourcePerformance: SourcePerformance[];
  salaryInsights: SalaryInsights;
  interviewMetrics: InterviewMetrics;
  timelineMetrics: TimelineMetrics;
  topCompanies: TopCompany[];
  topSkills: TopSkill[];
  weeklyGoalProgress: {
    target: number;
    achieved: number;
    percentage: number;
  };
}

export interface DashboardStats {
  quickStats: {
    totalJobs: number;
    appliedThisWeek: number;
    pendingResponses: number;
    upcomingInterviews: number;
    activeOffers: number;
    favorites: number;
  };
  statusBreakdown: StatusDistribution[];
  recentActivity: {
    type: string;
    title: string;
    description: string;
    date: string;
    jobId?: string;
  }[];
  upcomingDeadlines: {
    type: string;
    title: string;
    date: string;
    jobId: string;
    company: string;
  }[];
  weeklyTrend: {
    day: string;
    applications: number;
    responses: number;
  }[];
  funnelData?: {
    name: string;
    value: number;
    fill?: string;
  }[];
  techStackDemand?: {
    tech: string;
    count: number;
  }[];
  monthlyTrends?: {
    month: string;
    applications: number;
    responses: number;
    interviews: number;
    offers: number;
  }[];
  applicationsOverTime?: {
    week: string;
    applications: number;
    responses: number;
  }[];
}

export interface AnalyticsFilterParams {
  dateFrom?: string;
  dateTo?: string;
  period?: "week" | "month" | "quarter" | "year" | "all";
  status?: JobStatus[];
  locationType?: JobLocationType[];
}

export const analyticsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get comprehensive job analytics
    getJobAnalytics: builder.query<JobAnalytics, AnalyticsFilterParams | void>({
      query: (params) => ({
        url: "/analytics/jobs",
        params: params || undefined,
      }),
      transformResponse: (response: any) => response?.data || response,
      providesTags: ["Analytics"],
    }),

    // Get dashboard stats
    getDashboardStats: builder.query<DashboardStats, void>({
      query: () => ({
        url: "/analytics/dashboard",
      }),
      transformResponse: (response: any) => response?.data || response,
      providesTags: ["Dashboard"],
    }),

    // Get application trends
    getApplicationTrends: builder.query<ApplicationTrend[], { period: string }>(
      {
        query: (params) => ({
          url: "/analytics/trends",
          params,
        }),
        transformResponse: (response: any) => response?.data || response,
        providesTags: ["Analytics"],
      },
    ),

    // Get source performance
    getSourcePerformance: builder.query<SourcePerformance[], void>({
      query: () => ({
        url: "/analytics/sources",
      }),
      transformResponse: (response: any) => response?.data || response,
      providesTags: ["Analytics"],
    }),

    // Get salary insights
    getSalaryInsights: builder.query<SalaryInsights, void>({
      query: () => ({
        url: "/analytics/salary",
      }),
      transformResponse: (response: any) => response?.data || response,
      providesTags: ["Analytics"],
    }),

    // Get interview metrics
    getInterviewMetrics: builder.query<InterviewMetrics, void>({
      query: () => ({
        url: "/analytics/interviews",
      }),
      transformResponse: (response: any) => response?.data || response,
      providesTags: ["Analytics"],
    }),
  }),
});

export const {
  useGetJobAnalyticsQuery,
  useLazyGetJobAnalyticsQuery,
  useGetDashboardStatsQuery,
  useLazyGetDashboardStatsQuery,
  useGetApplicationTrendsQuery,
  useGetSourcePerformanceQuery,
  useGetSalaryInsightsQuery,
  useGetInterviewMetricsQuery,
} = analyticsApi;
