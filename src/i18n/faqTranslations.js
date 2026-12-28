const ids = ['customization','quotation','catalogue','moq','samples','standards','lead-time','quality','private-label','production-info','toe-cap-types','puncture-resistance','slip-resistance','electrical-differences','fit-replacement'];
const makeItems = (pairs) => Object.fromEntries(ids.flatMap((id, index) => [
  [`faq.item.${id}.question`, pairs[index][0]],
  [`faq.item.${id}.answer`, pairs[index][1]],
]));

const common = (v) => ({
  'faq.page.eyebrow':v[0], 'faq.page.title':v[1], 'faq.page.copy':v[2], 'faq.page.summary':v[3],
  'faq.page.browse':v[4], 'faq.page.browseCopy':v[5], 'faq.page.questions':v[6], 'faq.page.search':v[7],
  'faq.page.resultCount':v[8], 'faq.page.emptyTitle':v[9], 'faq.page.emptyCopy':v[10], 'faq.page.clear':v[11],
  'faq.topic.all':v[12], 'faq.topic.products':v[13], 'faq.topic.samples':v[14], 'faq.topic.standards':v[15], 'faq.topic.production':v[16], 'faq.topic.professional':v[17],
  'faq.trust.specs.title':v[18], 'faq.trust.specs.copy':v[19], 'faq.trust.export.title':v[20], 'faq.trust.export.copy':v[21], 'faq.trust.quality.title':v[22], 'faq.trust.quality.copy':v[23],
  'faq.form.eyebrow':v[24], 'faq.form.title':v[25], 'faq.form.copy':v[26], 'faq.form.name':v[27], 'faq.form.company':v[28], 'faq.form.email':v[29], 'faq.form.market':v[30], 'faq.form.topic':v[31], 'faq.form.product':v[32], 'faq.form.quantity':v[33], 'faq.form.message':v[34], 'faq.form.privacy':v[35], 'faq.form.submit':v[36], 'faq.form.submitting':v[37],
  'faq.validation.required':v[38], 'faq.validation.email':v[39], 'faq.validation.privacy':v[40],
  'faq.status.success':v[41], 'faq.status.error':v[42], 'faq.status.fallback':v[43].replace('lisa@nisdon.com', 'sales@nisdon.com'),
  'faq.toggle.show':v[44], 'faq.toggle.hide':v[45],
});

const en = {
  ...common(['Buyer support center','Answers before you order.','Practical guidance for sourcing, customization, certification, sampling and delivery.','15 buyer and professional questions','Browse by topic','Choose a purchasing stage or search for a specific question.','Buyer questions','Search questions and answers…','{count} questions','No matching questions','Try another search or clear the selected topic.','Clear filters','All questions','Products & customization','Samples & quotation','Standards & quality','Production & delivery','Professional knowledge','Clear specifications','Confirm requirements before production','Export coordination','Support from enquiry to shipment','Quality visibility','Checks connected to the order','Ask our export team','Still have a question?','Send your product and market details. Our team will reply with a project-specific answer.','Name','Company','Business email','Country or target market','Question topic','Product number or reference model','Expected quantity','Your question','I agree that NISDON may use this information to reply to my enquiry.','Send question','Sending…','This field is required.','Enter a valid business email.','Please confirm the privacy agreement.','Your question has been sent. We will reply by email.','We could not send your question. Your information has been kept so you can try again.','You can also email lisa@nisdon.com.','Show answer: {question}','Hide answer: {question}']),
  ...makeItems([
    ['Can safety footwear be customized?','Yes. Depending on the model and order quantity, we can discuss colours, upper materials, outsole construction, safety features, sizing, branding and packaging. Please send your target market and product requirements for confirmation.'],
    ['How should I request a quotation?','Provide the product number or reference image, required safety standard, protection features, size range, quantity, branding requirements and destination country. Complete information helps us prepare a more accurate quotation.'],
    ['Are catalogue specifications final?','No. Catalogue information is a general reference. Materials, construction, certification requirements and packaging must be confirmed in the final specification sheet before production.'],
    ['What is your minimum order quantity?','The minimum order quantity depends on the product, materials, colour and customization. Standard models generally require a lower quantity than newly developed or fully customized products.'],
    ['Can I order samples before production?','Yes. Samples can be arranged for product evaluation, fitting and specification confirmation. Sample cost and delivery time depend on the model and customization requirements.'],
    ['Which safety standards can you support?','Available standards depend on the selected product and configuration. Tell us your destination market and required standard, such as EN ISO 20345, ASTM or CSA, so we can recommend an appropriate construction.'],
    ['How long does production take?','Production time depends on quantity, materials, customization and the factory schedule. The estimated delivery date is confirmed after samples, specifications and order details are approved.'],
    ['How do you control product quality?','We carry out incoming-material checks, in-process inspections and pre-shipment confirmation. Inspection requirements and records can be agreed according to the product and order.'],
    ['Can you provide private label and custom packaging?','Yes. We can discuss logo application, labels, shoeboxes, cartons and other packaging requirements. Artwork and packaging details must be approved before mass production.'],
    ['What information is required before production?','The final specification, size breakdown, colours, logo artwork, packaging instructions, quantity, shipping marks and applicable safety requirements must be confirmed before production begins.'],
    ['What is the difference between steel, composite and aluminium safety toes?','Steel toes provide proven impact protection and are widely used. Composite toes are metal-free and can reduce thermal conductivity, while aluminium toes can offer a lighter profile. Selection depends on the required standard, workplace hazards, weight target and complete product construction.'],
    ['How does puncture-resistant footwear protect the wearer?','A puncture-resistant insert is placed between the foot and outsole to reduce the risk of sharp objects penetrating from below. Inserts may be metallic or non-metallic, and protection must be verified as part of the complete certified footwear construction.'],
    ['What should buyers know about slip resistance?','Slip performance depends on the outsole compound, tread design, floor surface and contaminants. Test results apply to the tested footwear configuration and do not guarantee protection on every surface, so confirm the intended work environment.'],
    ['Are anti-static, ESD and electrically insulating footwear the same?','No. Anti-static and ESD footwear control electrostatic charge within defined resistance ranges, while electrically insulating footwear reduces electrical current under specified test conditions. They address different risks and are not interchangeable.'],
    ['How should safety footwear fit and when should it be replaced?','Safety footwear should hold the heel securely while allowing toe room and intended work socks. Replace it when the outsole is badly worn, the upper or seams are damaged, protective components are exposed, or after a significant impact that may have affected protection.'],
  ]),
};

const zh = {
  ...common(['采购支持中心','下单前，先找到答案。','围绕采购、定制、认证、样品与交付提供实用说明。','15 个采购与专业问题','按主题浏览','选择采购阶段，或搜索具体问题。','采购商问答','搜索问题与答案…','{count} 个问题','没有匹配的问题','请更换关键词或清除所选主题。','清除筛选','全部问题','产品与定制','样品与报价','标准与质量','生产与交付','专业知识','规格清晰','生产前确认需求','出口协调','从询盘到出货持续支持','质量可见','检验与订单要求相连接','咨询出口团队','还有问题？','请提交产品与市场信息，我们会通过邮件提供针对性回复。','姓名','公司名称','企业邮箱','国家或目标市场','问题主题','产品编号或参考型号','预计数量','您的问题','我同意 NISDON 使用这些信息回复本次询问。','发送问题','发送中…','此项为必填。','请输入有效的企业邮箱。','请确认隐私同意。','问题已发送，我们将通过邮件回复。','发送失败，已保留您填写的内容，请重试。','您也可以发送邮件至 lisa@nisdon.com。','查看答案：{question}','收起答案：{question}']),
  ...makeItems([
    ['劳保鞋可以定制吗？','可以。根据鞋款和订单数量，可讨论颜色、鞋面材料、大底结构、防护功能、尺码、品牌标识和包装。请提供目标市场和产品要求以便确认。'],
    ['如何申请报价？','请提供产品编号或参考图片、所需安全标准、防护功能、尺码范围、数量、品牌要求和目的国家。信息越完整，报价越准确。'],
    ['目录中的规格是最终规格吗？','不是。目录信息仅供一般参考，材料、结构、认证要求和包装须在生产前通过最终规格书确认。'],
    ['最低起订量是多少？','最低起订量取决于产品、材料、颜色和定制要求。标准款通常低于全新开发或完全定制的产品。'],
    ['量产前可以订购样品吗？','可以。样品可用于产品评估、试穿和规格确认，样品费用与交期取决于鞋款和定制要求。'],
    ['可以支持哪些安全标准？','可支持的标准取决于具体产品和配置。请告知目的市场及 EN ISO 20345、ASTM 或 CSA 等所需标准，以便推荐合适结构。'],
    ['生产需要多长时间？','生产周期取决于数量、材料、定制内容和工厂排期。样品、规格及订单信息确认后会给出预计交期。'],
    ['如何控制产品质量？','我们进行来料检查、过程检验和出货前确认，检验要求与记录可根据具体产品和订单约定。'],
    ['可以提供贴牌和定制包装吗？','可以。可讨论商标应用、标签、鞋盒、外箱等包装要求，图稿与包装细节须在量产前确认。'],
    ['生产前需要确认哪些资料？','生产前须确认最终规格、尺码配比、颜色、商标图稿、包装说明、数量、唛头及适用安全要求。'],
    ['钢包头、复合包头和铝包头有什么区别？','钢包头应用广泛并提供成熟的抗冲击保护；复合包头不含金属，可降低导热性；铝包头可实现更轻薄的轮廓。选择取决于标准、作业风险、重量目标和整鞋结构。'],
    ['防刺穿劳保鞋如何提供保护？','防刺穿层位于脚部与大底之间，用于降低尖锐物从鞋底刺入的风险。材料可为金属或非金属，其性能必须在完整认证鞋款结构中验证。'],
    ['采购时应如何理解防滑性能？','防滑表现取决于大底配方、纹路、地面和污染物。测试结果仅适用于受测配置，不能保证所有地面均有效，因此应先确认实际作业环境。'],
    ['防静电、ESD 和电绝缘鞋相同吗？','不同。防静电鞋和 ESD 鞋在规定电阻范围内控制静电荷；电绝缘鞋则在特定测试条件下降低电流通过。它们针对不同风险，不能互相替代。'],
    ['劳保鞋应如何试穿，什么时候需要更换？','鞋跟应固定，同时给脚趾和工作袜留出空间。大底严重磨损、鞋面或缝线破损、防护部件外露，或经历可能影响防护的重大冲击后，应及时更换。'],
  ]),
};

const ar = {
  ...common(['مركز دعم المشترين','إجابات قبل الطلب.','إرشادات عملية للتوريد والتخصيص والشهادات والعينات والتسليم.','15 سؤالاً للمشترين والمتخصصين','تصفح حسب الموضوع','اختر مرحلة الشراء أو ابحث عن سؤال محدد.','أسئلة المشترين','ابحث في الأسئلة والأجوبة…','{count} سؤالاً','لا توجد أسئلة مطابقة','جرّب بحثاً آخر أو امسح الموضوع المحدد.','مسح عوامل التصفية','كل الأسئلة','المنتجات والتخصيص','العينات وعروض الأسعار','المعايير والجودة','الإنتاج والتسليم','معرفة مهنية','مواصفات واضحة','تأكيد المتطلبات قبل الإنتاج','تنسيق التصدير','دعم من الاستفسار إلى الشحن','وضوح الجودة','فحوص مرتبطة بالطلب','اسأل فريق التصدير','هل لديك سؤال؟','أرسل تفاصيل المنتج والسوق وسنرد بإجابة مناسبة للمشروع.','الاسم','الشركة','البريد الإلكتروني للعمل','الدولة أو السوق المستهدف','موضوع السؤال','رقم المنتج أو الطراز المرجعي','الكمية المتوقعة','سؤالك','أوافق على استخدام NISDON لهذه المعلومات للرد على استفساري.','إرسال السؤال','جارٍ الإرسال…','هذا الحقل مطلوب.','أدخل بريداً إلكترونياً صالحاً للعمل.','يرجى تأكيد الموافقة على الخصوصية.','تم إرسال سؤالك وسنرد عبر البريد الإلكتروني.','تعذر الإرسال. احتفظنا بالمعلومات لتتمكن من المحاولة مجدداً.','يمكنك أيضاً مراسلة lisa@nisdon.com.','إظهار الإجابة: {question}','إخفاء الإجابة: {question}']),
  ...makeItems([
    ['هل يمكن تخصيص أحذية السلامة؟','نعم. وفقاً للطراز والكمية يمكن مناقشة الألوان والخامات وبنية النعل ووظائف الحماية والمقاسات والعلامة والتعبئة.'],
    ['كيف أطلب عرض سعر؟','أرسل رقم المنتج أو صورة مرجعية والمعيار ووظائف الحماية والمقاسات والكمية ومتطلبات العلامة ودولة الوجهة.'],
    ['هل مواصفات الكتالوج نهائية؟','لا. معلومات الكتالوج مرجع عام، ويجب تأكيد الخامات والبناء والشهادات والتعبئة في المواصفة النهائية قبل الإنتاج.'],
    ['ما الحد الأدنى للطلب؟','يعتمد على المنتج والخامات واللون والتخصيص. غالباً تتطلب الطرازات القياسية كمية أقل من التطوير الجديد.'],
    ['هل يمكن طلب عينات قبل الإنتاج؟','نعم، للتقييم والملاءمة وتأكيد المواصفات. تعتمد التكلفة والمدة على الطراز والتخصيص.'],
    ['ما معايير السلامة التي تدعمونها؟','يعتمد ذلك على المنتج والتكوين. أخبرنا بالسوق والمعيار مثل EN ISO 20345 أو ASTM أو CSA.'],
    ['كم يستغرق الإنتاج؟','تعتمد المدة على الكمية والخامات والتخصيص وجدول المصنع، وتؤكد بعد اعتماد العينات والمواصفات.'],
    ['كيف تراقبون الجودة؟','نجري فحص المواد وفحوص العملية والتأكيد قبل الشحن وفق المنتج والطلب.'],
    ['هل توفرون علامة خاصة وتعبئة مخصصة؟','نعم، يمكن مناقشة الشعار والملصقات والعلب والكرتون، مع اعتماد الرسومات قبل الإنتاج.'],
    ['ما المعلومات المطلوبة قبل الإنتاج؟','يجب تأكيد المواصفة والمقاسات والألوان والشعار والتعبئة والكمية وعلامات الشحن ومتطلبات السلامة.'],
    ['ما الفرق بين مقدمة الصلب والمركبة والألمنيوم؟','الصلب واسع الاستخدام، والمركبة خالية من المعدن وتقلل انتقال الحرارة، والألمنيوم أخف. الاختيار يعتمد على المعيار والمخاطر وبناء الحذاء الكامل.'],
    ['كيف تحمي الأحذية المقاومة للثقب؟','توجد طبقة بين القدم والنعل لتقليل خطر اختراق الأجسام الحادة. قد تكون معدنية أو غير معدنية ويجب التحقق منها ضمن الحذاء المعتمد كاملاً.'],
    ['ماذا يجب معرفته عن مقاومة الانزلاق؟','يعتمد الأداء على مادة النعل ونقشته والأرض والملوثات. نتائج الاختبار تخص التكوين المختبر ولا تضمن كل الأسطح.'],
    ['هل المضاد للكهرباء الساكنة وESD والعازل الكهربائي متشابهة؟','لا. الأولان يتحكمان بالشحنة ضمن نطاقات مقاومة، بينما العازل يقلل مرور التيار في شروط اختبار محددة. ولا يمكن استبدال أحدها بالآخر.'],
    ['كيف يجب أن يكون المقاس ومتى يستبدل الحذاء؟','يجب تثبيت الكعب مع مساحة للأصابع والجوارب. يستبدل عند تآكل النعل أو تلف الخياطة أو ظهور عناصر الحماية أو بعد صدمة كبيرة.'],
  ]),
};

const vi = {
  ...common(['Trung tâm hỗ trợ người mua','Có câu trả lời trước khi đặt hàng.','Hướng dẫn thực tế về nguồn hàng, tùy chỉnh, chứng nhận, mẫu và giao hàng.','15 câu hỏi mua hàng và chuyên môn','Duyệt theo chủ đề','Chọn giai đoạn mua hàng hoặc tìm câu hỏi cụ thể.','Câu hỏi người mua','Tìm câu hỏi và câu trả lời…','{count} câu hỏi','Không có câu hỏi phù hợp','Thử từ khóa khác hoặc xóa chủ đề.','Xóa bộ lọc','Tất cả câu hỏi','Sản phẩm & tùy chỉnh','Mẫu & báo giá','Tiêu chuẩn & chất lượng','Sản xuất & giao hàng','Kiến thức chuyên môn','Thông số rõ ràng','Xác nhận trước sản xuất','Điều phối xuất khẩu','Hỗ trợ từ hỏi hàng đến giao hàng','Chất lượng minh bạch','Kiểm tra gắn với đơn hàng','Hỏi đội ngũ xuất khẩu','Bạn vẫn còn câu hỏi?','Gửi thông tin sản phẩm và thị trường để nhận phản hồi phù hợp.','Tên','Công ty','Email doanh nghiệp','Quốc gia hoặc thị trường','Chủ đề','Mã sản phẩm hoặc mẫu tham khảo','Số lượng dự kiến','Câu hỏi của bạn','Tôi đồng ý để NISDON dùng thông tin này trả lời yêu cầu.','Gửi câu hỏi','Đang gửi…','Trường này là bắt buộc.','Nhập email doanh nghiệp hợp lệ.','Vui lòng xác nhận đồng ý quyền riêng tư.','Câu hỏi đã được gửi. Chúng tôi sẽ trả lời qua email.','Không thể gửi. Nội dung đã được giữ lại để bạn thử lại.','Bạn cũng có thể email lisa@nisdon.com.','Hiện câu trả lời: {question}','Ẩn câu trả lời: {question}']),
  ...makeItems([
    ['Có thể tùy chỉnh giày bảo hộ không?','Có. Tùy mẫu và số lượng, có thể trao đổi màu, vật liệu thân giày, đế, chức năng bảo vệ, kích cỡ, thương hiệu và bao bì.'],
    ['Tôi nên yêu cầu báo giá như thế nào?','Hãy gửi mã hoặc ảnh mẫu, tiêu chuẩn, tính năng bảo vệ, dải cỡ, số lượng, yêu cầu thương hiệu và quốc gia đích.'],
    ['Thông số trong danh mục có phải cuối cùng không?','Không. Danh mục chỉ tham khảo; vật liệu, kết cấu, chứng nhận và bao bì phải được xác nhận trước sản xuất.'],
    ['Số lượng đặt hàng tối thiểu là bao nhiêu?','Phụ thuộc sản phẩm, vật liệu, màu và tùy chỉnh. Mẫu tiêu chuẩn thường có MOQ thấp hơn mẫu phát triển mới.'],
    ['Có thể đặt mẫu trước sản xuất không?','Có. Mẫu dùng để đánh giá, thử vừa và xác nhận thông số; chi phí và thời gian tùy theo yêu cầu.'],
    ['Có thể hỗ trợ tiêu chuẩn an toàn nào?','Phụ thuộc sản phẩm và cấu hình. Hãy cho biết thị trường và tiêu chuẩn như EN ISO 20345, ASTM hoặc CSA.'],
    ['Sản xuất mất bao lâu?','Phụ thuộc số lượng, vật liệu, tùy chỉnh và lịch nhà máy; ngày giao dự kiến được xác nhận sau khi duyệt mẫu.'],
    ['Kiểm soát chất lượng như thế nào?','Chúng tôi kiểm tra nguyên liệu, trong quá trình và trước khi giao theo sản phẩm và đơn hàng.'],
    ['Có nhãn riêng và bao bì tùy chỉnh không?','Có thể trao đổi logo, nhãn, hộp giày và thùng carton; thiết kế phải được duyệt trước sản xuất hàng loạt.'],
    ['Cần thông tin gì trước sản xuất?','Cần xác nhận thông số, cơ cấu cỡ, màu, logo, bao bì, số lượng, ký mã hiệu và yêu cầu an toàn.'],
    ['Mũi thép, composite và nhôm khác nhau thế nào?','Mũi thép phổ biến; composite không kim loại và giảm truyền nhiệt; nhôm nhẹ hơn. Lựa chọn phụ thuộc tiêu chuẩn, nguy cơ và kết cấu hoàn chỉnh.'],
    ['Giày chống đâm xuyên bảo vệ thế nào?','Lớp chống đâm xuyên nằm giữa chân và đế để giảm nguy cơ vật sắc xuyên từ dưới. Hiệu năng phải được kiểm chứng trong cấu hình giày hoàn chỉnh.'],
    ['Cần hiểu gì về khả năng chống trượt?','Hiệu năng phụ thuộc hợp chất đế, hoa văn, mặt sàn và chất bẩn. Kết quả thử chỉ áp dụng cho cấu hình đã thử, không đảm bảo mọi bề mặt.'],
    ['Giày chống tĩnh điện, ESD và cách điện có giống nhau không?','Không. Chống tĩnh điện và ESD kiểm soát điện tích trong dải điện trở; giày cách điện giảm dòng điện trong điều kiện thử cụ thể. Chúng không thay thế nhau.'],
    ['Giày nên vừa thế nào và khi nào cần thay?','Gót phải chắc, ngón chân và tất làm việc có đủ chỗ. Thay khi đế mòn nặng, thân hoặc đường may hỏng, bộ phận bảo vệ lộ ra hoặc sau va đập lớn.'],
  ]),
};

const de = {
  ...common(['Support für Einkäufer','Antworten vor der Bestellung.','Praxisnahe Hinweise zu Beschaffung, Anpassung, Zertifizierung, Mustern und Lieferung.','15 Einkaufs- und Fachfragen','Nach Thema durchsuchen','Wählen Sie eine Einkaufsphase oder suchen Sie gezielt.','Fragen von Einkäufern','Fragen und Antworten suchen…','{count} Fragen','Keine passenden Fragen','Andere Suche versuchen oder Filter löschen.','Filter löschen','Alle Fragen','Produkte & Anpassung','Muster & Angebot','Normen & Qualität','Produktion & Lieferung','Fachwissen','Klare Spezifikationen','Anforderungen vor Produktion bestätigen','Exportkoordination','Begleitung von Anfrage bis Versand','Sichtbare Qualität','Prüfungen passend zum Auftrag','Exportteam fragen','Noch eine Frage?','Senden Sie Produkt- und Marktdaten für eine projektbezogene Antwort.','Name','Unternehmen','Geschäftliche E-Mail','Land oder Zielmarkt','Fragenthema','Produktnummer oder Referenzmodell','Erwartete Menge','Ihre Frage','Ich stimme zu, dass NISDON diese Angaben zur Beantwortung nutzt.','Frage senden','Wird gesendet…','Dieses Feld ist erforderlich.','Gültige geschäftliche E-Mail eingeben.','Bitte Datenschutzbestätigung geben.','Ihre Frage wurde gesendet. Wir antworten per E-Mail.','Senden fehlgeschlagen. Ihre Angaben bleiben für einen neuen Versuch erhalten.','Sie können auch an lisa@nisdon.com schreiben.','Antwort anzeigen: {question}','Antwort ausblenden: {question}']),
  ...makeItems([
    ['Kann Sicherheitsschuhwerk angepasst werden?','Ja. Je nach Modell und Menge können Farben, Obermaterial, Sohlenkonstruktion, Schutzfunktionen, Größen, Branding und Verpackung abgestimmt werden.'],
    ['Wie fordere ich ein Angebot an?','Senden Sie Produktnummer oder Referenzbild, Norm, Schutzfunktionen, Größen, Menge, Branding und Zielland.'],
    ['Sind Katalogangaben endgültig?','Nein. Sie dienen als Referenz; Materialien, Konstruktion, Zertifizierung und Verpackung werden vor Produktion final bestätigt.'],
    ['Wie hoch ist die Mindestbestellmenge?','Sie hängt von Produkt, Material, Farbe und Anpassung ab. Standardmodelle benötigen meist weniger als Neuentwicklungen.'],
    ['Kann ich vor der Produktion Muster bestellen?','Ja, zur Bewertung, Passform- und Spezifikationsprüfung. Kosten und Zeit hängen vom Modell ab.'],
    ['Welche Sicherheitsnormen unterstützen Sie?','Das hängt von Produkt und Konfiguration ab. Nennen Sie Zielmarkt und Norm, z. B. EN ISO 20345, ASTM oder CSA.'],
    ['Wie lange dauert die Produktion?','Abhängig von Menge, Material, Anpassung und Planung. Der Termin wird nach Freigabe bestätigt.'],
    ['Wie kontrollieren Sie die Qualität?','Wir prüfen Wareneingang, laufende Produktion und Versandvorbereitung nach Produkt und Auftrag.'],
    ['Bieten Sie Private Label und individuelle Verpackung?','Ja. Logo, Etiketten, Kartons und Verpackung werden vor Serienproduktion abgestimmt.'],
    ['Welche Angaben werden vor Produktion benötigt?','Finale Spezifikation, Größen, Farben, Logo, Verpackung, Menge, Markierungen und Sicherheitsanforderungen.'],
    ['Was unterscheidet Stahl-, Composite- und Aluminiumkappen?','Stahl ist bewährt, Composite metallfrei und thermisch weniger leitend, Aluminium leichter. Die Wahl hängt von Norm, Gefahr und Gesamtkonstruktion ab.'],
    ['Wie schützt durchtritthemmendes Schuhwerk?','Eine metallische oder nichtmetallische Einlage reduziert das Risiko von unten eindringender Spitzen. Sie muss in der vollständigen zertifizierten Konstruktion geprüft sein.'],
    ['Was ist bei Rutschhemmung zu beachten?','Sie hängt von Sohlenmischung, Profil, Boden und Verunreinigung ab. Ergebnisse gelten nur für die geprüfte Konfiguration und nicht für jede Oberfläche.'],
    ['Sind antistatische, ESD- und elektrisch isolierende Schuhe gleich?','Nein. Antistatik und ESD steuern Ladung in definierten Widerstandsbereichen; isolierendes Schuhwerk reduziert Strom unter festgelegten Prüfbedingungen. Sie sind nicht austauschbar.'],
    ['Wie sollte Sicherheitsschuhwerk passen und wann wird es ersetzt?','Die Ferse soll sicher sitzen, Zehen und Arbeitssocken brauchen Platz. Bei starkem Verschleiß, Schäden, freiliegenden Schutzteilen oder starkem Stoß ersetzen.'],
  ]),
};

const pl = {
  ...common(['Centrum wsparcia kupujących','Odpowiedzi przed zamówieniem.','Praktyczne informacje o zakupie, personalizacji, certyfikacji, próbkach i dostawie.','15 pytań zakupowych i fachowych','Przeglądaj tematy','Wybierz etap zakupu lub wyszukaj pytanie.','Pytania kupujących','Szukaj pytań i odpowiedzi…','{count} pytań','Brak pasujących pytań','Zmień wyszukiwanie lub wyczyść temat.','Wyczyść filtry','Wszystkie pytania','Produkty i personalizacja','Próbki i wycena','Normy i jakość','Produkcja i dostawa','Wiedza fachowa','Jasne specyfikacje','Potwierdzenie przed produkcją','Koordynacja eksportu','Wsparcie od zapytania do wysyłki','Widoczna jakość','Kontrole powiązane z zamówieniem','Zapytaj zespół eksportu','Masz jeszcze pytanie?','Wyślij dane produktu i rynku, a odpowiemy pod kątem projektu.','Imię i nazwisko','Firma','E-mail firmowy','Kraj lub rynek docelowy','Temat pytania','Numer produktu lub model referencyjny','Oczekiwana ilość','Twoje pytanie','Zgadzam się na użycie danych przez NISDON do odpowiedzi.','Wyślij pytanie','Wysyłanie…','To pole jest wymagane.','Podaj prawidłowy e-mail firmowy.','Potwierdź zgodę na prywatność.','Pytanie wysłane. Odpowiemy e-mailem.','Nie udało się wysłać. Dane zachowano do ponownej próby.','Możesz też napisać na lisa@nisdon.com.','Pokaż odpowiedź: {question}','Ukryj odpowiedź: {question}']),
  ...makeItems([
    ['Czy obuwie ochronne można personalizować?','Tak. Zależnie od modelu i ilości można ustalić kolory, materiały, podeszwę, funkcje ochronne, rozmiary, markę i opakowanie.'],
    ['Jak poprosić o wycenę?','Podaj numer lub zdjęcie, normę, funkcje ochronne, rozmiary, ilość, wymagania marki i kraj docelowy.'],
    ['Czy specyfikacje katalogowe są ostateczne?','Nie. Są punktem odniesienia; materiały, konstrukcja, certyfikacja i opakowanie wymagają potwierdzenia.'],
    ['Jaka jest minimalna ilość zamówienia?','Zależy od produktu, materiału, koloru i personalizacji. Modele standardowe zwykle mają niższe MOQ.'],
    ['Czy można zamówić próbki przed produkcją?','Tak, do oceny, dopasowania i potwierdzenia specyfikacji. Koszt i termin zależą od modelu.'],
    ['Jakie normy bezpieczeństwa obsługujecie?','Zależy to od produktu. Podaj rynek i normę, np. EN ISO 20345, ASTM lub CSA.'],
    ['Ile trwa produkcja?','Zależy od ilości, materiału, personalizacji i planu fabryki; termin potwierdzamy po akceptacji.'],
    ['Jak kontrolujecie jakość?','Kontrolujemy materiały, proces i przygotowanie przed wysyłką zgodnie z zamówieniem.'],
    ['Czy oferujecie markę własną i opakowanie?','Tak. Logo, etykiety, pudełka i kartony zatwierdza się przed produkcją seryjną.'],
    ['Jakie dane są potrzebne przed produkcją?','Specyfikacja, rozmiary, kolory, logo, opakowanie, ilość, znaki wysyłkowe i wymagania bezpieczeństwa.'],
    ['Czym różnią się podnoski stalowe, kompozytowe i aluminiowe?','Stal jest sprawdzona, kompozyt bez metalu i mniej przewodzi ciepło, aluminium jest lżejsze. Wybór zależy od normy, ryzyka i całej konstrukcji.'],
    ['Jak działa ochrona przed przebiciem?','Wkładka metalowa lub niemetalowa zmniejsza ryzyko przebicia od dołu i musi być zbadana w kompletnej certyfikowanej konstrukcji.'],
    ['Co trzeba wiedzieć o antypoślizgowości?','Zależy od mieszanki podeszwy, bieżnika, podłoża i zanieczyszczeń. Wynik dotyczy badanej konfiguracji, nie każdej powierzchni.'],
    ['Czy obuwie antystatyczne, ESD i elektroizolacyjne jest takie samo?','Nie. Antystatyczne i ESD kontroluje ładunek w określonych zakresach, a izolacyjne ogranicza prąd w warunkach testu. Nie są zamienne.'],
    ['Jak dopasować obuwie i kiedy je wymienić?','Pięta ma być stabilna, a palce i skarpety mieć miejsce. Wymień przy zużyciu, uszkodzeniu, odsłonięciu elementów lub po silnym uderzeniu.'],
  ]),
};

const km = {
  ...common(['មជ្ឈមណ្ឌលគាំទ្រអ្នកទិញ','ចម្លើយមុនពេលបញ្ជាទិញ។','ការណែនាំអំពីការទិញ ការកែតម្រូវ វិញ្ញាបនបត្រ គំរូ និងការដឹកជញ្ជូន។','សំណួរ 15 សម្រាប់អ្នកទិញ និងអ្នកជំនាញ','រកមើលតាមប្រធានបទ','ជ្រើសរើសដំណាក់កាលទិញ ឬស្វែងរកសំណួរ។','សំណួរអ្នកទិញ','ស្វែងរកសំណួរ និងចម្លើយ…','សំណួរ {count}','រកមិនឃើញសំណួរ','សាកល្បងស្វែងរកផ្សេង ឬសម្អាតប្រធានបទ។','សម្អាតតម្រង','សំណួរទាំងអស់','ផលិតផល និងការកែតម្រូវ','គំរូ និងតម្លៃ','ស្តង់ដារ និងគុណភាព','ផលិតកម្ម និងដឹកជញ្ជូន','ចំណេះដឹងវិជ្ជាជីវៈ','លក្ខណៈច្បាស់លាស់','បញ្ជាក់មុនផលិត','សម្របសម្រួលនាំចេញ','គាំទ្រពីសំណួរដល់ដឹកជញ្ជូន','គុណភាពច្បាស់','ការត្រួតពិនិត្យតាមបញ្ជាទិញ','សួរក្រុមនាំចេញ','មានសំណួរទៀតទេ?','ផ្ញើព័ត៌មានផលិតផល និងទីផ្សារ ដើម្បីទទួលចម្លើយតាមគម្រោង។','ឈ្មោះ','ក្រុមហ៊ុន','អ៊ីមែលអាជីវកម្ម','ប្រទេស ឬទីផ្សារ','ប្រធានបទ','លេខផលិតផល ឬម៉ូដែលយោង','បរិមាណរំពឹង','សំណួររបស់អ្នក','ខ្ញុំយល់ព្រមឱ្យ NISDON ប្រើព័ត៌មាននេះដើម្បីឆ្លើយ។','ផ្ញើសំណួរ','កំពុងផ្ញើ…','ត្រូវបំពេញ។','បញ្ចូលអ៊ីមែលអាជីវកម្មត្រឹមត្រូវ។','សូមបញ្ជាក់ការយល់ព្រមឯកជនភាព។','បានផ្ញើសំណួរ។ យើងនឹងឆ្លើយតាមអ៊ីមែល។','ផ្ញើមិនបាន។ ព័ត៌មានត្រូវបានរក្សាទុកសម្រាប់សាកល្បងម្ដងទៀត។','អ្នកក៏អាចផ្ញើទៅ lisa@nisdon.com។','បង្ហាញចម្លើយ៖ {question}','លាក់ចម្លើយ៖ {question}']),
  ...makeItems([
    ['តើស្បែកជើងសុវត្ថិភាពអាចកែតម្រូវបានទេ?','បាន។ អាស្រ័យលើម៉ូដែល និងបរិមាណ អាចពិភាក្សាពណ៌ សម្ភារៈ បាត មុខងារការពារ ទំហំ ម៉ាក និងវេចខ្ចប់។'],
    ['តើស្នើសុំតម្លៃដូចម្តេច?','ផ្ញើលេខផលិតផល ឬរូបយោង ស្តង់ដារ មុខងារ ទំហំ បរិមាណ ម៉ាក និងប្រទេសគោលដៅ។'],
    ['តើលក្ខណៈក្នុងកាតាឡុកជាចុងក្រោយទេ?','ទេ។ វាជាឯកសារយោង ហើយសម្ភារៈ រចនាសម្ព័ន្ធ វិញ្ញាបនបត្រ និងវេចខ្ចប់ត្រូវបញ្ជាក់មុនផលិត។'],
    ['តើបរិមាណបញ្ជាទិញអប្បបរមាប៉ុន្មាន?','អាស្រ័យលើផលិតផល សម្ភារៈ ពណ៌ និងការកែតម្រូវ។ ម៉ូដែលស្តង់ដារជាទូទៅទាបជាងម៉ូដែលថ្មី។'],
    ['អាចបញ្ជាទិញគំរូមុនផលិតទេ?','បាន សម្រាប់វាយតម្លៃ សាកទំហំ និងបញ្ជាក់លក្ខណៈ។ ថ្លៃ និងពេលវេលាអាស្រ័យលើម៉ូដែល។'],
    ['គាំទ្រស្តង់ដារសុវត្ថិភាពណាខ្លះ?','អាស្រ័យលើផលិតផល។ សូមប្រាប់ទីផ្សារ និងស្តង់ដារ ដូចជា EN ISO 20345, ASTM ឬ CSA។'],
    ['ផលិតកម្មចំណាយពេលប៉ុន្មាន?','អាស្រ័យលើបរិមាណ សម្ភារៈ ការកែតម្រូវ និងកាលវិភាគរោងចក្រ។'],
    ['គ្រប់គ្រងគុណភាពដូចម្តេច?','យើងត្រួតពិនិត្យសម្ភារៈ ដំណើរការ និងមុនដឹកជញ្ជូនតាមផលិតផល និងបញ្ជាទិញ។'],
    ['មានម៉ាកឯកជន និងវេចខ្ចប់ផ្ទាល់ទេ?','បាន។ ស្លាក ឡូហ្គោ ប្រអប់ និងកេសត្រូវអនុម័តមុនផលិតច្រើន។'],
    ['ត្រូវការព័ត៌មានអ្វីមុនផលិត?','ត្រូវបញ្ជាក់លក្ខណៈ ទំហំ ពណ៌ ឡូហ្គោ វេចខ្ចប់ បរិមាណ និងតម្រូវការសុវត្ថិភាព។'],
    ['ក្បាលដែក កុំពូស៊ីត និងអាលុយមីញ៉ូមខុសគ្នាដូចម្តេច?','ដែកប្រើទូលំទូលាយ កុំពូស៊ីតគ្មានលោហៈ និងបន្ថយកម្ដៅ អាលុយមីញ៉ូមស្រាល។ ជម្រើសអាស្រ័យលើស្តង់ដារ ហានិភ័យ និងរចនាសម្ព័ន្ធស្បែកជើង។'],
    ['ស្បែកជើងការពារចាក់ធ្លុះដំណើរការដូចម្តេច?','ស្រទាប់រវាងជើង និងបាតកាត់បន្ថយហានិភ័យវត្ថុមុតចាក់ពីក្រោម ហើយត្រូវសាកល្បងក្នុងស្បែកជើងពេញលេញ។'],
    ['តើត្រូវយល់អ្វីអំពីការមិនរអិល?','អាស្រ័យលើសមាសធាតុបាត លំនាំ ផ្ទៃ និងសារធាតុកខ្វក់។ លទ្ធផលសាកល្បងមិនធានាគ្រប់ផ្ទៃទេ។'],
    ['តើប្រឆាំងស្តាទិក ESD និងអ៊ីសូឡង់ដូចគ្នាទេ?','ទេ។ ប្រឆាំងស្តាទិក និង ESD គ្រប់គ្រងបន្ទុក ខណៈអ៊ីសូឡង់កាត់បន្ថយចរន្តក្រោមលក្ខខណ្ឌសាកល្បង។ មិនអាចជំនួសគ្នា។'],
    ['តើគួរសមជើងដូចម្តេច និងប្តូរពេលណា?','កែងជើងត្រូវជាប់ល្អ ហើយម្រាមជើងមានកន្លែង។ ប្តូរពេលបាតពាក់ ខូច ថ្នេរបែក ឬបន្ទាប់ពីប៉ះទង្គិចខ្លាំង។'],
  ]),
};

const it = {
  ...common(['Centro assistenza acquirenti','Risposte prima dell’ordine.','Indicazioni pratiche su approvvigionamento, personalizzazione, certificazione, campioni e consegna.','15 domande commerciali e tecniche','Sfoglia per argomento','Scegli una fase d’acquisto o cerca una domanda.','Domande degli acquirenti','Cerca domande e risposte…','{count} domande','Nessuna domanda corrispondente','Prova un’altra ricerca o cancella il filtro.','Cancella filtri','Tutte le domande','Prodotti e personalizzazione','Campioni e preventivi','Norme e qualità','Produzione e consegna','Conoscenze tecniche','Specifiche chiare','Conferma prima della produzione','Coordinamento export','Supporto dalla richiesta alla spedizione','Qualità visibile','Controlli collegati all’ordine','Chiedi al team export','Hai ancora una domanda?','Invia i dati di prodotto e mercato per una risposta specifica.','Nome','Azienda','Email aziendale','Paese o mercato','Argomento','Codice prodotto o modello','Quantità prevista','La tua domanda','Accetto che NISDON usi questi dati per rispondere.','Invia domanda','Invio…','Campo obbligatorio.','Inserisci un’email aziendale valida.','Conferma il consenso privacy.','Domanda inviata. Risponderemo via email.','Invio non riuscito. I dati restano disponibili per riprovare.','Puoi anche scrivere a lisa@nisdon.com.','Mostra risposta: {question}','Nascondi risposta: {question}']),
  ...makeItems([
    ['Le calzature di sicurezza si possono personalizzare?','Sì. In base a modello e quantità si discutono colori, materiali, suola, protezioni, taglie, marchio e imballaggio.'],
    ['Come richiedo un preventivo?','Invia codice o immagine, norma, protezioni, taglie, quantità, branding e Paese di destinazione.'],
    ['Le specifiche del catalogo sono definitive?','No. Sono un riferimento; materiali, costruzione, certificazione e imballaggio vanno confermati.'],
    ['Qual è la quantità minima?','Dipende da prodotto, materiali, colore e personalizzazione. I modelli standard richiedono in genere meno quantità.'],
    ['Posso ordinare campioni prima della produzione?','Sì, per valutazione, calzata e conferma specifiche. Costi e tempi dipendono dal modello.'],
    ['Quali norme di sicurezza supportate?','Dipende da prodotto e configurazione. Indica mercato e norma, come EN ISO 20345, ASTM o CSA.'],
    ['Quanto dura la produzione?','Dipende da quantità, materiali, personalizzazione e programma; la data viene confermata dopo le approvazioni.'],
    ['Come controllate la qualità?','Effettuiamo controlli su materiali, processo e pre-spedizione in base a prodotto e ordine.'],
    ['Fornite private label e imballaggio personalizzato?','Sì. Logo, etichette, scatole e cartoni devono essere approvati prima della produzione.'],
    ['Quali informazioni servono prima della produzione?','Specifiche, taglie, colori, logo, imballaggio, quantità, marcature e requisiti di sicurezza.'],
    ['Qual è la differenza tra puntali in acciaio, composito e alluminio?','L’acciaio è collaudato, il composito è senza metallo e meno conduttivo, l’alluminio è più leggero. La scelta dipende da norma, rischio e costruzione completa.'],
    ['Come protegge una calzatura antiperforazione?','Un inserto metallico o non metallico riduce il rischio di penetrazione dal basso e deve essere verificato nella costruzione completa certificata.'],
    ['Cosa sapere sulla resistenza allo scivolamento?','Dipende da mescola, battistrada, superficie e contaminanti. Il test vale per la configurazione provata e non garantisce ogni superficie.'],
    ['Antistatico, ESD e isolamento elettrico sono uguali?','No. Antistatico ed ESD controllano la carica in intervalli definiti; l’isolamento riduce la corrente in condizioni di prova. Non sono intercambiabili.'],
    ['Come deve calzare e quando va sostituita?','Il tallone deve essere stabile con spazio per dita e calze. Sostituire in caso di usura, danni, componenti esposti o forte impatto.'],
  ]),
};

export const faqTranslations = { en, zh, ar, vi, de, pl, km, it };
