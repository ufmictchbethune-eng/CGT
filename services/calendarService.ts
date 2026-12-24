
import { PublicEvent } from '../types';


interface ProxyDefinition {
  name: string;
  getUrl: (url: string) => string;
  extract: (response: Response) => Promise<string>;
}

export const fetchPublicEvents = async (customUrl?: string): Promise<PublicEvent[]> => {
  if (!customUrl || !customUrl.trim()) return [];
  let targetUrl = customUrl.trim();
  
  // Normalize protocols like webcal:// to https://
  if (targetUrl.startsWith('webcal://')) {
    targetUrl = 'https://' + targetUrl.substring(9);
  } else if (targetUrl.startsWith('webcal:')) {
    targetUrl = 'https:' + targetUrl.substring(7);
  } else if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
    targetUrl = 'https://' + targetUrl;
  }

  // 1. First try: call our premium server-side proxy which completely bypasses CORS and mobile carrier restrictions
  try {
    const proxyUrl = `/api/calendar?url=${encodeURIComponent(targetUrl)}`;
    console.log(`[Calendar] Attempting premium server-side proxy fetch...`);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    const response = await fetch(proxyUrl, {
      method: 'GET',
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (response.ok) {
      const icsData = await response.text();
      if (icsData && icsData.toUpperCase().includes('BEGIN:VCALENDAR')) {
        console.log('[Calendar] Successfully fetched via premium server-side proxy');
        const events = parseIcs(icsData);
        if (events.length > 0) {
          localStorage.setItem('cgt_calendar_cache', JSON.stringify(events));
          return events;
        }
      }
    }
  } catch (err) {
    console.warn('[Calendar] Server-side proxy failed or unavailable. Falling back to public proxies...', err);
  }
  
  const proxies: ProxyDefinition[] = [
    {
      name: 'Direct / CORS Fallback',
      getUrl: (url) => url,
      extract: async (res) => res.text()
    },
    {
      name: 'CorsProxy.io (Standard)',
      getUrl: (url) => `https://corsproxy.io/?url=${encodeURIComponent(url)}`,
      extract: async (res) => res.text()
    },
    {
      name: 'CorsProxy.io (Query)',
      getUrl: (url) => `https://corsproxy.io/?${encodeURIComponent(url)}`,
      extract: async (res) => res.text()
    },
    {
      name: 'ThingProxy',
      getUrl: (url) => `https://thingproxy.freeboard.io/fetch/${url}`,
      extract: async (res) => res.text()
    },
    {
      name: 'AllOrigins Raw',
      getUrl: (url) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
      extract: async (res) => res.text()
    },
    {
      name: 'Cors.lol',
      getUrl: (url) => `https://api.cors.lol/?url=${encodeURIComponent(url)}`,
      extract: async (res) => res.text()
    },
    {
      name: 'AllOrigins JSON',
      getUrl: (url) => `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`,
      extract: async (res) => {
        const json = await res.json();
        return json.contents || '';
      }
    },
    {
      name: 'CodeTabs',
      getUrl: (url) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`,
      extract: async (res) => res.text()
    }
  ];

  for (const proxy of proxies) {
    // Try clean target url (no cache-buster) first because Nextcloud endpoints often reject unexpected parameters.
    // Try cache-busted URL second.
    const urlOptions = [
      targetUrl,
      `${targetUrl}${targetUrl.includes('?') ? '&' : '?'}t=${Date.now()}`
    ];

    for (const urlToFetch of urlOptions) {
      try {
        const proxyUrl = proxy.getUrl(urlToFetch);
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000); // 6s timeout per try

        const response = await fetch(proxyUrl, {
          method: 'GET',
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          continue;
        }
        
        const icsData = await proxy.extract(response);

        if (icsData && icsData.toUpperCase().includes('BEGIN:VCALENDAR')) {
          const modeStr = urlToFetch === targetUrl ? 'sans buster' : 'avec buster';
          console.log(`Calendrier récupéré avec succès via ${proxy.name} (${modeStr})`);
          const events = parseIcs(icsData);
          if (events.length > 0) {
            localStorage.setItem('cgt_calendar_cache', JSON.stringify(events));
            return events;
          }
        }
      } catch (error) {
        // Silent catch to try next option or proxy
      }
    }
  }
  
  console.warn('Tous les proxys de calendrier ont échoué. Tentative de récupération depuis le cache local...');
  const cachedCalendar = localStorage.getItem('cgt_calendar_cache');
  if (cachedCalendar) {
    try {
      const parsed = JSON.parse(cachedCalendar);
      if (parsed && parsed.length > 0) return parsed;
    } catch (e) {
      console.warn('Erreur lors du parsing du cache local du calendrier:', e);
    }
  }

  // No fallback events to avoid showing fake/fictional events when fetch fails.
  return [];
};

const parseIcs = (data: string): PublicEvent[] => {
  const events: PublicEvent[] = [];
  const lines = data.split(/\r?\n/);
  const unfoldedLines: string[] = [];
  
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    while (i + 1 < lines.length && (lines[i+1].startsWith(' ') || lines[i+1].startsWith('\t'))) {
      line += lines[i+1].substring(1);
      i++;
    }
    if (line.trim()) unfoldedLines.push(line);
  }

  let currentEvent: Partial<PublicEvent> | null = null;

  for (const line of unfoldedLines) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;
    
    const keyPart = line.substring(0, colonIndex);
    const value = line.substring(colonIndex + 1).trim();
    const key = keyPart.split(';')[0].toUpperCase();

    if (key === 'BEGIN' && value.toUpperCase() === 'VEVENT') {
      currentEvent = {};
    } else if (key === 'END' && value.toUpperCase() === 'VEVENT') {
      if (currentEvent && currentEvent.date && currentEvent.title) {
        events.push({
          id: Math.random().toString(36).substr(2, 9),
          title: currentEvent.title,
          date: currentEvent.date,
          description: currentEvent.description || '',
          url: currentEvent.url || ''
        } as PublicEvent);
      }
      currentEvent = null;
    } else if (currentEvent) {
      if (key === 'SUMMARY') {
        currentEvent.title = value.replace(/\\,/g, ',').replace(/\\n/g, ' ').replace(/\\;/g, ';');
      } else if (key === 'DTSTART') {
        // Extraction robuste YYYYMMDD même si suivi de T... (heure)
        const match = value.match(/(\d{4})(\d{2})(\d{2})/);
        if (match) {
          currentEvent.date = `${match[1]}-${match[2]}-${match[3]}`;
        }
      } else if (key === 'DESCRIPTION') {
        currentEvent.description = value.replace(/\\n/g, '\n').replace(/\\,/g, ',').replace(/\\;/g, ';');
      } else if (key === 'URL') {
        currentEvent.url = value;
      }
    }
  }
  return events;
};
