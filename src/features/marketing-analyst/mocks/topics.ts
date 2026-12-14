import type { Copy, AnalysisRequest } from '../types/analysis.types'
export const copy = (en: string, my: string): Copy => ({ en, my })
export interface Topic {
  format: Copy
  titles: [Copy, Copy]
  question: string
  discovery: Copy
  why: Copy
  action: Copy
  idea: Copy
  presentation: Copy
  cta: Copy
}

const price: Topic = {
  format: copy('Price reveal', 'စျေးနှုန်းပြခြင်း'),
  titles: [
    copy('What does one cost?', 'တစ်ခု ဘယ်လောက်လဲ'),
    copy('Price with delivery', 'ပို့ခပါရင် ဘယ်လောက်လဲ'),
  ],
  question: 'စျေးလေးသိချင်ပါတယ်',
  discovery: copy('Viewers ask for the price.', 'စျေးနှုန်း မေးထားကြပါတယ်။'),
  why: copy(
    'Knowing the full cost helps buyers compare options.',
    'စုစုပေါင်း ကျသင့်ငွေ သိရင် ရွေးရလွယ်ပါတယ်။',
  ),
  action: copy('Show the full price', 'ကျသင့်ငွေကို ဖော်ပြပါ'),
  idea: copy(
    'Film one in-stock item with its MMK price. Add the delivery fee for one township separately.',
    'လက်ကျန်ရှိတဲ့ပစ္စည်းကို ကျပ်စျေးနဲ့ ရိုက်ပြပါ။ မြို့နယ်တစ်ခုအတွက် ပို့ခကို သပ်သပ်ရေးပါ။',
  ),
  presentation: copy('One item with a price label', 'စျေးနှုန်းကပ်ထားတဲ့ ပစ္စည်းတစ်ခု'),
  cta: copy('Ask for a delivery quote', 'ပို့ခမေးပါ'),
}
const delivery: Topic = {
  format: copy('Delivery FAQ', 'ပို့ဆောင်မှု အမေးအဖြေ'),
  titles: [
    copy('Where do we deliver?', 'ဘယ်နေရာတွေ ပို့လဲ'),
    copy('From our shop to Yangon', 'ဆိုင်ကနေ ရန်ကုန်အထိ'),
  ],
  question: 'ရန်ကုန် အိမ်အရောက် ပို့လား',
  discovery: copy('People ask about home delivery.', 'အိမ်အရောက် ပို့မပို့ မေးထားကြပါတယ်။'),
  why: copy('Coverage can determine whether a customer can order.', 'ကိုယ့်မြို့နယ်ကို ပို့မှ မှာလို့ရမှာပါ။'),
  action: copy('List the townships you serve', 'ပို့ပေးတဲ့ မြို့နယ်တွေကို ပြောပါ'),
  idea: copy(
    'Show a parcel and name two delivery areas, fees and COD terms. Repeat in a pinned Facebook post.',
    'ပါဆယ်ထုပ်ကို ပြရင်း ပို့တဲ့မြို့နယ်နှစ်ခု၊ ပို့ခနဲ့ အိမ်အရောက် ငွေချေနိုင်မနိုင် ပြောပါ။ Facebook မှာလည်း ထိပ်ဆုံးတင်ထားပါ။',
  ),
  presentation: copy('Parcel beside an area list', 'ပါဆယ်ထုပ်နဲ့ မြို့နယ်စာရင်း'),
  cta: copy('Send your township', 'မြို့နယ်ကို ပို့ပေးပါ'),
}
const availability: Topic = {
  format: copy('Stock check', 'လက်ကျန်ပြခြင်း'),
  titles: [
    copy('Ready now or pre-order?', 'အသင့်ရှိလား၊ ကြိုမှာရလား'),
    copy('Which options are left?', 'ဘာတွေ ကျန်သေးလဲ'),
  ],
  question: 'အသင့်ရှိလား',
  discovery: copy('Viewers check availability.', 'အသင့်ရှိမရှိ မေးထားကြပါတယ်။'),
  why: copy('Buyers need to know if they have to wait.', 'ဘယ်လောက်စောင့်ရမလဲ ကြိုသိချင်ကြပါတယ်။'),
  action: copy('Separate ready stock from pre-orders', 'အသင့်ရှိတာနဲ့ ကြိုမှာရတာ ခွဲပြပါ'),
  idea: copy(
    'Date a clip of confirmed stock. Explain any pre-order wait separately and update the caption when stock changes.',
    'အသင့်ရှိတာကို ရက်စွဲနဲ့ ရိုက်ပြပါ။ ကြိုမှာရင် စောင့်ရမယ့်ရက် သီးသန့်ပြောပါ။ လက်ကျန်ပြောင်းရင် စာပြင်ပါ။',
  ),
  presentation: copy('Dated stock list', 'ရက်စွဲပါတဲ့ လက်ကျန်စာရင်း'),
  cta: copy('Check before ordering', 'မမှာခင် လက်ကျန်မေးပါ'),
}
const fit: Topic = {
  format: copy('Outfit styling', 'ဝတ်စုံတွဲဖက်ပုံ'),
  titles: [
    copy('Two looks, one tee', 'တီရှပ်တစ်ထည်နဲ့ နှစ်မျိုးဝတ်မယ်'),
    copy('Loose or fitted?', 'ပွပွလေးလား၊ ကိုယ်ကျပ်လား'),
  ],
  question: 'Size အကြီးရှိလား',
  discovery: copy('Shoppers ask about larger sizes.', 'ဆိုဒ်အကြီး ရှိမရှိ မေးကြပါတယ်။'),
  why: copy('Size labels alone make it hard to judge fit.', 'ဆိုဒ်နံပါတ်ပဲကြည့်ပြီး တော်မတော် ဆုံးဖြတ်ရခက်ပါတယ်။'),
  action: copy('Make a size guide', 'ဆိုဒ်ရွေးနည်း ပြပါ'),
  idea: copy(
    'Measure two available sizes on camera. Show the difference side by side and name the colours in stock.',
    'လက်ကျန်ရှိတဲ့ ဆိုဒ်နှစ်မျိုးကို တိုင်းပြပါ။ ဘေးချင်းယှဉ်ပြပြီး ရနိုင်တဲ့အရောင်တွေ ပြောပါ။',
  ),
  presentation: copy('Two fits side by side', 'ဆိုဒ်နှစ်မျိုး ယှဉ်ပြထားတယ်'),
  cta: copy('Ask for measurements', 'အတိုင်းအတာ မေးပါ'),
}
const trust: Topic = {
  format: copy('Label guide', 'အညွှန်းဖတ်နည်း'),
  titles: [
    copy('Where is the batch code?', 'ထုတ်လုပ်မှုကုဒ် ဘယ်မှာလဲ'),
    copy('Check the seal with me', 'ဘူးပိတ်စီးကို အတူကြည့်မယ်'),
  ],
  question: 'အစစ်လားရှင့်',
  discovery: copy('Viewers question authenticity.', 'အစစ်ဟုတ်မဟုတ် မေးထားကြပါတယ်။'),
  why: copy(
    'A label helps people check the source, but cannot prove authenticity alone.',
    'အညွှန်းက ဝယ်ယူရင်းမြစ် စစ်ဖို့ ကူညီပေမဲ့ အစစ်လို့ တစ်ခုတည်းနဲ့ အတည်မပြုနိုင်ပါ။',
  ),
  action: copy('Show how to check the source', 'ဝယ်ယူရင်းမြစ် စစ်နည်းပြပါ'),
  idea: copy(
    'Zoom in on the expiry date and batch code. Explain where buyers can verify the supplier.',
    'သက်တမ်းကုန်ရက်နဲ့ ထုတ်လုပ်မှုကုဒ်ကို အနီးကပ်ပြပါ။ ဖြန့်ချိသူကို ဘယ်မှာစစ်နိုင်လဲ ပြောပါ။',
  ),
  presentation: copy('Close-up of packaging marks', 'ဘူးပေါ်က အမှတ်အသားတွေကို အနီးကပ်ပြတယ်'),
  cta: copy('Request label photos', 'အညွှန်းပုံ တောင်းပါ'),
}
const demo: Topic = {
  format: copy('Usage demo', 'သုံးပုံသုံးနည်း'),
  titles: [
    copy('A closer look at texture', 'အသားကို အနီးကပ်ကြည့်မယ်'),
    copy('How does it spread?', 'လိမ်းရတာ ဘယ်လိုလဲ'),
  ],
  question: 'လိမ်းရင် စေးကပ်လား',
  discovery: copy('Customers ask how it feels.', 'လိမ်းပြီး စေးကပ်မကပ် မေးကြပါတယ်။'),
  why: copy('A still photo leaves texture unclear.', 'ဓာတ်ပုံကြည့်ရုံနဲ့ အပျစ်အကျဲ မသိနိုင်ပါ။'),
  action: copy('Demonstrate the texture', 'အပျစ်အကျဲ ပြပါ'),
  idea: copy(
    'Use daylight to show a small sample on a clean palette. Read the usage directions from the label.',
    'သဘာဝအလင်းမှာ သန့်တဲ့ပြားပေါ် နည်းနည်းထည့်ပြပါ။ အညွှန်းပါ အသုံးပြုနည်းကို ဖတ်ပြပါ။',
  ),
  presentation: copy('Sample spread in daylight', 'သဘာဝအလင်းမှာ ဖြန့်ပြထားတယ်'),
  cta: copy('Ask about the finish', 'လိမ်းပြီးပုံ မေးပါ'),
}
const fresh: Topic = {
  format: copy('Preparation & packing', 'ပြင်ဆင်ထုပ်ပိုးပုံ'),
  titles: [
    copy('From kitchen to box', 'မီးဖိုချောင်ကနေ ဘူးထဲအထိ'),
    copy('When was this batch made?', 'ဒီအသုတ် ဘယ်နေ့လုပ်လဲ'),
  ],
  question: 'ဒီနေ့လုပ်တာလား',
  discovery: copy('Customers ask when food was made.', 'ဘယ်နေ့လုပ်ထားလဲ မေးထားကြပါတယ်။'),
  why: copy('Freshness matters when delivery takes time.', 'ပို့ချိန်ကြာရင် လတ်ဆတ်မှုကို စိုးရိမ်တတ်ပါတယ်။'),
  action: copy('Show the preparation date', 'ပြုလုပ်တဲ့ရက် ပြပါ'),
  idea: copy(
    'Film a fresh batch being sealed. Show the date label, storage instructions and delivery cut-off.',
    'အသစ်လုပ်ထားတဲ့ အသုတ်ကို ပိတ်ထုပ်ပုံ ရိုက်ပါ။ ရက်စွဲ၊ သိမ်းနည်းနဲ့ အော်ဒါနောက်ဆုံးလက်ခံချိန် ပြပါ။',
  ),
  presentation: copy('Dated pack being sealed', 'ရက်စွဲပါတဲ့ အထုပ်ကို ပိတ်ပြတယ်'),
  cta: copy('Check today’s cut-off', 'ဒီနေ့ နောက်ဆုံးမှာချိန် မေးပါ'),
}
const bundle: Topic = {
  ...price,
  format: copy('Value packs', 'တန်ဖိုးသင့် အတွဲ'),
  titles: [
    copy('Snack box for two', 'နှစ်ယောက်စာ မုန့်ဘူး'),
    copy('Small pack or family box?', 'အသေးလား၊ မိသားစုဘူးလား'),
  ],
  action: copy('Compare two pack sizes', 'အထုပ်နှစ်မျိုး ယှဉ်ပြပါ'),
  idea: copy(
    'Show the piece count and actual MMK price for each available pack. Mention any confirmed bundle saving.',
    'ရနိုင်တဲ့ အထုပ်တစ်ခုစီရဲ့ အရေအတွက်နဲ့ ကျပ်စျေးကို ပြပါ။ အတွဲလိုက်ဝယ်ရင် သက်သာတာရှိမှ ထည့်ပြောပါ။',
  ),
}
const compatibility: Topic = {
  ...fit,
  format: copy('Compatibility demo', 'တွဲသုံးလို့ရမရ ပြခြင်း'),
  titles: [
    copy('Which model fits?', 'ဘယ်မော်ဒယ်နဲ့ ကိုက်လဲ'),
    copy('Check the model number', 'မော်ဒယ်နံပါတ် စစ်မယ်'),
  ],
  question: 'ဘယ်မော်ဒယ်နဲ့ရလဲ',
  discovery: copy('Buyers check compatibility.', 'တွဲသုံးလို့ရမရ မေးကြပါတယ်။'),
  why: copy('Similar models can need different accessories.', 'ပုံစံတူပေမဲ့ မော်ဒယ်အလိုက် ပစ္စည်းကွာနိုင်ပါတယ်။'),
  action: copy('Show a model check', 'မော်ဒယ် စစ်နည်းပြပါ'),
  idea: copy(
    'Show where to find the model number and demonstrate a confirmed match.',
    'မော်ဒယ်နံပါတ် ကြည့်ရမယ့်နေရာနဲ့ ကိုက်ညီတဲ့ပစ္စည်းကို တွဲပြပါ။',
  ),
  presentation: copy('Model numbers compared', 'မော်ဒယ်နံပါတ် ယှဉ်ပြတယ်'),
  cta: copy('Send your model', 'မော်ဒယ် ပြောပေးပါ'),
}
const dimensions: Topic = {
  ...fit,
  format: copy('Size comparison', 'အရွယ်အစား ယှဉ်ပြခြင်း'),
  titles: [copy('Will it fit on a shelf?', 'စင်ပေါ်မှာ ဆံ့လား'), copy('How wide is it?', 'ဘယ်လောက်ကျယ်လဲ')],
  question: 'အလျား ဘယ်လောက်လဲ',
  discovery: copy('Buyers need dimensions.', 'အတိုင်းအတာ မေးကြပါတယ်။'),
  why: copy('It is hard to judge scale on a phone.', 'ဖုန်းနဲ့ကြည့်ရင် အရွယ်အစား ခန့်မှန်းရခက်ပါတယ်။'),
  action: copy('Show the measurements', 'အတိုင်းအတာ ပြပါ'),
  idea: copy(
    'Measure the width and height with a tape, then place the item next to a cup.',
    'ပေကြိုးနဲ့ အနံ၊ အမြင့် တိုင်းပြီး ခွက်တစ်လုံးနဲ့ ယှဉ်ပြပါ။',
  ),
}
export const topics: Record<AnalysisRequest['category'], Topic[]> = {
  fashion: [fit, price, availability, delivery],
  beauty: [trust, demo, price],
  food: [fresh, delivery, bundle],
  electronics: [compatibility, price, availability],
  home: [dimensions, delivery, price],
  other: [availability, price, delivery],
}
