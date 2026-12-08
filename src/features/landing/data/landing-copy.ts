import type { Language } from '@/shared/types/common.types'

export interface LandingCopy {
  pageTitle: string
  features: string
  questions: string
  demo: string
  headline: string
  accent: string
  intro: string
  start: string
  more: string
  sample: string
  ledger: string
  item: string
  variant: string
  available: string
  units: string
  history: string
  events: readonly [string, string, string, string]
  actions: readonly [string, string, string, string]
  heading: string
  cards: readonly [string, string, string][]
  faq: string
  answers: readonly [string, string][]
  previewCta: string
  navLabel: string
  switchLabel: string
  switchLangAttr: Language
}

export const landingCopy: Record<Language, LandingCopy> = {
  en: {
    pageTitle: 'All in One · Shop and Telegram sales',
    features: 'Features',
    questions: 'Questions',
    demo: 'Stock demo',
    headline: 'Sell in store and on Telegram.',
    accent: 'Keep one stock count.',
    intro:
      'Follow one shirt from your counter to a Telegram cart. See exactly how each sale changes the stock on your shelf.',
    start: 'Try the stock demo',
    more: 'Explore features',
    sample: 'Demo shop',
    ledger: 'Inventory ledger',
    item: 'Classic cotton tee',
    variant: 'Black / Medium',
    available: 'Available',
    units: 'units',
    history: 'Stock activity',
    events: [
      'Opening balance',
      'Counter sale',
      'Added to Telegram cart',
      'Telegram order confirmed',
    ],
    actions: [
      'Sell one at the counter',
      'Add two to Telegram cart',
      'Confirm Telegram order',
      'Replay demo',
    ],
    heading: 'One shop, from counter to checkout.',
    cards: [
      [
        'Inventory',
        'Track each size and colour',
        'Give every variant its own SKU. See what is available before taking another order.',
      ],
      [
        'Orders',
        'Follow the sale across channels',
        'Review POS, manual, and Telegram orders together, with a distinct status for each payment.',
      ],
      [
        'Payments',
        'Review local payments',
        'Check KBZPay and WavePay slips before marking a payment as paid. Record cash on delivery separately.',
      ],
    ],
    faq: 'Seller questions',
    answers: [
      [
        'When does the stock count change?',
        'In this demo a completed counter sale or confirmed Telegram order reduces stock. Adding an item to a cart keeps the available quantity the same.',
      ],
      [
        'How does payment verification work?',
        'For KBZPay and WavePay, the customer sends a transfer slip. Staff check the payment and update its status independently of delivery.',
      ],
      [
        'Can customers choose pickup or delivery?',
        'The planned Telegram checkout supports pickup and delivery, with township, address, and delivery fee for delivery orders.',
      ],
    ],
    previewCta: 'Preview dashboard',
    navLabel: 'Navigation',
    switchLabel: 'မြန်မာ',
    switchLangAttr: 'my',
  },
  my: {
    pageTitle: 'All in One · ဆိုင်နှင့် Telegram အရောင်းစီမံခန့်ခွဲမှု',
    features: 'လုပ်ဆောင်ချက်များ',
    questions: 'မေးခွန်းများ',
    demo: 'လက်ကျန်နမူနာ',
    headline: 'ဆိုင်မှာရောင်းရောင်း၊ Telegram မှာရောင်းရောင်း',
    accent: 'လက်ကျန်စာရင်း တစ်ခုတည်း။',
    intro: 'ဆိုင်ကောင်တာနဲ့ Telegram မှာ အင်္ကျီရောင်းတဲ့အခါ လက်ကျန်ဘယ်လိုပြောင်းသွားလဲဆိုတာ ကိုယ်တိုင်စမ်းကြည့်ပါ။',
    start: 'နမူနာ စမ်းကြည့်ရန်',
    more: 'လုပ်ဆောင်ချက်များ',
    sample: 'နမူနာဆိုင်',
    ledger: 'ကုန်လက်ကျန်စာရင်း',
    item: 'ချည်သား တီရှပ်',
    variant: 'အနက် / အလတ်',
    available: 'ရနိုင်သော လက်ကျန်',
    units: 'ထည်',
    history: 'ကုန်လှုပ်ရှားမှု',
    events: ['အစလက်ကျန်', 'ကောင်တာမှ ရောင်းချမှု', 'Telegram ခြင်းထဲ ထည့်ထားသည်', 'Telegram အော်ဒါ အတည်ပြုပြီး'],
    actions: [
      'ကောင်တာမှာ တစ်ထည်ရောင်းရန်',
      'Telegram ခြင်းထဲ နှစ်ထည်ထည့်ရန်',
      'Telegram အော်ဒါ အတည်ပြုရန်',
      'ပြန်စမ်းကြည့်ရန်',
    ],
    heading: 'ကုန်လက်ကျန်မှ အရောင်းအထိ',
    cards: [
      [
        'ကုန်စာရင်း',
        'အရွယ်အစား၊ အရောင်အလိုက် စစ်ဆေးပါ',
        'အမျိုးအစားတစ်ခုစီကို SKU သတ်မှတ်ပြီး အော်ဒါမယူမီ ရနိုင်တဲ့ အရေအတွက်ကို ကြည့်ပါ။',
      ],
      [
        'အော်ဒါများ',
        'အရောင်းလမ်းကြောင်းစုံကို ကြည့်ပါ',
        'POS၊ Telegram နဲ့ ကိုယ်တိုင်ထည့်ထားတဲ့ အော်ဒါတွေကို စုစည်းကြည့်ပြီး ငွေပေးချေမှု အခြေအနေကို သီးခြားစစ်ပါ။',
      ],
      [
        'ငွေပေးချေမှု',
        'ငွေလွှဲမှတ်တမ်း စစ်ဆေးပါ',
        'KBZPay နဲ့ WavePay ငွေလွှဲပြေစာကို စစ်ဆေးပြီးမှ ငွေရပြီးအဖြစ် မှတ်ပါ။ အိမ်အရောက် ငွေချေမှုကိုလည်း သီးခြားမှတ်ပါ။',
      ],
    ],
    faq: 'ဆိုင်ရှင်များ မေးလေ့ရှိသည်များ',
    answers: [
      [
        'လက်ကျန်က ဘယ်အချိန်မှာ ပြောင်းလဲသလဲ။',
        'နမူနာမှာ ကောင်တာက ရောင်းလိုက်တဲ့အခါ ဒါမှမဟုတ် Telegram အော်ဒါကို အတည်ပြုတဲ့အခါ လက်ကျန် လျော့သွားပါတယ်။ ခြင်းထဲထည့်ရုံနဲ့ လက်ကျန် မပြောင်းပါ။',
      ],
      [
        'ငွေလွှဲမှုကို ဘယ်လို စစ်ဆေးသလဲ။',
        'ဝယ်သူက KBZPay သို့မဟုတ် WavePay ပြေစာကို ပို့ပေးပါတယ်။ ဝန်ထမ်းက စစ်ဆေးပြီး ငွေပေးချေမှု အခြေအနေကို ပို့ဆောင်မှုနဲ့ သီးခြား မှတ်တမ်းတင်ပါ။',
      ],
      [
        'ဆိုင်မှာ လာယူလို့ ရမလား။',
        'စီစဉ်ထားတဲ့ Telegram အော်ဒါစနစ်မှာ ဆိုင်လာယူခြင်းနဲ့ အိမ်အရောက်ပို့ခြင်းကို ရွေးနိုင်ပါမယ်။ ပို့ဆောင်ဖို့ မြို့နယ်၊ လိပ်စာနဲ့ ပို့ခကို မှတ်တမ်းတင်ပါမယ်။',
      ],
    ],
    previewCta: 'နမူနာ ဒက်ရှ်ဘုတ်ကို ကြည့်ရန်',
    navLabel: 'လမ်းညွှန်',
    switchLabel: 'English',
    switchLangAttr: 'en',
  },
}
