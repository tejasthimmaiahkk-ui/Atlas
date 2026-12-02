export type Src = { label: string; title: string; url: string };
export type Track = { id: string; name: string; short: string; color: string; dark: string; order: number };
export type Term = {
  id: string; name: string; track: string; level: number; short: string; full: string[]; ai?: string;
  related: string[]; src: Src[]; eng?: Record<string, string>; alias: string[]; lessons: string[]; index: number;
};
export type Lesson = {
  id: string; name: string; track: string; level: number; summary: string[]; outcomes: string[];
  prereq: string[]; terms: string[]; read: Src[]; challenge?: string; unlocks: string[];
};
export type Book = {
  id: string; title: string; author: string; year: string; edition?: string; pitch: string[]; why: string[]; brief: string[];
  ideas: { title: string; body: string; terms: string[] }[];
  chapters: { n: string; title: string; take: string; notes: string[] }[];
  sheet?: { title: string; intro: string; items: { name: string; text: string }[] };
  apply: { title: string; body: string }[];
  lessons: string[]; read: Src[];
};
export type Challenge = {
  id: string; name: string; track: string; engine: string; level: number; goal: string[]; why: string[];
  steps: string[]; pass: string[]; stretch?: string; hints: string[]; terms: string[]; lessons: string[];
};
export type Question = { id: string; track: string; q: string; opts: string[]; answer: number; why: string; terms: string[] };
export type Content = {
  tracks: Track[]; terms: Term[]; lessons: Lesson[]; books: Book[]; challenges: Challenge[]; questions: Question[];
};
