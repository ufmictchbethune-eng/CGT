
import { NewsItem } from '../types';


export const fetchSyndicalNews = async (customUrl?: string): Promise<NewsItem[]> => {
  if (!customUrl || !customUrl.trim()) return [];
  let rssUrl = customUrl.trim();
  
  const proxyConfigs = [
    {
      name: 'AllOrigins Raw',
      getUrl: (url: string) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
      parse: async (res: Response) => res.text()
    },
    {
      name: 'CorsProxy.io',
      getUrl: (url: string) => `https://corsproxy.io/?${encodeURIComponent(url)}`,
      parse: async (res: Response) => res.text()
    },
    {
      name: 'CodeTabs',
      getUrl: (url: string) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`,
      parse: async (res: Response) => res.text()
    },
    {
      name: 'ThingProxy',
      getUrl: (url: string) => `https://thingproxy.freeboard.io/fetch/${url}`,
      parse: async (res: Response) => res.text()
    },
    {
      name: 'AllOrigins JSON',
      getUrl: (url: string) => `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`,
      parse: async (res: Response) => {
        const json = await res.json();
        return json.contents;
      }
    },
    {
      name: 'Direct (CORS fallback)',
      getUrl: (url: string) => url,
      parse: async (res: Response) => res.text()
    }
  ];

  for (const proxy of proxyConfigs) {
    const urlOptions = [
      rssUrl,
      `${rssUrl}${rssUrl.includes('?') ? '&' : '?'}t=${Date.now()}`
    ];

    for (const urlToFetch of urlOptions) {
      try {
        console.log(`Tentative de récupération RSS via ${proxy.name} (${urlToFetch === rssUrl ? 'sans buster' : 'avec buster'})...`);
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000); // 6s timeout per try

        const response = await fetch(proxy.getUrl(urlToFetch), {
          method: 'GET',
          cache: 'no-store',
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          continue;
        }
        
        const xmlText = await proxy.parse(response);

        if (!xmlText || typeof xmlText !== 'string' || !xmlText.includes('<rss')) {
          continue;
        }
        
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, "text/xml");
        
        if (xmlDoc.getElementsByTagName("parsererror").length > 0) {
          console.warn(`Erreur de parsing XML via ${proxy.name}, tentative fallback simple.`);
          if (xmlText.includes('<item>')) {
            const fallbackNews = parseSimpleNews(xmlText);
            if (fallbackNews.length > 0) {
              localStorage.setItem('cgt_news_cache', JSON.stringify(fallbackNews));
              return fallbackNews;
            }
          }
          continue;
        }

        const items = xmlDoc.querySelectorAll("item");
        const news: NewsItem[] = Array.from(items).map((item, index) => {
          const title = item.querySelector("title")?.textContent || "Sans titre";
          const link = item.querySelector("link")?.textContent || "";
          const pubDate = item.querySelector("pubDate")?.textContent || new Date().toISOString();
          
          // Extraction intelligente de l'image
          let imageUrl = "";
          const contentEncoded = item.getElementsByTagName("content:encoded")[0]?.textContent || "";
          const description = item.querySelector("description")?.textContent || "";
          
          // On cherche dans content:encoded d'abord, puis description
          const combinedContent = contentEncoded + description;
          const imgMatch = combinedContent.match(/<img[^>]+src="([^">]+)"/);
          if (imgMatch) {
            imageUrl = imgMatch[1];
          } else {
            // Fallback : chercher des médias attachés (media:content ou enclosure)
            const enclosure = item.querySelector("enclosure");
            if (enclosure && enclosure.getAttribute("type")?.startsWith("image/")) {
              imageUrl = enclosure.getAttribute("url") || "";
            }
          }

          const cleanSummary = (description || contentEncoded)
            .replace(/<[^>]*>/g, '') 
            .replace(/&nbsp;/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .substring(0, 180) + "...";

          return {
            id: `news-${index}-${Date.now()}`,
            title: title.replace('<![CDATA[', '').replace(']]>', ''),
            content: cleanSummary,
            date: new Date(pubDate).toISOString().split('T')[0],
            url: link,
            imageUrl: imageUrl
          };
        });

        if (news.length > 0) {
          console.log(`${news.length} actualités récupérées avec succès via ${proxy.name}`);
          localStorage.setItem('cgt_news_cache', JSON.stringify(news));
          return news;
        }
      } catch (error) {
        // Silent catch
      }
    }
  }

  console.warn('Tous les proxys RSS ont échoué. Tentative de récupération depuis le cache local...');
  const cachedNews = localStorage.getItem('cgt_news_cache');
  if (cachedNews) {
    try {
      return JSON.parse(cachedNews);
    } catch (e) {
      console.warn('Erreur lors du parsing du cache local:', e);
    }
  }

  return [];
};

const parseSimpleNews = (xml: string): NewsItem[] => {
  const news: NewsItem[] = [];
  const items = xml.split('<item>');
  items.shift(); // Supprime l'entête avant le premier item
  
  items.slice(0, 10).forEach((item, index) => {
    const titleMatch = item.match(/<title>(.*?)<\/title>/);
    const linkMatch = item.match(/<link>(.*?)<\/link>/);
    const descMatch = item.match(/<description>(.*?)<\/description>/);
    
    const title = titleMatch ? titleMatch[1].replace('<![CDATA[', '').replace(']]>', '') : "Sans titre";
    const link = linkMatch ? linkMatch[1] : "";
    const description = descMatch ? descMatch[1].replace('<![CDATA[', '').replace(']]>', '') : "";
    
    news.push({
      id: `fallback-news-${index}-${Date.now()}`,
      title: title,
      content: description.replace(/<[^>]*>/g, '').substring(0, 150) + "...",
      date: new Date().toISOString().split('T')[0],
      url: link,
      imageUrl: ''
    });
  });
  
  return news;
};
