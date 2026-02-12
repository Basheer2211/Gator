import { XMLParser } from 'fast-xml-parser';
import type { RSSFeed, RSSItem } from './types/rss.d.js'; // „”«— Õ”» „ﬂ«‰ „·›ﬂ

export async function fetchFeed(feedURL: string): Promise<RSSFeed> {
    // 1?? Fetch the feed
    const response = await fetch(feedURL, {
        headers: { 'User-Agent': 'gator' },
    });
    const xmlText = await response.text();

    // 2?? Parse the XML
    const parser = new XMLParser();
    const parsed = parser.parse(xmlText);

    // 3?? Extract channel
    const channel = parsed.rss?.channel;
    if (!channel) throw new Error('Channel field missing in feed');

    // 4?? Extract metadata
    const title = channel.title;
    const link = channel.link;
    const description = channel.description;
    if (!title || !link || !description) throw new Error('Channel metadata incomplete');

    // 5?? Extract items
    let itemsArray: any[] = [];
    if (channel.item) {
        itemsArray = Array.isArray(channel.item) ? channel.item : [channel.item];
    }

    // 6?? Map items to RSSItem
    const items: RSSItem[] = itemsArray
        .map((item) => {
            if (!item.title || !item.link || !item.description || !item.pubDate) return null;
            return {
                title: item.title,
                link: item.link,
                description: item.description,
                pubDate: item.pubDate,
            };
        })
        .filter((i): i is RSSItem => i !== null);

    // 7?? Assemble result
    return {
        title,
        link,
        description,
        items,
    };
}
