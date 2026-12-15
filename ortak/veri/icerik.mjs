// Şehremini Grup · üç tasarımın ortak içeriği. Her metin [Türkçe, English] çiftidir.
// taslak: true olan metinler şirketten gelmedi; onay bekliyor (bkz. README).

export const kategoriler = {
  saglik:  ['Sağlık yapıları', 'Healthcare'],
  idari:   ['İdari yapılar', 'Public administration'],
  kultur:  ['Kültür ve eğitim', 'Culture and education'],
  turizm:  ['Turizm', 'Tourism'],
  donusum: ['Kentsel dönüşüm', 'Urban renewal'],
  kiyi:    ['Kıyı ve liman', 'Coast and harbours'],
  enerji:  ['Enerji', 'Energy'],
  sanayi:  ['Sanayi ve ticaret', 'Industry and trade'],
  imar:    ['İmar planları', 'Zoning plans'],
};

export const sirketler = [
  { slug: 'sehremini-proje', kisa: 'proje', ad: ['Şehremini Proje', 'Şehremini Proje'], alan: ['Planlama, mimarlık, mühendislik', 'Planning, architecture, engineering'],
    unvan: 'Şehremini Proje Dan. İnş. Mim. Müh. San. Tic. Ltd. Şti.', kurulus: '07.07.2011', logo: 'sehremini-proje.webp',
    ozet: ['Kamu kurumlarına ve özel sektöre proje, mühendislik ve müşavirlik hizmeti verir.', 'Design, engineering and consultancy for public institutions and the private sector.'],
    metin: [
      ['2011 yılında kurulan Şehremini Proje, kadrosunda yer alan tecrübeli şehir plancıları, mimarlar, iç mimarlar ve mühendislerle kamu kurumlarına ve özel sektöre hizmet verir.', 'Founded in 2011, Şehremini Proje serves public institutions and private clients with a team of experienced urban planners, architects, interior architects and engineers.'],
      ['Projeye ilişkin tüm yatırım süreçlerini tek elden yönetebildiğimiz için hem süreci hem de maliyeti azaltma imkânı sunuyoruz. Çalışmalarımızı güncel mevzuata uygun, gelişime ayak uyduran bir kadroyla sürdürüyoruz.', 'Because we can manage every stage of an investment under one roof, we shorten the process and reduce its cost. Our team works to current legislation and keeps pace with change.'],
    ],
    hizmetler: [
      { ad: ['Şehir ve bölge planlama', 'Urban and regional planning'], g: 'elbistan-seker-fabrikasi-2', alt: [['Nazım ve uygulama imar planları','Master and implementation plans'],['İlave ve revizyon imar planları','Additional and revised plans'],['İmar planı değişiklikleri','Plan amendments'],['Kıyı, iskele, liman ve yat limanı planları','Coast, pier, harbour and marina plans'],['Koruma amaçlı imar planları','Conservation plans'],['Yenilenebilir enerji alanları','Renewable energy sites'],['Sanayi ve teknoloji bölgeleri','Industry and technology zones'],['Askeri alan planları','Military area plans']] },
      { ad: ['Mimarlık', 'Architecture'], g: 'huyuk-devlet-hastanesi-1', alt: [['İdari yapılar','Administrative buildings'],['Sağlık yapıları','Healthcare buildings'],['Konut yapıları','Housing'],['Kültürel yapılar','Cultural buildings'],['Ticari ve karma kullanım yapıları','Commercial and mixed-use buildings'],['Eğitim yapıları','Education buildings']] },
      { ad: ['Kentsel dönüşüm', 'Urban renewal'], g: 'samsun-canik-donusum-3', alt: [['Riskli alan dönüşüm projeleri','Risk area renewal projects'],['Hak sahipliği tespiti','Identification of right holders'],['Kıymet takdiri','Valuation']] },
      { ad: ['Mimari koruma ve restorasyon', 'Conservation and restoration'], g: 'restorasyon-1', alt: [['Restorasyon projesi','Restoration design'],['Uygulama süreçleri','Site implementation'],['Koruma amaçlı imar planı','Conservation planning']] },
      { ad: ['Harita, etüt ve imar uygulamaları', 'Surveying, geotechnics and land readjustment'], g: 'etut-1', alt: [['Hâlihazır harita yapımı','Base map production'],['Jeolojik-jeoteknik etüt raporu','Geological and geotechnical reports'],['Parselasyon planları ve 18. madde uygulaması','Subdivision plans and Article 18 readjustment'],['İfraz, tevhid ve terk işlemleri','Division, merging and dedication of land'],['Mülkiyet ve piyasa araştırması','Ownership and market research']] },
    ] },
  { slug: 'sehremini-yapi', kisa: 'yapi', ad: ['Şehremini Yapı', 'Şehremini Yapı'], alan: ['İnşaat ve taahhüt', 'Construction and contracting'],
    unvan: 'Şehremini Yapı İnş. Kur. Hizm. San. ve Tic. A.Ş.', kurulus: '12.01.2017', logo: 'sehremini-yapi.webp',
    ozet: ['Grubun geliştirdiği projelerde yüklenici olarak yer alır, yapım ve taahhüt işlerini yürütür.', 'Acts as contractor on the projects the group develops, handling construction and contracting.'],
    metin: [
      ['Kuruluşundan itibaren proje geliştiren grubumuz, geliştirdiği projelerde yüklenici olarak da yer almak amacıyla 2017 yılının Ocak ayında Şehremini Yapı’yı kurdu.', 'After years of developing projects, the group founded Şehremini Yapı in January 2017 so that it could also build them.'],
      ['Üstyapı projelerinden yapı tadilatlarına, restorasyon uygulamasından anahtar teslim iç mimari imalata kadar işi sahada tamamlıyoruz.', 'From new buildings and refurbishments to restoration work and turnkey interiors, we finish the job on site.'],
    ],
    hizmetler: [
      { ad: ['Üstyapı projeleri', 'Building construction'], g: 'santiye-1', alt: [] },
      { ad: ['Yapı tadilatları', 'Refurbishment'], g: 'santiye-4', alt: [] },
      { ad: ['Restorasyon uygulaması', 'Restoration work'], g: 'restorasyon-1', alt: [] },
      { ad: ['Anahtar teslim iç mimari', 'Turnkey interiors'], g: 'ic-mimari-1', alt: [['Özel üretim mobilya tasarımı','Custom furniture design'],['Kişiye özel tasarım ve üretim','Bespoke design and production'],['3D ürün modelleme ve baskı','3D modelling and printing'],['Mimari ve iç mimari animasyon','Architectural animation'],['VR (sanal gerçeklik) sunumları','VR presentations']] },
    ] },
  { slug: 'sehremini-enerji', kisa: 'enerji', ad: ['Şehremini Enerji', 'Şehremini Enerji'], alan: ['Yenilenebilir enerji', 'Renewable energy'],
    unvan: 'Şehremini Enerji Yatırım San. Tic. A.Ş.', kurulus: '31.10.2023', logo: 'sehremini-enerji.svg',
    ozet: ['Enerji sektöründeki yatırımları yürütür ve grubun enerji portföyünü oluşturur.', 'Runs the group’s investments in the energy sector and builds its energy portfolio.'],
    metin: [
      ['Artan enerji ihtiyacını ve Paris İklim Anlaşması ile hızlanan yeşil dönüşümü göz önünde bulundurarak yenilenebilir enerji yatırımlarına yönelik proje geliştirme, uygulama ve işletme süreçlerini yönetiyoruz.', 'With energy demand rising and the Paris Agreement accelerating the green transition, we manage the development, construction and operation of renewable energy investments.'],
      ['Bugüne kadar toplamda yaklaşık 700 MWe gücünde enerji yatırımına hizmet verdik. 2021’de kurucusu olduğumuz MCA Enerji de aynı alanda çalışıyor.', 'To date we have provided services to energy investments with a combined capacity of about 700 MWe. MCA Enerji, which we co-founded in 2021, works in the same field.'],
    ],
    hizmetler: [['Hâlihazır harita','Base mapping'],['İmar planına esas zemin etüdü','Geotechnical survey for zoning'],['İmar planı yapılması','Zoning plans'],['Kamulaştırma planı','Expropriation plans'],['Kıymet takdir raporları','Valuation reports'],['Uygulama projeleri (elektrik, statik)','Construction documents (electrical, structural)']].map(ad => ({ ad, alt: [] })),
    tesisler: [
      [['Sivas Kangal RES','Sivas Kangal Wind'], ['Rüzgâr','Wind'], '128 MWe', 'Ecetur İnşaat'],
      [['Burdur GES','Burdur Solar'], ['Güneş','Solar'], '116 MWe', 'Ford Otosan'],
      [['Osmaniye Bahçe Sarıtepe RES EDT','Osmaniye Bahçe Sarıtepe Wind + Storage'], ['Rüzgâr + depolama','Wind + storage'], '95 MWe', 'Akfen Elektrik'],
      [['Van Edremit GES EDT','Van Edremit Solar + Storage'], ['Güneş + depolama','Solar + storage'], '50 MWe', 'Akfen Elektrik'],
      [['Konya Hadim Yalnızardıç Barajı ve HES','Konya Hadim Yalnızardıç Dam and Hydro'], ['Su','Hydro'], '32,5 MWe', 'Albe Enerji'],
      [['Erzurum GES EDT','Erzurum Solar + Storage'], ['Güneş + depolama','Solar + storage'], '30 MWe', 'Akfen Elektrik'],
    ] },
  { slug: 'acs-marmara', kisa: 'acs', ad: ['ACS Marmara', 'ACS Marmara'], alan: ['Sanayi ve üretim', 'Industry and manufacturing'],
    unvan: 'ACS Marmara İnş. İth. İhr. San. Tic. A.Ş.', kurulus: '22.09.2022', logo: 'acs-marmara.webp',
    ozet: ['Bandırma’daki Marmara OSB’de üretim ve ihracat odaklı sanayi yatırımını yürütür.', 'Leads the group’s production and export investment in Marmara OSB, Bandırma.'],
    metin: [
      ['ACS Marmara, Balıkesir’in Bandırma ilçesindeki Marmara Yüksek Teknoloji ve Makine İhtisas OSB’de ön tahsisi yapılan 5.000 m² net sanayi parselinde yatırım yapmak üzere 2022 yılında kuruldu.', 'ACS Marmara was founded in 2022 to invest in a 5,000 m² net industrial plot pre-allocated to the group in the Marmara High-Tech and Machinery Industrial Zone in Bandırma, Balıkesir.'],
      ['Türkiye ve dünya ekonomisindeki gelişmeleri dikkate alarak yerli ve milli üretimin yanında ihracat yapmayı, ülke ekonomisine katma değerli üretim ve döviz girdisi sağlamayı hedefliyoruz.', 'Taking developments in Turkey and the world economy into account, we aim for domestic production and exports that bring added value and foreign currency to the country.'],
    ], hizmetler: [] },
  { slug: 'sehremini-global', kisa: 'global', ad: ['Şehremini Global', 'Şehremini Global'], alan: ['Dış ticaret', 'Foreign trade'],
    unvan: 'Şehremini Global Dış Ticaret A.Ş.', kurulus: '09.10.2025', logo: 'sehremini-global.svg',
    ozet: ['Ülkemiz ürünlerinin ihracat imkânlarını ve pazar çeşitliliğini artırmak için ithalat ve ihracat yapar.', 'Imports and exports to widen the reach and markets of products made in Turkey.'],
    metin: [
      ['Şehremini Global, Türkiye ekonomisini canlandırmak ve ülkemize katma değer sağlamak amacıyla tüm dünya ülkelerine ihracat yapmayı ve sürdürülebilir bir şekilde büyümeyi hedefliyor.', 'Şehremini Global aims to export to every part of the world, to add value to the Turkish economy and to grow sustainably.'],
      ['Grubun en genç şirketi olarak 2025 yılında kuruldu; ithalat ve ihracat faaliyetleriyle grubun gelir çeşitliliğini geliştiriyor.', 'Founded in 2025 as the youngest company of the group, it broadens the group’s income through import and export.'],
    ], hizmetler: [['İhracat','Export'],['İthalat','Import'],['Pazar çeşitlendirme','Market diversification']].map(ad => ({ ad, alt: [] })) },
  { slug: 'enr-ilac-medikal', kisa: 'enr', ad: ['ENR İlaç Medikal', 'ENR Pharma Medical'], alan: ['İlaç, medikal, sağlık turizmi', 'Pharma, medical, health tourism'],
    unvan: 'ENR İlaç Medikal Sağlık Turizmi İth. İhr. San. Tic. A.Ş.', kurulus: '22.08.2022', logo: 'enr-ilac.webp',
    ozet: ['Ecza deposu ve A Grubu seyahat acentası olarak ilaç, medikal ürün ve sağlık turizmi alanında çalışır.', 'A licensed pharmaceutical warehouse and Group A travel agency working in medicine, medical products and health tourism.'],
    metin: [
      ['ENR İlaç Medikal, sağlık hizmetinin tüm aşamalarının hızlı, etkili, kapsamlı ve kolay ulaşılabilir olmasını sağlamak amacıyla 2022 yılının Ağustos ayında kuruldu.', 'ENR was founded in August 2022 to make every stage of healthcare fast, effective, comprehensive and easy to reach.'],
      ['ENR Ankara Travel Agency adıyla A Grubu Seyahat Acentası belgesi alan ve TÜRSAB üyesi olan şirket, Türkiye İlaç ve Tıbbi Cihaz Kurumu’ndan 2023 yılının Eylül ayında aldığı ruhsatla ecza deposu olarak da hizmet veriyor.', 'Licensed as a Group A travel agency under the name ENR Ankara Travel Agency and a member of TÜRSAB, it has also operated as a pharmaceutical warehouse since September 2023 under licence from the Turkish Medicines and Medical Devices Agency.'],
    ], hizmetler: [['Uluslararası kalite ve sertifikasyon standartları','International quality and certification standards'],['Ülke bazlı mevzuat ve ruhsat uyumu','Country-specific regulatory and licence compliance'],['Güvenli ve izlenebilir tedarik zinciri','Secure and traceable supply chain'],['Profesyonel lojistik ve zamanında teslimat','Professional logistics and on-time delivery']].map(ad => ({ ad, alt: [] })) },
];

export const istirakler = [
  { slug: 'mca-enerji', ad: 'MCA Enerji', unvan: 'MCA Yenilenebilir Enerji Yatırım San. ve Tic. A.Ş.', logo: 'mca-enerji.webp', yil: '2021',
    metin: ['Kurucusu olduğumuz MCA Enerji, yenilenebilir enerji yatırımlarında proje geliştirme, uygulama ve işletme süreçlerini yürütüyor.', 'Co-founded by our group, MCA Enerji develops, builds and operates renewable energy investments.'] },
  { slug: 'pff-yatirim', ad: 'PFF Yatırım', unvan: 'PFF Yatırım Enerji A.Ş.', logo: 'pff-yatirim.svg', yil: '2024', web: 'https://www.pffyatirim.com',
    metin: ['Farklı sektörlerden 13 kurucu ortağın bir araya gelmesiyle kurulan PFF Yatırım; dijital, enerji, savunma sanayi, tarım ve sağlık teknolojilerinde ticarileşme potansiyeli taşıyan fikirlere yatırım yapıyor.', 'Founded by 13 partners from different sectors, PFF Yatırım invests in ideas with commercial potential in digital, energy, defence, agricultural and health technologies.'] },
];

export const hakkimizda = {
  giris: ['2011 yılının Temmuz ayında ilk şirketimizle gayrimenkul geliştirme alanında çalışmaya başladık. Bugün altı şirketle planlamadan inşaata, enerjiden sağlığa uzanan bir grubuz.', 'We started in July 2011 with a single company in real estate development. Today we are a group of six companies working from planning and construction to energy and healthcare.'],
  metin: [
    ['2011 yılının Temmuz ayında ilk şirketimizle gayrimenkul geliştirme alanında çalışmalara başlayan grubumuz, zaman içerisinde ülke ve dünya gündemi ile yatırım imkânları çerçevesinde yer aldığı sektörleri artırarak gelişimine devam ediyor. Hem sektörel çeşitliliğe önem veriyor hem de nitelikli iş gücümüzle projeler üretmeye ve yatırımlarımıza devam ediyoruz.', 'Our group began in July 2011 with its first company in real estate development. Over the years, following national and global developments and investment opportunities, it has steadily widened the sectors it works in. We value that diversity, and we keep producing projects and investing with a skilled workforce.'],
    ['Kuruluşundan bugüne proje geliştirme hizmeti veren firmamız, geliştirdiği projelerde yüklenici olarak da yer almak amacıyla 2017 yılının Ocak ayında Şehremini Yapı ile yapım ve taahhüt sektörüne katıldı.', 'Having provided project development services since its foundation, the group entered construction and contracting in January 2017 with Şehremini Yapı, in order to build the projects it develops.'],
    ['Dünyada artan yeşil enerji yatırımları ve Paris İklim Anlaşması ile hızlanan dönüşümde yer almak üzere önce MCA Enerji’yi, ardından Şehremini Enerji’yi kurduk. Bandırma’daki Marmara OSB’de ACS Marmara ile sanayi, ENR İlaç Medikal ile sağlık, Şehremini Global ile dış ticaret alanında yatırım yapıyoruz.', 'To take part in the green transition accelerated by the Paris Agreement, we founded first MCA Enerji and then Şehremini Enerji. We invest in industry with ACS Marmara at Marmara OSB in Bandırma, in healthcare with ENR, and in foreign trade with Şehremini Global.'],
    ['Şirket ortakları olarak yaşadığımız dünyanın ve ülkemizin gerçeklerini takip ederek farklı sektörlerde yatırım yapıyor, bu sayede ülkemiz ekonomisine ek istihdam ve katma değer kazandırmak için çalışıyoruz.', 'As partners we follow the realities of the world and of our country and invest in different sectors, working to bring additional employment and added value to the Turkish economy.'],
  ],
  misyon: ['Değişen dünyayı doğru takip eden ve değişimler ışığında kendini doğru konumlayan bir şirket olmak.', 'To be a company that reads a changing world correctly and positions itself accordingly.'],
  vizyon: ['Sadece gelir ve kâr odaklı değil, aynı zamanda ülkesine ve insanına fayda üreten bir şirket olmak.', 'To be a company that is driven not only by income and profit, but also creates benefit for its country and its people.'],
  hedefler: ['Yer aldığı tüm sektörlerde ulusal ve uluslararası alanlarda marka bir şirket olmak adına yatırım ve çalışmalara devam etmek.', 'To keep investing and working towards becoming a recognised brand, nationally and internationally, in every sector we operate in.'],
};

// Katalogda yönetim kurulunun imzasıyla yayımlanan metinden derlendi.
export const baskanMesaji = [
  ['2011 yılında kamu kurumlarına ve özel sektöre proje ve müşavirlik hizmeti vererek yola çıktık. Kadromuzdaki şehir plancıları, mimarlar, iç mimarlar ve farklı mesleklerden arkadaşlarımızla bugüne geldik.', 'We set out in 2011 by providing design and consultancy services to public institutions and the private sector. We came this far with the urban planners, architects, interior architects and colleagues from many professions who make up our team.'],
  ['Geliştirdiğimiz projelerde yüklenici olarak da yer almak istedik ve 2017’de yapım ve taahhüt sektörüne katıldık. Dünyanın yeşil enerji dönüşümünden pay almak için enerjiye, Bandırma’da üretim ve ihracat için sanayiye, pandemi sonrasında ise insan hayatının temel ihtiyacı olan sağlık alanına yatırım yaptık.', 'We wanted to build the projects we developed, and so we entered construction and contracting in 2017. We invested in energy to take part in the world’s green transition, in industry for production and exports in Bandırma, and, after the pandemic, in healthcare, a basic need of human life.'],
  ['İçinde yaşadığımız dünyanın ve ülkenin dinamiklerini takip ederek farklı sektörlerde, imkânlar çerçevesinde yatırım yapmaya çalışıyoruz. Bu sayede ülkemiz ekonomisine ek istihdam imkânları ve katma değer katma hedefiyle çalışmalarımıza devam ediyoruz.', 'We follow the dynamics of the world and the country we live in, and we invest in different sectors as opportunities allow. We continue our work with the aim of bringing additional employment and added value to our economy.'],
];

export const yonetim = [
  { slug: 'burhan-ersoy', ad: 'Burhan Ersoy', gorev: ['Yönetim Kurulu Başkanı', 'Chairman of the Board'],
    metin: [
      ['Samsun’da doğdu. İlkokul, ortaokul ve lise öğrenimini Amasya’da, üniversite öğrenimini Samsun’da tamamladı.', 'Born in Samsun. He completed his primary and secondary education in Amasya and his university degree in Samsun.'],
      ['Merzifon Zirai Donatım Kurumu’nda başladığı memuriyet hayatını Milli Eğitim Bakanlığı, Başbakanlık, Bayındırlık ve İskân Bakanlığı ve Devlet Bakanlıkları’nda müşavir olarak sürdürdü.', 'He began his career in the civil service at the Merzifon Agricultural Supply Office and continued as an adviser at the Ministry of National Education, the Prime Ministry, the Ministry of Public Works and Settlement, and several state ministries.'],
      ['2003’ten 2020’ye kadar Vakıflar Genel Müdürlüğü’nde Genel Müdür Yardımcısı, 2020–2023 yılları arasında Vakıflar Genel Müdürü ve Vakıflar Meclisi Başkanı olarak görev yaptı.', 'From 2003 to 2020 he was Deputy Director General of the Directorate General of Foundations, and from 2020 to 2023 Director General and President of the Council of Foundations.'],
      ['Bartın Çimento, Mardin Boru, Vakıf Sistem Pazarlama ve Vakıf Girişim Sermayesi Yatırım Ortaklığı’nda Yönetim Kurulu Üyeliği, Vakıf Katılım Bankası’nda Yönetim Kurulu Başkan Vekilliği, Kuveyt Türk Bankası’nda Yönetim Kurulu Üyeliği yaptı.', 'He served on the boards of Bartın Çimento, Mardin Boru, Vakıf Sistem Pazarlama and Vakıf Girişim Sermayesi, as Deputy Chairman of Vakıf Katılım Bank, and as a board member of Kuveyt Türk Bank.'],
      ['1 Şubat 2023’ten itibaren Şehremini Grup Yönetim Kurulu Başkanıdır. Ersoy Eğitim Kültür ve Sanat Vakfı’nın kurucu üyesidir.', 'He has been Chairman of Şehremini Grup since 1 February 2023 and is a founding member of the Ersoy Education, Culture and Arts Foundation.'],
    ] },
  { slug: 'eyup-cendel-ersoy', ad: 'Eyüp Cendel Ersoy', gorev: ['Yönetim Kurulu Üyesi, Şehir Plancısı', 'Board Member, Urban Planner'],
    metin: [
      ['Ankara’da doğdu, aslen Samsunludur. 2011 yılında Gazi Üniversitesi Şehir ve Bölge Planlama bölümünden mezun oldu; ardından Anadolu Üniversitesi Kamu Yönetimi bölümünü bitirdi.', 'Born in Ankara to a family from Samsun. He graduated in Urban and Regional Planning from Gazi University in 2011 and later completed Public Administration at Anadolu University.'],
      ['Organize sanayi bölgesi ve özel endüstri bölgesi, kıyı tesisi (iskele, liman, marina, yat limanı), lisanslı ve lisanssız enerji tesisi yatırımları ile kentsel dönüşüm projelerini yönetti.', 'He has managed investments in industrial zones, coastal facilities (piers, harbours, marinas), licensed and unlicensed energy plants, and urban renewal projects.'],
      ['Büyük sanayi kuruluşlarının güneş ve rüzgâr santrallerinde yer seçimi, izin ve kurulum süreçlerini yürüttü. 2012’den itibaren hidroelektrik, rüzgâr, güneş, biyogaz ve depolamalı tesislerden oluşan 650 MW büyüklüğünde enerji projesi yönetti.', 'He led site selection, permitting and installation for the solar and wind plants of major industrial companies. Since 2012 he has managed 650 MW of energy projects, covering hydro, wind, solar, biogas and storage.'],
      ['Beş yıl boyunca Kültür ve Turizm Bakanlığı bünyesindeki Kütahya, Ankara, Muğla ve İstanbul 5 Nolu Kültür Varlıklarını Koruma Bölge Kurullarında üye ve başkan yardımcısı olarak görev yaptı. Hâlen İzmir 2 Nolu Tabiat Varlıklarını Koruma Bölge Komisyonu üyesidir.', 'For five years he served as member and deputy chair on the regional cultural heritage conservation boards of Kütahya, Ankara, Muğla and Istanbul No. 5. He is currently a member of the İzmir No. 2 Regional Commission for the Protection of Natural Assets.'],
      ['MÜSİAD, Mimar ve Mühendisler Grubu ve Kızılay gibi sivil toplum kuruluşlarında üye ve yönetim kurulu üyesidir. Ersoy Vakfı’nın kurucusu ve denetim kurulu üyesidir.', 'He is a member and board member of civil society organisations including MÜSİAD, the Architects and Engineers Group and the Turkish Red Crescent, and a founder and auditor of the Ersoy Foundation.'],
    ] },
  { slug: 'sidre-dilara-ersoy-bicme', ad: 'Sidre Dilara Ersoy Biçme', gorev: ['Yönetim Kurulu Üyesi, Yüksek Mimar', 'Board Member, Architect (MSc)'],
    metin: [
      ['Ankara’da doğdu, aslen Samsunludur. 2014 yılında Gazi Üniversitesi Mimarlık bölümünden mezun oldu; Fatih Sultan Mehmet Vakıf Üniversitesi Mimari Koruma ve Restorasyon bölümünde yüksek lisansını tamamladı.', 'Born in Ankara to a family from Samsun. She graduated in Architecture from Gazi University in 2014 and completed a master’s degree in Architectural Conservation and Restoration at Fatih Sultan Mehmet Vakıf University.'],
      ['Farklı ölçek ve işlevlerde toplam 131.500 m² inşaat alanına sahip kamu yapısı tasarladı: 62.000 m² sağlık tesisi, 43.000 m² müze yapısı, 13.500 m² eğitim yapısı ve 13.000 m² idari bina. 2026 yılı değeriyle 120 milyon dolarlık kamu yatırımının proje süreçlerini yönetti.', 'She has designed public buildings with a total floor area of 131,500 m² in different scales and functions: 62,000 m² of healthcare, 43,000 m² of museums, 13,500 m² of education and 13,000 m² of administration. She has managed the design of public investments worth USD 120 million at 2026 values.'],
      ['Pazarcık, Emirdağ, Andırın ve Hüyük devlet hastaneleri, Lüleburgaz Ağız ve Diş Sağlığı Merkezi, Orhaneli Devlet Hastanesi fizik tedavi polikliniği ve Odunpazarı Toplum Sağlığı Merkezi’nin projelerini hayata geçirdi. RTÜK İstanbul, Tokat Aile ve Sosyal Politikalar İl Müdürlüğü, Yıldırım Beyazıt Üniversitesi Öğrenci Yaşam Merkezi ve Çifteler Adalet Sarayı’nın proje süreçlerini yürüttü.', 'Her healthcare projects include the state hospitals of Pazarcık, Emirdağ, Andırın and Hüyük, the Lüleburgaz dental health centre, the physiotherapy clinic of Orhaneli State Hospital and the Odunpazarı community health centre. She also led the design of RTÜK Istanbul, the Tokat social services directorate, the Yıldırım Beyazıt University student centre and the Çifteler courthouse.'],
      ['Tarlabaşı Mahallesi Koruma Projesi’nde analiz ve kentsel sit koruma projelerinde, Beyoğlu Kemankeş Mahallesi’ndeki han yapılarının otel olarak yeniden işlevlendirilmesinde çalıştı.', 'She worked on the analysis and urban conservation plans of the Tarlabaşı conservation project and on converting historic han buildings in Kemankeş, Beyoğlu, into a hotel.'],
      ['2023–2025 yıllarında Denizli Tabiat Varlıklarını Koruma Bölge Komisyonu üyeliği ve başkan yardımcılığı yaptı; hâlen Antalya 2 Nolu komisyonun üyesidir. Ersoy Vakfı’nın kurucusu ve başkan yardımcısıdır.', 'From 2023 to 2025 she was a member and deputy chair of the Denizli Regional Commission for the Protection of Natural Assets, and is now a member of the Antalya No. 2 commission. She is a founder and deputy chair of the Ersoy Foundation.'],
    ] },
];

export const kilometreTaslari = [
  { t: '07.07.2011', ad: ['Şehremini Proje kuruldu', 'Şehremini Proje is founded'], g: 'rtuk-istanbul-8', link: 'sehremini-proje',
    m: ['Kamu kurumlarına ve özel sektöre proje, mühendislik ve müşavirlik hizmeti vermek üzere Şehremini Proje faaliyete başladı.', 'Şehremini Proje begins providing design, engineering and consultancy services to public institutions and the private sector.'] },
  { t: '12.01.2017', ad: ['Şehremini Yapı kuruldu', 'Şehremini Yapı is founded'], g: 'santiye-1', link: 'sehremini-yapi',
    m: ['Geliştirdiği projelerde yüklenici olarak da yer almak amacıyla grup yapım ve taahhüt sektörüne girdi.', 'The group enters construction and contracting so that it can build the projects it develops.'] },
  { t: '01.09.2021', ad: ['MCA Enerji kuruldu', 'MCA Enerji is founded'], g: 'enerji-1',
    m: ['Kurucusu olduğumuz MCA Enerji ile yenilenebilir enerji yatırımlarında proje geliştirme, uygulama ve işletme süreçleri başladı.', 'With MCA Enerji, co-founded by our group, we start developing, building and operating renewable energy investments.'] },
  { t: '01.02.2022', ad: ['Ersoy Vakfı kuruldu', 'The Ersoy Foundation is established'], g: 'vakif-1',
    m: ['Ticari faaliyetlerden elde edilen gelirle topluma sürekli ve kurumsal destek sağlamak üzere Ersoy Eğitim Kültür ve Sanat Vakfı kuruldu.', 'The Ersoy Education, Culture and Arts Foundation is established to give lasting, institutional support to society from commercial income.'] },
  { t: '22.08.2022', ad: ['ENR İlaç Medikal kuruldu', 'ENR Pharma Medical is founded'], g: 'enr-1', link: 'enr-ilac-medikal',
    m: ['Sağlık alanındaki yatırımlar başladı. Şirket, ENR Ankara Travel Agency adıyla A Grubu Seyahat Acentası belgesi alarak TÜRSAB üyesi oldu.', 'Investments in healthcare begin. The company becomes a Group A travel agency under the name ENR Ankara Travel Agency and joins TÜRSAB.'] },
  { t: '22.09.2022', ad: ['ACS Marmara kuruldu', 'ACS Marmara is founded'], g: 'acs-marmara-tesisi-2', link: 'acs-marmara',
    m: ['Bandırma’daki Marmara Yüksek Teknoloji ve Makine İhtisas OSB’de ön tahsisi yapılan sanayi parselinde yatırım yapmak üzere ACS Marmara kuruldu.', 'ACS Marmara is founded to invest in the industrial plot pre-allocated to the group in the Marmara High-Tech and Machinery Industrial Zone in Bandırma.'] },
  { t: '31.10.2023', ad: ['Şehremini Enerji kuruldu', 'Şehremini Enerji is founded'], g: 'enerji-2', link: 'sehremini-enerji',
    m: ['Grup adına enerji sektöründe yatırım yapmak ve portföy oluşturmak üzere Şehremini Enerji faaliyete başladı.', 'Şehremini Enerji begins investing in the energy sector and building a portfolio on behalf of the group.'] },
  { t: '29.03.2024', ad: ['PFF Yatırım’a kurucu ortak olundu', 'Founding partner of PFF Yatırım'], g: 'marmara-osb-7',
    m: ['Melek yatırımcılık ve fikirlerin ticarileştirilmesi alanında yatırım yapmak üzere PFF Yatırım Enerji A.Ş.’ye kurucu ortak olarak katıldık.', 'We join PFF Yatırım Enerji A.Ş. as a founding partner to invest in angel funding and the commercialisation of ideas.'] },
  { t: '09.10.2025', ad: ['Şehremini Global kuruldu', 'Şehremini Global is founded'], g: 'tokat-hal-10', link: 'sehremini-global',
    m: ['Ülkemiz ürünlerinin ihracat imkânlarını ve pazar çeşitliliğini artırmak üzere Şehremini Global Dış Ticaret kuruldu.', 'Şehremini Global Dış Ticaret is founded to widen the export opportunities and markets of products made in Turkey.'] },
];

export const yatirimlar = [
  { slug: 'proje-gelistirme', ad: ['Proje Geliştirme', 'Project Development'], g: 'samsun-canik-donusum-1', sirket: ['sehremini-proje'], kat: ['donusum', 'imar', 'kiyi'],
    ozet: ['Arsadan ruhsata kadar yatırımın bütün hazırlığını tek ekip yürütür.', 'One team handles all the groundwork of an investment, from land to permit.'],
    metin: [['Projeye ilişkin tüm yatırım süreçlerini yönetme ve hizmet sunma imkânına sahibiz. Bu sayede kamu kurumlarına ve işverenlere hem süreci hem de maliyeti azaltma imkânı sunuyoruz.', 'We are able to manage every investment process of a project and to provide the related services. That lets us offer public institutions and clients a shorter process at a lower cost.'], ['Mülkiyet yapısına göre finansman kararlarını yönlendiriyor, mevcut imar durumuna ve gelişme kararlarına bakarak alanlara yeni işlevler kazandırıyoruz.', 'We guide financing decisions according to the ownership structure and, looking at the current zoning and development decisions, give sites new functions.']],
    adim: [['Mülkiyet ve piyasa araştırması','Ownership and market research'],['Hâlihazır harita ve zemin etüdü','Base map and geotechnical survey'],['İmar planı ve kurum onayları','Zoning plan and approvals'],['İmar uygulaması','Land readjustment'],['Mimari ve mühendislik projesi','Architectural and engineering design']] },
  { slug: 'insaat', ad: ['İnşaat', 'Construction'], g: 'santiye-1', sirket: ['sehremini-yapi'], kat: ['idari', 'saglik'],
    ozet: ['Şehremini Yapı ile yapım ve taahhüt işlerini üstleniyoruz.', 'Through Şehremini Yapı we take on construction and contracting.'],
    metin: [['2017 yılından bu yana geliştirdiğimiz projelerde yüklenici olarak da yer alıyoruz. Üstyapı, tadilat, restorasyon ve iç mimari imalat işlerini Şehremini Yapı yürütüyor.', 'Since 2017 we have also acted as contractor on the projects we develop. Şehremini Yapı carries out new buildings, refurbishment, restoration and interior works.']] },
  { slug: 'sanayi', ad: ['Sanayi', 'Industry'], g: 'marmara-osb-1', sirket: ['acs-marmara', 'sehremini-proje'], kat: ['sanayi'],
    ozet: ['Planlamasında yer aldığımız Marmara OSB’de üretim yatırımına hazırlanıyoruz.', 'We are preparing a production investment in Marmara OSB, a zone we helped to plan.'],
    metin: [['Balıkesir Bandırma’daki Marmara OSB’nin kuruluş sürecinde ön fizibiliteyi, zemin etüdünü ve imar planlarını Şehremini Proje hazırladı. Aynı bölgede ön tahsisi yapılan 5.000 m² parselde ACS Marmara ile üretim ve ihracat odaklı yatırım planlıyoruz.', 'During the founding of Marmara OSB in Bandırma, Balıkesir, Şehremini Proje prepared the pre-feasibility study, the geotechnical survey and the zoning plans. On a 5,000 m² plot pre-allocated to us in the same zone, ACS Marmara is planning an investment focused on production and exports.']],
    veri: [['2,2 milyon m²', '2.2 million m²', 'Planlanan alan', 'Planned area'], ['1,35 milyon m²', '1.35 million m²', 'Sanayi alanı', 'Industrial land'], ['125 bin m²', '125,000 m²', 'Hizmet ve destek', 'Services and support'], ['10 milyon m²+', '10 million m²+', 'Genişleme alanı', 'Expansion area']] },
  { slug: 'yenilenebilir-enerji', ad: ['Yenilenebilir Enerji', 'Renewable Energy'], g: 'ayas-101-ges-1', sirket: ['sehremini-enerji'], kat: ['enerji'],
    ozet: ['Güneş, rüzgâr, su ve biyogazda yaklaşık 700 MWe büyüklüğünde yatırıma hizmet verdik.', 'We have served around 700 MWe of investment in solar, wind, hydro and biogas.'],
    metin: [['Enerji sektöründe kurduğumuz şirketlerle yenilenebilir enerji yatırımlarının proje geliştirme, uygulama ve işletme süreçlerini yönetiyoruz.', 'Through the companies we founded in the energy sector, we manage the development, construction and operation of renewable energy investments.'], ['Yer seçiminden izin sürecine, imar planından kamulaştırma ve uygulama projesine kadar bir santralin ihtiyaç duyduğu bütün adımları yürütüyoruz.', 'We carry out every step a power plant needs, from site selection and permits to zoning, expropriation and construction documents.']] },
  { slug: 'saglik', ad: ['Sağlık', 'Healthcare'], g: 'huyuk-devlet-hastanesi-2', sirket: ['enr-ilac-medikal', 'sehremini-proje'], kat: ['saglik'],
    ozet: ['Hastane tasarlıyor, ilaç ve medikal ürün tedarik ediyor, sağlık turizmi hizmeti veriyoruz.', 'We design hospitals, supply medicine and medical products, and provide health tourism services.'],
    metin: [['Sağlık alanında iki yönlü çalışıyoruz. Şehremini Proje 62.000 m² sağlık tesisi tasarladı; ENR İlaç Medikal ise ecza deposu ruhsatı ve A Grubu Seyahat Acentası belgesiyle ilaç, medikal ürün ve sağlık turizmi hizmeti veriyor.', 'We work in healthcare from two sides. Şehremini Proje has designed 62,000 m² of healthcare facilities, while ENR, licensed as a pharmaceutical warehouse and a Group A travel agency, provides medicine, medical products and health tourism.']] },
  { slug: 'gayrimenkul', ad: ['Gayrimenkul', 'Real Estate'], g: 'gelin-damat-1', sirket: ['sehremini-proje', 'sehremini-yapi'], kat: ['turizm', 'donusum'],
    ozet: ['Grubun ilk işi: arsayı, işlevi ve yatırımı bir araya getirmek.', 'The group’s first trade: bringing together land, function and investment.'],
    metin: [['2011’de gayrimenkul geliştirme ile başladık. Bugün kentsel dönüşümden turizm yatırımına, kamu yapısından karma kullanıma kadar farklı ölçekte gayrimenkul geliştiriyoruz.', 'We started out in 2011 with real estate development. Today we develop property at different scales, from urban renewal and tourism to public buildings and mixed use.']] },
];

export const sektorler = [
  { slug: 'gayrimenkul', ad: ['Gayrimenkul', 'Real Estate'], g: 'samsun-canik-donusum-4', kat: ['donusum', 'idari', 'saglik', 'kultur', 'imar'],
    ozet: ['Kentsel dönüşüm, kamu yapıları ve imar planları', 'Urban renewal, public buildings and zoning'],
    metin: ['Planlama ve mimarlık ekibimiz tek bir parselden 203 hektarlık sahalara kadar farklı ölçeklerde çalışıyor. Hastane, idari bina, öğrenci merkezi ve ziyaretçi merkezi gibi kamu yapılarını tasarlıyor, riskli alanlarda dönüşüm projeleri hazırlıyoruz.', 'Our planners and architects work at scales from a single parcel to sites of 203 hectares. We design public buildings such as hospitals, administrative buildings, student centres and visitor centres, and prepare renewal projects for risk areas.'] },
  { slug: 'turizm', ad: ['Turizm', 'Tourism'], g: 'mandarin-oriental-bodrum-1', kat: ['turizm', 'kiyi'],
    ozet: ['Oteller, iskeleler ve yat bağlama yerleri', 'Hotels, piers and moorings'],
    metin: ['Bodrum’da ve Boğaz’da turizm tesislerinin kıyı planlarını hazırladık: Mandarin Oriental Bodrum ve Kuruçeşme, Bodrum Loft. İDO’nun dört ildeki on iskelesinin imar planları da ekibimizin işi.', 'We have prepared the coastal plans of tourism facilities in Bodrum and on the Bosphorus: Mandarin Oriental Bodrum and Kuruçeşme, and Bodrum Loft. The zoning plans of ten İDO ferry piers in four provinces are also our work.'] },
  { slug: 'sanayi', ad: ['Sanayi', 'Industry'], g: 'marmara-osb-2', kat: ['sanayi'],
    ozet: ['Organize sanayi bölgeleri, haller ve üretim', 'Industrial zones, markets and production'],
    metin: ['Bandırma’daki Marmara OSB’yi ve Erzin’deki Ceyhan Enerji İhtisas Endüstri Bölgesi’ni planladık. Tokat’ta dört belediyenin ortak sebze ve meyve halini tasarladık. ACS Marmara ile üretime hazırlanıyoruz.', 'We planned Marmara OSB in Bandırma and the Ceyhan Energy Specialised Industrial Zone in Erzin. In Tokat we designed a fruit and vegetable market shared by four municipalities. With ACS Marmara we are preparing for production.'] },
  { slug: 'teknoloji', ad: ['Teknoloji', 'Technology'], g: 'ayas-120-ges-1', kat: ['enerji'],
    ozet: ['Enerji teknolojileri ve girişim yatırımları', 'Energy technology and venture investment'],
    metin: ['Yenilenebilir enerjide güneş, rüzgâr, biyogaz ve depolamalı santraller üzerinde çalışıyoruz. PFF Yatırım ortaklığıyla dijital, enerji, savunma, tarım ve sağlık teknolojilerindeki fikirleri destekliyoruz. Marmara OSB içinde bir Teknoloji Geliştirme Bölgesi kurulması da planlanıyor.', 'In renewable energy we work on solar, wind, biogas and storage plants. Through our partnership in PFF Yatırım we support ideas in digital, energy, defence, agricultural and health technologies. A technology development zone is also planned within Marmara OSB.'] },
];

export const surdurulebilirlik = [
  { slug: 'vakif', ad: ['Vakıf', 'Foundation'], g: 'vakif-2',
    ozet: ['Ersoy Eğitim Kültür ve Sanat Vakfı', 'Ersoy Education, Culture and Arts Foundation'],
    metin: [['Grup şirketlerimizin kurucuları tarafından sosyal sorumluluk bilinciyle hayata geçirilen Ersoy Eğitim Kültür ve Sanat Vakfı, 01.02.2022 tarih ve 31737 sayılı Resmî Gazete’de yayımlanarak resmen kuruldu.', 'Created by the founders of our group companies out of a sense of social responsibility, the Ersoy Education, Culture and Arts Foundation was formally established with its publication in the Official Gazette no. 31737 on 1 February 2022.'], ['Vakfımız; eğitim, kültür, sanat, sosyal hizmetler, çevre, sağlık, iklim, bilimsel araştırma ve geliştirme alanlarında ülkemizin kalkınmasına yardımcı olmayı amaç edinmiştir.', 'The foundation aims to support the country’s development in education, culture, the arts, social services, the environment, health, climate, and scientific research and development.']],
    kurul: [['Ayşe Ersoy', 'Vakıf Başkanı', 'Chair'], ['Sidre Dilara Ersoy Biçme', 'Vakıf Başkan Yardımcısı', 'Deputy Chair'], ['Rumeysa Nur Ersoy', 'Muhasip Üye', 'Treasurer'], ['Eyüp Cendel Ersoy', 'Denetçi', 'Auditor']],
    adres: 'Mustafa Kemal Mah. 2084. Sok. No: 3 Çankaya / Ankara', eposta: 'ersoyvakfi@gmail.com' },
  { slug: 'sanat', ad: ['Sanat', 'Arts'], g: 'vakif-1', taslak: true,
    ozet: ['Kültür mirası ve sanata destek', 'Support for heritage and the arts'],
    metin: [['Sanat, Ersoy Vakfı’nın kuruluş senedindeki çalışma alanlarından biridir. Vakıf aracılığıyla kültür ve sanat alanındaki çalışmalara destek vermeyi amaçlıyoruz.', 'The arts are one of the fields set out in the founding deed of the Ersoy Foundation. Through the foundation we aim to support work in culture and the arts.'], ['Mesleğimiz de bizi kültür mirasıyla buluşturuyor. Tarihi yapılarda restorasyon projesi ve uygulaması yürütüyor, sit alanları için koruma amaçlı imar planları hazırlıyoruz. Silifke Kalesi için tasarladığımız ziyaretçi merkezi bu çalışmalardan biri.', 'Our profession also brings us into contact with heritage. We design and carry out the restoration of historic buildings and prepare conservation plans for protected areas. The visitor centre we designed for Silifke Castle is one example.']] },
  { slug: 'yatirimlarimiz', ad: ['Yatırımlarımız', 'Our Investments'], g: 'enerji-2',
    ozet: ['Yeşil dönüşüme ayırdığımız emek', 'Our work for the green transition'],
    metin: [['Dünyada artan yeşil enerji yatırımları ve Paris İklim Anlaşması ile hızlanan dönüşümde pay almak üzere MCA Enerji’yi ve Şehremini Enerji’yi kurduk. Yaklaşık 700 MWe gücünde rüzgâr, güneş, hidroelektrik ve biyogaz yatırımına hizmet verdik.', 'We founded MCA Enerji and Şehremini Enerji to take part in the transition accelerated by growing green investment and the Paris Agreement. We have served around 700 MWe of wind, solar, hydro and biogas investment.']] },
  { slug: 'politikalar', ad: ['Politikalar', 'Policies'], g: 'silifke-kalesi-2', taslak: true,
    ozet: ['Çalışırken uyduğumuz ilkeler', 'The principles we work by'],
    madde: [
      [['Çevre','Environment'], ['Planladığımız ve yaptığımız her işte çevreye etkiyi baştan değerlendirir, mevcut doğal dokuyu ve kıyıyı koruyan çözümleri önceliklendiririz.', 'In everything we plan and build, we assess the environmental impact from the outset and give priority to solutions that protect the existing landscape and shoreline.']],
      [['Kalite','Quality'], ['Projelerimizi yürürlükteki mevzuata ve standartlara uygun hazırlar, her aşamayı ilgili kurumların onayına açık biçimde belgeleriz.', 'We prepare our projects in line with current legislation and standards and document every stage so that it is open to the approval of the authorities.']],
      [['Etik','Ethics'], ['İşverenlerimizle, kamu kurumlarıyla ve iş ortaklarımızla ilişkilerimizi açıklık ve dürüstlük üzerine kurarız.', 'We build our relationships with clients, public institutions and partners on openness and honesty.']],
      [['İnsan kaynağı','People'], ['Nitelikli ve çeşitli bir insan kaynağının sürekliliğini önemser, işe alımda ve gelişimde eşit fırsat sunarız.', 'We value the continuity of a skilled and diverse workforce and offer equal opportunity in recruitment and development.']],
    ] },
  { slug: 'sertifikalar', ad: ['Sertifikalar', 'Certificates'], g: 'belge-1',
    ozet: ['Grup şirketlerinin belge ve ruhsatları', 'Licences and permits of our companies'],
    belge: [
      { ad: ['A Grubu Seyahat Acentası İşletme Belgesi', 'Group A Travel Agency Licence'], kim: 'ENR Ankara Travel Agency', veren: ['T.C. Kültür ve Turizm Bakanlığı', 'Ministry of Culture and Tourism'], g: 'belge-1' },
      { ad: ['Ecza Ticarethanesi İzin Belgesi', 'Pharmaceutical Trade Permit'], kim: 'ENR İlaç Medikal Sağlık Turizmi A.Ş.', veren: ['Türkiye İlaç ve Tıbbi Cihaz Kurumu', 'Turkish Medicines and Medical Devices Agency'], g: 'belge-2' },
    ] },
  { slug: 'is-sagligi-ve-guvenligi', ad: ['İş Sağlığı ve Güvenliği', 'Health and Safety'], g: 'santiye-3', taslak: true,
    ozet: ['Sahadaki herkes için güvenli çalışma', 'Safe work for everyone on site'],
    metin: [['Şantiyelerimizde ve ofislerimizde çalışan herkesin sağlığı ve güvenliği önceliğimizdir. Çalışmalarımızı 6331 sayılı İş Sağlığı ve Güvenliği Kanunu ve ilgili mevzuat çerçevesinde yürütürüz.', 'The health and safety of everyone working on our sites and in our offices is our priority. We work within the framework of the Occupational Health and Safety Law no. 6331 and related legislation.']],
    adim: [[['Riski önceden görmek','Seeing risk in advance'],['İşe başlamadan önce risk değerlendirmesi yapılır ve sahada güncel tutulur.','A risk assessment is made before work starts and is kept up to date on site.']],[['Eğitim','Training'],['Sahaya giren herkes işe ve alana uygun eğitimi alır.','Everyone entering the site is trained for the job and the place.']],[['Koruyucu donanım','Protective equipment'],['İşin gerektirdiği kişisel koruyucu donanım eksiksiz kullanılır.','The protective equipment the job requires is always used.']],[['Denetim','Inspection'],['Uygulama düzenli olarak denetlenir, eksikler kayda alınır ve giderilir.','Practice is inspected regularly; gaps are recorded and closed.']]] },
];

export const haberler = [
  { slug: 'burdur-ges-projesi', t: '2023-04-28', ad: ['Burdur güneş santralini Ford Otosan hayata geçiriyor', 'Ford Otosan is building the Burdur solar plant'], g: ['burdur-ges-1', 'burdur-ges-2'], proje: 'burdur-ges',
    metin: [['Grup şirketlerimizden MCA Enerji A.Ş.’nin proje geliştiricisi olduğu Güneş Enerji Santrali (GES) yatırımı, Ford Otosan tarafından Burdur’da hayata geçirilecek.', 'The solar power plant developed by MCA Enerji, one of our group companies, will be built by Ford Otosan in Burdur.'], ['Ford Otosan, 422 milyon TL yatırımla 50 MWm kurulu gücünde güneş enerji santrali kuracak. Santralde 56.800 adet güneş paneli ve 10 adet inverter kullanılacak.', 'With an investment of TRY 422 million, Ford Otosan will install a 50 MWm plant using 56,800 solar panels and 10 inverters.'], ['Santralin ekonomik ömrü 30 yıl; yatırımın 4-5 yıl içinde geri dönmesi bekleniyor.', 'The plant has an economic life of 30 years and the investment is expected to pay back within four to five years.']] },
  { slug: 'enr-ilac-medikal', t: '2023-01-24', ad: ['ENR İlaç Medikal ile sağlık yatırımlarına başladık', 'We have started investing in healthcare with ENR'], g: ['enr-1', 'enr-2'], sirket: 'enr-ilac-medikal',
    metin: [['İnsan hayatının temel ihtiyacı olan sağlık hizmetinin tüm aşamalarını hızlı, etkili, kapsamlı ve kolay ulaşılabilir şekilde sunmak, ilaç temini ve nitelikli sağlık hizmeti sağlamak amacıyla 2022 yılının Ağustos ayında ENR İlaç Medikal ile sağlık alanındaki yatırımlarımıza başladık.', 'In August 2022 we began investing in healthcare with ENR, to provide every stage of this basic human need in a fast, effective, comprehensive and accessible way, together with medicine supply and quality health services.']] },
  { slug: 'acs-marmara', t: '2023-01-24', ad: ['ACS Marmara, Marmara OSB’de üretime hazırlanıyor', 'ACS Marmara prepares for production in Marmara OSB'], g: ['acs-marmara-tesisi-2', 'acs-marmara-tesisi-1', 'acs-marmara-tesisi-3'], sirket: 'acs-marmara',
    metin: [['Kuruluş sürecinde ön fizibilitesini, zemin etüdünü ve imar planlarını Şehremini Proje’nin hazırladığı Marmara OSB’de, 5.000 m² net sanayi parseli üzerinde üretim ve ihracat odaklı yatırımları planlamak üzere ACS Marmara’yı kurduk.', 'We founded ACS Marmara to plan a production and export investment on a 5,000 m² net industrial plot in Marmara OSB, a zone whose pre-feasibility study, geotechnical survey and zoning plans were prepared by Şehremini Proje.'], ['Yerli ve milli üretimin yanında ihracat yapmayı, ülke ekonomisine katma değerli üretim ve döviz girdisi sağlamayı hedefliyoruz.', 'Alongside domestic production we aim to export, bringing value-added manufacturing and foreign currency to the country.']] },
  { slug: 'gelin-damat', t: '2022-05-19', ad: ['Gelin Damat markası Şehremini Grup imzasıyla mekânlaşıyor', 'The Gelin Damat brand takes shape with Şehremini Grup'], g: ['gelin-damat-1', 'gelin-damat-2', 'gelin-damat-3', 'gelin-damat-4'], proje: 'gelin-damat',
    metin: [['Planlama, mimarlık ve inşaat sektöründeki 11 yıllık tecrübemizi yeni bir iş birliğiyle bir adım ileriye taşıyoruz. Gelin Damat markasının düğün davet sektöründeki 19 yıllık birikimi, Şehremini Grup imzası ile ilk zincir marka düğün ve davet salonları olarak hayata geçiyor.', 'We are taking our 11 years of experience in planning, architecture and construction a step further with a new partnership. The 19 years of experience of the Gelin Damat brand in weddings and events becomes the first chain of branded venues, designed by Şehremini Grup.'], ['10 Mayıs’ta Adile Sultan Sarayı’nda yapılan lansmanın ardından düğün salonları için franchise talepleri alınmaya başlandı.', 'Franchise applications opened after the launch at Adile Sultan Palace on 10 May.']] },
  { slug: 'marmara-osb-temel', t: '2022-04-15', ad: ['Marmara OSB’de ilk temel atıldı', 'First foundation laid at Marmara OSB'], g: ['marmara-osb-6'], proje: 'marmara-osb',
    metin: [['Proje çalışmalarını yürüttüğümüz, Balıkesir Bandırma’daki Marmara Yüksek Teknoloji ve Makine İhtisas OSB için ilk temel atıldı. Ülkemiz ve sanayi camiamız adına hayırlı olsun.', 'The first foundation has been laid at the Marmara High-Tech and Machinery Industrial Zone in Bandırma, Balıkesir, for which we are carrying out the project work. We wish it every success for our country and for industry.']] },
  { slug: 'marmara-osb-universite', t: '2022-04-15', ad: ['Marmara OSB’ye Teknoloji Geliştirme Bölgesi planlanıyor', 'A technology development zone is planned for Marmara OSB'], g: ['marmara-osb-8', 'marmara-osb-7', 'marmara-osb-9'], proje: 'marmara-osb',
    metin: [['Marmara OSB içerisinde bir Teknoloji Geliştirme Bölgesi (TGB) kurulması planlanıyor.', 'A technology development zone is planned within Marmara OSB.'], ['Projenin paydaşlarından Bandırma Onyedi Eylül Üniversitesi’nin rektörü Prof. Dr. Süleyman Özdemir, Marmara OSB Yönetim Kurulu Başkanı Saadettin Çay ve Bölge Müdürü Hakan Sönmez’in katıldığı toplantıda şirket yöneticimiz Eyüp Cendel Ersoy projeyi sundu.', 'Our board member Eyüp Cendel Ersoy presented the project at a meeting attended by Prof. Süleyman Özdemir, rector of project stakeholder Bandırma Onyedi Eylül University, Saadettin Çay, chairman of Marmara OSB, and zone director Hakan Sönmez.']] },
  { slug: 'marmara-osb-kalkinma-ajansi', t: '2022-04-15', ad: ['Güney Marmara Kalkınma Ajansı’na OSB projesini anlattık', 'We presented the industrial zone to the South Marmara Development Agency'], g: ['marmara-osb-11', 'marmara-osb-10'], proje: 'marmara-osb',
    metin: [['Marmara OSB Bölge Müdürü Hakan Sönmez ve şirket yöneticimiz Eyüp Cendel Ersoy, devam eden OSB projesini Güney Marmara Kalkınma Ajansı’nda anlattı. Ajansın genel sekreterinin ve uzmanlarının değerlendirme ve tavsiyeleri alındı.', 'Marmara OSB director Hakan Sönmez and our board member Eyüp Cendel Ersoy presented the ongoing project to the South Marmara Development Agency and received the assessment and advice of its secretary general and experts.']] },
  { slug: 'marmara-osb-ziyaret', t: '2022-04-15', ad: ['Tarım ve Orman Bakan Yardımcısı’na ziyaret', 'Visit to the Deputy Minister of Agriculture and Forestry'], g: ['marmara-osb-12'], proje: 'marmara-osb',
    metin: [['Marmara OSB Yönetim Kurulu Başkanı Saadettin Çay ile şirket kurucu ortağımız Eyüp Cendel Ersoy, Tarım ve Orman Bakan Yardımcılığı’na atanan Ebubekir Gizligider’e hayırlı olsun ziyaretinde bulunarak Marmara OSB için yapılan çalışmalar hakkında bilgi verdi.', 'Saadettin Çay, chairman of Marmara OSB, and our founding partner Eyüp Cendel Ersoy paid a congratulatory visit to Ebubekir Gizligider on his appointment as Deputy Minister of Agriculture and Forestry and briefed him on the work at Marmara OSB.']] },
];

export const kariyer = {
  metin: ['Şirketimiz, faaliyette bulunduğu sektörler gereği nitelikli ve çeşitli bir insan kaynağı ile çalışmalarına devam etmektedir. Bu çerçevede insan kaynağının sürekliliğini her zaman önemli ve öncelikli görmektedir. Şirketlerimiz bünyesinde çalışmak isteyen tüm adaylar bu alandan başvuruda bulunabilir.', 'The sectors we work in call for a skilled and diverse workforce, and we regard the continuity of that workforce as a priority. Anyone who would like to work in our companies can apply here.'],
  eposta: 'ik@sehreminiproje.com.tr',
};

export const iletisim = {
  ofisler: [
    { slug: 'ankara', ad: ['Ankara Merkez', 'Ankara Head Office'], adres: 'Mustafa Kemal Mah. Barış Sitesi 2084. Sok. No: 3, 06520 Çankaya / Ankara', tel: ['+90 312 466 14 18', '+90 530 143 14 18'], harita: 'Mustafa Kemal Mahallesi 2084. Sokak No:3 Çankaya Ankara', g: 'ic-mimari-1' },
    { slug: 'istanbul', ad: ['İstanbul Ofis', 'Istanbul Office'], adres: 'Dudullu OSB Mah. İmes Sanayi Sitesi 504. Sok. Blok No: 2, İmes Yönetim Merkezi, Ümraniye / İstanbul', tel: ['+90 530 143 14 18'], harita: 'İMES Sanayi Sitesi 504. Sokak Ümraniye İstanbul', g: 'mandarin-oriental-kurucesme-1' },
    { slug: 'balikesir', ad: ['Balıkesir Ofis', 'Balıkesir Office'], adres: 'Marmara Yüksek Teknoloji ve Makine İhtisas OSB, Bandırma / Balıkesir', tel: ['+90 530 143 14 18'], harita: 'Bandırma Balıkesir', g: 'marmara-osb-1', taslak: true },
  ],
  birimler: [
    [['Genel ve resmi işlemler', 'General and official matters'], 'info@sehreminiproje.com.tr'],
    [['Kentsel dönüşüm, planlama ve danışmanlık', 'Urban renewal, planning and consultancy'], 'planlama@sehreminiproje.com.tr'],
    [['Mimari proje ve inşaat', 'Architecture and construction'], 'proje@sehreminiproje.com.tr'],
    [['Muhasebe', 'Accounting'], 'muhasebe@sehreminiproje.com.tr'],
    [['İnsan kaynakları', 'Human resources'], 'ik@sehreminiproje.com.tr'],
  ],
};
