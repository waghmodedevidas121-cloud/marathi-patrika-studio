window.MARATHI_TEMPLATES = [
  {
    id: 'marathi-varshashraddha',
    name: 'प्रथम वर्षश्राद्ध निमंत्रण पत्रिका',
    subtitle: 'A4 • Royal Purple-Maroon & Gold (६ फोटो)',
    width: 1123,
    height: 1587,
    background: '#FDF5E6',
    thumbColors: ['#6B104E', '#FDF5E6', '#D4A12A'],
    elements: [
      { id: 'bg-frame', type: 'rect', name: 'सोनेरी बॉर्डर', x: 18, y: 18, width: 1087, height: 1545, fill: '#FDF5E6', stroke: '#C69320', strokeWidth: 3, cornerRadius: 12 },
      { id: 'hdr-gold', type: 'rect', name: 'हेडर गोल्ड पट्टी', x: 0, y: 0, width: 1123, height: 368, fill: '#D4A12A', cornerRadius: 0 },
      { id: 'hdr-main', type: 'rect', name: 'हेडर बॅनर', x: 0, y: 0, width: 1123, height: 356, fill: '#6B104E', cornerRadius: 0 },
      { id: 'p-madhav', type: 'image', name: 'फोटो: कै. माधवराव बोमशेटे', portraitKey: 'madhav', x: 38, y: 26, width: 286, height: 342, mask: 'circle', borderColor: '#F0C659', borderWidth: 6 },
      { id: 't-verse', type: 'text', name: 'श्रद्धांजली श्लोक', x: 344, y: 24, width: 748, text: 'काळाने जरी हिरावले... अनंत तुमची छाया नित्य स्मरते आम्हा...\nअनंत तुमची माया मनी होता भोळेपणा कधी न... दाखवला मोठेपणा\nअजूनही होते भास... तुम्ही आहात जवळपास...!', fontFamily: 'Tillana', fontSize: 22, fontStyle: 'bold', lineHeight: 1.44, fill: '#FFF9EA', align: 'center' },
      { id: 't-title', type: 'text', name: 'मुख्य शीर्षक', x: 344, y: 134, width: 748, text: 'प्रथम वर्षश्राद्ध निमंत्रण पत्रिका', fontFamily: 'Rozha One', fontSize: 52, fontStyle: 'normal', lineHeight: 1.2, fill: '#FFD966', align: 'center', shadow: true },
      { id: 'box-shri', type: 'rect', name: 'श्री ____ बॉक्स', x: 368, y: 218, width: 704, height: 104, fill: '#FFFDF8', stroke: '#E5B94B', strokeWidth: 3, cornerRadius: 18 },
      { id: 't-shri', type: 'text', name: 'श्री ____ मजकूर', x: 392, y: 234, width: 656, text: 'श्री _________________________________________\n      _________________________________________', fontFamily: 'Mukta', fontSize: 23, fontStyle: 'bold', lineHeight: 1.65, fill: '#5E0D42', align: 'left' },

      { id: 't-intro', type: 'text', name: 'प्रस्तावना', x: 70, y: 396, width: 983, text: 'आपणास कळविण्यात येते की, आमचे वडील', fontFamily: 'Mukta', fontSize: 27, fontStyle: 'bold', lineHeight: 1.3, fill: '#46172A', align: 'center' },
      { id: 't-deceased', type: 'text', name: 'नाव: कै. माधवराव बोमशेटे', x: 60, y: 436, width: 1003, text: 'कै. माधवराव भाऊराव बोमशेटे', fontFamily: 'Rozha One', fontSize: 56, fontStyle: 'normal', lineHeight: 1.2, fill: '#8E0F2F', align: 'center' },
      { id: 't-event', type: 'text', name: 'कार्यक्रम ओळ', x: 70, y: 506, width: 983, text: 'यांच्या प्रथम वर्षश्राद्धाचा कार्यक्रम', fontFamily: 'Rozha One', fontSize: 34, fontStyle: 'normal', lineHeight: 1.25, fill: '#7A0F56', align: 'center' },
      { id: 't-date', type: 'text', name: 'तिथी व दिनांक', x: 60, y: 558, width: 1003, text: 'नेम मित्ती मार्गशीर्ष कृ. १३ शके १९४८ दि. ०५/०१/२०२७ मंगळवार रोजी\nकरण्याचे योजिले आहे.', fontFamily: 'Mukta', fontSize: 26, fontStyle: 'bold', lineHeight: 1.4, fill: '#361221', align: 'center' },
      { id: 't-div', type: 'text', name: 'सजावटीची रेषा', x: 140, y: 636, width: 843, text: '────────────────  ✦  ────────────────', fontFamily: 'Mukta', fontSize: 22, fontStyle: 'bold', lineHeight: 1.2, fill: '#C69320', align: 'center' },

      { id: 't-kirtan-time', type: 'text', name: 'कीर्तन वेळ', x: 62, y: 678, width: 690, text: 'तरी त्यानिमित्त सकाळी ११ ते १ पर्यंत...', fontFamily: 'Mukta', fontSize: 26, fontStyle: 'bold', lineHeight: 1.3, fill: '#4A182D', align: 'center' },
      { id: 't-kirtankar', type: 'text', name: 'कीर्तनकार नाव', x: 62, y: 718, width: 690, text: 'श्री.ह.भ.प. भागवताचार्य संतोष\nमहाराज जोरवर शास्त्री', fontFamily: 'Rozha One', fontSize: 40, fontStyle: 'normal', lineHeight: 1.24, fill: '#8E0F2F', align: 'center' },
      { id: 't-invite', type: 'text', name: 'नम्र विनंती', x: 62, y: 824, width: 690, text: 'यांचे कीर्तन होणार आहे. तरी आपण कीर्तनास\nव भोजनास यावे, ही नम्र विनंती.', fontFamily: 'Mukta', fontSize: 25, fontStyle: 'bold', lineHeight: 1.38, fill: '#3E1526', align: 'center' },
      { id: 'p-santosh', type: 'image', name: 'फोटो: संतोष महाराज', portraitKey: 'santosh', x: 794, y: 674, width: 236, height: 236, mask: 'circle', borderColor: '#D4A12A', borderWidth: 6 },

      { id: 'rib-bhojan', type: 'rect', name: 'भोजन रिबन', x: 68, y: 926, width: 987, height: 54, fill: '#6B104E', stroke: '#F4CF67', strokeWidth: 2.5, cornerRadius: 27 },
      { id: 't-bhojan', type: 'text', name: 'भोजन वेळ मजकूर', x: 80, y: 938, width: 963, text: '✦ भोजन वेळ : दुपारी १ ते आपल्या आगमनापर्यंत... ✦', fontFamily: 'Mukta', fontSize: 26, fontStyle: 'bold', lineHeight: 1.2, fill: '#FFF8E0', align: 'center' },

      { id: 'box-musicians', type: 'rect', name: 'मृदंगाचार्य व गायनाचार्य पॅनेल', x: 54, y: 998, width: 1015, height: 294, fill: '#FFFBF0', stroke: '#D4A12A', strokeWidth: 2, cornerRadius: 18 },
      { id: 'pill-mrudang', type: 'rect', name: 'बॅज: मृदंगाचार्य', x: 108, y: 1012, width: 162, height: 36, fill: '#741152', stroke: '#E5B94B', strokeWidth: 2, cornerRadius: 18 },
      { id: 't-mrudang', type: 'text', name: 'मृदंगाचार्य', x: 108, y: 1018, width: 162, text: 'मृदंगाचार्य', fontFamily: 'Mukta', fontSize: 20, fontStyle: 'bold', lineHeight: 1.2, fill: '#FFF7D6', align: 'center' },
      { id: 'pill-gayan', type: 'rect', name: 'बॅज: गायनाचार्य', x: 610, y: 1012, width: 174, height: 36, fill: '#741152', stroke: '#E5B94B', strokeWidth: 2, cornerRadius: 18 },
      { id: 't-gayan', type: 'text', name: 'गायनाचार्य', x: 610, y: 1018, width: 174, text: 'गायनाचार्य', fontFamily: 'Mukta', fontSize: 20, fontStyle: 'bold', lineHeight: 1.2, fill: '#FFF7D6', align: 'center' },

      { id: 'p-devidas', type: 'image', name: 'फोटो: देवीदास महाराज', portraitKey: 'devidas', x: 115, y: 1064, width: 148, height: 148, mask: 'circle', borderColor: '#D4A12A', borderWidth: 5 },
      { id: 't-devidas', type: 'text', name: 'नाव: देवीदास महाराज', x: 64, y: 1222, width: 250, text: 'श्री.ह.भ.प. देवीदास महाराज\nवाघमोडे खडीकर', fontFamily: 'Mukta', fontSize: 19, fontStyle: 'bold', lineHeight: 1.24, fill: '#820E36', align: 'center' },
      { id: 'p-govind', type: 'image', name: 'फोटो: गोविंद महाराज', portraitKey: 'govind', x: 381, y: 1064, width: 148, height: 148, mask: 'circle', borderColor: '#D4A12A', borderWidth: 5 },
      { id: 't-govind', type: 'text', name: 'नाव: गोविंद महाराज', x: 350, y: 1226, width: 210, text: 'गोविंद महाराज', fontFamily: 'Mukta', fontSize: 21, fontStyle: 'bold', lineHeight: 1.2, fill: '#6B0E42', align: 'center' },
      { id: 'p-motiram', type: 'image', name: 'फोटो: मोतिराम महाराज', portraitKey: 'motiram', x: 623, y: 1064, width: 148, height: 148, mask: 'circle', borderColor: '#D4A12A', borderWidth: 5 },
      { id: 't-motiram', type: 'text', name: 'नाव: मोतिराम महाराज', x: 592, y: 1226, width: 210, text: 'मोतिराम महाराज', fontFamily: 'Mukta', fontSize: 21, fontStyle: 'bold', lineHeight: 1.2, fill: '#6B0E42', align: 'center' },
      { id: 'p-vishal', type: 'image', name: 'फोटो: विशाल महाराज', portraitKey: 'vishal', x: 865, y: 1064, width: 148, height: 148, mask: 'circle', borderColor: '#D4A12A', borderWidth: 5 },
      { id: 't-vishal', type: 'text', name: 'नाव: विशाल महाराज', x: 834, y: 1226, width: 210, text: 'विशाल महाराज', fontFamily: 'Mukta', fontSize: 21, fontStyle: 'bold', lineHeight: 1.2, fill: '#6B0E42', align: 'center' },

      { id: 'box-venue', type: 'rect', name: 'स्थळ बॉक्स', x: 54, y: 1310, width: 444, height: 236, fill: '#FFFDF8', stroke: '#8A145A', strokeWidth: 2.5, cornerRadius: 18 },
      { id: 'pill-venue', type: 'rect', name: 'बॅज: स्थळ', x: 194, y: 1324, width: 164, height: 36, fill: '#6B104E', stroke: '#E5B94B', strokeWidth: 2, cornerRadius: 18 },
      { id: 't-venue-b', type: 'text', name: 'स्थळ शीर्षक', x: 194, y: 1330, width: 164, text: '✦ स्थळ ✦', fontFamily: 'Mukta', fontSize: 21, fontStyle: 'bold', lineHeight: 1.2, fill: '#FFF7D6', align: 'center' },
      { id: 't-venue-1', type: 'text', name: 'मंदिर नाव', x: 70, y: 1372, width: 412, text: 'श्री हनुमान मंदिर,', fontFamily: 'Mukta', fontSize: 25, fontStyle: 'bold', lineHeight: 1.3, fill: '#46172A', align: 'center' },
      { id: 't-venue-2', type: 'text', name: 'गाव नाव', x: 70, y: 1408, width: 412, text: 'चोरवड', fontFamily: 'Rozha One', fontSize: 48, fontStyle: 'normal', lineHeight: 1.2, fill: '#8E0F2F', align: 'center' },
      { id: 't-venue-3', type: 'text', name: 'तालुका जिल्हा', x: 70, y: 1480, width: 412, text: 'ता. पालम, जि. परभणी.', fontFamily: 'Mukta', fontSize: 24, fontStyle: 'bold', lineHeight: 1.3, fill: '#541932', align: 'center' },

      { id: 'box-host', type: 'rect', name: 'विनीत बॉक्स', x: 520, y: 1310, width: 549, height: 236, fill: '#FFFDF8', stroke: '#8A145A', strokeWidth: 2.5, cornerRadius: 18 },
      { id: 'pill-host', type: 'rect', name: 'बॅज: विनीत', x: 712, y: 1324, width: 166, height: 36, fill: '#6B104E', stroke: '#E5B94B', strokeWidth: 2, cornerRadius: 18 },
      { id: 't-host-b', type: 'text', name: 'विनीत शीर्षक', x: 712, y: 1330, width: 166, text: '✦ विनीत ✦', fontFamily: 'Mukta', fontSize: 21, fontStyle: 'bold', lineHeight: 1.2, fill: '#FFF7D6', align: 'center' },
      { id: 't-host-names', type: 'text', name: 'विनीत नावे', x: 540, y: 1368, width: 509, text: 'विष्णु माधवराव बोमशेटे\nअनिल माधवराव बोमशेटे\nसुनिल माधवराव बोमशेटे', fontFamily: 'Mukta', fontSize: 25, fontStyle: 'bold', lineHeight: 1.28, fill: '#7D0F38', align: 'center' },
      { id: 't-host-addr', type: 'text', name: 'विनीत पत्ता', x: 540, y: 1472, width: 509, text: 'रा. चोरवड, ता. पालम, जि. परभणी.', fontFamily: 'Mukta', fontSize: 22, fontStyle: 'bold', lineHeight: 1.3, fill: '#4A182D', align: 'center' },
      { id: 't-host-mob', type: 'text', name: 'मोबाईल नंबर', x: 540, y: 1506, width: 509, text: 'Mo. 9975364336', fontFamily: 'Khand', fontSize: 27, fontStyle: 'bold', lineHeight: 1.2, fill: '#3E082C', align: 'center' },
      { id: 'ftr-bar', type: 'rect', name: 'तळ पट्टी', x: 0, y: 1567, width: 1123, height: 20, fill: '#6B104E', stroke: '#D4A12A', strokeWidth: 3, cornerRadius: 0 }
    ]
  },
  {
    id: 'marathi-saptah',
    name: 'अखंड हरिनाम सप्ताह पत्रिका',
    subtitle: 'A4 • भगवा-सिंदूर & सुवर्ण',
    width: 1123,
    height: 1587,
    background: '#FFF3D6',
    thumbColors: ['#8C1218', '#FFF3D6', '#F5AF19'],
    elements: [
      { id: 'sp-frame', type: 'rect', name: 'सुवर्ण बॉर्डर', x: 18, y: 18, width: 1087, height: 1545, fill: '#FFF3D6', stroke: '#C69320', strokeWidth: 3, cornerRadius: 12 },
      { id: 'sp-hdr', type: 'rect', name: 'हेडर बॅनर', x: 0, y: 0, width: 1123, height: 330, fill: '#8C1218', cornerRadius: 0 },
      { id: 'sp-trim', type: 'rect', name: 'भगवी पट्टी', x: 0, y: 326, width: 1123, height: 10, fill: '#F5AF19', cornerRadius: 0 },
      { id: 'sp-om', type: 'text', name: 'शुभारंभ', x: 60, y: 26, width: 1003, text: '|| श्री गणेशाय नमः ||   || श्री विठ्ठल रुक्मिणी प्रसन्न ||', fontFamily: 'Tillana', fontSize: 25, fontStyle: 'bold', lineHeight: 1.3, fill: '#FFF6D6', align: 'center' },
      { id: 'sp-title', type: 'text', name: 'सप्ताह शीर्षक', x: 50, y: 82, width: 1023, text: 'अखंड हरिनाम सप्ताह', fontFamily: 'Rozha One', fontSize: 74, fontStyle: 'normal', lineHeight: 1.2, fill: '#FFD966', align: 'center', shadow: true },
      { id: 'sp-sub', type: 'text', name: 'उपशीर्षक', x: 60, y: 188, width: 1003, text: 'व भव्य दिव्य श्रीमद् भागवत कथा ज्ञानयज्ञ सोहळा', fontFamily: 'Rozha One', fontSize: 34, fontStyle: 'normal', lineHeight: 1.25, fill: '#FFF9EA', align: 'center' },
      { id: 'sp-pill', type: 'rect', name: 'तारीख पट्टी', x: 140, y: 252, width: 843, height: 50, fill: '#F5AF19', stroke: '#FFF4C8', strokeWidth: 2, cornerRadius: 25 },
      { id: 'sp-date', type: 'text', name: 'तारीख व स्थळ', x: 150, y: 263, width: 823, text: 'दि. १० जानेवारी ते १७ जानेवारी २०२७ • स्थळ : श्री हनुमान मंदिर', fontFamily: 'Mukta', fontSize: 24, fontStyle: 'bold', lineHeight: 1.2, fill: '#5A080C', align: 'center' },
      { id: 'sp-img', type: 'image', name: 'फोटो: कथाकार', portraitKey: 'santosh', x: 438, y: 386, width: 246, height: 246, mask: 'circle', borderColor: '#D4A12A', borderWidth: 6 },
      { id: 'sp-katha', type: 'text', name: 'कथाकार नाव', x: 80, y: 658, width: 963, text: 'प्रमुख कथाकार / कीर्तनकार\nश्री.ह.भ.प. भागवताचार्य संतोष महाराज जोरवर शास्त्री', fontFamily: 'Rozha One', fontSize: 36, fontStyle: 'normal', lineHeight: 1.35, fill: '#8E0F2F', align: 'center' },
      { id: 'sp-box', type: 'rect', name: 'कार्यक्रम बॉक्स', x: 70, y: 792, width: 983, height: 440, fill: '#FFFDF5', stroke: '#C62828', strokeWidth: 2.5, cornerRadius: 20 },
      { id: 'sp-sched', type: 'text', name: 'सप्ताह वेळापत्रक', x: 96, y: 828, width: 931, text: '✦ दैनंदिन व सप्ताहातील प्रमुख कार्यक्रम ✦\n\n• पहाटे ४ ते ६ : काकडा भजन   |   सकाळी ८ ते ११ : ज्ञानेश्वरी पारायण\n• दुपारी ४ ते ५ : हरिपाठ   |   रात्री ८ ते १० : हरिकीर्तन सेवा\n• सप्ताहाची सांगता : रविवार सकाळी १० ते १२ काल्याचे कीर्तन व महाप्रसाद', fontFamily: 'Mukta', fontSize: 26, fontStyle: 'bold', lineHeight: 1.6, fill: '#3B1210', align: 'center' },
      { id: 'sp-ftr', type: 'rect', name: 'विनीत बॉक्स', x: 70, y: 1272, width: 983, height: 250, fill: '#7F0D12', stroke: '#F5AF19', strokeWidth: 3, cornerRadius: 20 },
      { id: 'sp-host', type: 'text', name: 'विनीत मजकूर', x: 96, y: 1312, width: 931, text: '✦ विनीत : समस्त ग्रामस्थ मंडळ व भजनी मंडळ ✦\nरा. चोरवड, ता. पालम, जि. परभणी.\nसंपर्क : 9975364336', fontFamily: 'Mukta', fontSize: 30, fontStyle: 'bold', lineHeight: 1.55, fill: '#FFF6DC', align: 'center' }
    ]
  },
  {
    id: 'marathi-birthday',
    name: 'वाढदिवस / अभिष्टचिंतन पोस्टर',
    subtitle: '4:5 सोशल मीडिया • रॉयल ब्ल्यू & गोल्ड',
    width: 1080,
    height: 1350,
    background: '#EDF4FC',
    thumbColors: ['#163D5E', '#EDF4FC', '#D4AF37'],
    elements: [
      { id: 'bd-hdr', type: 'rect', name: 'हेडर बॅनर', x: 0, y: 0, width: 1080, height: 290, fill: '#163D5E', cornerRadius: 0 },
      { id: 'bd-trim', type: 'rect', name: 'सोनेरी पट्टी', x: 0, y: 286, width: 1080, height: 10, fill: '#D4AF37', cornerRadius: 0 },
      { id: 'bd-sub', type: 'text', name: 'अभिष्टचिंतन', x: 60, y: 38, width: 960, text: '|| अभीष्टचिंतन सोहळा ||', fontFamily: 'Tillana', fontSize: 30, fontStyle: 'bold', lineHeight: 1.3, fill: '#FFD966', align: 'center' },
      { id: 'bd-title', type: 'text', name: 'शुभेच्छा शीर्षक', x: 40, y: 106, width: 1000, text: 'वाढदिवसाच्या हार्दिक शुभेच्छा!', fontFamily: 'Rozha One', fontSize: 64, fontStyle: 'normal', lineHeight: 1.2, fill: '#FFFFFF', align: 'center', shadow: true },
      { id: 'bd-img', type: 'image', name: 'फोटो: विशाल महाराज', portraitKey: 'vishal', x: 356, y: 344, width: 368, height: 368, mask: 'circle', borderColor: '#D4AF37', borderWidth: 7 },
      { id: 'bd-name', type: 'text', name: 'व्यक्तीचे नाव', x: 60, y: 756, width: 960, text: 'श्री. विशाल महाराज', fontFamily: 'Rozha One', fontSize: 60, fontStyle: 'normal', lineHeight: 1.2, fill: '#163D5E', align: 'center' },
      { id: 'bd-wish', type: 'text', name: 'शुभेच्छा संदेश', x: 80, y: 856, width: 920, text: 'आपणास उदंड आयुष्य, उत्तम आरोग्य आणि यशाची नवनवीन शिखरे\nसर करण्याचे बळ लाभो, हीच ईश्वरचरणी प्रार्थना!', fontFamily: 'Tillana', fontSize: 30, fontStyle: 'bold', lineHeight: 1.55, fill: '#2B3A4A', align: 'center' },
      { id: 'bd-box', type: 'rect', name: 'शुभेच्छुक बॉक्स', x: 120, y: 1068, width: 840, height: 200, fill: '#163D5E', stroke: '#D4AF37', strokeWidth: 3, cornerRadius: 22 },
      { id: 'bd-from', type: 'text', name: 'शुभेच्छुक मजकूर', x: 140, y: 1106, width: 800, text: '✦ शुभेच्छुक ✦\nसमस्त मित्र परिवार व कुटुंबीय', fontFamily: 'Mukta', fontSize: 34, fontStyle: 'bold', lineHeight: 1.5, fill: '#FFF8DC', align: 'center' }
    ]
  }
];

window.STUDIO_PORTRAIT_META = [
  { key: 'madhav', label: 'कै. माधवराव बोमशेटे' },
  { key: 'santosh', label: 'संतोष महाराज शास्त्री' },
  { key: 'devidas', label: 'देवीदास महाराज' },
  { key: 'govind', label: 'गोविंद महाराज' },
  { key: 'motiram', label: 'मोतिराम महाराज' },
  { key: 'vishal', label: 'विशाल महाराज' }
];
