/* بوابة أدوات مو تك — بيانات الأدوات ودوال البحث (منطق نقي). */

export const TOOLS = [
  { slug: 'motech-utm-builder', name: 'باني روابط UTM', group: 'محتوى', desc: 'تبني رابط حملة بمعايير UTM وتعرف كل حملة جابت زيارات منين.', tags: ['utm', 'حملات'] },
  { slug: 'motech-social-studio', name: 'استوديو صور السوشيال', group: 'محتوى', desc: 'تصمّم صورة بوست أو ستوري أو غلاف يوتيوب وتنزّلها PNG أو JPG.', tags: ['تصميم', 'سوشيال'] },
  { slug: 'motech-subtitle-studio', name: 'محرر الترجمة والكبشن', group: 'محتوى', desc: 'تفتح SRT أو VTT وتعدّل التوقيت والنص على الفيديو وتصدّر.', tags: ['ترجمة', 'فيديو'] },
  { slug: 'motech-content-calendar', name: 'تقويم المحتوى', group: 'محتوى', desc: 'توزّع منشورات الشهر على أيام ومنصات ومحاور بفكرة لكل يوم، وتصدّر CSV أو Markdown.', tags: ['تخطيط', 'سوشيال'] },
  { slug: 'motech-hr-kit', name: 'مستندات الموارد البشرية', group: 'أعمال', desc: 'إنذار وشهادة خبرة وعرض عمل بالعربي، والراتب مكتوب بالحروف.', tags: ['hr', 'مستندات'] },
  { slug: 'motech-cv-builder', name: 'مولّد سيرة ذاتية عربي', group: 'أعمال', desc: 'تكتب بياناتك وتشوف السيرة بتتكوّن وتطبعها PDF نضيف.', tags: ['سيرة ذاتية', 'توظيف'] },
  { slug: 'motech-invoice-maker', name: 'مولّد فواتير', group: 'أعمال', desc: 'فاتورة أو عرض سعر ببنود وضريبة وخصم، والإجمالي بالحروف.', tags: ['فاتورة', 'محاسبة'] },
  { slug: 'motech-salary-calculator', name: 'حاسبة راتب صافي', group: 'أعمال', desc: 'من الإجمالي لصافي الراتب بتأمين وضريبة تصاعدية، وكل خطوة ظاهرة.', tags: ['راتب', 'ضرائب'] },
  { slug: 'motech-loan-calculator', name: 'حاسبة تمويل وتقسيط', group: 'أعمال', desc: 'قسطك الشهري وإجمالي الفوايد وجدول السداد كامل.', tags: ['تمويل', 'حاسبة'] },
  { slug: 'motech-hijri-date', name: 'محوّل التاريخ الهجري', group: 'أعمال', desc: 'تحويل بين الهجري والميلادي في الاتجاهين مع يوم الأسبوع.', tags: ['هجري', 'تاريخ'] },
  { slug: 'motech-knowledge-base', name: 'قاعدة معرفة الفريق', group: 'أعمال', desc: 'أسئلة الفريق وسياساته في مكان واحد ببحث عربي فوري وتصدير Markdown.', tags: ['معرفة', 'فريق'] },
  { slug: 'motech-image-toolbox', name: 'صندوق أدوات الصور', group: 'صور وPDF', desc: 'ضغط وتصغير وتحويل WebP وعلامة مائية لعشرات الصور مرة واحدة.', tags: ['صور', 'ضغط'] },
  { slug: 'motech-images-to-pdf', name: 'صور إلى PDF', group: 'صور وPDF', desc: 'صورك في PDF واحد بمقاس ورق وهوامش وترتيب، مع معاينة.', tags: ['pdf', 'صور'] },
  { slug: 'motech-pdf-toolkit', name: 'أدوات PDF', group: 'صور وPDF', desc: 'دمج واستخراج صفحات وترتيب وتدوير، كله في المتصفح.', tags: ['pdf', 'دمج'] },
  { slug: 'motech-video-kit', name: 'مونتاج سريع', group: 'فيديو', desc: 'تقص فيديو من غير رفع، وتحوّل صورك لفيديو.', tags: ['فيديو', 'قص'] },
  { slug: 'motech-video-editor', name: 'محرّر فيديو', group: 'فيديو', desc: 'تركّب مقاطع وتقصّها وتكتب نصوص وتضيف موسيقى وتصدّر فيديو واحد.', tags: ['فيديو', 'مونتاج'] },
  { slug: 'motech-page-studio', name: 'صانع صفحات الهبوط', group: 'ويب', desc: 'بريف قصير يديك صفحة هبوط عربية كاملة في ملف HTML واحد.', tags: ['هبوط', 'html'] },
  { slug: 'motech-qr-studio', name: 'مولّد QR', group: 'ويب', desc: 'كود QR لرابط أو نص أو واي فاي أو جهة اتصال، PNG أو SVG.', tags: ['qr', 'كود'] },
  { slug: 'motech-api-studio', name: 'مولّد API', group: 'ويب', desc: 'توصّف مواردك وتاخد كود Worker وOpenAPI وصفحة توثيق.', tags: ['api', 'توثيق'] },
  { slug: 'motech-brand-kit', name: 'مولّد هوية بصرية', group: 'ويب', desc: 'لوحة ألوان مقروءة ومونوجرام SVG ومتغيرات CSS جاهزة.', tags: ['هوية', 'ألوان'] },
];

export const GROUPS = ['الكل', 'محتوى', 'أعمال', 'صور وPDF', 'فيديو', 'ويب'];

export function liveUrl(slug) {
  return `https://motechacademyeg.github.io/${slug}/`;
}

export function repoUrl(slug) {
  return `https://github.com/motechacademyeg/${slug}`;
}

export function searchTools(query, tools = TOOLS) {
  const q = String(query ?? '').trim().toLowerCase();
  if (!q) return tools;
  return tools.filter((tool) =>
    [tool.name, tool.desc, tool.group, ...tool.tags].join(' ').toLowerCase().includes(q));
}

export function byGroup(group, tools = TOOLS) {
  if (!group || group === 'الكل') return tools;
  return tools.filter((tool) => tool.group === group);
}
