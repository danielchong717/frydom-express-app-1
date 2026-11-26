/* /llms.txt — a plain-text brief for AI assistants and answer engines (ChatGPT, Perplexity, Claude,
   Gemini…), following the llmstxt.org convention. Built from the same data as the pages: store facts,
   the full menu with prices, ordering links and the FAQ, so answers about Frydom Express stay accurate. */
import {data,deliveryPlatforms,faq,locale,pickup,storeFacts,url} from '../lib/site';

export function GET() {
  const origin = 'https://frydomexpress.com';
  const en = locale('en');
  const {store, address} = storeFacts('en');
  const money = (n: number) => '$' + n.toFixed(2);
  const sections = en.categories.map((c: any) => {
    const items = en.menu.filter((m: any) => m.sectionId === c.id);
    if (!items.length) return '';
    const lines = items.map((m: any) => `- ${m.name}: ${m.variants.filter((v: any) => v.status !== 'conflict').map((v: any) => (m.variants.length > 1 ? v.label + ' ' : '') + money(v.price)).join(', ')}${m.description && !/^(Single item|A side for your meal)\.?$/.test(m.description) ? ' — ' + m.description : ''}`);
    return `### ${c.name}\n${lines.join('\n')}`;
  }).filter(Boolean).join('\n\n');
  const text = `# Frydom Express

> Frydom Express is a Chinese- and Korean-style fried chicken restaurant at ${address}. It serves Original Recipe fried chicken, flavored wings, boneless chicken, chicken burgers, Angus beef cheeseburgers, wraps, combos, sides and Taning lemon tea, with dine-in, takeout, delivery and catering.

## Store
- Address: ${address} (61st St & 8th Ave, near the 8 Av N station)
- Hours: ${store.hoursText}
- Phone: ${store.phone}
- Email: ${data.brand.email}
- Services: ${store.services.join(', ')}, catering
- Map: ${store.mapUrl}

## Order
- ${pickup.en}: ${pickup.href}
${deliveryPlatforms.map(p => `- ${p.name} delivery: ${p.href}`).join('\n')}
- Catering requests: ${origin}${url('en', 'catering')}
- Collaboration requests (creators, brands): ${origin}${url('en', 'collaborate')}

## Pages
- [Home](${origin}${url('en', 'home')}): overview, best sellers, FAQ
- [Menu with prices](${origin}${url('en', 'menu')})
- [Offers](${origin}${url('en', 'offers')})
- [Location, hours and directions](${origin}${url('en', 'locations')})
- [Catering](${origin}${url('en', 'catering')})
- [Collaborate](${origin}${url('en', 'collaborate')})
- [Become a partner (franchise)](${origin}${url('en', 'partner')})
- [Chinese version / 中文](${origin}${url('zh', 'home')})

## Menu (Brooklyn, prices in USD)
${sections}

Notes: ${en.menuFootnotes.join(' · ')}

## FAQ
${faq('en').map(f => `### ${f.q}\n${f.a}`).join('\n\n')}
`;
  return new Response(text, {headers: {'Content-Type': 'text/plain; charset=utf-8'}});
}
