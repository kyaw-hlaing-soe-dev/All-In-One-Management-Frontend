import type {
  AnalysisRequest,
  ContentTrend,
  AnalysisReport,
  ResearchVideo,
  CustomerInsight,
  MarketingRecommendation,
} from '../types/analysis.types'
import { splitLines } from '../schemas/analysis.schema'
import { averageRate } from '../utils/engagement'
import { copy, topics, type Topic } from './topics'

const creators = {
  fashion: ['@thazin.wear', '@yati.styles'],
  beauty: ['@moe.glow', '@hnin.care'],
  food: ['@may.kitchen', '@shwe.bites'],
  electronics: ['@ko.mobile', '@zin.tech'],
  home: ['@mya.home', '@nan.living'],
  other: ['@thiri.store', '@su.market'],
}
const counts = [
  [18400, 1260, 82, 130],
  [9200, 572, 49, 60],
  [11600, 670, 106, 38],
  [5120, 302, 60, 20],
  [14800, 641, 72, 57],
  [6100, 248, 41, 23],
  [8540, 331, 36, 48],
  [3400, 97, 22, 13],
]
function userVideo(url: string, i: number): ResearchVideo {
  return {
    id: 'U' + String(i + 1).padStart(3, '0'),
    source: 'user',
    url,
    title: copy('Your TikTok link', 'သင်ထည့်ထားတဲ့ TikTok လင့်ခ်'),
    creator: '—',
    publishedAt: null,
    metrics: {
      views: null,
      likes: null,
      comments: null,
      shares: null,
      engagement: null,
      collectedAt: null,
    },
    format: copy('Unknown', 'မသိရသေးပါ'),
    hook: null,
    presentation: null,
    technique: null,
    cta: null,
    tags: '',
    observations: [],
    interpretation: null,
    relevance: copy(
      'Provided by you. No content or metrics were retrieved.',
      'သင်ကိုယ်တိုင် ထည့်ထားပါတယ်။ ဗီဒီယိုနဲ့ ကိန်းဂဏန်းတွေကို ရယူထားခြင်း မရှိပါ။',
    ),
    adaptation: null,
  }
}

function sampleVideos(
  { category, products, period }: AnalysisRequest,
  createdAt: string,
): ResearchVideo[] {
  const sample = topics[category]
  const shops = creators[category]
  return sample.flatMap((topic, index) =>
    topic.titles.map((title, j) => {
      const n = index * 2 + j
      const [views, likes, comments, shares] = counts[n]
      const day = 1 + Math.floor((n * (Number(period) - 2)) / (sample.length * 2 - 1))
      return {
        id: 'V' + String(n + 1).padStart(3, '0'),
        source: 'demo',
        url: null,
        title,
        creator: shops[index % 2],
        publishedAt: new Date(Date.parse(createdAt) - day * 86400000).toISOString(),
        metrics: {
          views,
          likes,
          comments,
          shares,
          engagement: Math.round(((likes + comments + shares) * 1000) / views) / 10,
          collectedAt: createdAt,
        },
        format: topic.format,
        hook: title,
        presentation: topic.presentation,
        technique: topic.format,
        cta: topic.cta,
        tags: '#Myanmar #' + category,
        observations: [topic.question, j ? 'ဘယ်လိုမှာရမလဲ' : 'COD ရလားရှင့်'],
        interpretation: topic.why,
        relevance: copy(
          'For ' + products + ', try answering this question first.',
          '“' + products + '” အတွက် ဒီမေးခွန်းကို အရင်ဖြေကြည့်ပါ။',
        ),
        adaptation: topic.idea,
      }
    }),
  )
}

function customerQuestions(sample: Topic[], trends: ContentTrend[], videos: ResearchVideo[]) {
  const customers: CustomerInsight[] = trends.map((trend, i) => ({
    discovery: trend.discovery,
    why: trend.why,
    action: trend.action,
    evidence: trend.evidence,
    comments: [24, 31, 15, 9][i],
    examples: [sample[i].question],
  }))
  for (const [j, example] of ['COD ရလားရှင့်', 'ဘယ်လိုမှာရမလဲ'].entries()) {
    const matches = videos.filter((v) => v.observations.includes(example))
    customers.push({
      examples: [example],
      comments: matches.length,
      evidence: matches.map((v) => v.id),
      discovery: j
        ? copy('People ask how to order.', 'မှာယူနည်း မေးထားကြပါတယ်။')
        : copy('Buyers ask about COD.', 'အိမ်အရောက် ငွေချေလို့ရမရ မေးကြပါတယ်။'),
      why: j
        ? copy('An unclear next step may stop an enquiry.', 'နောက်တစ်ဆင့် မသိရင် ဆက်မမေးတော့တာ ဖြစ်နိုင်ပါတယ်။')
        : copy('Some shoppers prefer to pay on receipt.', 'လက်ထဲပစ္စည်းရမှ ငွေချေချင်သူတွေ ရှိပါတယ်။'),
      action: j
        ? copy(
            'Show one order example using your Facebook, Viber or Telegram inbox. Hide private details.',
            'ကိုယ်သုံးတဲ့ Facebook၊ Viber ဒါမှမဟုတ် Telegram ကနေ မှာပုံကို ကိုယ်ရေးအချက်အလက် ဖုံးပြီး ပြပါ။',
          )
        : copy(
            'List accepted payments and any COD area limits.',
            'လက်ခံတဲ့ ငွေချေနည်းနဲ့ အိမ်အရောက်ငွေချေနိုင်တဲ့ နေရာကို ရေးပါ။',
          ),
    })
  }
  return customers
}

export function makeReport(
  businessId: string,
  id: string,
  request: AnalysisRequest,
  createdAt: string,
): AnalysisReport {
  const { category, products, objective } = request
  const sample = topics[category]
  const shops = creators[category]
  const videos = sampleVideos(request, createdAt)
  const trends = sample.map((topic, i) => {
    const pair = videos.slice(2 * i, 2 * i + 2)
    return {
      format: topic.format,
      engagement: averageRate(pair),
      discovery: topic.discovery,
      why: topic.why,
      action: topic.idea,
      evidence: pair.map((v) => v.id),
    }
  })
  const customers = customerQuestions(sample, trends, videos)
  const competitors = shops.map((name, i) => {
    const clips = videos.filter((v) => v.creator === name)
    return {
      name,
      profile: null,
      formats: sample.filter((_, k) => k % 2 === i).map((t) => t.format),
      engagement: averageRate(clips),
      discovery: sample[i].presentation,
      response: sample[i].discovery,
      why: sample[i].why,
      action: sample[i].idea,
      evidence: clips.map((v) => v.id),
    }
  })
  const order = {
    all: [0, 1, 2],
    content: [0, 2, 1],
    customers: [1, 0, 2],
    competitors: [1, 2, 0],
  }[objective]
  const recommendations: MarketingRecommendation[] = order.map((i, rank) => ({
    discovery: trends[i].discovery,
    why: trends[i].why,
    evidence: trends[i].evidence,
    action: sample[i].action,
    idea: sample[i].idea,
    priority: rank + 1,
    effort: i === 0 ? 'medium' : 'easy',
    basis: 'interpretation',
  }))
  const partial = Boolean(
    request.urls.trim() || request.profiles.trim() || request.notes || request.keywords,
  )
  return {
    id,
    businessId,
    title: products,
    request,
    source: 'demo',
    createdAt,
    videos,
    trends,
    customers,
    competitors,
    recommendations,
    references: splitLines(request.urls).map(userVideo),
    summary: copy(
      'In this sample for ' + products + ', ' + recommendations[0].discovery.en.toLowerCase(),
      '“' + products + '” အတွက် နမူနာတွေမှာ ' + recommendations[0].discovery.my,
    ),
    limitations: {
      partial,
      description: copy(
        'Fictional category examples only. Comments show interest and cannot confirm sales. Check stock before posting.',
        'ဒီလုပ်ငန်းအမျိုးအစားအတွက် ဖန်တီးထားတဲ့ နမူနာတွေပါ။ မှတ်ချက်တွေက စိတ်ဝင်စားမှုကိုသာ ပြပါတယ်။ မတင်ခင် လက်ကျန်စစ်ပါ။',
      ),
    },
  }
}

export function sampleReport(businessId: string) {
  return makeReport(
    businessId,
    'fashion-sample',
    {
      category: 'fashion',
      products: 'Oversized T-shirts',
      objective: 'all',
      period: '30',
      urls: '',
      profiles: '',
      keywords: '',
      notes: '',
    },
    new Date().toISOString(),
  )
}
