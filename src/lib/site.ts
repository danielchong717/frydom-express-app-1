import site from '../data/site.json';

export type Language = 'en' | 'zh';
export type PageKind = 'home' | 'story' | 'menu' | 'locations' | 'partner' | 'support' | 'privacy' | 'terms' | 'offers' | 'staff-offer' | 'leg-quarter' | 'chicken-bucket' | 'catering' | 'collaborate';
export const data = site as any;
export const t = (lang: Language, en: string, zh: string) => lang === 'en' ? en : zh;
export const locale = (lang: Language) => data.locales[lang];
export const url = (lang: Language, kind: PageKind) => locale(lang).routes[kind];
export const navigation: PageKind[] = ['home','menu','offers','locations'];
export const primaryNavigation: PageKind[] = ['menu','offers','locations'];
/* Ordering links live in site.json (ordering). A platform with an empty href is not shown. */
export const pickup = data.ordering.pickup;
export const deliveryPlatforms: {id:string,name:string,href:string}[] = data.ordering.platforms.filter((p:any)=>p.href);
export const orderPlatforms = [
  {name:'Order direct (pickup)',href:pickup.href},
  ...deliveryPlatforms.map(p=>({name:p.name,href:p.href})),
];
export const labels: Record<Language, Record<PageKind,string>> = {
  en: { catering:'Catering', collaborate:'Collaborate', offers:'Offers', 'staff-offer':'Work ID & Group Offers', 'leg-quarter':'Crispy-Skinned Chicken Leg Quarter', 'chicken-bucket':'Ultimate Chicken Bucket', home:'Home',story:'Our Story',menu:'Menu',locations:'Locations',partner:'Become a Partner',support:'Partner Support',privacy:'Privacy Policy',terms:'Terms of Service' },
  zh: { catering:'团餐订购', collaborate:'品牌合作', offers:'新品与优惠', 'staff-offer':'工作证件优惠 · 团餐福利', 'leg-quarter':'脆皮手枪腿', 'chicken-bucket':'炸鸡桶与盲盒', home:'首页',story:'品牌故事',menu:'菜单',locations:'门店',partner:'加盟合作',support:'总部支持',privacy:'隐私政策',terms:'服务条款' },
};
const descriptions: Record<Language,Record<PageKind,string>> = {
  en: {
    offers:'Explore new arrivals, staff and group meal benefits, and the Ultimate Chicken Bucket blind box offer.',
    'staff-offer':'Show your work ID at our Brooklyn location for staff and group meal benefits. View qualifying amounts and contact details.',
    'leg-quarter':'Discover our freshly fried Crispy-Skinned Chicken Leg Quarter, advertised at $6.45. Ask about participating locations.',
    'chicken-bucket':'Discover the $38.99 Ultimate Chicken Bucket with a free $20 blind box. View the advertised meal and ask about availability.',
    home:'Frydom Express is a Chinese & Korean-style fried chicken restaurant at 781 61st St, Sunset Park, Brooklyn. Wings, boneless chicken, burgers, combos and catering.',
    catering:'Order Frydom Express fried chicken catering in Brooklyn for parties, offices and events. Send a catering request with your date, headcount and pickup or delivery.',
    collaborate:'Creators and brands: request a collaboration with Frydom Express, the Sunset Park, Brooklyn fried chicken restaurant. See creator clips and send your idea.',
    story:'Discover the Brooklyn roots of Frydom Express, our golden fried chicken, globally inspired sauces and neighborhood store experience.',
    menu:'Explore the Frydom Express Brooklyn menu with prices for fried chicken, combos, burgers, wings, boneless chicken, sides and drinks.',
    locations:'Find Frydom Express in Sunset Park, Brooklyn, including the address, hours, phone number, directions and dine-in and takeout services.',
    partner:'Explore Frydom Express partnership opportunities, local menu flexibility, standardized operations, opening support and the original franchise inquiry form.',
    support:'Frydom Express partner support: brand marketing, licensing and trademark management, campaign planning, promotional support and market research for partners.',
    privacy:'Read the Frydom Express Privacy Policy, last updated December 10, 2025, including personal data handling and contact details.',
    terms:'Read the Frydom Express Terms of Service, last updated August 28, 2026, including acceptable use, intellectual property and contact details.',
  },
  zh: {
    offers:'探索 Frydom Express 新品、员工团餐福利及炸鸡桶赠盲盒活动，查看优惠详情与门店信息。',
    'staff-offer':'Brooklyn 门店员工与团餐福利：出示工作证件 ID，查看九折门槛、赠品及电话咨询方式。',
    'leg-quarter':'脆皮手枪腿新品，海报价格 $6.45，酥脆、多汁、现炸。查看商品介绍并咨询供应门店。',
    'chicken-bucket':'Ultimate Chicken Bucket 炸鸡桶 $38.99，赠价值 $20 盲盒。查看套餐说明与活动详情。',
    home:'Frydom Express 是位于布鲁克林日落公园 781 61st St 的中式与韩式炸鸡店：风味鸡翅、无骨鸡块、汉堡、套餐与团餐订购。',
    catering:'Frydom Express 布鲁克林炸鸡团餐：聚会、公司与活动订餐。填写日期、人数与自取或配送方式即可提交团餐需求。',
    collaborate:'达人与品牌合作：与布鲁克林日落公园炸鸡店 Frydom Express 合作，查看达人视频并提交你的合作想法。',
    story:'了解 Frydom Express 品牌故事、现炸鸡肉、环球风味蘸料与社区门店体验。',
    menu:'查看 Frydom Express 纽约门店菜单：炸鸡、特色套餐、汉堡、鸡翅、无骨鸡块、小食与饮料，以及单点和套餐价格。',
    locations:'查看 Frydom Express 布鲁克林日落公园门店地址、营业时段与联系电话及堂食、外带服务。',
    partner:'了解 Frydom Express 加盟合作、菜单适配、标准化运营与开业支持，提交原品牌渠道加盟意向。',
    support:'Frydom Express 总部支持：品牌推广、授权与商标管理、营销策划、促销支持与市场研究，全方位协助合作伙伴门店。',
    privacy:'阅读 Frydom Express 原版隐私政策，保留 2025 年 12 月 10 日更新日期与完整英文条款。',
    terms:'阅读 Frydom Express 原版服务条款，保留 2026 年 8 月 28 日更新日期与完整原版条款。',
  },
};
export function metadata(lang:Language,kind:PageKind) {
  return {
    title:kind==='home'?t(lang,'Frydom Express — Crispy Fried Chicken & Burgers','Frydom Express — 金黄酥脆，一口爆汁'):labels[lang][kind]+' | Frydom Express',
    description:descriptions[lang][kind],
  };
}

/* ---------- Plain facts and FAQ, shared by the home page, its JSON-LD and llms.txt ----------
   Every answer is built from site data (address, hours, phone, menu prices, ordering links), so what
   AI search engines read always matches the menu. Nothing here is a claim the data cannot support. */
const money=(n:number)=>'$'+n.toFixed(2);
const item=(lang:Language,id:string)=>locale(lang).menu.find((m:any)=>m.id===id);
export function storeFacts(lang:Language){
  const store=locale(lang).locations[0];
  const a=store.address;
  return {store,address:`${a.streetAddress}, ${lang==='en'?'Sunset Park, ':''}${a.addressLocality}, ${a.addressRegion} ${a.postalCode}`};
}
export function faq(lang:Language){
  const {store,address}=storeFacts(lang);
  const menu=locale(lang).menu;
  const fried=item(lang,'original-recipe-fried-chicken');
  const wings=menu.filter((m:any)=>m.sectionId==='wings');
  const boneless=menu.filter((m:any)=>m.sectionId==='boneless-nuggets');
  const combos=menu.filter((m:any)=>['special-combos','combos'].includes(m.sectionId)&&m.id!=='original-recipe-fried-chicken');
  const comboPrices=combos.map((m:any)=>m.variants[0].price);
  const names=(list:any[])=>list.map(m=>m.name.replace(lang==='en'?/ (Wings|Boneless Chicken)$/:/(鸡翅|无骨鸡块)$/,'')).join(lang==='en'?', ':'、');
  const platforms=[pickup[lang],...deliveryPlatforms.map(p=>p.name)].join(lang==='en'?', ':'、');
  const best=['sweet-plum-wings','snow-cheese-wings','sweet-plum-boneless-chicken','snow-cheese-boneless-chicken'].map(id=>item(lang,id)?.name).filter(Boolean).join(lang==='en'?', ':'、');
  return lang==='en'?[
    {q:'What is Frydom Express?',a:`Frydom Express is a fried chicken restaurant at ${address}. It serves Chinese- and Korean-style fried chicken, flavored wings, boneless chicken, chicken burgers, Angus beef cheeseburgers, wraps, combos, sides and Taning lemon tea.`},
    {q:'Where can I get fried chicken in Sunset Park, Brooklyn?',a:`Frydom Express is at ${address}, at 61st St and 8th Ave near the 8 Av N train station. Dine-in, takeout and delivery are available.`},
    {q:'What are Frydom Express’s hours?',a:`${store.hoursText}. Call ${store.phone} to check holiday hours.`},
    {q:'How much is the fried chicken?',a:`Original Recipe Fried Chicken is ${fried.variants.map((v:any)=>v.label+' '+money(v.price)).join(', ')} (mild or spicy). Flavored wings are ${wings[0].variants.map((v:any)=>v.label.toLowerCase()+' '+money(v.price)).join(' or ')}, boneless chicken ${boneless[0].variants.map((v:any)=>v.label.toLowerCase()+' '+money(v.price)).join(' or ')}, and combos run ${money(Math.min(...comboPrices))}–${money(Math.max(...comboPrices))}.`},
    {q:'What should I order at Frydom Express?',a:`The menu marks Original Recipe Fried Chicken as a must-try, and ${best} as best sellers. Wings and boneless chicken come in ${wings.length} flavors: ${names(wings)}.`},
    {q:'How do I order Frydom Express online?',a:`Order for pickup directly on the Frydom Express online ordering page, or get delivery through ${deliveryPlatforms.map(p=>p.name).join(' or ')}. You can also call ${store.phone}. Online options: ${platforms}.`},
    {q:'Does Frydom Express do catering?',a:`Yes. Send a catering request on the Frydom Express catering page with your date, headcount and pickup or delivery, or call ${store.phone}.`},
    {q:'Can creators and brands collaborate with Frydom Express?',a:'Yes. Creators, food bloggers and brands can send a collaboration request through the Collaborate page on frydomexpress.com.'},
  ]:[
    {q:'Frydom Express 是什么店？',a:`Frydom Express 是位于 ${address} 的炸鸡店，供应中式与韩式炸鸡、风味鸡翅、无骨鸡块、香脆鸡腿堡、安格斯芝士牛肉堡、鸡肉卷、套餐、小食及挞柠柠檬茶。`},
    {q:'布鲁克林日落公园哪里有炸鸡？',a:`Frydom Express 位于 ${address}（61st St 与 8th Ave 路口，近地铁 N 线 8 Av 站），提供堂食、外带与外卖。`},
    {q:'营业时间是？',a:`${store.hoursText}。节假日时间请致电 ${store.phone} 确认。`},
    {q:'炸鸡多少钱？',a:`吮指原味鸡 ${fried.variants.map((v:any)=>v.label+' '+money(v.price)).join('、')}（原味/辣味）；风味鸡翅${wings[0].variants.map((v:any)=>v.label+' '+money(v.price)).join('、')}；无骨鸡块${boneless[0].variants.map((v:any)=>v.label+' '+money(v.price)).join('、')}；套餐 ${money(Math.min(...comboPrices))}–${money(Math.max(...comboPrices))}。`},
    {q:'推荐点什么？',a:`菜单标注吮指原味鸡为必试，${best}为人气之选。鸡翅与无骨鸡块各有 ${wings.length} 种口味：${names(wings)}。`},
    {q:'怎么在线点餐？',a:`可在 Frydom Express 官网点餐页下单自取，或通过 ${deliveryPlatforms.map(p=>p.name).join('、')} 外送，也可致电 ${store.phone}。`},
    {q:'可以订团餐吗？',a:`可以。在团餐订购页填写日期、人数及自取或配送方式提交需求，或致电 ${store.phone}。`},
    {q:'达人和品牌可以合作吗？',a:'可以。达人、美食博主和品牌可在官网“品牌合作”页面提交合作申请。'},
  ];
}

export function asset(path:string) {return data.assets[path];}
export function structuredData(lang:Language,kind:PageKind) {
  const origin='https://frydomexpress.com';
  const canonical=origin+url(lang,kind);
  const organization={'@type':'Organization','@id':origin+'/#organization',name:'Frydom Express',url:origin+'/',email:data.brand.email,logo:origin+data.brand.logo.src};
  const website={'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'Frydom Express',publisher:{'@id':organization['@id']}};
  const type=kind==='story'?'AboutPage':kind==='locations'?'CollectionPage':'WebPage';
  const page:any={'@type':type,'@id':canonical+'#webpage',url:canonical,name:metadata(lang,kind).title,description:metadata(lang,kind).description,inLanguage:lang==='zh'?'zh-Hans':'en',isPartOf:{'@id':website['@id']},about:{'@id':organization['@id']}};
  const graph:any[]=[organization,website,page];
  if(kind!=='home')graph.push({'@type':'BreadcrumbList','@id':canonical+'#breadcrumbs',itemListElement:[{'@type':'ListItem',position:1,name:labels[lang].home,item:origin+url(lang,'home')},{'@type':'ListItem',position:2,name:labels[lang][kind],item:canonical}]});
  if(kind==='menu') {
    const menu={'@type':'Menu','@id':canonical+'#menu',name:t(lang,'Frydom Express Menu','Frydom Express 菜单'),url:canonical,inLanguage:lang==='zh'?'zh-Hans':'en',description:descriptions[lang].menu,hasMenuSection:locale(lang).categories.filter((c:any)=>locale(lang).menu.some((i:any)=>i.sectionId===c.id)).map((c:any)=>({'@type':'MenuSection','@id':canonical+'#'+c.id,name:c.name,hasMenuItem:locale(lang).menu.filter((i:any)=>i.sectionId===c.id).map((i:any)=>({'@type':'MenuItem','@id':canonical+'#'+i.id,name:i.name,description:i.description,image:origin+i.image.src}))}))};
    graph.push(menu);page.mainEntity={'@id':menu['@id']};
  }
  if(kind==='locations'){
    const locations=locale(lang).locations.map((location:any)=>({'@type':'Restaurant','@id':origin+url('en','locations')+'#'+location.id,name:'Frydom Express — '+location.name,url:canonical+'#'+location.id,image:origin+(location.detailImage||location.image).src,address:{'@type':'PostalAddress',...location.address},parentOrganization:{'@id':organization['@id']}}));
    graph.push(...locations);graph.push({'@type':'ItemList','@id':canonical+'#locations',itemListElement:locations.map((location:any,i:number)=>({'@type':'ListItem',position:i+1,item:{'@id':location['@id']}}))});page.mainEntity={'@id':canonical+'#locations'};
  }
  if(kind==='home'){
    /* The restaurant itself, and the FAQ shown on the page, for search and AI answer engines. */
    const {store}=storeFacts(lang);
    const restaurant:any={'@type':'Restaurant','@id':origin+url('en','locations')+'#'+store.id,name:'Frydom Express',url:canonical,
      description:descriptions[lang].home,telephone:'+1-'+store.phone,email:data.brand.email,
      image:[origin+(store.detailImage||store.image).src,origin+'/assets/menu-1015/original-recipe-fried-chicken.webp'],logo:origin+data.brand.logo.src,
      address:{'@type':'PostalAddress',...store.address},hasMap:store.mapUrl,
      servesCuisine:['Fried Chicken','Korean Fried Chicken','Chinese Fried Chicken','Chicken Wings','Burgers'],
      openingHours:['Su-Th 11:00-21:00','Fr-Sa 11:00-22:00'],
      hasMenu:origin+url(lang,'menu'),parentOrganization:{'@id':organization['@id']}};
    const faqPage={'@type':'FAQPage','@id':canonical+'#faq',mainEntity:faq(lang).map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))};
    graph.push(restaurant,faqPage);page.mainEntity={'@id':restaurant['@id']};
  }
  return {'@context':'https://schema.org','@graph':graph};
}
