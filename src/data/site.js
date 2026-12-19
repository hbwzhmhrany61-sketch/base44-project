export const NAV_LINKS = [
  { label: 'خانه', to: '/' },
  { label: 'املاک', to: '/properties' },
  { label: 'درباره ما', to: '/about' },
  { label: 'خدمات', to: '/services' },
  { label: 'تیم', to: '/team' },
  { label: 'تماس', to: '/contact' },
]

export const CONTACT = {
  phone: '۰۲۱ ۲۲۹۰ ۴۵۶۷',
  phoneHref: 'tel:+982122904567',
  email: 'hello@horizonproperties.com',
  address: 'تهران، خیابان ولیعصر، برج نگین، طبقه ۱۲',
  hours: 'شنبه تا چهارشنبه، ۹:۰۰ تا ۱۸:۰۰',
}

export const TRUST = [
  { icon: 'diamond', title: 'املاک ممتاز', text: 'خانه‌های معماری‌شده و منتخب' },
  { icon: 'shield', title: 'امن و مطمئن', text: 'احراز مالکیت و پرداخت امانی' },
  { icon: 'support', title: 'پشتیبانی اختصاصی', text: 'یک مشاور، از آغاز تا پایان' },
  { icon: 'globe', title: 'سرمایه‌گذاری جهانی', text: 'بازارهای ممتاز در سراسر جهان' },
]

export const SERVICES = [
  {
    id: 'luxury-home-sales',
    n: '۰۱',
    title: 'فروش خانه‌های لوکس',
    text: 'نمایندگی محرمانه برای خریداران و فروشندگان خانه‌های شاخص معماری، از نخستین بازدید تا امضای قرارداد.',
  },
  {
    id: 'property-investment',
    n: '۰۲',
    title: 'سرمایه‌گذاری در املاک',
    text: 'راهبرد خرید بازدهی‌محور در بازارهای مسکونی ممتاز، مبتنی بر داده‌های واقعی و نه گمانه‌زنی.',
  },
  {
    id: 'property-marketing',
    n: '۰۳',
    title: 'بازاریابی املاک',
    text: 'عکاسی ادیتوریال، فیلم و کمپین‌های هدفمند که خانه را آن‌گونه که شایسته است نشان می‌دهد.',
  },
  {
    id: 'real-estate-advisory',
    n: '۰۴',
    title: 'مشاوره املاک',
    text: 'مشاوره مستقل درباره ساختار سبد دارایی، زمان‌بندی و پرسش‌های مالیاتی و حقوقی مرتبط با آن.',
  },
  {
    id: 'property-valuation',
    n: '۰۵',
    title: 'ارزیابی ملک',
    text: 'ارزیابی‌های مستند و سنجیده برای بانک‌ها، املاک موروثی و مالکانی که قصد جابه‌جایی دارند.',
  },
  {
    id: 'relocation-services',
    n: '۰۶',
    title: 'خدمات اسکان',
    text: 'راهنمایی محله، بررسی مدارس و امور خانوار برای مشتریانی که از خارج از کشور بازمی‌گردند.',
  },
]

export const TEAM = [
  {
    slug: 'daniel-morgan',
    name: 'دانیال مرادی',
    role: 'مدیرعامل',
    image: null,
    phone: '۰۲۱ ۲۲۹۰ ۴۵۶۷',
    email: 'daniel@horizonproperties.com',
    bio: 'دو دهه مشاوره به مشتریان خصوصی در حوزه املاک شاخص معماری، با تمرکز بر معاملات ساحلی و عمارت‌ها.',
  },
  {
    slug: 'olivia-carter',
    name: 'الهام رستمی',
    role: 'مشاور املاک لوکس',
    image: null,
    phone: '۰۲۱ ۲۲۹۰ ۴۵۶۸',
    email: 'olivia@horizonproperties.com',
    bio: 'متخصص خانه‌های طراح‌محور؛ مشتریان را با معماری‌ای همراه می‌کند که ارزشش را حفظ می‌کند.',
  },
  {
    slug: 'james-wilson',
    name: 'کامران نیک‌زاد',
    role: 'مشاور سرمایه‌گذاری',
    image: null,
    phone: '۰۲۱ ۲۲۹۰ ۴۵۶۹',
    email: 'james@horizonproperties.com',
    bio: 'سبدهای سرمایه‌گذاری مسکونی برای خانواده‌ها و صندوق‌ها می‌سازد؛ از یک دارایی تا دارایی‌های چندبازاری.',
  },
  {
    slug: 'sophia-bennett',
    name: 'سارا بهرامی',
    role: 'کارشناس ارشد املاک',
    image: null,
    phone: '۰۲۱ ۲۲۹۰ ۴۵۷۰',
    email: 'sophia@horizonproperties.com',
    bio: 'مشتریان در حال جابه‌جایی را از بررسی محله تا تحویل نهایی خانه همراهی می‌کند.',
  },
]

export const getAgent = (slug) => TEAM.find((member) => member.slug === slug) ?? TEAM[0]

export const STATS = [
  { value: '۲۰+', label: 'سال تجربه' },
  { value: '۱۰ هزار+', label: 'مشتری راضی' },
  { value: '۵۰+', label: 'موقعیت جهانی' },
]

export const VALUES = [
  {
    icon: 'compass',
    title: 'گزینش سنجیده',
    text: 'تنها بخشی از خانه‌هایی را که به ما پیشنهاد می‌شود فهرست می‌کنیم. هر ملک برای معماری، موقعیت و ارزش پایدارش انتخاب می‌شود.',
  },
  {
    icon: 'shield',
    title: 'شفافیت کامل',
    text: 'قیمت روشن، سابقه مستند و مشاوره صادقانه — حتی وقتی پاسخ صادقانه صبر کردن است.',
  },
  {
    icon: 'key',
    title: 'همراهی مادام‌العمر',
    text: 'رابطه ما از لحظه تحویل آغاز می‌شود. مشاوره بازسازی، اجاره و فروش تا زمانی که مالک هستید با شما می‌ماند.',
  },
]

export const PROCESS = [
  { n: '۰۱', title: 'مشاوره', text: 'گفت‌وگویی خصوصی درباره اینکه ملک چه کاری باید برای شما انجام دهد.' },
  { n: '۰۲', title: 'فهرست منتخب', text: 'فهرستی کوتاه و سنجیده از خانه‌ها — در بازار و خارج از بازار — که واقعاً مناسب‌اند.' },
  { n: '۰۳', title: 'بازدید خصوصی', text: 'دسترسی بی‌شتاب، هماهنگ با برنامه و محرمانگی شما.' },
  { n: '۰۴', title: 'نهایی‌سازی و پس از آن', text: 'مذاکره، بررسی‌های قانونی و همراهی مطمئن تا پایان معامله.' },
]

export const SOCIALS = [
  { label: 'اینستاگرام', icon: 'instagram', href: 'https://instagram.com' },
  { label: 'لینکدین', icon: 'linkedin', href: 'https://linkedin.com' },
  { label: 'فیسبوک', icon: 'facebook', href: 'https://facebook.com' },
  { label: 'ایکس', icon: 'x', href: 'https://x.com' },
]
