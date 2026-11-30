export interface ArticleSummary {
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
  source: string
  syntax: string
  details: string
  specNotes?: ArticleSpecNote[]
  /** Present in articles saved before structured notes were introduced. */
  specNote?: string
  examples: { title: string; code: string; output: string }[]
}
