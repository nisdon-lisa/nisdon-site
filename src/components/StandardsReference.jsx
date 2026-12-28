const localizedCopy = {
  en: ['GLOBAL COMPLIANCE SUPPORT', 'Standards-led safety footwear sourcing.', 'Target standards and documentation', 'NISDON can review catalogue constructions against buyer-specified market requirements and prepare the matching test-report and certification scope for order confirmation.', 'These references are sourcing targets, not a certification claim for every catalogue model. Final markings require the matching construction and valid supporting documents.', 'Legacy search reference: SRC (EN ISO 20345:2011). Confirm the applicable edition before ordering.'],
  zh: ['全球合规支持', '按国际标准开展劳保鞋采购。', '目标标准与文件确认', 'NISDON可根据买家指定的市场标准审核产品结构，并在订单确认阶段匹配测试报告及认证范围。', '以下为采购目标标准，并不代表每一款目录产品均已获得认证；最终标识须以对应结构和有效文件为准。', '旧版搜索参考：SRC（EN ISO 20345:2011）。下单前请确认适用版本。'],
  ar: ['دعم الامتثال العالمي', 'توريد أحذية السلامة وفق المعايير.', 'المعايير المستهدفة والوثائق', 'يمكن لـ NISDON مراجعة بنية المنتج وفق متطلبات السوق التي يحددها المشتري وتأكيد نطاق الاختبارات والشهادات مع الطلب.', 'هذه مراجع مستهدفة للتوريد وليست ادعاءً بأن كل موديل معتمد. تتطلب العلامات النهائية بنية مطابقة ووثائق سارية.', 'مرجع بحث قديم: SRC ‏(EN ISO 20345:2011). يجب تأكيد الإصدار المعمول به قبل الطلب.'],
  de: ['GLOBALE COMPLIANCE-UNTERSTÜTZUNG', 'Beschaffung nach internationalen Normen.', 'Zielnormen und Dokumentation', 'NISDON kann Katalogkonstruktionen anhand marktbezogener Käuferanforderungen prüfen und Prüfberichte sowie den Zertifizierungsumfang zur Auftragsbestätigung abstimmen.', 'Diese Angaben sind Beschaffungsziele und keine Zertifizierung jedes Modells. Die endgültige Kennzeichnung erfordert passende Konstruktion und gültige Unterlagen.', 'Frühere Suchreferenz: SRC (EN ISO 20345:2011). Vor Bestellung die geltende Ausgabe bestätigen.'],
  it: ['SUPPORTO ALLA CONFORMITÀ GLOBALE', 'Approvvigionamento guidato dagli standard.', 'Standard obiettivo e documentazione', 'NISDON può verificare le costruzioni a catalogo rispetto ai requisiti di mercato indicati dal cliente e definire rapporti di prova e ambito di certificazione in fase d’ordine.', 'Questi riferimenti sono obiettivi di approvvigionamento, non certificazioni di ogni modello. La marcatura finale richiede costruzione corrispondente e documenti validi.', 'Riferimento storico: SRC (EN ISO 20345:2011). Confermare l’edizione applicabile prima dell’ordine.'],
  pl: ['GLOBALNE WSPARCIE ZGODNOŚCI', 'Zakupy obuwia według norm.', 'Normy docelowe i dokumentacja', 'NISDON może zweryfikować konstrukcję katalogową względem wymagań rynku kupującego oraz uzgodnić raporty badań i zakres certyfikacji przy potwierdzeniu zamówienia.', 'Są to docelowe wymagania zakupowe, a nie deklaracja certyfikacji każdego modelu. Oznakowanie wymaga zgodnej konstrukcji i ważnych dokumentów.', 'Starsze oznaczenie: SRC (EN ISO 20345:2011). Przed zamówieniem potwierdź właściwą edycję.'],
  vi: ['HỖ TRỢ TUÂN THỦ TOÀN CẦU', 'Tìm nguồn giày theo tiêu chuẩn quốc tế.', 'Tiêu chuẩn mục tiêu và hồ sơ', 'NISDON có thể rà soát cấu trúc sản phẩm theo yêu cầu thị trường của người mua và xác nhận phạm vi báo cáo thử nghiệm, chứng nhận khi chốt đơn.', 'Đây là tiêu chuẩn mục tiêu khi tìm nguồn, không phải tuyên bố mọi mẫu đều được chứng nhận. Nhãn cuối cùng cần đúng cấu trúc và hồ sơ còn hiệu lực.', 'Tham chiếu cũ: SRC (EN ISO 20345:2011). Hãy xác nhận phiên bản áp dụng trước khi đặt hàng.'],
  km: ['ការគាំទ្រអនុលោមភាពសកល', 'ការស្វែងរកស្បែកជើងតាមស្តង់ដារអន្តរជាតិ។', 'ស្តង់ដារគោលដៅ និងឯកសារ', 'NISDON អាចពិនិត្យរចនាសម្ព័ន្ធផលិតផលតាមតម្រូវការទីផ្សាររបស់អ្នកទិញ និងបញ្ជាក់វិសាលភាពរបាយការណ៍សាកល្បង និងវិញ្ញាបនបត្រពេលបញ្ជាទិញ។', 'ទាំងនេះជាស្តង់ដារគោលដៅសម្រាប់ការទិញ មិនមែនជាការអះអាងថាគ្រប់ម៉ូដែលទទួលវិញ្ញាបនបត្រទេ។', 'ឯកសារស្វែងរកចាស់៖ SRC (EN ISO 20345:2011)។ សូមបញ្ជាក់កំណែដែលអនុវត្តមុនបញ្ជាទិញ។'],
};

const standards = [
  ['EN / ISO', 'EN ISO 20345 · ISO 20345:2021 + Amd 1:2024', 'S1P · S3 · SR'],
  ['USA', 'ASTM F2413-24', 'Impact · compression · PR · EH · SD options'],
  ['CANADA', 'CSA Z195', 'Protective footwear requirements'],
];

const directProductLabels = ['EN ISO 20345 S1P', 'EN ISO 20345 S3', 'EN ISO 20345 SRC*', 'ASTM F2413', 'CSA Z195'];

export default function StandardsReference({ language = 'en', compact = false }) {
  const [kicker, homeTitle, productTitle, text, note, legacy] = localizedCopy[language] ?? localizedCopy.en;
  const titleId = compact ? 'product-standards-title' : 'home-standards-title';
  if (compact) {
    return (
      <section className="standards-reference standards-reference--compact" aria-labelledby={titleId}>
        <div className="standards-reference-heading"><p>{kicker}</p><h2 id={titleId}>{productTitle}</h2></div>
        <div className="product-standard-labels" aria-label="International safety footwear standard references">{directProductLabels.map((label) => <strong className="force-ltr" key={label}>{label}</strong>)}</div>
        <p className="standards-reference-note">{note}</p>
      </section>
    );
  }
  return (
    <section className="standards-reference" aria-labelledby={titleId}>
      <div className="standards-reference-heading"><p>{kicker}</p><h2 id={titleId}>{homeTitle}</h2><div>{text}</div></div>
      <div className="standards-reference-grid">{standards.map(([market, standard, classes]) => <article key={market}><span>{market}</span><strong className="force-ltr">{standard}</strong><small>{classes}</small></article>)}</div>
      <div className="mobile-swipe-hint" aria-hidden="true"><i /><i /><i /><span>→</span></div>
      <p className="standards-reference-note">{note}</p>
      <p className="standards-reference-legacy">{legacy}</p>
    </section>
  );
}
