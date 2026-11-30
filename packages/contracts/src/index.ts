export interface ArticleSummary {
  headings?: { clause: string; title: string }[]
  kind?: 'method' | 'chapter'
  slug: string
  title: string
  group: string
  summary: string
  clause: string
}
export interface ArticleSpecNote {
  title: string
  text: string
  reference?: { label: string; url: string }
}

export interface Article extends ArticleSummary {
  sections?: {
    clause: string
    title: string
    text: string
    url: string
    entries: { clause: string; title: string; url: string; text?: string }[]
  }[]
  source: string
  syntax: string
  details: string
  specNotes?: ArticleSpecNote[]
  /** Present in articles saved before structured notes were introduced. */
  specNote?: string
  examples: { title: string; code: string; output: string }[]
}

export interface ClauseMatch {
  slug: string
  clause: string
  title: string
}
