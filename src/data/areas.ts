// City / area guide data.
//
// One entry per city page at /areas/[slug]. To add a city, add an entry to
// `areas` — the page template, sitemap, and service-area links pick it up.
//
// Every fact here should be sourced (see `sources`) and reviewed by Luyao
// before publishing — unique, accurate local content is what lets these pages
// rank instead of being treated as thin "doorway" pages.

import type { StaticImageData } from 'next/image'
import noviImg from '@/img/areas/novi.jpg'
import troyImg from '@/img/areas/troy.jpg'
import northvilleImg from '@/img/areas/northville.jpg'
import cantonImg from '@/img/areas/canton.jpg'

export interface AreaStat {
  label: string
  value: string
  note?: string
}

export interface AreaSchool {
  name: string
  detail: string
  tag?: string
}

export interface AreaNeighborhood {
  name: string
  description: string
  bestFor: string
}

export interface AreaFaq {
  q: string
  a: string
}

export interface Area {
  slug: string
  name: string            // "Novi"
  nameZh: string          // "诺维"
  county: string
  seoTitle: string
  seoDescription: string
  tagline: string
  taglineZh: string
  hero: { src: StaticImageData; alt: string; credit: string; creditUrl: string; license: string; licenseUrl: string }
  market: {
    asOf: string
    source: string
    stats: AreaStat[]
    headline: string
    headlineSub: string
    summary: string
  }
  overview: string[]
  overviewZh: string
  schools: {
    intro: string
    introZh: string
    items: AreaSchool[]
    note: string
  }
  neighborhoods: { intro: string; items: AreaNeighborhood[] }
  facts: AreaStat[]
  faqs: AreaFaq[]
  nearby: string[]        // slugs or plain city names
  sources: { label: string; url?: string }[]   // url omitted = cite without linking
}

export const areas: Area[] = [
  {
    slug: 'novi',
    name: 'Novi',
    nameZh: '诺维',
    county: 'Oakland County',
    seoTitle: 'Novi, MI Real Estate — Homes, Schools & Market Guide',
    seoDescription:
      'Buying or selling in Novi, Michigan? Current Novi home prices, Novi Community Schools, neighborhoods and FAQs from Chinese-speaking realtor Luyao Jiang, EXP Realty. 诺维买房卖房指南。',
    tagline:
      'Top-rated schools, a central location on four freeways, and one of Michigan’s most international communities.',
    taglineZh: '密歇根顶尖学区 · 交通便利 · 华人及亚裔家庭聚集的国际化社区',
    hero: {
      src: noviImg,
      alt: 'Aerial view of Novi, Michigan neighborhoods surrounding Walled Lake',
      credit: 'Ken Lund',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Novi,_Michigan_(21676246506).jpg',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    },
    market: {
      asOf: '12 months ending Nov 2026',
      source: 'Realcomp MLS · City of Novi',
      stats: [
        { label: 'Median Sale Price',    value: '$482K', note: 'all homes, incl. condos' },
        { label: 'Single-Family Median', value: '$590K', note: 'houses only' },
        { label: 'Median Days to Offer', value: '11',    note: 'days to accepted contract' },
        { label: 'Months of Supply',     value: '2.4',   note: 'Nov 2026 · houses 1.8' },
      ],
      headline: 'Tight for Houses',
      headlineSub: 'Balanced for Condos',
      summary:
        'Single-family homes in Novi still sell fast — under two months of supply, and well-priced houses typically go under contract within days. Condos have more inventory (over three months of supply), which gives buyers more room to negotiate. Pricing strategy matters: homes that sit 30+ days tend to sell well below their original list price.',
    },
    overview: [
      'Novi is a city of about 66,000 residents (2020 Census) in western Oakland County, roughly 25 miles northwest of downtown Detroit. Direct access to I-96, I-696, I-275 and M-5 makes it one of the easiest commutes in Metro Detroit — whether you work in Detroit, Ann Arbor, Troy or at the airport.',
      'Daily life is convenient: Twelve Oaks Mall (180+ stores), Novi Town Center, Henry Ford Providence Novi Hospital, and the Vibe Credit Union Showplace (formerly Suburban Collection Showplace) are all within the city. Lakeshore Park on Walled Lake is one of the largest municipal parks in southeast Michigan, with beaches, trails and sports fields.',
      'Novi is also one of Michigan’s most international cities — roughly one in four residents is of Asian descent, with long-established Chinese, Indian and Japanese communities, a Japanese weekend school, and a Chinese weekend school based in Novi.',
    ],
    overviewZh:
      '诺维位于奥克兰县西部，人口约 6.6 万，距底特律市中心约 25 英里，紧邻 I-96、I-696、I-275 和 M-5 四条高速，通勤底特律、安娜堡、Troy 和机场都很方便。诺维学区在 Niche 2026 年排名中位列密歇根州第一，约四分之一居民为亚裔，华人、印度裔和日裔社区成熟，生活配套齐全，是华人家庭在大底特律地区最受欢迎的城市之一。',
    schools: {
      intro:
        'Schools are the #1 reason families choose Novi. Most of the city is served by Novi Community School District, ranked the #1 school district in Michigan by Niche for 2026.',
      introZh: '诺维学区（Novi Community School District）在 Niche 2026 年排名中位列密歇根州第一，Novi High School 位列全州公立高中第二。',
      items: [
        { name: 'Novi Community School District', tag: '#1 in Michigan · Niche 2026', detail: 'About 6,800 students, PreK–12. Serves most of the city of Novi and parts of Wixom.' },
        { name: 'Novi High School',               tag: '#2 public high school in MI', detail: 'Grades 9–12. Ranked #2 among Michigan public high schools by Niche for 2026; A+ overall grade.' },
        { name: 'Novi Middle & Novi Meadows',     tag: 'Grades 5–8',                  detail: 'All district students attend Novi Meadows (grades 5–6, rebuilt in 2023) and then Novi Middle School (7–8).' },
        { name: 'Five K–4 Elementary Schools',    tag: 'Grades K–4',                  detail: 'Deerfield, Novi Woods, Orchard Hills, Parkview and Village Oaks — assignment depends on your address.' },
        { name: 'Private & Weekend Schools',      tag: 'Options',                     detail: 'Detroit Catholic Central High School (boys) and Sundai Michigan International Academy are in Novi, plus the Michigan New Century Chinese School weekend program.' },
      ],
      note:
        'Important: a Novi address does not guarantee Novi schools. Parts of the city are served by Northville Public Schools or Walled Lake Consolidated Schools, and some Novi homes have a Northville (48167) mailing address. Always verify the school district for the specific property — Luyao checks this for every client.',
    },
    neighborhoods: {
      intro:
        'Novi offers everything from lakefront living to newer subdivisions and condos that are an affordable way into the school district. A few areas clients frequently ask about:',
      items: [
        { name: 'Island Lake of Novi',  bestFor: 'Families · Amenities',  description: 'Spacious homes in a polished master-planned community with walking paths, water views and community amenities.' },
        { name: 'Bellagio',             bestFor: 'Luxury · Larger lots',  description: 'Upscale homes on larger properties in a scenic setting — one of Novi’s higher-end enclaves.' },
        { name: 'Meadowbrook Glens',    bestFor: 'Established · Value',   description: 'An established neighborhood with mature trees and classic homes — strong value per square foot.' },
        { name: 'Chase Farms',          bestFor: 'Families · Walkable',   description: 'A traditional subdivision setting with sidewalks — easy for kids, strollers and evening walks.' },
        { name: 'Near Lakeshore Park',  bestFor: 'Lake lifestyle',        description: 'Homes around Walled Lake and Lakeshore Park, with trails, playgrounds, beaches and lake views close by.' },
        { name: 'Condos & Townhomes',   bestFor: 'First-time buyers',     description: 'About 40% of Novi sales are condos, with a 12-month median near $315K — the most affordable entry into Novi schools.' },
      ],
    },
    facts: [
      { label: 'Population',         value: '66,243',     note: '2020 Census' },
      { label: 'To Downtown Detroit', value: '~25 mi',     note: 'via I-96 / I-696' },
      { label: 'Freeways',           value: '4',          note: 'I-96 · I-696 · I-275 · M-5' },
      { label: 'Median $ / Sq Ft',   value: '$238',       note: '12 months, all homes' },
      { label: 'City Millage',       value: '11.38',      note: 'city levy, 2026' },
    ],
    faqs: [
      {
        q: 'Is Novi, MI a good place to buy a home?',
        a: 'For most families, yes. Novi combines the #1-ranked school district in Michigan (Niche 2026), a central location on four freeways, and strong resale demand — the median home went under contract in about 11 days over the past year. The trade-off is price: single-family homes have a median around $590K, so condos and townhomes are a popular way to get into the district for less.',
      },
      {
        q: 'Novi 学区怎么样？买了 Novi 的房子就一定能上 Novi 学区吗？',
        a: 'Novi Community School District 在 Niche 2026 年排名中是密歇根州第一，Novi High School 是全州第二的公立高中。但要注意：并不是所有 Novi 地址都属于 Novi 学区，部分区域属于 Northville 或 Walled Lake 学区，有些房子的邮寄地址还写着 Northville。每套房子我都会帮客户逐一核实学区归属。',
      },
      {
        q: 'How much are property taxes in Novi?',
        a: 'Michigan property taxes are based on Taxable Value, which resets to the State Equalized Value (about 50% of market value) the year after you buy — so your taxes will usually be higher than the seller’s. If the home is your primary residence, the Principal Residence Exemption removes up to 18 mills of school operating tax. The City of Novi’s own levy is 11.38 mills for 2026; your total rate also depends on your school district. Ask Luyao for a property-specific estimate before you make an offer.',
      },
      {
        q: 'What do homes cost in Novi right now?',
        a: 'Over the 12 months ending November 2026, the median sale price for all Novi homes was about $482K: roughly $590K for single-family houses and $315K for condos (Realcomp MLS). Prices vary widely by neighborhood, school district and age of the home.',
      },
      {
        q: 'Novi 华人多吗？有中文学校吗？',
        a: '多。Novi 约四分之一的居民是亚裔，是密歇根州亚裔比例最高的城市之一。Novi 本地有密歇根新世纪中文学校（Michigan New Century Chinese School）周末班，周边还有大底特律中文学校等选择，华人家庭生活非常方便。',
      },
      {
        q: 'Do you work with Chinese-speaking buyers and sellers in Novi?',
        a: 'Yes — Luyao works fluently in both English and Mandarin, and helps buyers relocating from China and across the U.S. as well as local families moving up or downsizing. 中英文双语服务，欢迎随时咨询。',
      },
    ],
    nearby: ['Northville', 'West Bloomfield', 'Farmington Hills', 'Troy', 'Ann Arbor'],
    sources: [
      { label: 'Realcomp MLS — City of Novi, 12 months ending Nov 2026' },
      { label: 'Niche 2026 Best School Districts in Michigan',        url: 'https://www.niche.com/k12/search/best-school-districts/s/michigan/' },
      { label: 'Novi Community School District',                       url: 'https://www.novi.k12.mi.us/' },
      { label: 'City of Novi — Assessing',                             url: 'https://cityofnovi.org/services/assessing/faqs/' },
      { label: 'U.S. Census Bureau QuickFacts — Novi city, MI',        url: 'https://www.census.gov/quickfacts/fact/table/novicitymichigan/' },
    ],
  },
  {
    slug: 'troy',
    name: 'Troy',
    nameZh: '特洛伊',
    county: 'Oakland County',
    seoTitle: 'Troy, MI Real Estate — Homes, Schools & Market Guide',
    seoDescription:
      'Buying or selling in Troy, Michigan? Current Troy home prices, Troy School District, neighborhoods and FAQs from Chinese-speaking realtor Luyao Jiang, EXP Realty. Troy 买房卖房指南。',
    tagline:
      'Oakland County’s largest city — top-3 Michigan schools, a major business hub, and a large, established Asian community.',
    taglineZh: '密歇根前三学区 · 商业中心 · 华人及亚裔社区成熟',
    hero: {
      src: troyImg,
      alt: 'Aerial view of the Big Beaver Road business corridor in Troy, Michigan at dusk',
      credit: 'Lrgjr72',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:888_W_Big_Beaver_Rd_(looking_southeast).jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    market: {
      asOf: '12 months ending Aug 2026',
      source: 'Realcomp MLS · City of Troy',
      stats: [
        { label: 'Median Sale Price',    value: '$450K', note: '12 months, all homes' },
        { label: 'Single-Family Median', value: '$570K', note: 'houses, Aug 2026' },
        { label: 'Median Days to Offer', value: '~11',   note: 'houses, 12 months' },
        { label: 'Months of Supply',     value: '2.7',   note: 'Aug 2026 · houses 2.2' },
      ],
      headline: 'Competitive for Houses',
      headlineSub: 'More Choice in Condos',
      summary:
        'Troy houses typically go under contract in under two weeks, and nearly half of August 2026 sales closed at or above the original asking price. Condos are a different market — over four months of supply means buyers have time and negotiating room. With 849 sales over the past year, Troy is one of the most active markets in Oakland County.',
    },
    overview: [
      'With 87,294 residents (2020 Census), Troy is the largest city in Oakland County and sits about 15 miles north of downtown Detroit along I-75. It is one of Metro Detroit’s main business centers: the Big Beaver Road corridor is home to the Top of Troy tower and headquarters or major offices for companies such as Kelly Services, Altair and Magna Powertrain — so many residents can live and work in the same city.',
      'Shopping and services are close at hand. Somerset Collection, with more than 180 stores, is a premier regional shopping destination, and Oakland Mall is on the city’s east side. For nature, the Lloyd A. Stage Nature Center offers wooded trails right inside the city.',
      'Troy is also one of Michigan’s most diverse cities: about 27% of residents are Asian (2020 Census), and Troy has long been one of the main centers of the Chinese and Korean communities in Metro Detroit. The Southern Michigan Chinese School has held classes in Troy since 1993.',
    ],
    overviewZh:
      'Troy 是奥克兰县人口最多的城市（约 8.7 万人），位于底特律市中心以北约 15 英里，沿 I-75 高速。这里是大底特律的商业中心之一，众多企业总部和办公室集中在 Big Beaver 大道，很多居民在本市就能上班。Troy 学区在 Niche 2026 年排名中位列密歇根州第三，约 27% 的居民为亚裔，是大底特律华人和韩裔最集中的城市之一，Somerset 高端商场、中文学校和各类生活配套一应俱全。',
    schools: {
      intro:
        'Most of Troy is served by Troy School District, ranked #3 in Michigan and #60 in the nation by Niche for 2026 — with two highly rated comprehensive high schools plus an IB academy.',
      introZh: 'Troy 学区（Troy School District）在 Niche 2026 年排名中位列密歇根州第三、全美第 60 名，Troy High School 是全州第三的公立高中。',
      items: [
        { name: 'Troy School District',         tag: '#3 in Michigan · Niche 2026', detail: 'About 12,300 students, PreK–12, across 12 elementary schools (K–5), 4 middle schools (6–8) and 4 high schools.' },
        { name: 'Troy High School',             tag: '#3 public high school in MI', detail: 'Grades 9–12. Ranked #3 among Michigan public high schools by Niche for 2026, with an A+ overall grade.' },
        { name: 'Athens High School',           tag: 'Niche grade A',               detail: 'Troy’s second comprehensive high school (grades 9–12), on the east side of the city.' },
        { name: 'International Academy East',   tag: 'IB program',                  detail: 'Troy School District’s International Baccalaureate high school — a rigorous, application-based option for motivated students.' },
        { name: 'Weekend Chinese School',       tag: '中文学校',                     detail: 'The Southern Michigan Chinese School (est. 1993) holds Friday-evening Mandarin classes at the Troy Continuing Education Center.' },
      ],
      note:
        'Important: not every Troy address is in Troy School District. Parts of north and northwest Troy are served by Avondale, the southwest by Birmingham, the southeast by Warren Consolidated, and small areas by Bloomfield Hills, Royal Oak and Lamphere. Always verify the school district for the specific property — Luyao checks this for every client.',
    },
    neighborhoods: {
      intro:
        'Troy has a wide range of housing — from established family subdivisions to condos near the Big Beaver business corridor. A few areas clients frequently ask about:',
      items: [
        { name: 'Coolidge & Wattles Area',       bestFor: 'Families · Central',     description: 'Established subdivisions in west-central Troy with manageable yards — a popular choice for families.' },
        { name: 'Town Acres / Wendover Woods',   bestFor: 'Upscale · Families',     description: 'Ranked among the best neighborhoods for families in Michigan by NeighborhoodScout, with a median home value around $590K.' },
        { name: 'Cypress Gardens / Northgate',   bestFor: 'Families',               description: 'Rated more family-friendly than about 95% of Michigan neighborhoods by NeighborhoodScout.' },
        { name: 'Glen-Moor Estates',             bestFor: 'Families · Established', description: 'NeighborhoodScout rates this area a very good choice for families with school-age children.' },
        { name: 'Big Beaver Corridor',           bestFor: 'Convenience · Commuters', description: 'Troy’s business and shopping spine near Somerset Collection — newer apartments, condos and townhomes close to offices and dining.' },
        { name: 'Condos & Townhomes',            bestFor: 'First-time buyers',      description: 'About 22% of Troy sales are condos; the August 2026 condo median was about $292K — the most affordable way into Troy.' },
      ],
    },
    facts: [
      { label: 'Population',          value: '87,294',  note: '2020 Census · largest in Oakland Co.' },
      { label: 'To Downtown Detroit', value: '~15 mi',  note: 'via I-75' },
      { label: 'Sales / Year',        value: '849',     note: '12 months to Aug 2026' },
      { label: 'Median $ / Sq Ft',    value: '$238',    note: '12 months, all homes' },
      { label: 'Total Millage',       value: '36.19',   note: 'homestead (PRE), 2026' },
    ],
    faqs: [
      {
        q: 'Is Troy, MI a good place to buy a home?',
        a: 'For many families, yes. Troy combines a top-3 school district in Michigan (Niche 2026), a short drive to downtown Detroit on I-75, major employers inside the city, and one of the most active housing markets in Oakland County. Single-family homes are competitive — houses typically go under contract in under two weeks — while condos offer more room to negotiate.',
      },
      {
        q: 'Troy 学区怎么样？买了 Troy 的房子就一定能上 Troy 学区吗？',
        a: 'Troy School District 在 Niche 2026 年排名中是密歇根州第三，Troy High School 是全州第三的公立高中，学区还有 IB 国际文凭高中 International Academy East。但要注意：Troy 北部和西北部有部分区域属于 Avondale 学区，西南部属于 Birmingham 学区，东南部属于 Warren Consolidated 学区。每套房子我都会帮客户逐一核实学区归属。',
      },
      {
        q: 'How much are property taxes in Troy?',
        a: 'The City of Troy publishes a combined 2026 rate of about 36.19 mills for a primary residence (with the Principal Residence Exemption) and about 51.94 mills for non-homestead property such as rentals. Taxes are charged on Taxable Value, which resets to the State Equalized Value (about 50% of market value) the year after you buy — so your bill will usually be higher than the seller’s. The exact total depends on the school district. Ask Luyao for a property-specific estimate before you make an offer.',
      },
      {
        q: 'What do homes cost in Troy right now?',
        a: 'Over the 12 months ending August 2026, the median sale price for all Troy homes was about $450K (Realcomp MLS). In August 2026 the median was about $570K for single-family houses and $292K for condos. Prices vary widely by neighborhood, school district and home size.',
      },
      {
        q: 'Troy 华人多吗？生活方便吗？',
        a: '多。根据 2020 年人口普查，Troy 约 27% 的居民是亚裔，是大底特律华人和韩裔最集中的城市之一。本地有南密歇根中文学校（Southern Michigan Chinese School，1993 年成立）周五晚间中文课，购物有 Somerset Collection 和 Oakland Mall，生活非常便利。',
      },
      {
        q: 'Do you work with Chinese-speaking buyers and sellers in Troy?',
        a: 'Yes — Luyao works fluently in both English and Mandarin, and helps buyers relocating from China and across the U.S. as well as local families moving up or downsizing. 中英文双语服务，欢迎随时咨询。',
      },
    ],
    nearby: ['Birmingham', 'Bloomfield Hills', 'Rochester Hills', 'Royal Oak', 'Sterling Heights', 'Novi'],
    sources: [
      { label: 'Realcomp MLS — City of Troy, 12 months ending Aug 2026' },
      { label: 'Niche 2026 Best School Districts in Michigan', url: 'https://www.niche.com/k12/search/best-school-districts/s/michigan/' },
      { label: 'Troy School District',                         url: 'https://www.troy.k12.mi.us/' },
      { label: 'City of Troy — Millage Rates',                 url: 'https://apps.troymi.gov/MillageRates' },
      { label: 'U.S. Census Bureau QuickFacts — Troy city, MI', url: 'https://www.census.gov/quickfacts/fact/table/troycitymichigan/' },
    ],
  },
  {
    slug: 'northville',
    name: 'Northville',
    nameZh: '诺斯维尔',
    county: 'Wayne & Oakland Counties',
    seoTitle: 'Northville, MI Real Estate — Homes, Schools & Market Guide',
    seoDescription:
      'Buying or selling in Northville or Northville Township, Michigan? Current home prices, Northville Public Schools, neighborhoods and FAQs from Chinese-speaking realtor Luyao Jiang, EXP Realty. Northville 买房卖房指南。',
    tagline:
      'A historic, walkable downtown, Michigan’s #2 school district, and some of the most sought-after subdivisions in Metro Detroit.',
    taglineZh: '密歇根第二学区 · 百年历史小镇 · 高端社区集中',
    hero: {
      src: northvilleImg,
      alt: 'Fountain and historic storefronts in Town Square, downtown Northville, Michigan',
      credit: 'Detroit Lions Super Bowl Champs (Wikimedia user)',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Downtown_Northville_4th_of_July.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    market: {
      asOf: '12 months ending Nov 2026',
      source: 'Realcomp MLS · City & Township of Northville',
      stats: [
        { label: 'Median Sale Price', value: '$585K', note: '12 months, all homes' },
        { label: 'Median $ / Sq Ft',  value: '$261',  note: '12 months, all homes' },
        { label: 'Homes Sold',        value: '537',   note: '12 months' },
        { label: 'Months of Supply',  value: '2.6',   note: 'Nov 2026 · houses 1.9' },
      ],
      headline: 'Premium & Tight',
      headlineSub: 'Under 2 Months for Houses',
      summary:
        'Northville is one of the highest-priced markets in western Metro Detroit, and single-family homes remain scarce — under two months of supply. Condos make up nearly half of recent sales and have more inventory, giving buyers more room to negotiate. Because only 30–60 homes close in a typical month, monthly medians swing a lot; look at the 12-month numbers and at comparable sales in the specific neighborhood.',
    },
    overview: [
      '“Northville” covers two places: the small City of Northville (6,119 residents, 2020 Census), which straddles the Wayne–Oakland county line at Eight Mile Road, and the much larger Northville Township (31,758 residents) in Wayne County. Both share the Northville name, ZIP codes and — for most homes — Northville Public Schools. The area is about 27 miles northwest of downtown Detroit and roughly 20 miles from Ann Arbor, with I-275/I-96 running along the township’s east side.',
      'The heart of the community is downtown Northville: Victorian and Queen Anne homes, the 1925 Penniman-Allen Theater, Mill Race Village (a collection of preserved 19th-century buildings), a Thursday farmers market, summer Friday-night concerts and the Holiday Lighted Parade. The former Northville Downs racetrack is being redeveloped into homes, condos, shops and parks — the 10-acre Downs River Park, with trails along the newly uncovered Rouge River, opened in June 2026.',
      'Northville Township is mostly newer single-family subdivisions built from the 1990s through the 2010s, plus Maybury State Park’s trails and horse stables. The township’s Asian population has grown quickly — from about 4% in 2000 to 18% in 2020 — and many families choose the area for its schools and quiet, upscale neighborhoods.',
    ],
    overviewZh:
      'Northville 包括两个部分：人口约 6 千的 Northville 市（City），横跨 Wayne 和 Oakland 两县；以及人口约 3.2 万的 Northville 镇区（Township）。大部分房子都属于 Northville 学区，Niche 2026 年排名密歇根州第二。市中心是保存完好的百年历史小镇，有剧院、农夫市场和夏季音乐会；镇区以 1990 至 2010 年代建成的新社区为主，环境安静高档。亚裔居民比例从 2000 年的约 4% 增长到 2020 年的 18%，越来越多华人家庭选择这里。',
    schools: {
      intro:
        'Most of Northville is served by Northville Public Schools, ranked the #2 school district in Michigan by Niche for 2026, with an A+ overall grade. The district also serves parts of Novi, Lyon Township and Salem Township.',
      introZh: 'Northville 学区（Northville Public Schools）在 Niche 2026 年排名中位列密歇根州第二，总评 A+，部分 Novi 地区也属于这个学区。',
      items: [
        { name: 'Northville Public Schools', tag: '#2 in Michigan · Niche 2026', detail: 'About 7,000 students. Serves the City of Northville, most of Northville Township, and parts of Novi, Lyon and Salem townships.' },
        { name: 'Northville High School',    tag: 'Grades 9–12',                 detail: 'The district’s single comprehensive high school, so every Northville Public Schools student attends the same high school.' },
        { name: 'Hillside & Meads Mill',     tag: 'Grades 6–8',                  detail: 'Two middle schools; assignment depends on your address.' },
        { name: 'Six K–5 Elementary Schools', tag: 'Grades K–5',                 detail: 'Amerman, Moraine, Ridge Wood, Silver Springs, Thornton Creek (located in Novi) and Winchester.' },
      ],
      note:
        'Important: school district lines here do not follow city lines. Some Northville-mailing addresses (48167/48168) are actually in Novi, and some Novi homes attend Northville schools — and a few edge areas belong to other districts. Always verify the school district for the specific property — Luyao checks this for every client.',
    },
    neighborhoods: {
      intro:
        'From Victorian homes a short walk from Main Street to golf-course estates and lakeside condos, Northville offers very different lifestyles within a few miles. A few areas clients frequently ask about:',
      items: [
        { name: 'Downtown & Historic Village', bestFor: 'Walkable · Character',  description: 'Victorian and Queen Anne homes on tree-lined streets within walking distance of shops, restaurants, concerts and Mill Race Village.' },
        { name: 'The Downs',                   bestFor: 'New construction',      description: 'New Toll Brothers homes and condos on the former Northville Downs site, next to the new Downs River Park and a short walk to downtown. Later phases continue through about 2028.' },
        { name: 'Northville Hills Golf Club',  bestFor: 'Luxury · Golf',         description: 'About 477 homes built 2000–2008 around an 18-hole Arnold Palmer–designed course, between Five and Six Mile Roads east of Sheldon Road. Many homes are roughly 3,000–4,900 sq ft.' },
        { name: 'Highland Lakes',              bestFor: 'Lakes · Value',         description: 'A 332-home community between Seven and Eight Mile Roads and Meadowbrook and Novi Roads, served by Northville Public Schools.' },
        { name: 'Township Subdivisions',       bestFor: 'Families · Newer homes', description: 'Most of Northville Township is single-family subdivisions built from the 1990s to the 2010s, with larger lots and quiet streets.' },
        { name: 'Condos & Townhomes',          bestFor: 'Entry into Northville', description: 'Condos are nearly half of recent sales; the November 2026 condo median was about $394K — the most affordable way into Northville schools.' },
      ],
    },
    facts: [
      { label: 'Population',          value: '37,877', note: 'city 6,119 + township 31,758 (2020)' },
      { label: 'To Downtown Detroit', value: '~27 mi', note: 'via I-96 / I-275' },
      { label: 'To Ann Arbor',        value: '~20 mi', note: 'via M-14' },
      { label: 'Asian Residents',     value: '18%',    note: 'Northville Twp, 2020 Census' },
      { label: 'Settled',             value: '1825',   note: 'historic downtown' },
    ],
    faqs: [
      {
        q: 'What is the difference between the City of Northville and Northville Township?',
        a: 'They are separate municipalities with their own governments and tax rates. The City of Northville is the small historic downtown area (about 6,000 residents) that sits in both Wayne and Oakland counties. Northville Township (about 32,000 residents) surrounds much of it and is entirely in Wayne County. Both use Northville mailing addresses and most homes in both attend Northville Public Schools — but property taxes, services and even the county can differ, so check which one a home is in.',
      },
      {
        q: 'Northville 学区怎么样？Northville 和 Novi 学区哪个好？',
        a: 'Northville Public Schools 在 Niche 2026 年排名中是密歇根州第二，Novi 学区是第一，两个都是全州顶尖学区，差别很小。选择时更要看具体房子、社区和通勤。要注意两个城市的学区边界是交错的：部分 Novi 的房子上 Northville 学区，部分 Northville 邮寄地址的房子其实在 Novi。每套房子我都会帮客户逐一核实。',
      },
      {
        q: 'How much are property taxes in Northville?',
        a: 'It depends on whether the home is in the City or the Township, and on which county it sits in — the City spans both Wayne and Oakland counties. Michigan taxes are charged on Taxable Value, which resets to the State Equalized Value (about 50% of market value) the year after you buy, so your bill will usually be higher than the seller’s; the Principal Residence Exemption removes up to 18 mills of school operating tax for your primary home. Ask Luyao for a property-specific estimate before you make an offer.',
      },
      {
        q: 'What do homes cost in Northville right now?',
        a: 'Over the 12 months ending November 2026, the median sale price across the City and Township of Northville was about $585K (Realcomp MLS), or about $261 per square foot. In November 2026 alone, the median was about $863K for single-family houses and $394K for condos. Because relatively few homes sell each month, single-month numbers can swing widely.',
      },
      {
        q: 'What is happening at the old Northville Downs racetrack?',
        a: 'The 49-acre former harness-racing track next to downtown is being redeveloped into homes, condos, retail and parks. The 10-acre Downs River Park — with pedestrian bridges and trails along a newly uncovered stretch of the Rouge River — opened in June 2026, a Central Park is expected in 2027, and housing is being built in phases.',
      },
      {
        q: 'Do you work with Chinese-speaking buyers and sellers in Northville?',
        a: 'Yes — Luyao works fluently in both English and Mandarin, and helps buyers relocating from China and across the U.S. as well as local families moving up or downsizing. 中英文双语服务，欢迎随时咨询。',
      },
    ],
    nearby: ['Novi', 'Plymouth', 'Canton', 'Livonia', 'Ann Arbor', 'Troy'],
    sources: [
      { label: 'Realcomp MLS — City & Township of Northville, 12 months ending Nov 2026' },
      { label: 'Niche 2026 Best School Districts in Michigan', url: 'https://www.niche.com/k12/search/best-school-districts/s/michigan/' },
      { label: 'Northville Public Schools',                    url: 'https://www.northvilleschools.org/' },
      { label: 'City of Northville',                           url: 'https://www.ci.northville.mi.us/' },
      { label: 'Northville Township',                          url: 'https://www.twp.northville.mi.us/' },
      { label: 'U.S. Census Bureau (2020)',                    url: 'https://data.census.gov/' },
    ],
  },
  {
    slug: 'canton',
    name: 'Canton',
    nameZh: '坎顿',
    county: 'Wayne County',
    seoTitle: 'Canton, MI Real Estate — Homes, Schools & Market Guide',
    seoDescription:
      'Buying or selling in Canton Township, Michigan? Current Canton home prices, Plymouth-Canton schools, neighborhoods and FAQs from Chinese-speaking realtor Luyao Jiang, EXP Realty. Canton 买房卖房指南。',
    tagline:
      'More home for your money in western Wayne County — strong schools, easy I-275 access, and one of Metro Detroit’s most diverse communities.',
    taglineZh: '性价比高 · 学区优秀 · 交通便利 · 亚裔及华人社区成熟',
    hero: {
      src: cantonImg,
      alt: 'The Village Theater and mixed-use buildings in Cherry Hill Village, Canton Township, Michigan',
      credit: 'Dwight Burdette',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Village_Theater_Canton_Twp._Michigan.JPG',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    },
    market: {
      asOf: '12 months ending Nov 2026',
      source: 'Realcomp MLS · Canton Township',
      stats: [
        { label: 'Median Sale Price', value: '$408K', note: '12 months, all homes' },
        { label: 'Homes Sold',        value: '971',   note: '12 months' },
        { label: 'Median Days on Market', value: '13', note: '12 months' },
        { label: 'Months of Supply',  value: '2.3',   note: 'Nov 2026 · houses 2.0' },
      ],
      headline: 'Fast-Moving',
      headlineSub: 'Nearly 1,000 Sales a Year',
      summary:
        'With nearly 1,000 sales a year, Canton is one of the busiest housing markets in western Metro Detroit — and homes move quickly, with a 13-day median time on market. Prices are well below nearby Novi and Northville, which makes Canton a favorite for first-time buyers and growing families. Sellers still need to price carefully: about two-thirds of November 2026 sales closed below the original asking price.',
    },
    overview: [
      'Canton Charter Township is home to 98,659 residents (2020 Census), making it one of the largest communities in Michigan. It sits about 23 miles west of downtown Detroit and 15 miles east of Ann Arbor, with I-275 exits at Ford Road and Michigan Avenue and a short drive to Detroit Metro Airport (DTW) — convenient for commuters heading in almost any direction.',
      'Daily life centers on Ford Road, with IKEA and a long stretch of shopping and restaurants, while Heritage Park and the Summit on the Park community center anchor recreation. On the west side, Cherry Hill Village offers a small walkable town center with the Village Theater and homes within walking distance.',
      'Canton has become one of the most diverse communities in Metro Detroit — roughly one in five residents is Asian (2020 Census), with large Indian and Chinese communities. The Canton Plymouth Chinese Learning Center (凯通中文学校) has offered Chinese classes in Canton since 1996.',
    ],
    overviewZh:
      'Canton 镇区人口约 9.9 万，位于底特律市中心以西约 23 英里、安娜堡以东约 15 英里，紧邻 I-275 高速，去底特律机场也很近。Ford Road 沿线有 IKEA 和大量商店餐馆，Heritage Park 和社区中心是休闲去处。Canton 房价明显低于相邻的 Novi 和 Northville，性价比高，北部大部分区域属于 Plymouth-Canton 学区。约五分之一居民是亚裔，印度裔和华人社区成熟，本地有凯通中文学校（1996 年成立），很受首次购房家庭欢迎。',
    schools: {
      intro:
        'Most of Canton — roughly the northern two-thirds of the township — is served by Plymouth-Canton Community Schools, whose three high schools share a single campus with an unusually wide range of courses.',
      introZh: 'Canton 北部约三分之二区域属于 Plymouth-Canton 学区，三所高中共用一个校园，课程选择非常丰富；学区内的 Gallimore 小学被 U.S. News 评为 2026 年密歇根州最佳公立小学。',
      items: [
        { name: 'Plymouth-Canton Community Schools', tag: 'Top 5% in MI test scores', detail: 'Serves most of Canton plus Plymouth and parts of Northville, Salem and Superior townships. Students outperform state averages — for example, about 57% math proficiency vs. 35% statewide.' },
        { name: 'Plymouth-Canton Educational Park',  tag: '3 high schools · 1 campus', detail: 'Canton, Plymouth and Salem high schools share one campus in Canton, giving students access to a very broad selection of classes and programs.' },
        { name: 'Canton & Plymouth High Schools',    tag: 'Niche 2026 · top 50 in MI', detail: 'Both ranked among Michigan’s top 50 public high schools by Niche for 2026.' },
        { name: 'Gallimore Elementary',              tag: '#1 in MI · U.S. News 2026', detail: 'Named the best public elementary school in Michigan in U.S. News & World Report’s 2026 rankings.' },
        { name: 'Weekend Chinese School',            tag: '中文学校',                   detail: 'The Canton Plymouth Chinese Learning Center (凯通中文学校), founded in 1996, offers weekend Chinese language and culture classes.' },
      ],
      note:
        'Important: Canton is split among three school districts. The northern two-thirds is Plymouth-Canton, but the southeast is Wayne-Westland Community Schools and the southwest is Van Buren Public Schools. Home prices often differ across these lines — always verify the school district for the specific property. Luyao checks this for every client.',
    },
    neighborhoods: {
      intro:
        'Canton grew mostly from the 1980s onward, so much of its housing is newer subdivisions with larger homes than you will find in older inner-ring suburbs. A few areas clients frequently ask about:',
      items: [
        { name: 'Sunflower Village',          bestFor: 'Families · Larger homes', description: 'Rated more family-oriented than over 99% of Michigan neighborhoods by NeighborhoodScout, with typical homes around 2,800 sq ft.' },
        { name: 'Glengarry',                  bestFor: 'Families · Parks',        description: 'A tree-lined area popular with families, with well-kept parks and easy access to Canton’s main shopping and amenities.' },
        { name: 'Canton West',                bestFor: 'Upscale · Executive',     description: 'The township’s upscale west side, where NeighborhoodScout reports a median home value above $700K.' },
        { name: 'Cherry Hill Village',        bestFor: 'Walkable · Village feel', description: 'A planned village-style neighborhood around the Village Theater on Cherry Hill and Ridge Roads, with shops and homes within walking distance.' },
        { name: 'Ford Road Corridor',         bestFor: 'Convenience · Commuters', description: 'Close to I-275, IKEA, groceries and restaurants — a practical choice for commuters and anyone who wants errands nearby.' },
        { name: 'Condos & Townhomes',         bestFor: 'First-time buyers',       description: 'The 12-month condo median in Canton was about $315K — one of the most affordable ways into Plymouth-Canton schools.' },
      ],
    },
    facts: [
      { label: 'Population',          value: '98,659', note: '2020 Census' },
      { label: 'To Downtown Detroit', value: '~23 mi', note: 'via I-275 / I-96' },
      { label: 'To Ann Arbor',        value: '~15 mi', note: 'west on M-14 / US-12' },
      { label: 'Median $ / Sq Ft',    value: '$219',   note: '12 months, all homes' },
      { label: 'Asian Residents',     value: '~19%',   note: '2020 Census' },
    ],
    faqs: [
      {
        q: 'Is Canton, MI a good place to buy a home?',
        a: 'For many buyers, yes — especially families and first-time buyers. Canton offers newer homes, well-regarded Plymouth-Canton schools for most of the township, easy I-275 access, and prices well below nearby Novi and Northville. Over the 12 months ending November 2026 the median sale price was about $408K, versus roughly $480K–$590K in those neighboring markets.',
      },
      {
        q: 'Canton 学区怎么样？所有 Canton 的房子都是 Plymouth-Canton 学区吗？',
        a: '不是。Canton 北部约三分之二属于 Plymouth-Canton 学区，东南部属于 Wayne-Westland 学区，西南部属于 Van Buren 学区，学区不同房价也常常有差别。Plymouth-Canton 学区的三所高中共用一个校园，课程选择很多，Gallimore 小学被 U.S. News 评为 2026 年密歇根州最佳公立小学。每套房子我都会帮客户逐一核实学区归属。',
      },
      {
        q: 'How much are property taxes in Canton?',
        a: 'For a primary residence in the Plymouth-Canton school district, Canton’s combined 2026 rate is roughly 39.5 mills (summer plus estimated winter), and higher for non-homestead property such as rentals. The total depends on your school district. Michigan taxes are charged on Taxable Value, which resets to the State Equalized Value (about 50% of market value) the year after you buy, so your bill will usually be higher than the seller’s. Ask Luyao for a property-specific estimate before you make an offer.',
      },
      {
        q: 'What do homes cost in Canton right now?',
        a: 'Over the 12 months ending November 2026, the median sale price for all Canton homes was about $408K, with condos around $315K (Realcomp MLS). In November 2026, single-family houses had a median of about $490K. Prices vary by school district, neighborhood and home size.',
      },
      {
        q: 'Canton 华人多吗？有中文学校吗？',
        a: '有不少。Canton 约五分之一居民是亚裔，以印度裔和华人为主，是大底特律华人聚集的地区之一。本地有凯通中文学校（Canton Plymouth Chinese Learning Center），1996 年成立，提供周末中文和文化课程。',
      },
      {
        q: 'Do you work with Chinese-speaking buyers and sellers in Canton?',
        a: 'Yes — Luyao works fluently in both English and Mandarin, and helps buyers relocating from China and across the U.S. as well as local families moving up or downsizing. 中英文双语服务，欢迎随时咨询。',
      },
    ],
    nearby: ['Plymouth', 'Northville', 'Novi', 'Livonia', 'Ann Arbor', 'Ypsilanti'],
    sources: [
      { label: 'Realcomp MLS — Canton Township, 12 months ending Nov 2026' },
      { label: 'Plymouth-Canton Community Schools', url: 'https://www.pccsk12.com/' },
      { label: 'Canton Township',                    url: 'https://www.canton-mi.org/' },
      { label: 'U.S. Census Bureau QuickFacts — Canton charter township, MI', url: 'https://www.census.gov/quickfacts/' },
      { label: 'Niche 2026 / U.S. News 2026 school rankings' },
    ],
  },
]

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug)
}

// City name → slug, for linking service-area city names to their guide pages
export function areaHref(cityName: string) {
  const area = areas.find((a) => a.name.toLowerCase() === cityName.toLowerCase())
  return area ? `/areas/${area.slug}` : null
}

// Service-area coverage, shared by the homepage, /areas hub and footer
export const serviceAreas = [
  {
    county: 'Oakland County',
    highlight: 'Premier Communities',
    cities: ['Birmingham', 'Bloomfield Hills', 'Troy', 'Novi', 'West Bloomfield', 'Royal Oak', 'Northville', 'Clarkston'],
  },
  {
    county: 'Wayne County',
    highlight: 'Urban & Established',
    cities: ['Grosse Pointe', 'Detroit', 'Livonia', 'Canton', 'Plymouth', 'Dearborn'],
  },
  {
    county: 'Macomb County',
    highlight: 'Growing Communities',
    cities: ['Sterling Heights', 'Shelby Township', 'Clinton Township', 'St. Clair Shores'],
  },
  {
    county: 'Washtenaw County',
    highlight: 'University Town & Beyond',
    cities: ['Ann Arbor', 'Saline', 'Ypsilanti'],
  },
]
