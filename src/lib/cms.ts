import { cache } from "react";
import { getSupabaseServerPublicClient } from "@/lib/supabase/server";
import type {
  BlogPost,
  CmsBundle,
  CmsEventRecord,
  CmsSiteSettings,
  CommitteeRecord,
  DirectoryMember,
} from "@/lib/cmsTypes";
import {
  ABOUT_GSTU_INFO,
  CLUB_HISTORY_MILESTONES,
  CLUB_IDENTITY,
  CLUB_MISSION_POINTS,
  CLUB_PRINCIPLES,
  CLUB_WINGS,
  MANDATORY_STATS,
} from "@/data/organization";
import { FEATURED_EVENTS, GALLERY_ITEMS, HERO_GROUP_PHOTOS } from "@/data/events";
import { CLUB_NOTICES, ClubNoticeItem } from "@/data/notices";
import { CLUB_PARTNERS, COMPANY_PARTNERS, NOTABLE_SESSION_PARTNERS } from "@/data/partners";
import { ROADMAP_TIMELINE, STRATEGIC_PILLARS } from "@/data/roadmap";
import { ADVISORY_COUNCIL, CommitteeMember, EXECUTIVE_COMMITTEE_2025_26, FOUNDING_BODY } from "@/data/committee";
import { DEFAULT_BLOG_POSTS } from "@/data/blogs";
import { DEFAULT_COMMITTEES, DEFAULT_DIRECTORY_MEMBERS } from "@/data/previousCommittees";
import { JOIN_CLUB_GOOGLE_FORM_URL } from "@/lib/clubChatbotEngine";

export function getDefaultSiteSettings(): CmsSiteSettings {
  return {
    hero: {
      eyebrowBadge: "Est. 2017",
      eyebrowLabel: "GSTU Career Club",
      headlineLine1: "Join &",
      headlineAccent: "Grow",
      headlineEnd: "with Us.",
      subtitleLine1: "More skills. Better connections. Greater opportunities.",
      subtitleLine2:
        "Shaping student careers through 500+ workshops, fairs, and leadership programs.",
      primaryCtaLabel: "Explore Our Journey",
      primaryCtaHref: "#previous-events",
      secondaryCtaLabel: "500+ Programs",
      secondaryCtaHref: "/events",
    },
    statsHeader: {
      eyebrow: "Our Reach · Since 2017",
      title: "Measured Impact Across",
      titleAccent: "Campus & Industry",
      subtitle:
        "Nine years of student-led workshops, competitions, alumni mentoring, and industry connections built by and for GSTU students.",
    },
    stats: MANDATORY_STATS,
    about: {
      clubName: CLUB_IDENTITY.name,
      shortName: CLUB_IDENTITY.shortName,
      tagline: CLUB_IDENTITY.tagline,
      foundedDate: CLUB_IDENTITY.foundedDate,
      aboutText: CLUB_IDENTITY.aboutText,
      aboutPhoto: "/images/events/club_banner_group.webp",
      principles: CLUB_PRINCIPLES,
      visionQuote:
        "To develop skilled, confident, ethical and career-ready graduates capable of contributing effectively to the professional and socio-economic development of Bangladesh.",
      missionPoints: CLUB_MISSION_POINTS,
      gstuTitle: ABOUT_GSTU_INFO.title,
      gstuEstablished: ABOUT_GSTU_INFO.established,
      gstuCampusArea: ABOUT_GSTU_INFO.campusArea,
      gstuMotto: ABOUT_GSTU_INFO.motto,
      gstuLocation: ABOUT_GSTU_INFO.location,
      gstuSealImage: ABOUT_GSTU_INFO.sealImage,
      gstuCampusImage: ABOUT_GSTU_INFO.campusImage,
      gstuParagraphs: ABOUT_GSTU_INFO.paragraphs,
      milestones: CLUB_HISTORY_MILESTONES,
    },
    wingsSection: {
      eyebrow: "What We Do · Six Specialized Wings & Schools",
      headingPrefix: "How GSTU Career Club",
      headingItalic: "Builds Leaders",
      headingSuffix: "Through Six Specialized Wings",
      wings: CLUB_WINGS,
    },
    blogSection: {
      eyebrow: "Insights & Career Stories",
      title: "GSTU Career Club Blog",
      subtitle:
        "Practical career guides, workshop takeaways, and student leadership stories written by our wings and alumni.",
    },
    roadmap: {
      eyebrow: "Upcoming Calendar · Dec 2026 – Dec 2027",
      title: "Upcoming Club Initiatives",
      ctaLabel: "Explore the 13-Month Roadmap",
      pillars: STRATEGIC_PILLARS,
      timeline: ROADMAP_TIMELINE,
    },
    partners: {
      eyebrow: "50+ Club & Industry Collaborations",
      title: "Trusted by Corporate Recruiters & Career Clubs",
      companies: COMPANY_PARTNERS,
      clubs: CLUB_PARTNERS,
      notableSessionPartners: NOTABLE_SESSION_PARTNERS,
    },
    ctaBanner: {
      eyebrow: "Join and Grow With Us",
      title: "Ready to Collaborate or Join GSTU Career Club?",
      description:
        "Whether you are a student eager to grow your skills, a company planning a campus session, or a fellow university club, our team would love to hear from you.",
      primaryBtnLabel: "Join the Club",
      primaryBtnHref: "/join",
      secondaryBtnLabel: "Collaborate with GSTUCC",
      secondaryBtnHref: "/contact",
    },
    contact: {
      primaryEmail: CLUB_IDENTITY.contacts.primaryEmail,
      officialPhone: CLUB_IDENTITY.contacts.officialPhone,
      location: CLUB_IDENTITY.contacts.location,
      facebookUrl: CLUB_IDENTITY.contacts.facebookUrl,
      linkedinUrl: CLUB_IDENTITY.contacts.linkedinUrl,
      youtubeUrl: CLUB_IDENTITY.contacts.youtubeUrl,
      joinFormUrl: JOIN_CLUB_GOOGLE_FORM_URL,
    },
    navbar: {
      joinBtnLabel: "Join the Club",
      joinBtnHref: "/join",
    },
    footer: {
      description:
        "Student-led, non-profit career community helping GSTU students build practical skills, leadership, and industry connections since April 19, 2017.",
      mottoLine: "More Skills · Better Connections · Greater Opportunities",
      bottomTagline: "Student-Led Career Development Organization · Est. 2017",
    },
  };
}

export function getDefaultCmsEvents(): CmsEventRecord[] {
  const heroIds = new Set(HERO_GROUP_PHOTOS.map((h) => h.image));
  return FEATURED_EVENTS.map((ev, idx) => ({
    ...ev,
    eventDate: null,
    isFeatured: true,
    isHeroHighlight: heroIds.has(ev.image),
    isGallery: idx < 16,
    sortOrder: idx + 1,
  }));
}

export const getLiveCmsData = cache(async (): Promise<CmsBundle> => {
  const defaultSettings = getDefaultSiteSettings();
  const defaultEvents = getDefaultCmsEvents();

  try {
    const supabase = getSupabaseServerPublicClient();
    const [settingsRes, eventsRes, blogsRes, noticesRes, committeesRes, membersRes] =
      await Promise.all([
        supabase.from("site_settings").select("key, value"),
        supabase.from("events").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: false }),
        supabase
          .from("blogs")
          .select("*")
          .eq("is_published", true)
          .order("sort_order", { ascending: true })
          .order("published_at", { ascending: false }),
        supabase.from("notices").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: false }),
        supabase
          .from("committees")
          .select("*")
          .order("is_current", { ascending: false })
          .order("sort_order", { ascending: true }),
        supabase.from("members").select("*").order("sort_order", { ascending: true }),
      ]);

    const settings: CmsSiteSettings = { ...defaultSettings };
    const settingsMap = settings as unknown as Record<string, unknown>;
    if (settingsRes.data && settingsRes.data.length > 0) {
      for (const row of settingsRes.data as { key: keyof CmsSiteSettings; value: unknown }[]) {
        if (row.key in settings && row.value && typeof row.value === "object") {
          settingsMap[row.key] = Array.isArray(row.value)
            ? row.value
            : {
                ...(settingsMap[row.key] as Record<string, unknown>),
                ...(row.value as Record<string, unknown>),
              };
        }
      }
    }

    const events: CmsEventRecord[] =
      eventsRes.data && eventsRes.data.length > 0
        ? eventsRes.data.map((r: Record<string, unknown>) => ({
            id: String(r.id),
            title: String(r.title || ""),
            date: String(r.date_label || ""),
            eventDate: r.event_date ? String(r.event_date) : null,
            venue: String(r.venue || ""),
            category: (r.category as CmsEventRecord["category"]) || "Workshops & Skills",
            speakerOrPartner: String(r.speaker_or_partner || ""),
            image: String(r.image_url || "/images/events/club_banner_group.webp"),
            summary: String(r.summary || ""),
            source: String(r.source || ""),
            isFeatured: Boolean(r.is_featured),
            isHeroHighlight: Boolean(r.is_hero_highlight),
            isGallery: Boolean(r.is_gallery),
            sortOrder: Number(r.sort_order ?? 0),
          }))
        : defaultEvents;

    const dbHeroEvents = events.filter((e) => e.isHeroHighlight);
    const heroPhotos =
      eventsRes.data && eventsRes.data.length > 0 && dbHeroEvents.length >= 4
        ? dbHeroEvents.map((e) => ({
            id: e.id,
            year: (e.date.match(/\b20\d{2}\b/)?.[0] || "2026"),
            date: e.date,
            title: e.title,
            subtitle: e.summary,
            category: e.category,
            image: e.image,
          }))
        : HERO_GROUP_PHOTOS;

    const dbGalleryEvents = events.filter((e) => e.isGallery);
    const galleryItems =
      eventsRes.data && eventsRes.data.length > 0 && dbGalleryEvents.length >= 4
        ? dbGalleryEvents.map((e, i) => ({
            id: `gal-${e.id}`,
            title: e.title,
            date: e.date,
            category: e.category,
            caption: e.summary,
            url: e.image,
            span: i === 0 ? "md:col-span-2 md:row-span-2" : i % 4 === 1 ? "md:col-span-2" : "md:col-span-1",
          }))
        : GALLERY_ITEMS;

    const blogs: BlogPost[] =
      blogsRes.data && blogsRes.data.length > 0
        ? blogsRes.data.map((r: Record<string, unknown>) => ({
            id: String(r.id),
            slug: String(r.slug || ""),
            title: String(r.title || ""),
            excerpt: String(r.excerpt || ""),
            content: String(r.content || ""),
            coverImage: String(r.cover_image || ""),
            authorName: String(r.author_name || "GSTU Career Club Editorial"),
            authorRole: String(r.author_role || ""),
            readTime: String(r.read_time || "4 min read"),
            publishedAt: String(r.published_at || new Date().toISOString()),
            isPublished: Boolean(r.is_published),
            sortOrder: Number(r.sort_order ?? 0),
          }))
        : DEFAULT_BLOG_POSTS;

    const notices: ClubNoticeItem[] =
      noticesRes.data && noticesRes.data.length > 0
        ? noticesRes.data.map((r: Record<string, unknown>) => ({
            id: String(r.id),
            refNo: String(r.ref_no || ""),
            date: String(r.date_label || ""),
            title: String(r.title || ""),
            section: (r.section as ClubNoticeItem["section"]) || "Official Circular",
            group: (r.notice_group as ClubNoticeItem["group"]) || "newest",
            venue: String(r.venue || ""),
            summary: String(r.summary || ""),
            details: String(r.details || ""),
            actionLabel: String(r.action_label || "View Details"),
            actionHref: String(r.action_href || "/events"),
          }))
        : CLUB_NOTICES;

    const committees: CommitteeRecord[] =
      committeesRes.data && committeesRes.data.length > 0
        ? committeesRes.data.map((r: Record<string, unknown>) => ({
            id: String(r.id),
            title: String(r.title || ""),
            term: String(r.term || ""),
            announcedDate: String(r.announced_date || ""),
            isCurrent: Boolean(r.is_current),
            padImageUrl: String(r.pad_image_url || ""),
            description: String(r.description || ""),
            sortOrder: Number(r.sort_order ?? 0),
          }))
        : DEFAULT_COMMITTEES;

    const members: DirectoryMember[] =
      membersRes.data && membersRes.data.length > 0
        ? membersRes.data.map((r: Record<string, unknown>) => ({
            id: String(r.id),
            clubId: String(r.club_id || ""),
            name: String(r.name || ""),
            position: String(r.position || ""),
            committeeId: r.committee_id ? String(r.committee_id) : null,
            committeeTerm: String(r.committee_term || ""),
            tier: (r.tier as DirectoryMember["tier"]) || "executive-members",
            department: String(r.department || ""),
            faculty: String(r.faculty || ""),
            session: String(r.session || ""),
            photoUrl: String(r.photo_url || ""),
            note: String(r.note || ""),
            memberType: (r.member_type as DirectoryMember["memberType"]) || "general_member",
            sortOrder: Number(r.sort_order ?? 0),
          }))
        : DEFAULT_DIRECTORY_MEMBERS;

    const currentCommitteeDb = members.filter((m) => m.memberType === "current_committee");
    const currentCommitteeMembers: CommitteeMember[] =
      currentCommitteeDb.length > 0
        ? currentCommitteeDb.map((m) => ({
            name: m.name,
            position: m.position,
            tier: m.tier,
            department: m.department || undefined,
            batch: m.session || undefined,
            note: m.note || undefined,
            photo: m.photoUrl || undefined,
          }))
        : EXECUTIVE_COMMITTEE_2025_26;

    const advisorDb = members.filter((m) => m.memberType === "advisor");
    const advisors =
      advisorDb.length > 0
        ? advisorDb.map((m) => ({
            name: m.name,
            role: m.position,
            note: m.note || undefined,
          }))
        : ADVISORY_COUNCIL;

    return {
      settings,
      events,
      heroPhotos,
      galleryItems,
      blogs,
      notices,
      committees,
      members,
      currentCommitteeMembers,
      advisors,
      founders: FOUNDING_BODY,
    };
  } catch {
    return {
      settings: defaultSettings,
      events: defaultEvents,
      heroPhotos: HERO_GROUP_PHOTOS,
      galleryItems: GALLERY_ITEMS,
      blogs: DEFAULT_BLOG_POSTS,
      notices: CLUB_NOTICES,
      committees: DEFAULT_COMMITTEES,
      members: DEFAULT_DIRECTORY_MEMBERS,
      currentCommitteeMembers: EXECUTIVE_COMMITTEE_2025_26,
      advisors: ADVISORY_COUNCIL,
      founders: FOUNDING_BODY,
    };
  }
});
