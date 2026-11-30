export interface ArticleSummary {
  slug: string
  title: string
  group: string
  summary: string
  clause: string
}
export interface Article extends ArticleSummary {
  source: string
  syntax: string
  details: string
  examples: { title: string; code: string; output: string }[]
}
