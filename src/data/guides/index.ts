// Guides: one entry per question people search for, English and Turkish written separately (not translated line by line).
// Product steps follow what Ino Loyalty does today; the figures in examples are made up and say so.
import type {Lang} from '../../i18n';
import {en} from './en';
import {tr} from './tr';

export type Block =
  | {p: string}
  | {ul: string[]}
  | {ol: string[]}
  | {code: string}
  | {table: {head: string[]; rows: string[][]}}
  | {shot: string; alt: string}
  | {phones: string[]; alt: string}; // iPhone screens from src/assets/wallet

export type Guide = {
  date?: string; // when it differs from guideDate
  title: string; // <title>
  description: string;
  h1: string;
  answer: string; // the question answered in two or three sentences, shown first
  sections: {h: string; blocks: Block[]}[];
  faq: [string, string][];
};

export const guideSlugs = [
  'loyalty-program-cost',
  'one-points-balance',
  'apple-wallet-loyalty-card',
  'points-on-returns',
  'choosing-loyalty-platform',
  'loyalty-app-or-platform',
  'loyalty-in-your-own-cloud',
  'connecting-loyalty-to-your-systems',
  'ai-loyalty-campaign',
  'connect-online-shop',
  'loyalty-from-claude',
] as const;
export type GuideSlug = (typeof guideSlugs)[number];

export const guideDate = '2026-12-23';
export const guides: Record<Lang, Record<GuideSlug, Guide>> = {en, tr};
