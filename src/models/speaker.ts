export interface Speaker {
  id?: number | string;
  name?: string;
  tech?: string;
  topic?: string;
  title?: string;
  content?: string;
  mini_bio?: string;
  path?: string;
  photo?: string;
  community?: string;
  company?: string;
  companyTitle?: string;
  activityType?: string;
  level?: string;
  mentorExperience?: string;
  partnerCommunity?: string;
  isMentor?: boolean;
  gde?: boolean;
  showOnSite?: boolean;
  social_media?: {
    instagram: string;
    twitter: string;
    linkedIn: string;
    github: string;
    website: string;
    slide: string;
  };
}
