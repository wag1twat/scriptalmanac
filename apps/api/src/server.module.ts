import { Controller, Get, Header, Module, Param, Req, StreamableFile } from '@nestjs/common'
import type { Article, ArticleSummary } from '@scriptalmanac/contracts'
import { readFileSync, createReadStream } from 'node:fs'
import { join } from 'node:path'
import { TypeOrmModule } from '@nestjs/typeorm'
import { databaseOptions } from './database/options'
import { ArticlesModule, ArticlesRepository } from './articles/articles.module'

const origin = new URL(process.env.SITE_URL || 'https://scriptalmanac.dev').origin
const escape = (value: string) =>
  value.replace(/[<>&"']/g, (char) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' })[char]!)
type Render = (path: string, catalog: ArticleSummary[], article?: Article) => Promise<{ html: string; state: string }>

@Controller()
class PagesController {
  private readonly directory = process.env.WEB_DIST!
  private readonly template = readFileSync(join(this.directory, 'index.html'), 'utf8')
  private readonly render: Render = require(join(this.directory, 'ssr/entry-server.js')).render

  constructor(private readonly articles: ArticlesRepository) {}

  private async page(
    url: string,
    path: string,
    catalog: ArticleSummary[],
    title: string,
    description: string,
    article?: Article,
  ) {
    const { html, state } = await this.render(url, catalog, article)
    return this.template
      .replace(/<title>.*?<\/title>/s, () => '<title>' + escape(title) + '</title>')
      .replace(
        /<meta\s+name="description"[^>]*>/,
        () => '<meta name="description" content="' + escape(description) + '">',
      )
      .replace('</head>', () => '<link rel="canonical" href="' + escape(origin + path) + '"></head>')
      .replace(
        '<div id="app"></div>',
        () =>
          '<div id="app">' + html + '</div><script type="application/json" id="initial-data">' + state + '</script>',
      )
  }

  @Get()
  catalog(@Req() req: { originalUrl: string }) {
    return this.articles
      .list()
      .then((data) =>
        this.page(
          req.originalUrl,
          '/',
          data,
          'Справочник JavaScript — Script Almanac',
          'Язык JavaScript с примерами кода, результатами и ссылками на ECMAScript.',
        ),
      )
  }

  @Get('language')
  async language(@Req() req: { originalUrl: string }) {
    return this.page(
      req.originalUrl,
      '/language',
      await this.articles.list(),
      'Язык JavaScript — Script Almanac',
      'Темы ECMAScript 2025 с объяснениями, примерами кода и ссылками на пункты стандарта.',
    )
  }

  @Get('environments')
  async environments(@Req() req: { originalUrl: string }) {
    return this.page(
      req.originalUrl,
      '/environments',
      await this.articles.list(),
      'Среды выполнения JavaScript — Script Almanac',
      'Что определяет ECMA-262 и чем различаются браузер, Node.js и оболочка V8 d8.',
    )
  }

  @Get('articles/:slug')
  async article(@Param('slug') slug: string, @Req() req: { originalUrl: string }) {
    const [data, catalog] = await Promise.all([this.articles.find(slug), this.articles.list()])
    return this.page(
      req.originalUrl,
      '/articles/' + encodeURIComponent(slug),
      catalog,
      data.title + ' — Script Almanac',
      data.summary,
      data,
    )
  }

  @Get('almanac.svg')
  @Header('Content-Type', 'image/svg+xml')
  icon() {
    return new StreamableFile(createReadStream(join(this.directory, 'almanac.svg')))
  }

  @Get('robots.txt')
  @Header('Content-Type', 'text/plain')
  robots() {
    return 'User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ' + origin + '/sitemap.xml\n'
  }

  @Get('sitemap.xml')
  @Header('Content-Type', 'application/xml')
  async sitemap() {
    const articles = await this.articles.list()
    const paths = [
      '/',
      '/language',
      '/environments',
      ...articles.map((article) => '/articles/' + encodeURIComponent(article.slug)),
    ]
    return (
      '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths.map((path) => '<url><loc>' + escape(origin + path) + '</loc></url>').join('') +
      '</urlset>'
    )
  }
}

@Module({
  imports: [TypeOrmModule.forRootAsync({ useFactory: databaseOptions }), ArticlesModule],
  controllers: process.env.WEB_DIST ? [PagesController] : [],
})
export class ServerModule {}
