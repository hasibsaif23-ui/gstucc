import type { HeroGroupPhoto } from "@/components/HeroPhotoShowcase";
import type { EventCategory, FeaturedEvent, GalleryItem } from "@/data/events";
import type { ClubNoticeItem } from "@/data/notices";
import type { AdvisorMember, CommitteeMember, FounderMember } from "@/data/committee";
import type { PartnerEntity } from "@/data/partners";
import type { RoadmapMilestone, StrategicPillar } from "@/data/roadmap";
import type { MilestoneItem, StatMetric, WingInfo } from "@/data/organization";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  authorName: string;
  authorRole: string;
  readTime: string;
  publishedAt: string;
  isPublished: boolean;
  sortOrder: number;
}

export interface CommitteeRecord {
  id: string;
  title: string;
  term: string;
  announcedDate: string;
  isCurrent: boolean;
  padImageUrl: string;
  description: string;
  sortOrder: number;
}

export interface DirectoryMember {
  id: string;
  clubId: string;
  name: string;
  position: string;
  committeeId: string | null;
  committeeTerm: string;
  tier: "executive-board" | "secretariat" | "directors" | "executive-members";
  department: string;
  faculty: string;
  session: string;
  photoUrl: string;
  note: string;
  memberType:
    | "current_committee"
    | "previous_committee"
    | "general_member"
    | "advisor"
    | "founder";
  sortOrder: number;
}

export interface CmsSiteSettings {
  hero: {
    eyebrowBadge: string;
    eyebrowLabel: string;
    headlineLine1: string;
    headlineAccent: string;
    headlineEnd: string;
    subtitleLine1: string;
    subtitleLine2: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
  statsHeader: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
  };
  stats: StatMetric[];
  about: {
    clubName: string;
    shortName: string;
    tagline: string;
    foundedDate: string;
    aboutText: string;
    aboutPhoto: string;
    principles: string[];
    visionQuote: string;
    missionPoints: string[];
    gstuTitle: string;
    gstuEstablished: string;
    gstuCampusArea: string;
    gstuMotto: string;
    gstuLocation: string;
    gstuSealImage: string;
    gstuCampusImage: string;
    gstuParagraphs: string[];
    milestones: MilestoneItem[];
  };
  wingsSection: {
    eyebrow: string;
    headingPrefix: string;
    headingItalic: string;
    headingSuffix: string;
    wings: (WingInfo & { image?: string; captionBadge?: string })[];
  };
  blogSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  roadmap: {
    eyebrow: string;
    title: string;
    ctaLabel: string;
    pillars: StrategicPillar[];
    timeline: RoadmapMilestone[];
  };
  partners: {
    eyebrow: string;
    title: string;
    companies: PartnerEntity[];
    clubs: PartnerEntity[];
    notableSessionPartners: string[];
  };
  ctaBanner: {
    eyebrow: string;
    title: string;
    description: string;
    primaryBtnLabel: string;
    primaryBtnHref: string;
    secondaryBtnLabel: string;
    secondaryBtnHref: string;
  };
  contact: {
    primaryEmail: string;
    officialPhone: string;
    location: string;
    facebookUrl: string;
    linkedinUrl: string;
    youtubeUrl: string;
    joinFormUrl: string;
  };
  navbar: {
    joinBtnLabel: string;
    joinBtnHref: string;
  };
  footer: {
    description: string;
    mottoLine: string;
    bottomTagline: string;
  };
}

export interface CmsEventRecord extends FeaturedEvent {
  eventDate?: string | null;
  isFeatured: boolean;
  isHeroHighlight: boolean;
  isGallery: boolean;
  sortOrder: number;
}

export interface CmsBundle {
  settings: CmsSiteSettings;
  events: CmsEventRecord[];
  heroPhotos: HeroGroupPhoto[];
  galleryItems: GalleryItem[];
  blogs: BlogPost[];
  notices: ClubNoticeItem[];
  committees: CommitteeRecord[];
  members: DirectoryMember[];
  currentCommitteeMembers: CommitteeMember[];
  advisors: AdvisorMember[];
  founders: FounderMember[];
}

export type CmsEventCategory = "Recent" | EventCategory;
