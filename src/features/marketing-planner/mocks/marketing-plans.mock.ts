import type {
  ContentPlatform,
  LocalizedCopy,
  MarketingContent,
  MarketingGoal,
  MarketingPlan,
  MarketingPlanRequest,
  MarketingPlatform,
} from '../types/marketing-planner.types'
import { marketingProducts } from './marketing-products.mock'

const plusDays = (days: number, hour = 10) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  date.setHours(hour, 0, 0, 0)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}T${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

const copy = (en: string, my: string): LocalizedCopy => ({ en, my })

const goalNames: Record<MarketingGoal, LocalizedCopy> = {
  'increase-sales': copy('Increase sales', 'အရောင်းမြှင့်တင်ရန်'),
  'promote-new-product': copy('Promote a new product', 'ကုန်ပစ္စည်းအသစ် မိတ်ဆက်ရန်'),
  'clear-old-stock': copy('Clear old stock', 'လက်ကျန်ပစ္စည်းများ ရှင်းလင်းရန်'),
  'increase-brand-awareness': copy('Increase brand awareness', 'အမှတ်တံဆိပ်ကို လူသိများစေရန်'),
}

function makeContent(
  id: string,
  platform: ContentPlatform,
  offset: number,
  status: MarketingContent['status'],
  product: LocalizedCopy,
  variation = 0,
): MarketingContent {
  const ideas = [
    copy(`Show three ways to style ${product.en}`, `${product.my} ကို ပုံစံသုံးမျိုးဖြင့် ဝတ်ဆင်ပြပါ`),
    copy(
      `Answer a common question about ${product.en}`,
      `${product.my} အကြောင်း မေးလေ့ရှိသော မေးခွန်းကို ဖြေပါ`,
    ),
    copy(`Pack an order featuring ${product.en}`, `${product.my} ပါဝင်သော အော်ဒါထုပ်ပိုးပုံကို ပြပါ`),
    copy(`Share a customer favorite: ${product.en}`, `Customer ကြိုက်နှစ်သက်သော ${product.my} ကို မျှဝေပါ`),
    copy(
      `Compare ${product.en} with a common alternative`,
      `${product.my} ကို အခြားရွေးချယ်စရာတစ်ခုနှင့် နှိုင်းယှဉ်ပြပါ`,
    ),
    copy(`Show how to care for ${product.en}`, `${product.my} ကို ထိန်းသိမ်းစောင့်ရှောက်ပုံ ပြပါ`),
    copy(`Answer: who is ${product.en} right for?`, `${product.my} ကို ဘယ်သူတွေ အသုံးပြုသင့်သလဲ ဖြေပါ`),
    copy(`Share a quick tip for using ${product.en}`, `${product.my} အသုံးပြုရန် အကြံတိုတစ်ခု မျှဝေပါ`),
  ]
  const contentIndex = (offset - 1 + variation) % ideas.length
  const idea = ideas[contentIndex]
  const guidance = [
    {
      why: copy(
        `A quick styling demonstration helps shoppers picture ${product.en} in everyday use.`,
        `${product.my} ကို နေ့စဉ်အသုံးပြုပုံ ပြသခြင်းက ဝယ်သူများကို လက်တွေ့အသုံးပြုနိုင်ပုံ မြင်စေပါတယ်။`,
      ),
      steps: [
        copy(
          'Choose three simple looks or uses that suit the product.',
          'ကုန်ပစ္စည်းနှင့် လိုက်ဖက်သည့် ပုံစံ သို့မဟုတ် အသုံးပြုပုံ သုံးမျိုးရွေးပါ။',
        ),
        copy(
          'Film each look in the same spot with a clear full view.',
          'တစ်နေရာတည်းတွင် ပုံစံတစ်ခုစီကို ရှင်းလင်းစွာ ရိုက်ကူးပါ။',
        ),
        copy(
          'End with a close-up of one useful product detail.',
          'အသုံးဝင်သော အသေးစိတ်တစ်ခုကို အနီးကပ်ပြသပြီး အဆုံးသတ်ပါ။',
        ),
      ],
      structure: [
        copy('Open with the finished look.', 'ပြီးပြည့်စုံသော ပုံစံဖြင့် စတင်ပါ။'),
        copy('Show each option with a short label.', 'ရွေးချယ်စရာတစ်ခုစီကို စာတန်းတိုဖြင့် ပြပါ။'),
        copy('Finish on the product and its key detail.', 'ကုန်ပစ္စည်းနှင့် အဓိကအသေးစိတ်ကို ပြပြီး အဆုံးသတ်ပါ။'),
      ],
      tips: [
        copy(
          'Keep the camera steady and use daylight if available.',
          'ကင်မရာကို တည်ငြိမ်စေပြီး ရနိုင်လျှင် နေ့အလင်းရောင်ကို သုံးပါ။',
        ),
        copy(
          'Keep each shot short so viewers can compare easily.',
          'နှိုင်းယှဉ်ရလွယ်စေရန် ရိုက်ချက်တစ်ခုစီကို တိုတိုထားပါ။',
        ),
      ],
      cta: copy('Which look would you choose? Message us to order.', 'ဘယ်ပုံစံကို ရွေးမလဲ? မှာယူရန် စာပို့ပါ။'),
    },
    {
      why: copy(
        'Answering a real product question reduces uncertainty before a shopper orders.',
        'ကုန်ပစ္စည်းနှင့်ပတ်သက်သော မေးခွန်းကို ဖြေခြင်းက ဝယ်သူ၏ မသေချာမှုကို လျော့စေပါတယ်။',
      ),
      steps: [
        copy(
          'Pick one question customers often ask about size, use, or care.',
          'အရွယ်အစား၊ အသုံးပြုပုံ သို့မဟုတ် ထိန်းသိမ်းပုံနှင့်ပတ်သက်၍ မေးလေ့ရှိသော မေးခွန်းတစ်ခုရွေးပါ။',
        ),
        copy(
          'Show the relevant product detail while answering plainly.',
          'ဖြေရင်း သက်ဆိုင်ရာ ကုန်ပစ္စည်းအသေးစိတ်ကို ပြပါ။',
        ),
        copy(
          'Add a short on-screen summary for viewers watching without sound.',
          'အသံမဖွင့်ဘဲ ကြည့်သူများအတွက် အနှစ်ချုပ်စာတန်းတို ထည့်ပါ။',
        ),
      ],
      structure: [
        copy('Put the question on screen first.', 'မေးခွန်းကို အရင်ပြပါ။'),
        copy('Show the product detail that answers it.', 'အဖြေပေးနိုင်သော ကုန်ပစ္စည်းအသေးစိတ်ကို ပြပါ။'),
        copy(
          'Close with the answer and where to ask more.',
          'အဖြေနှင့် ထပ်မေးနိုင်မည့်နေရာကို ပြောပြီး အဆုံးသတ်ပါ။',
        ),
      ],
      tips: [
        copy('Answer only with details you can verify.', 'အတည်ပြုနိုင်သော အသေးစိတ်များကိုသာ ဖြေပါ။'),
        copy(
          'Use a quiet place so spoken words stay clear.',
          'ပြောစကားများ ကြည်လင်စေရန် ဆူညံမှုနည်းသောနေရာကို သုံးပါ။',
        ),
      ],
      cta: copy('Have another question? Send us a message.', 'နောက်ထပ်မေးစရာရှိပါသလား? စာပို့မေးမြန်းပါ။'),
    },
    {
      why: copy(
        'A real packing moment shows care and helps customers know what to expect after ordering.',
        'အော်ဒါထုပ်ပိုးမှုကို ပြသခြင်းက ဂရုစိုက်မှုကို မြင်စေပြီး မှာယူပြီးနောက် ဘာမျှော်လင့်ရမည်ကို သိစေပါတယ်။',
      ),
      steps: [
        copy(
          'Set out a clean order, packaging, and any included items.',
          'သန့်ရှင်းသော အော်ဒါ၊ ထုပ်ပိုးပစ္စည်းနှင့် ပါဝင်မည့်ပစ္စည်းများကို ပြင်ဆင်ပါ။',
        ),
        copy(
          'Film the quality check, wrapping, and package closing.',
          'အရည်အသွေးစစ်ဆေးခြင်း၊ ထုပ်ပိုးခြင်းနှင့် ပိတ်ခြင်းကို ရိုက်ကူးပါ။',
        ),
        copy(
          'Show the finished parcel without displaying customer details.',
          'Customer အချက်အလက်များ မမြင်စေဘဲ ပြီးပြည့်စုံသော ပါဆယ်ကို ပြပါ။',
        ),
      ],
      structure: [
        copy('Start with the item before packing.', 'မထုပ်ပိုးမီ ကုန်ပစ္စည်းကို ပြပါ။'),
        copy('Show two or three packing steps.', 'ထုပ်ပိုးမှုအဆင့် နှစ်ဆင့် သို့မဟုတ် သုံးဆင့်ကို ပြပါ။'),
        copy('End with the ready-to-send parcel.', 'ပို့ရန်အသင့် ပါဆယ်ဖြင့် အဆုံးသတ်ပါ။'),
      ],
      tips: [
        copy(
          'Keep names, addresses, and phone numbers out of frame.',
          'အမည်၊ လိပ်စာနှင့် ဖုန်းနံပါတ်များကို ကင်မရာမြင်ကွင်းမှ ဖယ်ထားပါ။',
        ),
        copy(
          'Use a clean background and avoid promising delivery dates.',
          'သန့်ရှင်းသောနောက်ခံကို သုံးပြီး ပို့ဆောင်မည့်ရက်ကို ကတိမပေးပါနှင့်။',
        ),
      ],
      cta: copy(
        'Need help placing an order? Message our shop.',
        'အော်ဒါတင်ရန် အကူအညီလိုပါသလား? ဆိုင်သို့ စာပို့ပါ။',
      ),
    },
    {
      why: copy(
        'Explaining why a product is a customer favorite gives useful context without inventing a review.',
        'Customer ကြိုက်နှစ်သက်ရသည့် အကြောင်းရင်းကို ရှင်းပြခြင်းက Review မဖန်တီးဘဲ အသုံးဝင်သော အချက်အလက်ပေးပါတယ်။',
      ),
      steps: [
        copy(
          'Choose one practical feature or use customers appreciate.',
          'Customer များ အသုံးဝင်သည်ဟု ယူဆနိုင်သော အင်္ဂါရပ် သို့မဟုတ် အသုံးပြုပုံတစ်ခု ရွေးပါ။',
        ),
        copy(
          'Demonstrate that feature with the product in frame.',
          'ကုန်ပစ္စည်းကို မြင်သာစေပြီး ထိုအင်္ဂါရပ်ကို ပြသပါ။',
        ),
        copy('Explain who may find that feature useful.', 'ထိုအင်္ဂါရပ်ကို ဘယ်သူများ အသုံးဝင်နိုင်သည်ကို ရှင်းပြပါ။'),
      ],
      structure: [
        copy('Name the useful feature.', 'အသုံးဝင်သော အင်္ဂါရပ်ကို ပြောပါ။'),
        copy('Show it in a real use case.', 'လက်တွေ့အသုံးပြုပုံကို ပြပါ။'),
        copy('Summarize who it may suit.', 'ဘယ်သူများနှင့် လိုက်ဖက်နိုင်သည်ကို အနှစ်ချုပ်ပါ။'),
      ],
      tips: [
        copy(
          'Avoid claiming a customer said something unless you have permission.',
          'ခွင့်ပြုချက်မရှိဘဲ Customer ပြောခဲ့သည်ဟု မဆိုပါနှင့်။',
        ),
        copy('Keep the demonstration focused on one benefit.', 'အကျိုးကျေးဇူးတစ်ခုတည်းကို အာရုံစိုက်ပြသပါ။'),
      ],
      cta: copy(
        'Would this be useful for you? Ask us for details.',
        'သင့်အတွက် အသုံးဝင်မလား? အသေးစိတ်ကို မေးမြန်းပါ။',
      ),
    },
    {
      why: copy(
        'A fair comparison helps shoppers understand the product’s practical differences.',
        'မျှတသော နှိုင်းယှဉ်ပြသမှုက ကုန်ပစ္စည်း၏ လက်တွေ့ကွာခြားချက်များကို နားလည်စေပါတယ်။',
      ),
      steps: [
        copy(
          'Choose a common alternative and compare one clear feature.',
          'အများသုံး အခြားရွေးချယ်စရာတစ်ခုနှင့် ရှင်းလင်းသော အင်္ဂါရပ်တစ်ခုကို နှိုင်းယှဉ်ပါ။',
        ),
        copy(
          'Show both options under the same lighting and angle.',
          'ရွေးချယ်စရာနှစ်ခုလုံးကို အလင်းရောင်နှင့် ထောင့်တူအောင် ပြပါ။',
        ),
        copy(
          'Explain which use case may suit each option.',
          'ရွေးချယ်စရာတစ်ခုစီနှင့် ဘယ်အသုံးပြုပုံ လိုက်ဖက်နိုင်သည်ကို ရှင်းပြပါ။',
        ),
      ],
      structure: [
        copy('Name the comparison point.', 'နှိုင်းယှဉ်မည့်အချက်ကို ပြောပါ။'),
        copy('Show both options side by side.', 'ရွေးချယ်စရာနှစ်ခုကို ဘေးချင်းယှဉ်ပြပါ။'),
        copy('End with a practical choice guide.', 'လက်တွေ့ရွေးချယ်ရန် လမ်းညွှန်ချက်ဖြင့် အဆုံးသတ်ပါ။'),
      ],
      tips: [
        copy(
          'Compare only features you can demonstrate accurately.',
          'တိကျစွာ ပြသနိုင်သော အင်္ဂါရပ်များကိုသာ နှိုင်းယှဉ်ပါ။',
        ),
        copy(
          'Avoid negative claims about other sellers or brands.',
          'အခြားဆိုင် သို့မဟုတ် အမှတ်တံဆိပ်များအကြောင်း အပျက်သဘော မပြောပါနှင့်။',
        ),
      ],
      cta: copy(
        'Tell us what matters most and we can help you choose.',
        'သင့်အတွက် အရေးကြီးသောအချက်ကို ပြောပြပါ၊ ရွေးချယ်ရန် ကူညီပေးပါမယ်။',
      ),
    },
    {
      why: copy(
        'Care instructions help protect the product and build confidence after purchase.',
        'ထိန်းသိမ်းနည်းကို ပြောပြခြင်းက ကုန်ပစ္စည်းကို ထိန်းသိမ်းနိုင်စေပြီး ဝယ်ယူပြီးနောက် ယုံကြည်မှုတိုးစေပါတယ်။',
      ),
      steps: [
        copy(
          'Check the product label or maker’s care guidance first.',
          'ကုန်ပစ္စည်းတံဆိပ် သို့မဟုတ် ထုတ်လုပ်သူ၏ ထိန်းသိမ်းနည်းကို အရင်စစ်ပါ။',
        ),
        copy(
          'Demonstrate one safe care step with the right materials.',
          'သင့်လျော်သောပစ္စည်းများဖြင့် ဘေးကင်းသည့် ထိန်းသိမ်းနည်းတစ်ခုကို ပြပါ။',
        ),
        copy(
          'Show the finished result and mention what to avoid.',
          'နောက်ဆုံးရလဒ်ကို ပြပြီး ရှောင်ရန်အချက်ကို ပြောပါ။',
        ),
      ],
      structure: [
        copy('Introduce the care question.', 'ထိန်းသိမ်းမှုဆိုင်ရာ မေးခွန်းကို မိတ်ဆက်ပါ။'),
        copy('Demonstrate the recommended step.', 'အကြံပြုထားသော အဆင့်ကို ပြသပါ။'),
        copy('Finish with one caution or reminder.', 'သတိပြုရန် သို့မဟုတ် မှတ်သားရန်တစ်ချက်ဖြင့် အဆုံးသတ်ပါ။'),
      ],
      tips: [
        copy(
          'Follow the label; do not test unverified cleaning methods.',
          'တံဆိပ်ပါညွှန်ကြားချက်ကို လိုက်နာပြီး မစမ်းသပ်ရသေးသော သန့်ရှင်းရေးနည်းလမ်းကို မသုံးပါနှင့်။',
        ),
        copy('Keep the care demonstration close enough to see.', 'ထိန်းသိမ်းပုံကို မြင်ရလွယ်အောင် အနီးကပ်ရိုက်ပါ။'),
      ],
      cta: copy(
        'Save this tip or message us if you need care advice.',
        'ဒီအကြံကို သိမ်းထားပါ၊ ထိန်းသိမ်းနည်းလိုပါက စာပို့ပါ။',
      ),
    },
    {
      why: copy(
        'A clear fit guide helps the right shoppers decide whether the product meets their needs.',
        'လိုက်ဖက်မှုကို ရှင်းပြခြင်းက မိမိလိုအပ်ချက်နှင့် ကိုက်ညီမှုရှိမရှိ ဆုံးဖြတ်စေပါတယ်။',
      ),
      steps: [
        copy(
          'Name two or three needs this product is designed to meet.',
          'ဒီကုန်ပစ္စည်းက ဖြည့်ဆည်းပေးနိုင်သော လိုအပ်ချက် နှစ်ခု သို့မဟုတ် သုံးခုကို ပြောပါ။',
        ),
        copy(
          'Show the relevant size, material, or use detail.',
          'သက်ဆိုင်ရာ အရွယ်အစား၊ ပစ္စည်းအမျိုးအစား သို့မဟုတ် အသုံးပြုပုံကို ပြပါ။',
        ),
        copy(
          'Mention one case where another option may be better.',
          'အခြားရွေးချယ်စရာက ပိုသင့်နိုင်သည့် အခြေအနေတစ်ခုကို ပြောပါ။',
        ),
      ],
      structure: [
        copy('Ask who the product suits.', 'ဘယ်သူနှင့် သင့်တော်သလဲဟု မေးပါ။'),
        copy('Show its most relevant details.', 'သက်ဆိုင်ရာ အသေးစိတ်များကို ပြပါ။'),
        copy('Summarize the best-fit customer.', 'အသင့်တော်ဆုံး ဝယ်သူကို အနှစ်ချုပ်ပါ။'),
      ],
      tips: [
        copy('Use accurate sizes and product details.', 'တိကျသော အရွယ်အစားနှင့် ကုန်ပစ္စည်းအသေးစိတ်ကို သုံးပါ။'),
        copy(
          'Be clear about who may prefer a different option.',
          'အခြားရွေးချယ်မှုကို ပိုကြိုက်နိုင်သူများကို ရှင်းလင်းစွာ ပြောပါ။',
        ),
      ],
      cta: copy(
        'Share what you are looking for and we’ll help you check the fit.',
        'သင်ရှာနေသည့်အရာကို ပြောပြပါ၊ ကိုက်ညီမှုကို ကူညီစစ်ဆေးပေးပါမယ်။',
      ),
    },
    {
      why: copy(
        'A short practical tip gives shoppers something useful to remember about the product.',
        'လက်တွေ့အသုံးဝင်သော အကြံတိုတစ်ခုက ကုန်ပစ္စည်းအကြောင်း မှတ်သားစရာတစ်ခု ပေးပါတယ်။',
      ),
      steps: [
        copy(
          'Choose one small tip that is safe and easy to demonstrate.',
          'ဘေးကင်းပြီး လွယ်ကူစွာ ပြသနိုင်သော အကြံတစ်ခုရွေးပါ။',
        ),
        copy(
          'Show the starting point, then demonstrate the tip clearly.',
          'အစအခြေအနေကို ပြပြီးနောက် အကြံကို ရှင်းလင်းစွာ ပြသပါ။',
        ),
        copy('Repeat the key step once at a slower pace.', 'အဓိကအဆင့်ကို နှေးနှေးဖြင့် တစ်ကြိမ် ထပ်ပြပါ။'),
      ],
      structure: [
        copy('Lead with the useful result.', 'အသုံးဝင်သော ရလဒ်ဖြင့် စတင်ပါ။'),
        copy('Show the tip in a few clear steps.', 'ရှင်းလင်းသော အဆင့်အနည်းငယ်ဖြင့် အကြံကို ပြပါ။'),
        copy('End with a short reminder.', 'သတိပေးချက်တိုဖြင့် အဆုံးသတ်ပါ။'),
      ],
      tips: [
        copy(
          'Keep the demonstration simple enough to follow on a phone.',
          'ဖုန်းပေါ်တွင် ကြည့်ရလွယ်အောင် ရိုးရှင်းစွာ ပြသပါ။',
        ),
        copy(
          'Avoid advice that is not supported by product guidance.',
          'ကုန်ပစ္စည်းညွှန်ကြားချက်နှင့် မကိုက်ညီသော အကြံကို ရှောင်ပါ။',
        ),
      ],
      cta: copy(
        'Try this tip and let us know if it helped.',
        'ဒီအကြံကို စမ်းသုံးကြည့်ပြီး အသုံးဝင်မဝင် ပြောပြပါ။',
      ),
    },
  ][contentIndex]

  return {
    id,
    platform,
    idea,
    contentType: copy('Short product video', 'ကုန်ပစ္စည်းဗီဒီယိုတို'),
    whyThisPost: guidance.why,
    creationSteps: guidance.steps,
    suggestedStructure: guidance.structure,
    practicalTips: guidance.tips,
    caption: copy(
      `A closer look at ${product.en}. Message us to learn more.`,
      `${product.my} ကို အသေးစိတ်ကြည့်ပါ။ ပိုမိုသိရှိရန် စာပို့မေးမြန်းနိုင်ပါတယ်။`,
    ),
    hashtags: ['#SmallBusiness', '#ShopLocal'],
    callToAction: guidance.cta,
    scheduledAt: plusDays(offset, 10 + (offset % 7)),
    status,
  }
}

export function addMissingMarketingContentGuidance(plan: MarketingPlan): MarketingPlan {
  return {
    ...plan,
    content: plan.content.map((item) => {
      if (item.creationSteps.length > 0 && item.whyThisPost.en && item.callToAction.en) return item

      const matchingContent = Array.from({ length: 8 }, (_, variation) =>
        Array.from({ length: 8 }, (_, offset) =>
          makeContent(item.id, item.platform, offset + 1, item.status, plan.productName, variation),
        ),
      )
        .flat()
        .find(
          (candidate) => candidate.idea.en === item.idea.en || candidate.idea.my === item.idea.my,
        )

      if (!matchingContent) return item
      return {
        ...item,
        whyThisPost:
          item.whyThisPost.en || item.whyThisPost.my
            ? item.whyThisPost
            : matchingContent.whyThisPost,
        creationSteps:
          item.creationSteps.length > 0 ? item.creationSteps : matchingContent.creationSteps,
        suggestedStructure:
          item.suggestedStructure.length > 0
            ? item.suggestedStructure
            : matchingContent.suggestedStructure,
        practicalTips:
          item.practicalTips.length > 0 ? item.practicalTips : matchingContent.practicalTips,
        callToAction:
          item.callToAction.en || item.callToAction.my
            ? item.callToAction
            : matchingContent.callToAction,
      }
    }),
  }
}

function chooseContentPlatform(platform: MarketingPlatform, index: number): ContentPlatform {
  if (platform !== 'both') return platform
  return index % 2 === 0 ? 'tiktok' : 'facebook'
}

export function createGeneratedMarketingPlan(
  businessId: string,
  request: MarketingPlanRequest,
  options: { id?: string; generation?: number; contentCount?: number } = {},
): MarketingPlan {
  const product =
    marketingProducts.find((item) => item.id === request.productId) ?? marketingProducts[0]
  const generation = options.generation ?? 0
  const id = options.id ?? `plan-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
  const count = options.contentCount ?? defaultContentCount(request.durationDays)
  const step = Math.max(1, Math.floor(request.durationDays / count))
  const content = Array.from({ length: count }, (_, index) =>
    makeContent(
      `${id}-g${generation}-content-${index + 1}`,
      chooseContentPlatform(request.platform, index),
      Math.min(request.durationDays, 1 + index * step),
      'proposed',
      product.name,
      generation,
    ),
  )
  const goal = goalNames[request.goal]
  const strategies = [
    `Focus on ${goal.en.toLowerCase()} by showing how ${product.name.en} fits into everyday life. Use clear product demonstrations and invite shoppers to message the store.`,
    `Build interest in ${product.name.en} with a short problem-and-solution story, then make the next step clear with a simple call to action.`,
    `Use customer questions to explain the value of ${product.name.en}. Share practical details and invite shoppers to compare options.`,
    `Create a consistent ${request.durationDays}-day story around ${product.name.en}, mixing useful tips with clear product details.`,
  ]

  return {
    id,
    businessId,
    generation,
    name: copy(`${product.name.en}: ${goal.en}`, `${product.name.my} - ${goal.my}`),
    status: 'draft',
    goal: request.goal,
    productId: product.id,
    productName: product.name,
    platform: request.platform,
    durationDays: request.durationDays,
    strategy: copy(
      strategies[generation % strategies.length],
      `${product.name.my} ကို နေ့စဉ်ဘဝတွင် အသုံးပြုပုံပြသပြီး ${goal.my} အတွက် အာရုံစိုက်ပါ။ ကုန်ပစ္စည်းအသုံးပြုပုံကို ရှင်းလင်းစွာပြသကာ ဆိုင်သို့ စာပို့မေးမြန်းရန် ဖိတ်ခေါ်ပါ။`,
    ),
    targetAudience: copy(
      `People comparing practical ${product.name.en} options and looking for clear details before ordering.`,
      `အော်ဒါမတင်မီ ${product.name.my} ၏ အသေးစိတ်ကို သိရှိလိုပြီး လက်တွေ့အသုံးဝင်သော ရွေးချယ်မှုများကို နှိုင်းယှဉ်နေသူများ။`,
    ),
    recommendedContentTypes: [
      copy('Product demonstration', 'ကုန်ပစ္စည်း အသုံးပြုပုံ'),
      copy('Customer question and answer', 'Customer မေးခွန်းနှင့် အဖြေ'),
      copy('Behind the scenes', 'နောက်ကွယ်မှ လုပ်ဆောင်ပုံ'),
    ],
    content,
    createdAt: new Date().toISOString(),
  }
}

export function defaultContentCount(durationDays: MarketingPlan['durationDays']) {
  return Math.min(durationDays, durationDays === 7 ? 7 : 10)
}

function getPlanRequest(plan: MarketingPlan): MarketingPlanRequest {
  return {
    goal: plan.goal,
    productId: plan.productId,
    platform: plan.platform,
    durationDays: plan.durationDays,
  }
}

export function regenerateMarketingPlan(plan: MarketingPlan): MarketingPlan {
  const generation = plan.generation + 1
  const regenerated = createGeneratedMarketingPlan(plan.businessId, getPlanRequest(plan), {
    id: plan.id,
    generation,
    contentCount: plan.content.length || defaultContentCount(plan.durationDays),
  })
  return { ...regenerated, createdAt: plan.createdAt }
}

export function regenerateMarketingContent(plan: MarketingPlan): MarketingPlan {
  const generation = plan.generation + 1
  const regenerated = createGeneratedMarketingPlan(plan.businessId, getPlanRequest(plan), {
    id: plan.id,
    generation,
    contentCount: plan.content.length || defaultContentCount(plan.durationDays),
  })
  return {
    ...plan,
    generation,
    status: 'draft',
    content: regenerated.content,
  }
}

function seedPlan(
  businessId: string,
  id: string,
  productId: string,
  goal: MarketingGoal,
  platform: MarketingPlatform,
  durationDays: MarketingPlan['durationDays'],
  status: MarketingPlan['status'],
  contentCount: number,
): MarketingPlan {
  const product = marketingProducts.find((item) => item.id === productId) ?? marketingProducts[0]
  const confirmed = status === 'scheduled'
  return {
    id,
    businessId,
    generation: 0,
    name: copy(
      `${product.name.en} ${goalNames[goal].en.toLowerCase()} plan`,
      `${product.name.my} ${goalNames[goal].my} အစီအစဉ်`,
    ),
    status,
    goal,
    productId,
    productName: product.name,
    platform,
    durationDays,
    strategy: copy(
      `Show the benefits of ${product.name.en} with practical demonstrations and useful customer information.`,
      `${product.name.my} ၏ အကျိုးကျေးဇူးများကို လက်တွေ့ပြသမှုနှင့် Customer အတွက် အသုံးဝင်သော အချက်အလက်များဖြင့် မျှဝေပါ။`,
    ),
    targetAudience: copy(
      `Local shoppers looking for useful, good-value ${product.name.en}.`,
      `အသုံးဝင်ပြီး တန်ဖိုးသင့်သော ${product.name.my} ကို ရှာဖွေနေသည့် ဒေသခံဝယ်သူများ။`,
    ),
    recommendedContentTypes: [
      copy('Product demonstration', 'ကုန်ပစ္စည်း အသုံးပြုပုံ'),
      copy('Customer question and answer', 'Customer မေးခွန်းနှင့် အဖြေ'),
    ],
    content: Array.from({ length: contentCount }, (_, index) =>
      makeContent(
        `${id}-content-${index + 1}`,
        chooseContentPlatform(platform, index),
        index + 1,
        confirmed ? 'scheduled' : 'proposed',
        product.name,
      ),
    ),
    createdAt: new Date(Date.now() - (contentCount + 1) * 86_400_000).toISOString(),
  }
}

export function makeSeedMarketingPlans(businessId: string): MarketingPlan[] {
  return [
    seedPlan(
      businessId,
      'sample-cotton-tee',
      'cotton-tee',
      'increase-sales',
      'both',
      7,
      'scheduled',
      7,
    ),
    seedPlan(
      businessId,
      'sample-canvas-bag',
      'canvas-tote',
      'promote-new-product',
      'tiktok',
      14,
      'draft',
      6,
    ),
    seedPlan(
      businessId,
      'sample-coffee',
      'coffee-beans',
      'increase-brand-awareness',
      'facebook',
      30,
      'scheduled',
      5,
    ),
    seedPlan(businessId, 'sample-sunscreen', 'sun-care', 'clear-old-stock', 'both', 7, 'draft', 4),
  ]
}
