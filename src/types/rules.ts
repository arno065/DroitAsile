export const languages = ['fr', 'en', 'ar', 'uk', 'fa'] as const;
export type LanguageCode = typeof languages[number];
export const statusIds = ['refugie_statutaire', 'protection_subsidiaire', 'protection_temporaire', 'demandeur_asile', 'naturalise_ex_refugie'] as const;
export type StatusId = typeof statusIds[number];
export const blockerIds = ['mariage_france', 'mariage_etranger', 'demande_consulat_origine', 'titre_voyage'] as const;
export type BlockerId = typeof blockerIds[number];
export type LocalizedText = Record<LanguageCode, string>;

export interface Source {
  title: string;
  url: string;
}

export interface RuleEntry {
  authority: LocalizedText;
  alert: LocalizedText;
  steps: LocalizedText[];
  counter: { title: string; paragraphs: string[] };
  sources: string[];
}

interface Topic {
  title: LocalizedText;
  description: LocalizedText;
}

export interface RuleBook {
  reviewed: string;
  statuses: Record<StatusId, Topic>;
  blockers: Record<BlockerId, Topic>;
  sources: Record<string, Source>;
  rules: Record<StatusId, Partial<Record<BlockerId, RuleEntry>>>;
}
