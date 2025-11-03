// import Parser from 'rss-parser'
// import { config } from '../config/config';

// const parser = new Parser()

// export async function collectNews(options?: {
//     sources?: string[],
//     tags?: string[],
//     match?: 'and' | 'or'
// }) {
//     const { sources = [], tags = [], match = 'or' } = options ?? {}

//     const feeds = config.rssSources
//         .filter(source => !sources.length || sources.includes(source.id))
//         .flatMap(source =>
//             source.feeds
//                 .filter(feed => {
//                     if (!tags.length) return true
//                     if (match === 'and') {
//                         return tags.every(tag => feed.tags.includes(tag as never))
//                     } else {
//                         return tags.some(tag => feed.tags.includes(tag as never))
//                     }
//                 })
//                 .map(feed => ({
//                     ...feed,
//                     sourceId: source.id,
//                     sourceName: source.name
//                 }))
//         )

//     const news = await Promise.all(
//         feeds.map(async feed => {
//             try {
//                 const data = await parser.parseURL(feed.url)
//                 return data.items.map(item => ({
//                     title: item.title,
//                     link: item.link,
//                     pubDate: item.pubDate,
//                     source: feed.sourceName,
//                     tags: feed.tags
//                 }))
//             } catch (err) {
//                 console.error(`Ошибка загрузки RSS: ${feed.url}`, err);
//                 return [];
//             }
//         })
//     )

//     // if (sortOptions && sortOptions.length > 0) {
//     //     allNews.sort((a, b) => {
//     //         for (const option of sortOptions) {
//     //             const { direction, field } = option

//     //             let valA = a[field]
//     //             let valB = b[field]

//     //             if (field === 'date' && typeof valA === 'string' && typeof valB === 'string') {
//     //                 const dateA = new Date(valA).getTime();
//     //                 const dateB = new Date(valB).getTime();

//     //                 if (dateA < dateB) {
//     //                     return direction === 'asc' ? -1 : 1;
//     //                 }
//     //                 if (dateA > dateB) {
//     //                     return direction === 'asc' ? 1 : -1;
//     //                 }
//     //                 continue;
//     //             }

//     //             if (typeof valA === 'string' && typeof valB === 'string') {
//     //                 const comparison = valA.localeCompare(valB);
//     //                 if (comparison !== 0) {
//     //                     return direction === 'asc' ? comparison : -comparison;
//     //                 }
//     //                 continue;
//     //             }
//     //         }

//     //         return 0;
//     //     })
//     // }

//     return news.flat()
// }

