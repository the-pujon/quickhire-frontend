import { baseApi } from "./baseApi";

// User types
export interface User {
  id: string;
  email: string;
  username: string;
  role: string;
  verified: boolean;
  status: string;
  provider: string;
  createdAt: string;
  profile: UserProfile | null;
  settings: UserSettings | null;
}

export interface UserProfile {
  firstName: string | null;
  lastName: string | null;
  bio: string | null;
  avatarUrl: string | null;
  phone: string | null;
  location: string | null;
  website: string | null;
  linkedIn: string | null;
  github: string | null;
  twitter: string | null;
  company: string | null;
  jobTitle: string | null;
  yearsOfExperience: number | null;
  skills: string[];
  resumeUrl: string | null;
  preferredJobTypes: string[];
  preferredLocations: string[];
  minSalaryExpectation: number | null;
  maxSalaryExpectation: number | null;
  salaryCurrency: string;
  isOpenToWork: boolean;
  isOpenToRemote: boolean;
  openToRelocate: boolean;
  preferredWorkType: string | null;
}

export interface UserSettings {
  emailNotificationsEnabled: boolean;
  dailyFollowUpDigest: boolean;
  followUpReminders: boolean;
  interviewReminders: boolean;
  weeklyProgressReport: boolean;
  dailyDigestTime: string;
  reminderLeadTime: number;
  interviewLeadTime: number;
  timezone: string;
  theme: string;
  compactMode: boolean;
  showArchivedJobs: boolean;
  defaultJobsView: string;
  defaultJobPriority: string;
  itemsPerPage: number;
  defaultJobStatus: string;
  autoAddFollowUp: boolean;
  defaultFollowUpDays: number;
}

// User stats response
export interface UserStats {
  totalJobs: number;
  totalFollowUps: number;
  totalNotes: number;
}

// Update profile request
export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  bio?: string;
  avatarUrl?: string;
  phone?: string;
  location?: string;
  website?: string;
  linkedIn?: string;
  github?: string;
  twitter?: string;
  company?: string;
  jobTitle?: string;
  yearsOfExperience?: number;
  skills?: string[];
  resumeUrl?: string;
  preferredJobTypes?: string[];
  preferredLocations?: string[];
  minSalaryExpectation?: number;
  maxSalaryExpectation?: number;
  salaryCurrency?: string;
  isOpenToWork?: boolean;
  isOpenToRemote?: boolean;
  openToRelocate?: boolean;
  preferredWorkType?: string;
}

// Update settings request
export interface UpdateSettingsRequest {
  emailNotificationsEnabled?: boolean;
  dailyFollowUpDigest?: boolean;
  followUpReminders?: boolean;
  interviewReminders?: boolean;
  weeklyProgressReport?: boolean;
  dailyDigestTime?: string;
  reminderLeadTime?: number;
  interviewLeadTime?: number;
  timezone?: string;
  theme?: string;
  compactMode?: boolean;
  showArchivedJobs?: boolean;
  defaultJobsView?: string;
  defaultJobPriority?: string;
  itemsPerPage?: number;
  defaultJobStatus?: string;
  autoAddFollowUp?: boolean;
  defaultFollowUpDays?: number;
}

// Update username request
export interface UpdateUsernameRequest {
  username: string;
}

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get current user
    getCurrentUser: builder.query<User, void>({
      query: () => ({
        url: "/user/me",
      }),
      transformResponse: (response: any) => response?.data || response,
      providesTags: ["User"],
    }),

    // Get user stats
    getUserStats: builder.query<UserStats, void>({
      query: () => ({
        url: "/user/stats",
      }),
      transformResponse: (response: any) => response?.data || response,
      providesTags: ["UserStats"],
    }),

    // Get user settings
    getSettings: builder.query<UserSettings, void>({
      query: () => ({
        url: "/user/settings",
      }),
      transformResponse: (response: any) => response?.data || response,
      providesTags: ["User"],
    }),

    // Update profile
    updateProfile: builder.mutation<UserProfile, UpdateProfileRequest>({
      query: (data) => ({
        url: "/user/profile",
        method: "PUT",
        data: data,
      }),
      transformResponse: (response: any) => response?.data || response,
      invalidatesTags: ["User"],
    }),

    // Update settings
    updateSettings: builder.mutation<UserSettings, UpdateSettingsRequest>({
      query: (data) => ({
        url: "/user/settings",
        method: "PUT",
        data: data,
      }),
      transformResponse: (response: any) => response?.data || response,
      invalidatesTags: ["User"],
    }),

    // Update username
    updateUsername: builder.mutation<User, UpdateUsernameRequest>({
      query: (data) => ({
        url: "/user/username",
        method: "PATCH",
        data: data,
      }),
      transformResponse: (response: any) => response?.data || response,
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useGetCurrentUserQuery,
  useLazyGetCurrentUserQuery,
  useGetUserStatsQuery,
  useGetSettingsQuery,
  useUpdateProfileMutation,
  useUpdateSettingsMutation,
  useUpdateUsernameMutation,
} = userApi;
