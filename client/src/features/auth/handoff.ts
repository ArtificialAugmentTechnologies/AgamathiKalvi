/**
 * Details from "Get Free Career Guidance", carried to the Student Login (router state, never the URL)
 * so a first-time student registers without typing them again. `leadId` lets the server link that
 * request to the new account instead of saving a duplicate.
 */
export type GuidanceHandoff = {
  leadId?: string;
  name: string;
  phone: string;
  email?: string;
  classLevel: string;
  district: string;
  interest: string;
  cutoff?: string;
  message?: string;
  mode: 'phone' | 'video' | 'office';
  preferredTime: 'morning' | 'afternoon' | 'evening';
};

export type AuthLocationState = { guidance?: GuidanceHandoff } | null;
