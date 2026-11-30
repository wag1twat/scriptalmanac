import type { Article } from '@scriptalmanac/contracts'
import chapter1 from './scope.json'
import chapter2 from './conformance.json'
import chapter3 from './normative-references.json'
import chapter4 from './overview.json'
import chapter5 from './notational-conventions.json'
import chapter6 from './ecmascript-data-types-and-values.json'
import chapter7 from './abstract-operations.json'
import chapter8 from './syntax-directed-operations.json'
import chapter9 from './executable-code-and-execution-contexts.json'
import chapter10 from './ordinary-and-exotic-objects-behaviours.json'
import chapter11 from './source-code.json'
import chapter12 from './lexical-grammar.json'
import chapter13 from './expressions.json'
import chapter14 from './statements-and-declarations.json'
import chapter15 from './functions-and-classes.json'
import chapter16 from './scripts-and-modules.json'
import chapter17 from './error-handling-and-language-extensions.json'
import chapter18 from './ecmascript-standard-built-in-objects.json'
import chapter19 from './global-object.json'
import chapter20 from './fundamental-objects.json'
import chapter21 from './numbers-and-dates.json'
import chapter22 from './text-processing.json'
import chapter23 from './indexed-collections.json'
import chapter24 from './keyed-collections.json'
import chapter25 from './structured-data.json'
import chapter26 from './managing-memory.json'
import chapter27 from './control-abstraction-objects.json'
import chapter28 from './reflection.json'
import chapter29 from './memory-model.json'
import chapterA from './grammar-summary.json'
import chapterB from './additional-ecmascript-features-for-web-browsers.json'
import chapterC from './strict-mode-of-ecmascript.json'
import chapterD from './host-layering-points.json'
import chapterE from './corrections-and-clarifications-in-ecmascript-2015-with-possible-compatibility-impact.json'
import chapterF from './additions-and-changes-that-introduce-incompatibilities-with-prior-editions.json'

const chapters = [
  chapter1,
  chapter2,
  chapter3,
  chapter4,
  chapter5,
  chapter6,
  chapter7,
  chapter8,
  chapter9,
  chapter10,
  chapter11,
  chapter12,
  chapter13,
  chapter14,
  chapter15,
  chapter16,
  chapter17,
  chapter18,
  chapter19,
  chapter20,
  chapter21,
  chapter22,
  chapter23,
  chapter24,
  chapter25,
  chapter26,
  chapter27,
  chapter28,
  chapter29,
  chapterA,
  chapterB,
  chapterC,
  chapterD,
  chapterE,
  chapterF,
]

export const languageChapters: Article[] = chapters.map((chapter) => {
  const number = Number(chapter.clause)
  const group = Number.isNaN(number)
    ? 'Приложения'
    : number <= 5
      ? 'Как читать стандарт'
      : number <= 10
        ? 'Механизмы языка'
        : number <= 17
          ? 'Синтаксис и выполнение'
          : number <= 28
            ? 'Стандартная библиотека'
            : 'Общая память'
  const sourcePage = chapter.source.split('#')[0]
  return {
    kind: 'chapter',
    slug: chapter.slug,
    title: chapter.title,
    clause: chapter.clause,
    summary: chapter.summary,
    details: chapter.details,
    group,
    source: chapter.source,
    syntax: chapter.example.code,
    specNotes: [{ title: chapter.example.title, text: chapter.example.text }],
    examples: [{ title: chapter.example.title, code: chapter.example.code, output: chapter.example.output }],
    sections: chapter.sections.map((section) => ({
      clause: section.clause,
      title: section.title,
      text: section.text,
      url: sourcePage + '#' + section.anchor,
      entries: section.entries.map(([clause, title, anchor, text]) => ({
        clause,
        title,
        text,
        url: sourcePage + '#' + anchor,
      })),
    })),
  }
})
