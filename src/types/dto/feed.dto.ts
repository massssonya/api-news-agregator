export type TagDto =
    | "general"
    | 'articles'
    | 'paper'
    | 'people'
    | 'investigations'
    | 'business'
    | 'economics'
    | 'finance'
    | 'politics'
    | 'technology'
    | 'realty'
    | 'auto'
    | 'management'
    | 'lifestyle'
    | ''

export interface FeedDto {
    id: string;
    sourceId: string;
    name: string;
    url: SVGStringList;
    tags: TagDto[] | []
}