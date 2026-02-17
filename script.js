// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const totalQuestionsElement = document.getElementById('total-questions');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Solunum Dolaşım 4. Döngü 24-25)
// NOT: PDF'te belirtildiği üzere doğru cevaplar A şıkkı olarak ayarlanmıştır.

const questions = [
  {
    "qNumber": "1",
    "question": "26 yaşında erkek hasta, ani başlayan nefes darlığı ve göğüs ağrısı şikayeti ile başvurdu. Daha önce benzer şikayetleri ve bilinen ek hastalığı olmayan hastanın fizik muayenesinde; sağ hemitoraksta solunum sesleri azalmış ve taşikardik olduğu görüldü. Bu hastanın tanı ve tedavisi ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Kısa etkili bronkodilatörler tedavide etkili bir seçenektir.",
      "Nazal oksijen desteği sağlanmalıdır.",
      "Ulaşılabilir ise hızlıca akciğer grafisi alınmalıdır.",
      "Vital bulguları yakın takip edilmelidir.",
      "Sağlık kurumuna ulaşımı zaman alacaksa enjektör ile interkostal direnaj yapılmalıdır."
    ],
    "correctAnswer": "Kısa etkili bronkodilatörler tedavide etkili bir seçenektir."
  },
  {
    "qNumber": "2",
    "question": "Aşağıdakilerde hangisi Küçük Hücreli Akciğer Kanseri olgularında kullanılır?",
    "options": [
      "Topetekan",
      "Gemsitabin",
      "Dosataksel",
      "Paklitaksel",
      "Vinorelbin"
    ],
    "correctAnswer": "Topetekan"
  },
  {
    "qNumber": "3",
    "question": "28 yaş kadın hastanın 2 yıldır astımı mevcut, astım tedavisi almıyor, astım tanısı kanıtlı, haftada 2-3 kez nefes darlığı, hırıltı şikayeti olurmuş. Solunum fonksiyon testinde hafif obstruksiyonu var. Hastaya düzenli astım tedavisi için aşağıdaki tedavilerden hangisi ile başlanması en uygundur?",
    "options": [
      "Gereğinde düşük doz IKS-Formoterol",
      "Orta doz IKS-Formoterol",
      "Düşük doz IKS-LABA",
      "Düşük doz IKS- Formoterol",
      "Yüksek doz IKS- Formoterol"
    ],
    "correctAnswer": "Gereğinde düşük doz IKS-Formoterol"
  },
  {
    "qNumber": "4",
    "question": "43 yaşında erkek hastanın 5 yıldır aralıklı öksürüğü var. Eşlik eden hırıltı, nefes darlığı, burun tıkanıklığı oluyor. Ev tozu ile şikayetleri artıyor. Sigara kullanımı yok. SFT'de bronkodilatör öncesi FEV1/FVC: %82, sonrası %85 ve bronş provokasyon testi normal bulundu. Kanında eozinofil sayısı 340/mm3 ve balgamında eozinofil %5 olarak bulundu. Bu hastanın öncelikli tanısı aşağıdakilerden hangisidir?",
    "options": [
      "Nonastmatik eozinofilik bronşit",
      "Astım",
      "Öksürük hipersensitivite sendromu",
      "Kronik obstruktif akciğer hastalığı",
      "Üst hava yolu öksürük sendromu"
    ],
    "correctAnswer": "Nonastmatik eozinofilik bronşit"
  },
  {
    "qNumber": "5",
    "question": "Influenza ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Ek hastalıklar ve ileri yaş, hastalık gelişiminde etkili değildir.",
      "Zarflı, tek zincirli RNA virusudur.",
      "Damlacık yolu en yaygın bulaş yoludur.",
      "Burun ve boğaz sürüntüsünden bakılan PCR ile tanı konulur.",
      "Ulusal surveyans verilerine göre Ekim-Mayıs arası influenza sezonudur."
    ],
    "correctAnswer": "Ek hastalıklar ve ileri yaş, hastalık gelişiminde etkili değildir."
  },
  {
    "qNumber": "6",
    "question": "Aşağıda verilen antitüberküloz ilaç yan etki eşleşmelerinden hangisi yanlıştır?",
    "options": [
      "Pirazinamid-İdrar ve terin kırmızı renk alması",
      "Rifampisin-Hepatit",
      "Streptomisin-İşitme ve denge bozukluğu",
      "İzoniazid-Periferik nöropati",
      "Etambutol-Optik nörit"
    ],
    "correctAnswer": "Pirazinamid-İdrar ve terin kırmızı renk alması"
  },
  {
    "qNumber": "7",
    "question": "Solunum Fonksiyon Testleri (SFT) ile ilgili aşağıda verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "Difüzyon kapasitesi (DLCO) amfizemli hastalarda artmış olarak saptanır",
      "Restriktif hastalıklarda FEV1/FVC değişmez ya da artar",
      "Obstrüktif akciğer hastalıklarında ekspiryun süresi uzamıştır",
      "Obtrüktif hastalıklarda FEV1/FVC oranı azalır",
      "Restriktif akciğer hastalıklarında akciğer volümleri azalır"
    ],
    "correctAnswer": "Difüzyon kapasitesi (DLCO) amfizemli hastalarda artmış olarak saptanır"
  },
  {
    "qNumber": "8",
    "question": "Aşağıda verilen DLCO'nun azaldığı durumlardan hangisi yanlıştır?",
    "options": [
      "Polisitemi",
      "Amfizem",
      "İnterstisyel akciğer hastalıkları",
      "Obstrüktif akciğer hastalıkları",
      "Pulmoner Emboli"
    ],
    "correctAnswer": "Polisitemi"
  },
  {
    "qNumber": "9",
    "question": "Aşağıdakilerden hangisi Alfa 1 Antitripsin eksikliği düşündüren durumlardan biri değildir?",
    "options": [
      "Hastanın sık atak geçirmesi",
      "Erken yaşta gelişen KOAH",
      "Amfizemin alt loblarda yerleşmiş olması",
      "Sigara içme öyküsünün olmaması",
      "Ailede alfa 1 antitripsin öyküsünün olması"
    ],
    "correctAnswer": "Hastanın sık atak geçirmesi"
  },
  {
    "qNumber": "10",
    "question": "Göğüs muayenesi ile ilgili aşağıda verilen seslerden hangisi patolojik ses değildir?",
    "options": [
      "Veziküler ses",
      "Frotman",
      "Ral",
      "Ronküs",
      "Weezing"
    ],
    "correctAnswer": "Veziküler ses"
  },
  {
    "qNumber": "11",
    "question": "Aşağıdaki PA AC grafisi bulgularından hangisi KOAH'a özgü değildir?",
    "options": [
      "Alt zonlarda retiküler gölgelenme artışı",
      "Diyafragmalarda düzleşme",
      "Damla kalp bulgusu",
      "Retrosternal havalı alanda genişleme (Lateral grafi bulgusu)",
      "İnterkostal aralıklarda genişleme"
    ],
    "correctAnswer": "Alt zonlarda retiküler gölgelenme artışı"
  },
  {
    "qNumber": "12",
    "question": "Aşağıdakilerden hangisi çomak parmak nedenleri arasında gösterilemez?",
    "options": [
      "Pulmoner emboli",
      "Akciğer karsinomu",
      "Siyanotik kongenital kalp hastalıkları",
      "Bronşiektazi",
      "Hepatik siroz"
    ],
    "correctAnswer": "Pulmoner emboli"
  },
  {
    "qNumber": "13",
    "question": "Aşağıda verilen Solunum Fonksiyon Testi değişikliklerinden hangisi KOAH'da gözlenmez?",
    "options": [
      "DLCO (Karbonmonoksit Difüzyon Kapasitesi) artar",
      "FEV1/FVC %70'in altına iner",
      "RV/TLC oranı artar",
      "FEF25-75 azalır",
      "Total akciğer kapasitesi artar"
    ],
    "correctAnswer": "DLCO (Karbonmonoksit Difüzyon Kapasitesi) artar"
  },
  {
    "qNumber": "14",
    "question": "Aşağıdakilerden hangisi tüberküloz tedavisinde kullanılan ilk seçenek ilaçlardan değildir?",
    "options": [
      "Etionamid",
      "Etambutol",
      "Rifampisin",
      "İzoniazid",
      "Pirazinamid"
    ],
    "correctAnswer": "Etionamid"
  },
  {
    "qNumber": "15",
    "question": "Aşağıdakilerden hangisi KOAH'da steroid tedavisi endikasyonlarından değildir?",
    "options": [
      "Tekrarlayan pnömoni geçirme öyküsü olması",
      "Alevlenme dönemi",
      "Yılda 2 veya daha fazla en az orta şiddette alevlenme öyküsü",
      "Kan eozinofil düzeyinin 300'ün üzerinde olması",
      "Eşlik eden astımın bulunması"
    ],
    "correctAnswer": "Tekrarlayan pnömoni geçirme öyküsü olması"
  },
  {
    "qNumber": "16",
    "question": "Ani gelişen nefes darlığı ve baygınlık şikayeti ile acil servise başvuran hastada arteriyel tansiyon 70/30 olarak ölçüldü ve alınan pulmoner CT anjiyo ile pulmoner tromboemboli tanısı kanıtlandı. Bu olguda en uygun tedavi seçeneği hangisidir?",
    "options": [
      "Trombolitik tedavi",
      "Intravenöz heparin",
      "Warfarin",
      "Yeni oral antikoagülan",
      "Vena cava inferiyor filtresi"
    ],
    "correctAnswer": "Trombolitik tedavi"
  },
  {
    "qNumber": "17",
    "question": "Wells skoru 1 olarak hesaplanan olguda D-Dimer normal bulundu. Bu olguda sonraki adım ne olmalıdır?",
    "options": [
      "Ek tetkik gerekmez",
      "Pulmoner CT anjiyo",
      "Alt ekstremite doppler",
      "V/P Sintigrafisi",
      "Ekokardiyografi"
    ],
    "correctAnswer": "Ek tetkik gerekmez"
  },
  {
    "qNumber": "18",
    "question": "Aşağıda verilenlerden hangisi pulmoner tromboembolide izlenmesi muhtemel radyografik bulgular arasında yer almaz?",
    "options": [
      "Pnömatosel",
      "Hiperlüsensi (parlaklık artışı)",
      "Kalp ve diyafram sınırlarını silen plevral sıvı",
      "Plevral tabanlı opasite (hampton işareti)",
      "Bant opasiteler"
    ],
    "correctAnswer": "Pnömatosel"
  },
  {
    "qNumber": "19",
    "question": "Ateş, öksürük ve sağ yan ağrısı ile başvuran 34 yaşındaki erkek hastanın radyografisinde sağ hemitoraks bazalinde lober pnömoniyi destekler opasite saptandı. Aşağıdakilerden hangisi bu olgunun muayenesinde beklenen özelliklerden değildir?",
    "options": [
      "Oskültasyonda solunum seslerinde azalma",
      "Perküsyonda matite",
      "Vibrasyon torasikte artış",
      "Öskültasyonda plevral frotman",
      "Oskültasyonda ince raller"
    ],
    "correctAnswer": "Oskültasyonda solunum seslerinde azalma"
  },
  {
    "qNumber": "20",
    "question": "Pnömoni tanısı konularak ampirik tedavi başlanan hastada hangi durumda tanı ve tedaviyi yeniden gözden geçirmek gereklidir?",
    "options": [
      "3-4 gün geçmesine rağmen yeterli klinik düzelme olmazsa",
      "24 saatin sonunda ateş yeterince düşmezse",
      "Tedavinin 5. gününde hastada hala raller duyuluyorsa",
      "Altıncı günde alınan grafide düzelme olmamışsa",
      "İkinci günde lokosit sayısı normale dönmemişse"
    ],
    "correctAnswer": "3-4 gün geçmesine rağmen yeterli klinik düzelme olmazsa"
  },
  {
    "qNumber": "21",
    "question": "Yüksek ateş, öksürük, pürülan balgam ve sağ yan ağrısı şikayetleri ile başvuran 25 yaşındaki erkek hastanın ek kronik bir hastalığı olmadığı öğrenildi. Lober pnömoni tanısı konulan hastada en uygun antibiyotik hangi seçenekte verilmiştir?",
    "options": [
      "Amoksisilin",
      "Moksifloksasin",
      "Azitromisin",
      "Seftriakson",
      "Aztreonam"
    ],
    "correctAnswer": "Amoksisilin"
  },
  {
    "qNumber": "22",
    "question": "Sağ ön oblik olarak çekilmiş PA akciğer grafisi ile ilgili doğru seçeneği işaretleyiniz?",
    "options": [
      "Kalp ve mediasten sola deviye izlenir.",
      "Kalp sınırları olduğundan küçük izlenir.",
      "Klavikulalar akciğer apeksi üzerinde yer almıştır.",
      "Sağ klavikula medial ucu, vertebra spinöz çıkıntılarına daha uzaktır.",
      "X- ışını S7 vertebra düzeyine santralize edilmiştir."
    ],
    "correctAnswer": "Kalp ve mediasten sola deviye izlenir."
  },
  {
    "qNumber": "23",
    "question": "Aşağıda verilen durumların hangisinde dekübit akciğer grafisi alınması uygun olur?",
    "options": [
      "Az miktardaki plevral sıvıyı görüntülemek için",
      "Hafif pnömotoraksı görüntülemek için",
      "Endobronşiyal lezyonu görüntülemek için",
      "Kalp arkasında gizlenen lezyonlar için",
      "Apikal klavikula arkası gizlenen lezyonlar için"
    ],
    "correctAnswer": "Az miktardaki plevral sıvıyı görüntülemek için"
  },
  {
    "qNumber": "24",
    "question": "Kısa etkili beta- 2 bronkodilatatörlerin rutin uygulama saatleri nelerdir?",
    "options": [
      "4-6 saatte bir",
      "2-3 saatte bir",
      "10-12 saatte bir",
      "6-8 saatte bir",
      "3-4 saatte bir"
    ],
    "correctAnswer": "4-6 saatte bir"
  },
  {
    "qNumber": "25",
    "question": "24 yaş kadın hastanın 2 yıldır tozla artan burun akıntısı, hapşırık, burun kaşıntısı şikayetleri haftanın her günü oluyor. Şikayetleri uykusunu ve günlük aktivitelerini engellemiyor. Buna göre hastanın rinit sınıflaması aşağıdakilerden hangisidir?",
    "options": [
      "Hafif persistan alerjik rinit",
      "İntermittan hafif alerjik rinit",
      "Intermittan orta-ağır alerjik rinit",
      "Orta-ağır persistan alerjik rinit",
      "Hiçbiri"
    ],
    "correctAnswer": "Hafif persistan alerjik rinit"
  },
  {
    "qNumber": "26",
    "question": "45 yaş erkek hasta boynundan bal arısı soktuktan 5 dakika sonra nefes darlığı, yutkunamama ve tüm vucudunda kaşıntılı kızarıklık ile acile başvuruyor. Tansiyon 65/42 mmHg. 3 kez IM adrenalin sonrası tansiyon 80/55 mmHg. Bu hastaya öncelikle hangi tedavi uygulanır?",
    "options": [
      "Adrenalin intravenöz infüzyonu",
      "Adrenalin 0.3 mg, intramuskuler",
      "Dopamin intravenöz infüzyonu",
      "Glukagon 1 mg, intravenöz",
      "H1 antihistaminik 1 ampul, intravenöz"
    ],
    "correctAnswer": "Adrenalin intravenöz infüzyonu"
  },
  {
    "qNumber": "27",
    "question": "45 yaş erkek hasta boynundan bal arısı soktuktan 5 dakika sonra nefes darlığı, yutkunamama ve tüm vucudunda kaşıntılı kızarıklık ile acile başvuruyor. Tansiyon 120/80 mmHg. Adrenalin 0.3 mg IM sonrası şikayetleri devam ediyor. Bu hastaya öncelikle hangi tedavi uygulanır?",
    "options": [
      "Adrenalin 0.3 mg, intramuskuler",
      "Adrenalin 0.1 mg, intravenöz",
      "Adrenalin 0.3 mg 250 ml %5'lik dekstroz içinde, infüzyon",
      "Glukagon 1 mg, intravenöz",
      "H1 antihistaminik 1 ampul, intravenöz"
    ],
    "correctAnswer": "Adrenalin 0.3 mg, intramuskuler"
  },
  {
    "qNumber": "28",
    "question": "Astım atak ile başvuran bir hastada aşağıdakilerden hangisi atağa yol açmış olamaz?",
    "options": [
      "Serum total IgE'sinin 1000 KU/L olması",
      "Inhale kortikosteroid dozunun düşük olması",
      "Nonsteroid antiinflamatuvar ilaç kullanması",
      "Viral üst solunum yolu enfeksiyonu geçirmesi",
      "Alerjisi olan kedi ile aynı ortamda bulunması"
    ],
    "correctAnswer": "Serum total IgE'sinin 1000 KU/L olması"
  },
  {
    "qNumber": "29",
    "question": "45 yaş erkek hastanın 10 haftadır öksürüğü olup aşağıdaki nedenlerden hangisi öncelikle düşünülmez?",
    "options": [
      "Pnömoni",
      "Gastroözofageal reflü",
      "ACE inhibitörü ilacı kullanımı",
      "Astım",
      "Üst hava yolu öksürük sendromu"
    ],
    "correctAnswer": "Pnömoni"
  },
  {
    "qNumber": "30",
    "question": "Astım nedeni ile tedavi alan bir hasta ağız kuruluğu ve ağzında acı tad şikayeti ile başvurduğunda, aşağıdaki ilaç gruplarından hangisinin buna yol açma riski en yüksektir?",
    "options": [
      "Inhale antikolinerjikler",
      "Inhale uzun etkili beta2 agonistler",
      "Sistemik steroidler",
      "Inhale kortikosteroidler",
      "Inhale kısa etkili beta2 agonistler"
    ],
    "correctAnswer": "Inhale antikolinerjikler"
  },
  {
    "qNumber": "31",
    "question": "Aşağıdaki evrelerden hangisinde Cerrahi tedavi düşünülür?",
    "options": [
      "Evre 1-Küçük hücreli",
      "Evre IIIB-Küçük hücreli",
      "Evre IV-Skuamöz",
      "Evre IIIB- Büyük hücreli",
      "Evre IIIC-Küçük hücreli"
    ],
    "correctAnswer": "Evre 1-Küçük hücreli"
  },
  {
    "qNumber": "32",
    "question": "Aşağıdakilerden hangisi intratoroasik akciğer kanseri yayılımıdır?",
    "options": [
      "Frenik sinir paralizisi",
      "Supraklavicular LAP tutulumu",
      "Interstinal LAP",
      "Atalektazi",
      "Pnömoni"
    ],
    "correctAnswer": "Frenik sinir paralizisi"
  },
  {
    "qNumber": "33",
    "question": "Polikliniğinize sigarayı bırakmak istediğini söyleyen 24 yaşında erkek hasta başvuruyor. Daha önce 3 kez bırakma girişimi olmuş. Özgeçmişinde bir kez intihar girişimi olmuş. Bu hastanın tedavisini nasıl planlarsınız?",
    "options": [
      "Öncelikle olarak psikiyatri konsültasyonu isterim",
      "Davranış Tedavisi+Nikotin sakızı 2mg/1 satte bir",
      "Davranış Tedavisi+Nikotin pastili 2mg/2 satte bir",
      "Sadece davranış tedavisi önerirdim",
      "Depresyonu da olduğundan bupropion başlardım"
    ],
    "correctAnswer": "Öncelikle olarak psikiyatri konsültasyonu isterim"
  },
  {
    "qNumber": "34",
    "question": "Pnömotoraks ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Tansiyon pnömotoraks olguları müdahalesiz takip edilebilir.",
      "Plevral aralıkta hava bulunması durumudur.",
      "Klinikte, ani başlayan nefes darlığı ve göğüs ağrısı görülür.",
      "Spontan, travmatik ve iatrojenik olarak sınıflandırılır.",
      "İğne ile aspirasyon ilk ve acil tedavi yöntemidir."
    ],
    "correctAnswer": "Tansiyon pnömotoraks olguları müdahalesiz takip edilebilir."
  },
  {
    "qNumber": "35",
    "question": "Bronşektazi ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Antibiyotik tedavisi önerilmez.",
      "Silendirik, variköz ve sakkuler bronşektazi olarak sınıflandırılır.",
      "Öksürük ve yoğun balgam sık görülen semptomlardır.",
      "En sık etiyolojik neden enfeksiyonlardır.",
      "Bronş duvar harabiyeti sonucu gelişen anormal dilatasyonlardır."
    ],
    "correctAnswer": "Antibiyotik tedavisi önerilmez."
  },
  {
    "qNumber": "36",
    "question": "Altı aydır tekstil fabrikasında çalışmakta olan 28 yaşında erkek hasta; son zamanlarda artış gösteren öksürük, nefes darlığı, hırıltılı solunum şikayetleri ile başvuruyor. PEF takibinde mesai günlerinde düşüş olduğu görülüyor. En olası tanı nedir?",
    "options": [
      "Mesleki Astım",
      "Reaktif Havayolu Disfonksiyon Sendromu (RADS)",
      "KOAH",
      "Silikozis",
      "Toksik gaz inhalasyonu"
    ],
    "correctAnswer": "Mesleki Astım"
  },
  {
    "qNumber": "37",
    "question": "Toplum kökenli viral pnömonilerde en sık izole edilen etken aşağıdakilerden hangisidir?",
    "options": [
      "İnfluenza Virus",
      "Rhinovirus",
      "Respiratuar Sinsityal Virus",
      "Koronavirus",
      "Adenovirus"
    ],
    "correctAnswer": "İnfluenza Virus"
  },
  {
    "qNumber": "38",
    "question": "Plevral efüzyonla alakalı aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Sağlıklı bir kişide plevral aralıkta yaklaşık 150-200cc sıvı bulunur.",
      "Normalde plevral sıvı hipoonkotiktir.",
      "Nefes darlığı, öksürük, yan ağrısı plevral efüzyonda görülen semptomlardır.",
      "Plevral efüzyonda PA akciğer grafide ilgili tarafta radyoopasite artışı görülür.",
      "Torasentez, nedeni bilinmeyen tüm plevral efüzyonlarda endikedir."
    ],
    "correctAnswer": "Sağlıklı bir kişide plevral aralıkta yaklaşık 150-200cc sıvı bulunur."
  },
  {
    "qNumber": "39",
    "question": "Mesleki akciğer hastalıkları ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Maruziyetin süre ve miktarının hastalık gelişimine etkisi yoktur.",
      "İşyeri ortamında bulunan faktörlerin etkisi ile meydana gelen hastalıklardır.",
      "Mesleki astım önemli bir mesleki havayolu hastalığıdır.",
      "Organik ve inorganik tozların inhalasyonu mesleki solunum hastalıklarına yol açabilir.",
      "Önlenebilir hastalıklardır."
    ],
    "correctAnswer": "Maruziyetin süre ve miktarının hastalık gelişimine etkisi yoktur."
  },
  {
    "qNumber": "40",
    "question": "Polikliniğinize sigarayı bırakmak istediğini söyleyen 54 yaşında kadın hasta başvuruyor. Son 5 yıldır günde 10 adet sigara içiyormuş. Pemfigus tanısı (20 yıldır) varmış. Davranış tedavisine ek olarak hangi tedaviyi önerirdiniz?",
    "options": [
      "Nikotin sakızı 4 mg",
      "Nikotin bandı 20TTS",
      "Bupropion",
      "Nikotin bandı 10TTS",
      "Nikotin sakızı 2mg"
    ],
    "correctAnswer": "Nikotin sakızı 4 mg"
  },
  {
    "qNumber": "41",
    "question": "Oksihemoglobin Disosiasyon Eğrisi'ni sağa kaydıran (affiniteyi azaltan) etkiler hangi şıkta doğru verilmiştir?\nI- Düşük pH\nII- Yüksek pH\nIII- Yüksek ısı\nIV- Yüksek CO2 seviyesi",
    "options": [
      "I-III-IV",
      "I-IV",
      "II-III",
      "I-II-III",
      "II-III-IV"
    ],
    "correctAnswer": "I-III-IV"
  },
  {
    "qNumber": "42",
    "question": "20 y, Erkek Banyoya girdikten yarım saat sonra bilinçsiz bir şekilde bulunuyor. Acil servise getirildiğinde GKS: 11, Tansiyon: 90/60 mmHg. Vakadaki en olası ön tanınız nedir?",
    "options": [
      "Karbonmonoksit Intoksikasyonu",
      "Pulmoner Emboli",
      "Astım atağı",
      "Pnömoni",
      "Pnömotoraks"
    ],
    "correctAnswer": "Karbonmonoksit Intoksikasyonu"
  },
  {
    "qNumber": "43",
    "question": "65 yaşında, erkek hasta acil servise başvurdu. Yutma güçlüğü yaşıyor ve beslenme sırasında birkaç kez öksürdüğünü belirtiyor. Sağ alt lobda konsolidasyon alanları mevcut. Olası tanı?",
    "options": [
      "Aspirasyon pnömonisi",
      "Bakteriyel pnömoni",
      "Akut bronşit",
      "Viral pnömoni",
      "KOAH alevlenmesi"
    ],
    "correctAnswer": "Aspirasyon pnömonisi"
  },
  {
    "qNumber": "44",
    "question": "Oksijen destek sistemlerinden hangisiyle en düşük oksijen desteği sağlanır?",
    "options": [
      "Nazal Kanül",
      "Ventüri Maske",
      "Oro-nazal maske",
      "Rezervuar maske",
      "Yüksek akış oksijen destek sistemi"
    ],
    "correctAnswer": "Nazal Kanül"
  },
  {
    "qNumber": "45",
    "question": "Aşağıdaki maddelerden hangisi veya hangileri solunum destek sistemlerinin kullanım endikasyonları içindedir?\nI- Dirençli hipoksemi\nII- Dirençli hiperkarbi\nIII- Böbrek yetmezliğine sekonder metabolik asidoz\nIV- Bilinç kaybına bağlı hava yolu kontrolünün sağlanamaması",
    "options": [
      "I-II-IV",
      "I ve II",
      "I ve III",
      "I-II-III",
      "Hepsi"
    ],
    "correctAnswer": "I-II-IV"
  },
  {
    "qNumber": "46",
    "question": "Kısa kan gazı analizinde hastada olası patolojiler nelerdir?\n(pH: 7.019, pCO2: 188.7, pO2: 99.2, HCO3: 47.5)\nI- Hiperkarbi\nII- Hipoksemi\nIII- Asidoz\nIV- Alkaloz",
    "options": [
      "I-III",
      "II-III",
      "I-II-III",
      "Yalnızca I",
      "II-III"
    ],
    "correctAnswer": "I-III"
  },
  {
    "qNumber": "47",
    "question": "Aşağıdakilerden hangilerinde esas solunumsal problem Tip-II solunum yetmezliği değildir?",
    "options": [
      "Şok",
      "Santral sinir sistemi disfonksiyonu",
      "KOAH",
      "Nöromuskuler Hastalık",
      "Obezite Hipoventilasyon Sendromu"
    ],
    "correctAnswer": "Şok"
  },
  {
    "qNumber": "48",
    "question": "Aşağıdakilerden hangisi solunum yetmezliğinin tanımıdır?",
    "options": [
      "Deniz seviyesinde, oda havası solurken arter kanında PaO2 <60mmHg ve/veya PaCO2 nin >45 mmHg olması",
      "Deniz seviyesinde, oksijen tedavisine rağmen arter kanında PaO2 <55mmHg ve/veya PaCO2 nin >45 mmHg olması",
      "Deniz seviyesinde, oksijen tedavisine rağmen arter kanında PaO2 <60mmHg ve/veya PaCO2 nin >45 mmHg olması",
      "Deniz seviyesinde, oda havasında venöz kanda PaO2 <60mmHg ve/veya PaCO2 nin >50 mmHg olması",
      "Deniz seviyesinde, oda havasında venöz kanda PaO2 <55mmHg ve/veya PaCO2 nin >45 mmHg olması"
    ],
    "correctAnswer": "Deniz seviyesinde, oda havası solurken arter kanında PaO2 <60mmHg ve/veya PaCO2 nin >45 mmHg olması"
  },
  {
    "qNumber": "49",
    "question": "Aşağıdakilerden hangisi ARDS Berlin kriterlerinden değildir?",
    "options": [
      "PaO2/FiO2 oranı > 300 mmHg olmalıdır",
      "Pulmoner ödeme bilateral opasiteler eşlik etmeli (başka bir nedene bağlı olmaksızın)",
      "Solunumsal şikayetler en az 1 hf olmalı veya bir önceki haftaya göre kötüleşmeli",
      "Zeminde Kalp yetmezliği olmamalı (EKO ile dışlanmalı)",
      "PaO2/FiO2 oranı < 300 mmHg olmalıdır"
    ],
    "correctAnswer": "PaO2/FiO2 oranı > 300 mmHg olmalıdır"
  },
  {
    "qNumber": "50",
    "question": "20 yaşında erkek hasta futbol oynarken senkop gelişmesi üzerine acil serviste değerlendiriliyor. Hastanın muayenesinde mezokardiyak odakta 4/6 sistolik üfürüm duyuluyor. Ailede ani kardiyak ölüm öyküsü olan hastada en olası tanı hangisidir?",
    "options": [
      "Hipertrofik obstruktif kardiyomiyopati",
      "Vazovagal senkop",
      "Supraventriküler taşikardi",
      "Brugada sendromu",
      "Aritmojenik sağ ventrikül kardiyomiyopatisi (ARVD)"
    ],
    "correctAnswer": "Hipertrofik obstruktif kardiyomiyopati"
  },
  {
    "qNumber": "51",
    "question": "Resimde kalp döngüsü içerisinde şiddeti ve zamanlaması sembolize edilen üfürümlerin hangi şıkta tamamı doğru sırayla verilmiştir?",
    "options": [
      "Ventriküler septal defekt-Aort darlığı- Aort yetersizliği",
      "Mitral yetersizlik-Aort darlığı- VSD",
      "Triküspit yetersizliği-Ventriküler septal defekt- Aort darlığı",
      "Triküspit yetersizliği- Aort Yetersizliği-Mitral darlık",
      "Aort darlığı- Mitral Yetersizlik-Ventriküler septal defekt"
    ],
    "correctAnswer": "Ventriküler septal defekt-Aort darlığı- Aort yetersizliği"
  },
  {
    "qNumber": "52",
    "question": "Yeni tespit edilmiş hipertansif bir vakaya aşağıdaki ilaçlar gruplarından hangisi ilk seçeneklerden biri olarak verilmez?",
    "options": [
      "Alfa blokerleri.",
      "Anjiotensin reseptör blokerleri",
      "ACE inhibitorleri",
      "Nondihidropiridin grubu kalsiyum kanal blokerleri.",
      "Dihidropridin grubu kalsiyum kanal blokerleri."
    ],
    "correctAnswer": "Alfa blokerleri."
  },
  {
    "qNumber": "53",
    "question": "Infektif endokardit ile ilgili olarak aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Kalp pili olan hastalar endokadit gelişimi açısından yüksek risklidir",
      "Endokardit tanısında görüntüleme yöntemi olarak transtorasik ekokardiyografi çoğunlukla yeterli olmaktadır",
      "Kan kültüründe herhangi bir mikrabiyal ajanın üremesi majör kriter olarak kabul edilir",
      "Kesin endokardit tanısı koyulan hastalarda kültür sonucu beklenmeden antibiyotik tedavisi başlanmamalıdır",
      "Yüksek riskli tüm hastalara her türlü diş tedavisinden önce mutlaka antibiyotik profilaksisi önerilmelidir"
    ],
    "correctAnswer": "Kalp pili olan hastalar endokadit gelişimi açısından yüksek risklidir"
  },
  {
    "qNumber": "54",
    "question": "Aşağıdakilerden hangisi akut perikardit düşünülen hastada öncelikle istenmesi gereken tetkiklerden değildir?",
    "options": [
      "Transözofageal ekokardiyografi",
      "Akciğer grafisi",
      "Transtorasik ekokardiyografi",
      "Elektrokardiyografi",
      "İnflamasyon belirteçleri (Sedim, CRP) ve kardiyak belirteçler (troponin)"
    ],
    "correctAnswer": "Transözofageal ekokardiyografi"
  },
  {
    "qNumber": "55",
    "question": "Reversibilitesi en yüksek olan kardiyomyopati hangisidir?",
    "options": [
      "Peripartum kardiyomiyopati",
      "Antrasiklin türevi ajanlara bağlı kardiyomiyopati",
      "Sebebi bilinmeyen dilate kardiyomiyopati",
      "Alkolik kardiyomiyopati",
      "Fabry hastalığına sekonder hipertrofik kardiyomyopati"
    ],
    "correctAnswer": "Peripartum kardiyomiyopati"
  },
  {
    "qNumber": "56",
    "question": "KARDİYOLOJİ POLİKLİNİĞİNE KONTROL AMAÇLI BAŞVURAN HİPERTANSİF HASTANIN EKG'Sİ AŞAĞIDAKİ GİBİDİR. OLASI TANINIZ NEDİR?",
    "options": [
      "SOL DAL BLOĞU",
      "SAĞ DAL BLOĞU",
      "DİLATE KARDİYOMİYOPATİ",
      "WOLF PARKINSON WHITE SENDROMU",
      "KARDİYAK PACEMAKER"
    ],
    "correctAnswer": "SOL DAL BLOĞU"
  },
  {
    "qNumber": "57",
    "question": "Yeni tanı almış genç hipertansif bayanda aşağıdakilerden hangisine başlangıçta bakmazsınız?",
    "options": [
      "Renal dopler ultrasonografi",
      "Lipid paneli",
      "Kan sayımı",
      "Açlık kan şekeri",
      "Kan kreatinin düzeyi"
    ],
    "correctAnswer": "Renal dopler ultrasonografi"
  },
  {
    "qNumber": "58",
    "question": "ACİL SERVİSE 30 DK. DIR DEVAM EDEN ANGİNA ŞİKAYETİ İLE BAŞVURAN 58 YAŞINDAKİ KADIN HASTANIN EKG'Sİ AŞAĞIDAKİ GİBİDİR. OLASI TANINIZ NEDİR?",
    "options": [
      "ST YÜKSELMESİZ AKUT KORONER SENDROM",
      "ANTERİOR Mİ",
      "İNFEROPOSTEROLATERAL Mİ",
      "YÜKSEK LATERAL Mİ",
      "AKUT PERİKARDİT"
    ],
    "correctAnswer": "ST YÜKSELMESİZ AKUT KORONER SENDROM"
  },
  {
    "qNumber": "59",
    "question": "ACİL SERVİSE BAYILMA ŞİKAYETİ İLE BAŞVURAN HASTANIN RİTİM KAYDI AŞAĞIDAKİ GİBİDİR. OLASI TANINIZ NEDİR?",
    "options": [
      "MOBİTZ TİP 2, 2. DERECEDEN AV BLOK",
      "MOBİTZ TİP 1, 2. DERECEDEN AV BLOK",
      "AV TAM BLOK",
      "1. DERECEDEN AV BLOK",
      "AKSELERE JUNCTİONAL RİTİM"
    ],
    "correctAnswer": "MOBİTZ TİP 2, 2. DERECEDEN AV BLOK"
  },
  {
    "qNumber": "60",
    "question": "Kardiyoloji polikliniğine kontrol amaçlı başvuran 28 yaşındaki erkek hastanın EKG'si aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "WOLF PARKİNSON WHITE SENDROMU",
      "SOL VENTRİKÜL HİPERTROFİSİ",
      "SAĞ DAL BLOĞU",
      "POSTERİOR Mİ",
      "SOL DAL BLOĞU"
    ],
    "correctAnswer": "WOLF PARKİNSON WHITE SENDROMU"
  },
  {
    "qNumber": "61",
    "question": "Aşağıdakilerden hangisi mitral yetmezliği için yanlıştır ?",
    "options": [
      "Sol ventrikül çapları mitral yetmezliğinden etkilenmez.",
      "Pansitolik üfürüme neden olur.",
      "İleri evrede pulmoner hipertansiyona neden olur.",
      "İleri evrede sağ atriyum ve ventrikülde diltasyona neden olur.",
      "İleri evrede sağ kalp yetmezliğine neden olur."
    ],
    "correctAnswer": "Sol ventrikül çapları mitral yetmezliğinden etkilenmez."
  },
  {
    "qNumber": "62",
    "question": "Aşağıdakilerden hangisi aort darlığı için yanlıştır ?",
    "options": [
      "Orta yaş grubunda en sık sebebi tricuspit kapak zemininde gelişen kalsifik dejenerasyondur.",
      "Sistolik ejeksiyon üfürümüne neden olur.",
      "Yavaş yükselen, zayıf nabıza (pulvus parvus et tardus) neden olur.",
      "İkinci kalp sesinin paradoks olarak çift duyulmasına neden olur",
      "Sol ventrikülde konsantrik hipertrofiye neden olur."
    ],
    "correctAnswer": "Orta yaş grubunda en sık sebebi tricuspit kapak zemininde gelişen kalsifik dejenerasyondur."
  },
  {
    "qNumber": "63",
    "question": "Aşağıdakilerden hangisi mitral darlığı sebebi değildir ?",
    "options": [
      "Mitral kapak prolapsusu",
      "Mitral kapakta romatizmal tutulum",
      "Lutembacher sendromu",
      "Paraşüt mitral kapak",
      "Yaşa bağlı kalsifik dejenerasyon"
    ],
    "correctAnswer": "Mitral kapak prolapsusu"
  },
  {
    "qNumber": "64",
    "question": "Aşağıdakilerden hangisi levosimendan için yanlış bir bilgidir?",
    "options": [
      "Periferik vazokonstriksiyon yapar.",
      "Hipotansiyona neden olur.",
      "Hücre içi kalsiyum düzeyini artırmaz.",
      "Akut koroner sendrom esnasında kullanılabilir.",
      "Etkisi uzun sürelidir."
    ],
    "correctAnswer": "Periferik vazokonstriksiyon yapar."
  },
  {
    "qNumber": "65",
    "question": "Üç ay önce kalp yetersizliği ve atriyal fibrilasyon tanıları ile tedavi başlanmış olan hasta iştahsızlık, bulantı-kusma şikayetleri ile başvuruyor. EKG de yavaş ventrikül cevaplı atriyal fibrilasyon (45/dk), yaygın ST depresyonu ve bigemine ventriküler ekstrasistol mevcut. Olası tanınız nedir?",
    "options": [
      "Digoksin intoksikasyonu",
      "Akut böbrek yetersizliğine bağlı hiperpotasemi",
      "Akut koroner sendrom",
      "AF+AV tam blok",
      "Kardiyojenik şok"
    ],
    "correctAnswer": "Digoksin intoksikasyonu"
  },
  {
    "qNumber": "66",
    "question": "Tekrarlayan senkopla başvuran bir hastada anamnezdeki hangi özellik ileri inceleme gerektirmeyebilir?",
    "options": [
      "Ayaktayken meydana gelmesi",
      "Öncesinde göğüs ağrısının eşlik etmesi",
      "Fizik muayenede sistolik üfürüm duyulması",
      "Senkop ataklarının eforla birlikte olması",
      "Geçirilmiş MI öyküsü olması"
    ],
    "correctAnswer": "Ayaktayken meydana gelmesi"
  },
  {
    "qNumber": "67",
    "question": "Akut miyokard infarktüsü geçirmekte olan bir hastada, aşağıdakilerden hangisi beta bloker kullanımı için kesin kontrendikasyon oluşturmaz ?",
    "options": [
      "PR intervalinin < 0.20 sn olması",
      "Aktif astma",
      "2. Derece AV blok",
      "Sistolik kan basıncının < U0 mmhg olması",
      "Kalp hızı < 50/dak. Olması"
    ],
    "correctAnswer": "PR intervalinin < 0.20 sn olması"
  },
  {
    "qNumber": "68",
    "question": "Daha önceden bilinen sağlık sorunu olmayan 65 yaşında bir kadın hasta, son 2 haftadır merdiven çıkmakla başlayan ve son günlerde 2-3 adım atmakla ortaya çıkan, baskı tarzında bir göğüs ağrısından bahsediyor. Ağrının dinlenmekle 5-10 dakikada geçtiğini ekliyor. Hastanın bu şikayetleri aşağıdaki tanılardan hangisine uyar?",
    "options": [
      "Kararsız anjina pektoris",
      "Akut perikardit",
      "Kararlı anjina pektoris",
      "Koroner vazospazm",
      "Mikrovasküler hastalık"
    ],
    "correctAnswer": "Kararsız anjina pektoris"
  },
  {
    "qNumber": "69",
    "question": "ST elevasyonlu miyokard infarktüsünde gelişebilecek komplikasyonlara uygun fizik muayene bulgularından hangisi yanlıştır ?",
    "options": [
      "Dördüncü kalp sesi - Akut sol kalp yetmezliği",
      "Mezokardiyak odakta şiddetli pansistolik üfürüm- Ventriküler septal defekt",
      "Venöz dolgunluk- Tamponad",
      "Apikal odakta pansistolik üfürüm- Mitral yetmezliği",
      "Frotman- Perikardit"
    ],
    "correctAnswer": "Dördüncü kalp sesi - Akut sol kalp yetmezliği"
  },
  {
    "qNumber": "70",
    "question": "Kırk dört yaşında, vücut kitle indeksi 2U olan bir erkek hastanın, özgeçmişinde diyabet ve ablasında 75 yaşında miyokard infarktüsü öyküsü mevcuttur. Bu hastanın sahip olduğu aterosklerotik risk faktör sayısı kaçtır ?",
    "options": [
      "1",
      "risk faktörü yok",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": "1"
  },
  {
    "qNumber": "71",
    "question": "Altmış beş yaşında diyabetik hasta, akut miyokart infarktüsü nedeniyle acil koroner anjiografiye alınıyor. Yapılan koroner anjiografisinde sağ koroner arterin proximalden tıkalı olduğu görülüyor. Bu hastanın elektrokardiyografisinde aşağıdaki bulgulardan hangisi beklenmez?",
    "options": [
      "V 2-3'te ST elevasyonu",
      "AV tam blok",
      "V 3R'de ST elevasyonu",
      "V 1-3'te ST depresyonu",
      "D2, D3 ve aVF'de ST elevasyonu"
    ],
    "correctAnswer": "V 2-3'te ST elevasyonu"
  },
  {
    "qNumber": "72",
    "question": "ST elevasyonsuz akut koroner sendrom tanısı alan hastalarda aşağıdaki durumların hangisinde tanıdan 2 saat iç inde perkutan koroner işlem yapılması gerekmez?",
    "options": [
      "GRACE risk skoru > 140 olması",
      "Akut mitral yetmezliği gelişmesi",
      "Ventriküler fibrilasyon gelişmesi",
      "Kardiyojenik şok tablosu",
      "EKG'de > 6 derivasyonda > 1 mm ST çökmesi ile beraber AVR ve/veya V1' de elevasyon izlenmesi"
    ],
    "correctAnswer": "GRACE risk skoru > 140 olması"
  },
  {
    "qNumber": "73",
    "question": "ATP (Antitaşikardik pacing) uygulaması hangi aritmilerde etkili olabilecek bir tedavidir?",
    "options": [
      "VENTRİKÜLER TAŞİKARDİ",
      "ATRİAL ERKEN VURU",
      "SİNÜS TAŞİKARDİSİ",
      "ATRİAL TAŞİKARDİ",
      "ORTODROMİK AVRT"
    ],
    "correctAnswer": "VENTRİKÜLER TAŞİKARDİ"
  },
  {
    "qNumber": "74",
    "question": "Aşağıdaki ritim bozukluklarından hangisinde Beta Bloker bir ilaçla tedavi önerilmez?",
    "options": [
      "ANTİDROMİK AVRT",
      "AVNRT",
      "ATRİAL FİBRİLASYON",
      "VENTRİKÜLER ERKEN VURU",
      "SİNÜS TAŞİKARDİSİ"
    ],
    "correctAnswer": "ANTİDROMİK AVRT"
  },
  {
    "qNumber": "75",
    "question": "QT mesafesi uzamış olan bir hastada gelişen aritmi hangisidir ?",
    "options": [
      "Torsades pointes VT",
      "Atriyal taşikardi",
      "1. derece av blok",
      "Atriyal fibrilasyon",
      "AVNRT"
    ],
    "correctAnswer": "Torsades pointes VT"
  },
  {
    "qNumber": "76",
    "question": "Atrial fibrilasyon tehlikeli bir ritm bozukluğudur cümlesinin gerekçesi nedir?",
    "options": [
      "Yukardakilerden hepsine sebep olabilir",
      "İskemik inmenin en önemli sebeplerinden birisidir",
      "Hastanaye en sık yatış yapılan ritm bozukluğudur",
      "Yaşam kalitesini bozup psikolojik problemlere sebep olabilir",
      "Kalp yetmezliğine sebep olabilir.."
    ],
    "correctAnswer": "Yukardakilerden hepsine sebep olabilir"
  },
  {
    "qNumber": "77",
    "question": "Defibrilasyonla ilgili ifadelerden hangisi yanlıştır?",
    "options": [
      "Asistolide ilk seçenek tedavidir",
      "Ventriküler fibrilasyonun (Vf) tedavisinde mutlak gereklidir.",
      "Nabızsız ventriküler taşikardide mutlak gereklidir.",
      "Elektromekanik disosiasyonda CPR sonrası Vf elde edilmişse mutlaka yapılmalıdır.",
      "Defibrilasyon endikasyonu olan durumlarda defibrilasyona kadar geçen sürede mutlaka CPR yapılmalıdır."
    ],
    "correctAnswer": "Asistolide ilk seçenek tedavidir"
  },
  {
    "qNumber": "78",
    "question": "Doğumla birlikte var olan, önce büyüme sonra spontan küçülme gösteren, çoğu tedavi gerektirmeden düzelen, endotelyal hücre proliferasyon markırları + olan, geriden kabarık, kırmızı-mor renklerdeki konjenital vasküler yapının adı nedir?",
    "options": [
      "Hemanjioma",
      "Kapiller malformasyon",
      "Lenfatik malformasyon",
      "Süngerimsi lezyon",
      "Arteriyo-venőz malformasyon"
    ],
    "correctAnswer": "Hemanjioma"
  },
  {
    "qNumber": "79",
    "question": "Aşağıdaki seçeneklerden hangisi akut arter tıkanıklığında oluşan ağrının özelliklerinden değildir?",
    "options": [
      "Bölgeseldir ve analjeziklere çok iyi cevap verir",
      "Şiddeti giderek artar",
      "Laktik asit birikimine bağlıdır.",
      "Ağrı en çok tıkanan damar segmentinin distalinde hissedilir.",
      "Akut arter tıkanıklığının ilk belirtisidir."
    ],
    "correctAnswer": "Bölgeseldir ve analjeziklere çok iyi cevap verir"
  },
  {
    "qNumber": "80",
    "question": "Aşağıdaki hastalıklardan hangisi kronik tıkayıcı arter hastalığı olamaz?",
    "options": [
      "Mukopolisakkaridoz",
      "Raynaud hastalığı",
      "Ateroskleroz Obliterans",
      "Takayashu arteriti",
      "Buerger hastalığı"
    ],
    "correctAnswer": "Mukopolisakkaridoz"
  },
  {
    "qNumber": "81",
    "question": "Aşağıdaki seçeneklerden hangisi arteriyel bir yaralanmanın major bulgularından biri değildir?",
    "options": [
      "Yaralanma bölgesinde sinir hasarı bulguları",
      "Yaralanma bölgesinde genişleyen hematom",
      "Yaralanma bölgesinde Thrill",
      "Yaralanmanın distalinde soğukluk, solukluk",
      "Yaralanma bölgesinde pulsatil hematom"
    ],
    "correctAnswer": "Yaralanma bölgesinde sinir hasarı bulguları"
  },
  {
    "qNumber": "82",
    "question": "Sağ alt ekstremitesinde 2 günden beri ağrı, şişlik ve üzerine basamama yakınmasıyla getirilen 27 yaşındaki bir gebe kadının fizik muayenesinde sağda ısı artışı, bilekte 1 cm, baldırda 3 cm ve uylukta 4 cm çap artışı tespit ediliyor. Tanıyı kesinleştirmek ve tedaviyi planlamak amacıyla aşağıdaki laboratuar ve görüntüleme yöntemlerinden hangisinin yapılması gereksizdir?",
    "options": [
      "BT Venografi",
      "D-dimer",
      "Doppler USG",
      "Tam kan sayımı",
      "Fibrinojen"
    ],
    "correctAnswer": "BT Venografi"
  },
  {
    "qNumber": "83",
    "question": "Aşağıdaki seçeneklerden hangisi trofik bozukluk değildir?",
    "options": [
      "Gode bırakmayan ödem",
      "Adele atrofisi",
      "Kıllarda dökülme",
      "Tırnak deformitesi",
      "Deride kabuklanma, incelme"
    ],
    "correctAnswer": "Gode bırakmayan ödem"
  },
  {
    "qNumber": "84",
    "question": "Koroner byppas cerrahisinde kullanılan greftler içerisinde en uzun süreli açık kalma oranına sahip olan greft aşağıdakilerden hangisidir?",
    "options": [
      "Internal mammarian arter",
      "Radial arter",
      "Vena safena magna",
      "Gastroepiploik arter",
      "Vena safena parva"
    ],
    "correctAnswer": "Internal mammarian arter"
  },
  {
    "qNumber": "85",
    "question": "Kanama riski düşük hastalarda kalp kapağı replasmanı yapılırken seçilmesi daha uygun olan kapak türü hangisidir?",
    "options": [
      "Mekanik kalp kapakları",
      "Biyolojik kalp kapakları",
      "Xenogreftler",
      "Otogreftler",
      "Aile bireylerinden alınan kalp kapakları"
    ],
    "correctAnswer": "Mekanik kalp kapakları"
  },
  {
    "qNumber": "86",
    "question": "Aşağıdakilerden hangisi Aort anevrizması etyolojik nedenlerinden biri değildir?",
    "options": [
      "Aort yetmezliği",
      "Enfeksiyon",
      "Hipertansiyon",
      "Biküspid aort darlığı",
      "Ateroskleroz"
    ],
    "correctAnswer": "Aort yetmezliği"
  },
  {
    "qNumber": "87",
    "question": "Aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Künt toraks travmalarında en sık etkilenen kapak pulmoner kapaktır.",
      "Grade 1-2 varislere cerrahi müdahaleye gerek yoktur",
      "Lenfödem erken evrelerinde hastada semptom görülmeyebilir",
      "Perikardiyal tamponatta şok benzeri tablo gelişebilir.",
      "Venöz yetmezlik grade 5 de cerrahi işlem yapmak gerekir"
    ],
    "correctAnswer": "Künt toraks travmalarında en sık etkilenen kapak pulmoner kapaktır."
  },
  {
    "qNumber": "88",
    "question": "Aşağıdakilerden hangisi kardiyak nedenli nefes darlığının fizyopatojisi ile ilgili değildir?",
    "options": [
      "Ventilasyon/perfüzyon bozukluğu",
      "Kardiyak dolum basınçlarının yüksek olması",
      "Sempatik sistem aktivasyonu",
      "Renin anjiotensin aldesteron sistemi aktivasyonu",
      "Alveolar konjesyon"
    ],
    "correctAnswer": "Ventilasyon/perfüzyon bozukluğu"
  },
  {
    "qNumber": "89",
    "question": "Aşağıdakilerden hangisi santral etkili antitüssiftir?",
    "options": [
      "Kodein",
      "Pentoksiverin",
      "Oksalamin",
      "Butamirat",
      "Levodropropizin"
    ],
    "correctAnswer": "Kodein"
  },
  {
    "qNumber": "90",
    "question": "Aşağıdakilerde hangisi teofilin için doğrudur?",
    "options": [
      "Santral sinir sistemini uyarır",
      "İshal yapar",
      "Güvenlik aralığı geniştir",
      "Ağız kuruluğu yapar",
      "Sitotoksik etki yapar"
    ],
    "correctAnswer": "Santral sinir sistemini uyarır"
  },
  {
    "qNumber": "91",
    "question": "Aşağıdaki akut dispne nedenlerinden hangisi saatler - günler içinde semptom verir?",
    "options": [
      "Bronşektazi",
      "Astım atağı",
      "Koah atağı",
      "Pulmoner Emboli",
      "Akciğer Ödemi"
    ],
    "correctAnswer": "Bronşektazi"
  },
  {
    "qNumber": "92",
    "question": "Aşağıdakilerden hangisi Medical Research Council (MRC) sınıf 3'ü tanımlar?",
    "options": [
      "Düz yolda 100 m ya da birkaç dakika yürüdükten sonra durup soluklanma gereği var",
      "Düz yolda yaşıtlarından daha yavaş yürüme ya da kendi hızında yürürken durup soluklanma gereği var",
      "Düz yolda hızlı yürüme ya da hafif yokuşta dispne var",
      "Evden dışarı çıkamayacak kadar soluksuz; giyinme ve soyunma sırasında soluk darlığı var",
      "Düz yolda hızlı yürüme ya da hafif yokuşta dispne yok"
    ],
    "correctAnswer": "Düz yolda 100 m ya da birkaç dakika yürüdükten sonra durup soluklanma gereği var"
  },
  {
    "qNumber": "93",
    "question": "Akciğer rezeksiyonu sonrası saptanan bronkoplevral fistüller için hangisi yanlıştır?",
    "options": [
      "Kronik dönemde tespit edilen fistüllerde fistülün boyutuna bakılmaksızın yapılacak agresif cerrahi girişimler ile fistüllerin kapatılması ana tedavidir.",
      "Bronkoplevral fistüller akut, subakut veya kronik seyirler ile ortaya çıkabilmekte ve uzamış hastanede kalış süresi, morbidite ve mortalitede artışla seyredebilmektedir.",
      "Akut dönemde saptanan bronkoplevral fistül genellikle güdüğün uzun bırakılması, bronş güdüğünün devaskülarizasyonu ve cerrahi deneyim yetersizliğine bağlı olmaktadır.",
      "Kronik dönem bronkopulmoner fistüllerde enfeksiyonlar, beslenme bozukluğu, insülin bağımlı diyabet ve bronş güdüğünde rezidüel tümör bulunması gibi faktörler sorumlu tutulmaktadır.",
      "Bronkopulmoner fistüllerde tedaviden ziyade oluşumunun önlenmesi daha faydalı sonuçlar vermektedir."
    ],
    "correctAnswer": "Kronik dönemde tespit edilen fistüllerde fistülün boyutuna bakılmaksızın yapılacak agresif cerrahi girişimler ile fistüllerin kapatılması ana tedavidir."
  },
  {
    "qNumber": "94",
    "question": "Aşağıdakilerden hangisi hemotoraks için yanlıçtır?",
    "options": [
      "Hemotoraksın etiyoloji ve miktarına bakılmaksızın tüm olgularda tüp torakostomi uygulanmalıdır.",
      "Travma dışında görülen hemotoraks, spontan hemotoraks olarak adlandırılır.",
      "Hemotoraksın klinik önemini; kanamanın miktarı, kanamanın hızı, etiyolojik neden ve müdahale zamanı belirlemektedir.",
      "En sık etiyolojik faktör travmadır.",
      "Plevral aralıkta rezidüel hemotoraksa bağlı ampiyem sık görülen bir geç komplikasyondur."
    ],
    "correctAnswer": "Hemotoraksın etiyoloji ve miktarına bakılmaksızın tüm olgularda tüp torakostomi uygulanmalıdır."
  },
  {
    "qNumber": "95",
    "question": "Akciğer kanseri tedavisinde yapılabilecek en küçük anatomik rezeksiyon aşağıdakilerden hangisidir?",
    "options": [
      "Segmentektomi",
      "Sol üst lobektomi",
      "Sağ bilobektomi inferior",
      "Sağ alt lobektomi",
      "Pnömonektomi"
    ],
    "correctAnswer": "Segmentektomi"
  },
  {
    "qNumber": "96",
    "question": "Solunumun her döneminde plevral basıncın atmosfer basıncından yüksek olduğu pnömotoraks tipi aşağıdakilerden hangisidir?",
    "options": [
      "Tansiyon pnömotoraks",
      "Vakum pnömotoraks",
      "Basit pnömotoraks",
      "Açık pnömotoraks",
      "Hiçbiri"
    ],
    "correctAnswer": "Tansiyon pnömotoraks"
  },
  {
    "qNumber": "97",
    "question": "Yüksek rezolüsyonlu bilgisayarlı tomografi ile ilgili olarak aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Yumuşak filtrenin kullanıldığı kontrastlı bir BT tekniğidir.",
      "Hava hapsi, ekspiryum BT ile değerlendirilir.",
      "Dependan dansite-interstisyel fibrozis ayrımı için pron BT kullanılabilir.",
      "Temel amaç interstisyumu değerlendirmektir.",
      "Rutin olarak inspiryumda ve supin poziyonda çekim yapılır."
    ],
    "correctAnswer": "Yumuşak filtrenin kullanıldığı kontrastlı bir BT tekniğidir."
  },
  {
    "qNumber": "98",
    "question": "PA akciğer grafisinin teknik olarak yeterli olması için hangisi geçerli değildir?",
    "options": [
      "Kalbin arkasındaki disk aralıkları görülmelidir.",
      "Üst dorsal kesimdeki disk aralıkları görülmelidir.",
      "Klaviküla uçları vertebral spinözlara eşit uzaklıkta olmalıdır",
      "Diyafragma 5. ve 6. önkostalar düzeyinde olmalıdır.",
      "Diyafragma 10. ve 11. kostalar düzeyinde olmalıdır."
    ],
    "correctAnswer": "Kalbin arkasındaki disk aralıkları görülmelidir."
  },
  {
    "qNumber": "99",
    "question": "BT'de sağ üst lob apikoposteriorda ince düzensiz duvarlı içerisinde sıvı olmayan kavite ve çevresinde asiner ve sentrilobüler nodüler lezyonlar izlenmektedir. Radyolojik tanı nedir?",
    "options": [
      "Tüberküloz",
      "Yassı hücreli ca",
      "Mantar",
      "Abse",
      "Kist hidatik"
    ],
    "correctAnswer": "Tüberküloz"
  },
  {
    "qNumber": "100",
    "question": "Aşağıdakilerden hangisi radyolojik olarak benign soliter pulmoner nodül özelliği değildir?",
    "options": [
      "Kalın duvar",
      "iyi sınırlı",
      "2 cm'den küçük olması",
      "Santral kalsifikasyon",
      "2 yıl boyut değişikliği yok"
    ],
    "correctAnswer": "Kalın duvar"
  }
];

// --- Test Mantığı ---

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    // Soruların sırasını karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    
    // İlk soruyu göster
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Seçenekleri karıştırmak için kopyasını al ve karıştır
    const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);
    
    // Karıştırılmış seçenekler için buton oluştur
    shuffledOptions.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score}`;
    if(totalQuestionsElement) {
        totalQuestionsElement.innerText = `${questions.length}`;
    }
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
