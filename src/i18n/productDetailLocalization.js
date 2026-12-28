const SUPPORTED = new Set(['zh', 'ar', 'vi', 'de', 'pl', 'km', 'it']);

const COPY = {
  zh: {
    titles: { steel: '钢包头防刺穿劳保鞋', composite: '复合包头防刺穿劳保鞋', insulation: '{voltage} 电绝缘钢包头劳保鞋', antistatic: '防静电钢包头劳保鞋', general: '工业劳保鞋' },
    description: '适用于建筑工地、工厂、仓库和车间。该款劳保鞋采用{protection}，鞋面为{upper}，搭配{outsole}，兼顾耐用性、稳定抓地力和长时间穿着舒适度。下单前请根据目标市场确认适用标准、认证范围和检测报告。支持 OEM/ODM 定制。',
    protection: { steel: '钢包头和防刺穿中底', composite: '复合包头和防刺穿中底', insulation: '{voltage} 电绝缘结构、钢包头和防刺穿中底', antistatic: '防静电结构、钢包头和防刺穿中底', general: '工业防护结构' },
    highlights: ['防护包头有助于降低高强度工作环境中的前足冲击风险', '防刺穿中底有助于阻挡钉子、金属碎片和尖锐杂物', '{upper}兼顾耐用支撑与日常穿着舒适度', '{outsole}提供稳定抓地力、缓冲和耐磨性能'],
    upper: { microfiber: '超纤皮革鞋面', suede: '反绒皮鞋面', knit: '透气飞织鞋面', mesh: '透气网布鞋面', leather: '皮革鞋面', synthetic: '耐磨合成革鞋面', default: '耐用鞋面' },
    outsole: { rubber: '橡胶大底', eva: '轻量缓震 EVA 大底', pu: '防滑注塑 PU 大底', default: '防滑耐磨大底' },
    function: { steel: '钢包头 + 防刺穿中底', composite: '复合包头 + 防刺穿中底', insulation: '钢包头 + 防刺穿中底 + {voltage} 电绝缘', antistatic: '钢包头 + 防刺穿中底 + 防静电结构', general: '工业防护结构' },
  },
  ar: {
    titles: { steel: 'حذاء أمان بمقدمة فولاذية ونعل مقاوم للثقب', composite: 'حذاء أمان بمقدمة مركبة ونعل مقاوم للثقب', insulation: 'حذاء أمان عازل كهربائياً {voltage} بمقدمة فولاذية', antistatic: 'حذاء أمان مضاد للكهرباء الساكنة بمقدمة فولاذية', general: 'حذاء أمان صناعي' },
    description: 'مصمم لمواقع البناء والمصانع والمستودعات وورش العمل. يجمع هذا الحذاء بين {protection} و{upper} مع {outsole} لتوفير المتانة والثبات والراحة خلال فترات العمل الطويلة. يرجى تأكيد المعايير والشهادات وتقارير الاختبار المطلوبة للسوق المستهدف قبل الطلب. تتوفر خدمة التخصيص OEM/ODM.',
    protection: { steel: 'مقدمة فولاذية وطبقة وسطى مقاومة للثقب', composite: 'مقدمة مركبة وطبقة وسطى مقاومة للثقب', insulation: 'عزل كهربائي {voltage} ومقدمة فولاذية وطبقة وسطى مقاومة للثقب', antistatic: 'بنية مضادة للكهرباء الساكنة ومقدمة فولاذية وطبقة وسطى مقاومة للثقب', general: 'بنية حماية صناعية' },
    highlights: ['تساعد مقدمة الحماية على تقليل مخاطر الصدمات في بيئات العمل الشاقة', 'تساعد الطبقة الوسطى المقاومة للثقب على الحماية من المسامير والشظايا الحادة', 'يوفر {upper} دعماً متيناً وراحة عملية', 'يوفر {outsole} ثباتاً وتوسيداً ومقاومة للاهتراء'],
    upper: { microfiber: 'جزء علوي من جلد الألياف الدقيقة', suede: 'جزء علوي من جلد الشمواه', knit: 'جزء علوي محبوك جيد التهوية', mesh: 'جزء علوي شبكي جيد التهوية', leather: 'جزء علوي جلدي', synthetic: 'جزء علوي من جلد صناعي مقاوم للاهتراء', default: 'جزء علوي متين' },
    outsole: { rubber: 'نعل خارجي مطاطي', eva: 'نعل خارجي EVA خفيف وممتص للصدمات', pu: 'نعل خارجي PU محقون ومقاوم للانزلاق', default: 'نعل خارجي متين ومقاوم للانزلاق' },
    function: { steel: 'مقدمة فولاذية + طبقة وسطى مقاومة للثقب', composite: 'مقدمة مركبة + طبقة وسطى مقاومة للثقب', insulation: 'مقدمة فولاذية + طبقة وسطى مقاومة للثقب + عزل كهربائي {voltage}', antistatic: 'مقدمة فولاذية + طبقة وسطى مقاومة للثقب + بنية مضادة للكهرباء الساكنة', general: 'حماية صناعية' },
  },
  vi: {
    titles: { steel: 'Giày bảo hộ mũi thép chống đâm xuyên', composite: 'Giày bảo hộ mũi composite chống đâm xuyên', insulation: 'Giày bảo hộ mũi thép cách điện {voltage}', antistatic: 'Giày bảo hộ mũi thép chống tĩnh điện', general: 'Giày bảo hộ công nghiệp' },
    description: 'Phù hợp cho công trường xây dựng, nhà máy, kho hàng và xưởng sản xuất. Mẫu giày này kết hợp {protection}, thân giày {upper} và {outsole}, mang lại độ bền, độ bám ổn định và sự thoải mái trong ca làm việc dài. Vui lòng xác nhận tiêu chuẩn, phạm vi chứng nhận và báo cáo thử nghiệm cho thị trường mục tiêu trước khi đặt hàng. Có hỗ trợ tùy chỉnh OEM/ODM.',
    protection: { steel: 'mũi thép và lớp giữa chống đâm xuyên', composite: 'mũi composite và lớp giữa chống đâm xuyên', insulation: 'kết cấu cách điện {voltage}, mũi thép và lớp giữa chống đâm xuyên', antistatic: 'kết cấu chống tĩnh điện, mũi thép và lớp giữa chống đâm xuyên', general: 'kết cấu bảo vệ công nghiệp' },
    highlights: ['Mũi bảo vệ giúp giảm nguy cơ va đập ở phần trước bàn chân', 'Lớp giữa chống đâm xuyên giúp bảo vệ khỏi đinh và mảnh sắc nhọn', '{upper} mang lại độ bền và sự thoải mái thiết thực', '{outsole} hỗ trợ độ bám, giảm chấn và độ bền khi sử dụng hằng ngày'],
    upper: { microfiber: 'bằng da microfiber', suede: 'bằng da lộn', knit: 'dệt kim thoáng khí', mesh: 'lưới thoáng khí', leather: 'bằng da', synthetic: 'bằng da tổng hợp chống mài mòn', default: 'bền chắc' },
    outsole: { rubber: 'đế ngoài cao su', eva: 'đế ngoài EVA nhẹ và giảm chấn', pu: 'đế ngoài PU đúc chống trượt', default: 'đế ngoài chống trượt, chống mài mòn' },
    function: { steel: 'Mũi thép + lớp giữa chống đâm xuyên', composite: 'Mũi composite + lớp giữa chống đâm xuyên', insulation: 'Mũi thép + lớp giữa chống đâm xuyên + cách điện {voltage}', antistatic: 'Mũi thép + lớp giữa chống đâm xuyên + chống tĩnh điện', general: 'Bảo vệ công nghiệp' },
  },
  de: {
    titles: { steel: 'Sicherheitsschuhe mit Stahlkappe und Durchtrittschutz', composite: 'Sicherheitsschuhe mit Verbundkappe und Durchtrittschutz', insulation: '{voltage} isolierte Sicherheitsschuhe mit Stahlkappe', antistatic: 'Antistatische Sicherheitsschuhe mit Stahlkappe', general: 'Industrie-Sicherheitsschuhe' },
    description: 'Geeignet für Baustellen, Fabriken, Lagerhallen und Werkstätten. Dieses Modell kombiniert {protection}, ein {upper} und eine {outsole} für Haltbarkeit, sicheren Stand und Komfort bei langen Schichten. Bitte bestätigen Sie vor der Bestellung die geltenden Normen, den Zertifizierungsumfang und die Prüfberichte für den Zielmarkt. OEM/ODM-Anpassung ist verfügbar.',
    protection: { steel: 'eine Stahlkappe und eine durchtritthemmende Zwischensohle', composite: 'eine Verbundkappe und eine durchtritthemmende Zwischensohle', insulation: '{voltage} elektrische Isolierung, eine Stahlkappe und eine durchtritthemmende Zwischensohle', antistatic: 'eine antistatische Konstruktion, eine Stahlkappe und eine durchtritthemmende Zwischensohle', general: 'eine industrielle Schutzkonstruktion' },
    highlights: ['Die Schutzkappe reduziert das Stoßrisiko im anspruchsvollen Arbeitsumfeld', 'Die durchtritthemmende Zwischensohle schützt vor Nägeln und scharfkantigen Teilen', 'Das {upper} verbindet haltbaren Halt mit praktischem Komfort', 'Die {outsole} unterstützt Traktion, Dämpfung und täglichen Verschleißschutz'],
    upper: { microfiber: 'Mikrofaserleder-Obermaterial', suede: 'Veloursleder-Obermaterial', knit: 'atmungsaktives Strick-Obermaterial', mesh: 'atmungsaktives Mesh-Obermaterial', leather: 'Leder-Obermaterial', synthetic: 'abriebfestes Kunstleder-Obermaterial', default: 'strapazierfähiges Obermaterial' },
    outsole: { rubber: 'Gummilaufsohle', eva: 'leichte dämpfende EVA-Laufsohle', pu: 'rutschhemmende gespritzte PU-Laufsohle', default: 'rutschhemmende abriebfeste Laufsohle' },
    function: { steel: 'Stahlkappe + durchtritthemmende Zwischensohle', composite: 'Verbundkappe + durchtritthemmende Zwischensohle', insulation: 'Stahlkappe + durchtritthemmende Zwischensohle + {voltage} elektrische Isolierung', antistatic: 'Stahlkappe + durchtritthemmende Zwischensohle + antistatische Konstruktion', general: 'Industrielle Schutzkonstruktion' },
  },
  pl: {
    titles: { steel: 'Obuwie ochronne ze stalowym podnoskiem i ochroną przed przebiciem', composite: 'Obuwie ochronne z kompozytowym podnoskiem i ochroną przed przebiciem', insulation: 'Obuwie ochronne ze stalowym podnoskiem i izolacją {voltage}', antistatic: 'Antystatyczne obuwie ochronne ze stalowym podnoskiem', general: 'Przemysłowe obuwie ochronne' },
    description: 'Przeznaczone do placów budowy, fabryk, magazynów i warsztatów. Ten model łączy {protection}, {upper} oraz {outsole}, zapewniając trwałość, stabilną przyczepność i komfort podczas długich zmian. Przed zamówieniem należy potwierdzić normy, zakres certyfikacji i raporty z badań wymagane na rynku docelowym. Dostępna jest personalizacja OEM/ODM.',
    protection: { steel: 'stalowy podnosek i wkładkę odporną na przebicie', composite: 'kompozytowy podnosek i wkładkę odporną na przebicie', insulation: 'izolację elektryczną {voltage}, stalowy podnosek i wkładkę odporną na przebicie', antistatic: 'konstrukcję antystatyczną, stalowy podnosek i wkładkę odporną na przebicie', general: 'przemysłową konstrukcję ochronną' },
    highlights: ['Podnosek ochronny pomaga ograniczyć ryzyko uderzeń', 'Wkładka odporna na przebicie chroni przed gwoździami i ostrymi odłamkami', '{upper} zapewnia trwałe wsparcie i wygodę', '{outsole} zapewnia przyczepność, amortyzację i odporność na zużycie'],
    upper: { microfiber: 'cholewka ze skóry z mikrofibry', suede: 'cholewka ze skóry zamszowej', knit: 'oddychająca cholewka dzianinowa', mesh: 'oddychająca cholewka z siatki', leather: 'cholewka skórzana', synthetic: 'cholewka z odpornej skóry syntetycznej', default: 'trwała cholewka' },
    outsole: { rubber: 'gumowa podeszwa zewnętrzna', eva: 'lekka amortyzująca podeszwa EVA', pu: 'antypoślizgowa wtryskiwana podeszwa PU', default: 'antypoślizgowa podeszwa odporna na ścieranie' },
    function: { steel: 'Stalowy podnosek + wkładka odporna na przebicie', composite: 'Kompozytowy podnosek + wkładka odporna na przebicie', insulation: 'Stalowy podnosek + wkładka odporna na przebicie + izolacja {voltage}', antistatic: 'Stalowy podnosek + wkładka odporna na przebicie + konstrukcja antystatyczna', general: 'Ochrona przemysłowa' },
  },
  km: {
    titles: { steel: 'ស្បែកជើងសុវត្ថិភាពក្បាលដែក និងការពារការចាក់ធ្លុះ', composite: 'ស្បែកជើងសុវត្ថិភាពក្បាលសមាសធាតុ និងការពារការចាក់ធ្លុះ', insulation: 'ស្បែកជើងសុវត្ថិភាពក្បាលដែក អ៊ីសូឡង់ {voltage}', antistatic: 'ស្បែកជើងសុវត្ថិភាពក្បាលដែក ប្រឆាំងអគ្គិសនីស្ថិតិ', general: 'ស្បែកជើងសុវត្ថិភាពឧស្សាហកម្ម' },
    description: 'សមស្របសម្រាប់ការដ្ឋានសំណង់ រោងចក្រ ឃ្លាំង និងរោងជាង។ ម៉ូដែលនេះរួមបញ្ចូល {protection} ជាមួយ {upper} និង{outsole} ដើម្បីផ្តល់ភាពធន់ ការកាន់ជាប់ល្អ និងផាសុកភាពពេលធ្វើការយូរ។ សូមបញ្ជាក់ស្តង់ដារ វិសាលភាពវិញ្ញាបនបត្រ និងរបាយការណ៍សាកល្បងសម្រាប់ទីផ្សារគោលដៅមុនបញ្ជាទិញ។ មានសេវាកម្ម OEM/ODM។',
    protection: { steel: 'ក្បាលដែក និងស្រទាប់កណ្ដាលការពារការចាក់ធ្លុះ', composite: 'ក្បាលសមាសធាតុ និងស្រទាប់កណ្ដាលការពារការចាក់ធ្លុះ', insulation: 'អ៊ីសូឡង់អគ្គិសនី {voltage} ក្បាលដែក និងស្រទាប់កណ្ដាលការពារការចាក់ធ្លុះ', antistatic: 'រចនាសម្ព័ន្ធប្រឆាំងអគ្គិសនីស្ថិតិ ក្បាលដែក និងស្រទាប់កណ្ដាលការពារការចាក់ធ្លុះ', general: 'រចនាសម្ព័ន្ធការពារឧស្សាហកម្ម' },
    highlights: ['ក្បាលការពារជួយកាត់បន្ថយហានិភ័យពីការប៉ះទង្គិច', 'ស្រទាប់កណ្ដាលការពារការចាក់ធ្លុះជួយការពារពីដែកគោល និងវត្ថុមុត', '{upper} ផ្តល់ភាពធន់ និងផាសុកភាព', '{outsole} ផ្តល់ការកាន់ជាប់ ការទប់រំញ័រ និងធន់នឹងការពាក់'],
    upper: { microfiber: 'ផ្នែកខាងលើស្បែកមីក្រូហ្វាយប៊ឺ', suede: 'ផ្នែកខាងលើស្បែកស៊ុយអែត', knit: 'ផ្នែកខាងលើត្បាញខ្យល់ចេញចូល', mesh: 'ផ្នែកខាងលើសំណាញ់ខ្យល់ចេញចូល', leather: 'ផ្នែកខាងលើស្បែក', synthetic: 'ផ្នែកខាងលើស្បែកសិប្បនិម្មិតធន់នឹងការពាក់', default: 'ផ្នែកខាងលើធន់' },
    outsole: { rubber: 'បាតកៅស៊ូ', eva: 'បាត EVA ស្រាល និងទប់រំញ័រ', pu: 'បាត PU ចាក់ពុម្ពការពាររអិល', default: 'បាតការពាររអិល និងធន់នឹងការពាក់' },
    function: { steel: 'ក្បាលដែក + ស្រទាប់កណ្ដាលការពារការចាក់ធ្លុះ', composite: 'ក្បាលសមាសធាតុ + ស្រទាប់កណ្ដាលការពារការចាក់ធ្លុះ', insulation: 'ក្បាលដែក + ស្រទាប់កណ្ដាលការពារការចាក់ធ្លុះ + អ៊ីសូឡង់ {voltage}', antistatic: 'ក្បាលដែក + ស្រទាប់កណ្ដាលការពារការចាក់ធ្លុះ + ប្រឆាំងអគ្គិសនីស្ថិតិ', general: 'ការពារឧស្សាហកម្ម' },
  },
  it: {
    titles: { steel: 'Scarpe antinfortunistiche con puntale in acciaio e protezione antiperforazione', composite: 'Scarpe antinfortunistiche con puntale composito e protezione antiperforazione', insulation: 'Scarpe antinfortunistiche isolate {voltage} con puntale in acciaio', antistatic: 'Scarpe antinfortunistiche antistatiche con puntale in acciaio', general: 'Scarpe antinfortunistiche industriali' },
    description: 'Adatte a cantieri, fabbriche, magazzini e officine. Questo modello combina {protection}, una {upper} e una {outsole} per offrire durata, aderenza stabile e comfort durante i turni prolungati. Prima dell’ordine, confermare le norme applicabili, l’ambito di certificazione e i rapporti di prova richiesti dal mercato di destinazione. È disponibile la personalizzazione OEM/ODM.',
    protection: { steel: 'un puntale in acciaio e un’intersuola antiperforazione', composite: 'un puntale composito e un’intersuola antiperforazione', insulation: 'isolamento elettrico {voltage}, un puntale in acciaio e un’intersuola antiperforazione', antistatic: 'una struttura antistatica, un puntale in acciaio e un’intersuola antiperforazione', general: 'una struttura protettiva industriale' },
    highlights: ['Il puntale protettivo aiuta a ridurre il rischio di urti', 'L’intersuola antiperforazione protegge da chiodi e detriti taglienti', 'La {upper} unisce supporto durevole e comfort pratico', 'La {outsole} offre aderenza, ammortizzazione e resistenza all’usura'],
    upper: { microfiber: 'tomaia in pelle microfibra', suede: 'tomaia in pelle scamosciata', knit: 'tomaia in maglia traspirante', mesh: 'tomaia in rete traspirante', leather: 'tomaia in pelle', synthetic: 'tomaia in pelle sintetica resistente all’usura', default: 'tomaia resistente' },
    outsole: { rubber: 'suola in gomma', eva: 'suola EVA leggera e ammortizzante', pu: 'suola PU iniettata antiscivolo', default: 'suola antiscivolo resistente all’usura' },
    function: { steel: 'Puntale in acciaio + intersuola antiperforazione', composite: 'Puntale composito + intersuola antiperforazione', insulation: 'Puntale in acciaio + intersuola antiperforazione + isolamento {voltage}', antistatic: 'Puntale in acciaio + intersuola antiperforazione + struttura antistatica', general: 'Protezione industriale' },
  },
};

const fill = (text, values) => Object.entries(values).reduce((result, [key, value]) => result.replaceAll(`{${key}}`, value), text);

function classify(product) {
  const source = [product.name, product.function, product.description, ...(product.tags ?? [])].filter(Boolean).join(' ').toLowerCase();
  const voltageValue = source.match(/(?:6|10)\s*k?v/i)?.[0]?.replace(/\D/g, '') ?? '';
  const voltage = voltageValue ? `${voltageValue}kV` : '';
  if (/insulat|electrical|绝缘/.test(source) || voltage) return { kind: 'insulation', voltage: voltage || '10kV' };
  if (/anti[- ]?static|antistatic|esd/.test(source)) return { kind: 'antistatic', voltage: '' };
  if (/composite toe|metal[- ]?free/.test(source)) return { kind: 'composite', voltage: '' };
  if (/steel toe|impact|puncture/.test(source)) return { kind: 'steel', voltage: '' };
  return { kind: 'general', voltage: '' };
}

function materialKey(value = '', type) {
  const source = value.toLowerCase();
  if (type === 'upper') {
    if (/microfiber/.test(source)) return 'microfiber';
    if (/suede/.test(source)) return 'suede';
    if (/knit/.test(source)) return 'knit';
    if (/mesh/.test(source)) return 'mesh';
    if (/synthetic/.test(source)) return 'synthetic';
    if (/leather/.test(source)) return 'leather';
  } else {
    if (/rubber/.test(source)) return 'rubber';
    if (/eva/.test(source)) return 'eva';
    if (/\bpu\b|polyurethane/.test(source)) return 'pu';
  }
  return 'default';
}

export function localizeProductDetail(product, language) {
  if (!SUPPORTED.has(language)) return product;
  const locale = COPY[language];
  const { kind, voltage } = classify(product);
  const upper = locale.upper[materialKey(product.upperMaterial ?? product.description, 'upper')];
  const outsole = locale.outsole[materialKey(product.material ?? product.description, 'outsole')];
  const values = { voltage, upper, outsole };
  const protection = fill(locale.protection[kind], values);

  return {
    ...product,
    name: fill(locale.titles[kind], values),
    description: fill(locale.description, { ...values, protection }),
    highlights: locale.highlights.map((highlight) => fill(highlight, values)),
    function: fill(locale.function[kind], values),
    upperMaterial: upper,
    material: outsole,
  };
}
