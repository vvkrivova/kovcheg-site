import teamData from './team.json';

export type SpecialistGroup = 'doctors' | 'psychologists' | 'consultants' | 'nursing';

export interface SpecialistGroupMeta {
  id: SpecialistGroup;
  title: string;
  anchor: string;
  badge: string;
}

export const SPECIALIST_GROUPS: SpecialistGroupMeta[] = [
  { id: 'doctors', title: 'Врачи', anchor: 'doctors', badge: 'Врач' },
  { id: 'psychologists', title: 'Психологи', anchor: 'psychologists', badge: 'Психолог' },
  { id: 'consultants', title: 'Консультанты', anchor: 'consultants', badge: 'Консультант' },
  { id: 'nursing', title: 'Медицинский персонал', anchor: 'nursing', badge: 'Медицинский персонал' },
];

export interface Specialist {
  slug: string;
  index: string;
  initials: string;
  photo: string;
  photoClass?: string;
  shortName: string;
  fullName: string;
  role: string;
  badge?: string;
  experience?: string;
  experienceValue?: string;
  hours?: string;
  group: SpecialistGroup;
  featuredOnHome?: boolean;
  documents?: string[];
  documentsLinkLabel?: string;
}

const VALID_GROUPS = new Set<SpecialistGroup>(['doctors', 'psychologists', 'consultants', 'nursing']);

const CYR_MAP: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z',
  и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
  с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch',
  ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};

function slugifyName(name: string, fallbackIdx: number): string {
  const out = name
    .toLowerCase()
    .split('')
    .map((ch) => CYR_MAP[ch] ?? ch)
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return out || `specialist-${fallbackIdx + 1}`;
}

function initialsFromName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'К.';
  if (parts.length === 1) return `${parts[0][0]}.`;
  return parts
    .slice(1)
    .concat(parts[0])
    .map((p) => `${p[0]}.`)
    .join(' ');
}

const usedSlugs = new Set<string>();

export const SPECIALISTS: Specialist[] = teamData.specialists.map((item, idx) => {
  const baseSlug = item.slug?.trim() || slugifyName(item.fullName, idx);
  let slug = baseSlug;
  let suffix = 2;
  while (usedSlugs.has(slug)) {
    slug = `${baseSlug}-${suffix++}`;
  }
  usedSlugs.add(slug);

  const group: SpecialistGroup = VALID_GROUPS.has(item.group as SpecialistGroup)
    ? (item.group as SpecialistGroup)
    : 'consultants';
  const expVal = item.experienceValue?.trim() || undefined;
  const expText = expVal ? `стаж ${expVal}` : item.experience?.trim() || undefined;
  const docs = (item.documents ?? []).map((d) => d.trim()).filter(Boolean);

  return {
    slug,
    index: item.index?.trim() || String(idx + 1).padStart(2, '0'),
    initials: item.initials?.trim() || initialsFromName(item.fullName),
    photo: item.photo,
    photoClass: item.photoClass?.trim() || 'object-[50%_18%]',
    shortName: item.shortName?.trim() || item.fullName,
    fullName: item.fullName,
    role: item.role,
    badge: item.badge?.trim() || undefined,
    experience: expText,
    experienceValue: expVal,
    hours: item.hours?.trim() || undefined,
    group,
    featuredOnHome: Boolean(item.featuredOnHome),
    documentsLinkLabel: item.documentsLinkLabel?.trim() || undefined,
    documents: docs.length > 0 ? docs : undefined,
  };
});

export const HOME_SPECIALISTS = SPECIALISTS.filter((s) => s.featuredOnHome);

export function getSpecialistBadge(specialist: Specialist): string {
  if (specialist.badge) return specialist.badge;
  return SPECIALIST_GROUPS.find((g) => g.id === specialist.group)?.badge ?? 'Специалист';
}
