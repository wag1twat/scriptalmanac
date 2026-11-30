import { Column, Entity, PrimaryColumn } from 'typeorm'
import type { Article } from '@scriptalmanac/contracts'

@Entity('articles')
export class ArticleEntity {
  @PrimaryColumn('text')
  slug!: string

  @Column('integer')
  position!: number

  @Column('jsonb')
  body!: Article
}
