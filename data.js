// YBÜ Antibiyotik Rehberi — veri kaynağı
// Kaynak: yogun-bakim-antibiyotik-kilavuzu-v5.xlsx
const DRUG_DATA = [
  {
    "slug": "piperasilin-tazobaktam",
    "kategori": "BETA-LAKTAMLAR",
    "kategoriKisa": "Beta-Laktamlar",
    "kategoriRenk": "blue",
    "grup": "Antipsödomonal Penisilin",
    "etken": "Piperasilin-Tazobaktam",
    "pazar": "Tazocin, Pipraks",
    "ozellikler": "Geniş spektrum; Gram-pozitifler, Gram-negatifler (Pseudomonas dahil) ve anaeroblar.",
    "endikasyon": "HAP/VAP, intraabdominal enfeksiyonlar, dikiş sızıntıları, komplike İYE.",
    "standartDoz": "Düşük/Standart Doz: 3.375 g q6h IV (Komplike İYE, pelvik enfeksiyonlar, hafif intraabdominal)\nYüksek Doz: 4.5 g q6h IV (HAP/VAP, febril nötropeni, ağır sepsis, Pseudomonas şüphesi)\n(Her iki doz için de 4 saatlik uzatılmış infüzyon PK/PD hedefini artırır)\nUzatılmış/Sürekli İnfüzyon: 4.5 g IV 3-4 saatlik infüzyonla q8h veya 24 saatlik sürekli infüzyon (4.5 g yükleme sonrası 13.5-18 g/gün); septik şokta mortaliteyi düşürdüğü bildirilmiştir.",
    "renalDoz": "CrCl >40: Doz ayarı gerekmez.\nCrCl 20-40: 3.375 g q6h veya 4.5 g q8h IV.\nCrCl <20: 2.25 g q6h veya 3.375 g q8h IV.\nHD/CRRT: 2.25 g q8h veya 3.375 g q12h IV.\nHD günü: Seans tamamlandıktan hemen sonra ek 0.75 g IV.",
    "sinirlamalar": "ESBL üreten suşlara karşı monoterapi olarak güvensiz olabilir; MRSA, VRE ve atipik bakterilere etkisizdir.",
    "yanEtki": "Aşırı duyarlılık, lökopeni, trombositopeni (özellikle uzun süreli kullanımda). Sodyum yükü: her 4.5 g'lık flakon 9.2 mEq (212 mg) sodyum içerir; hipernatremi veya oligürik kalp yetmezliğinde toplam sodyum yükü hesaba katılmalıdır.",
    "nefroSeviye": "Orta",
    "nefroNot": "Vankomisin ile sinerjik hasar! Yüksek renal risk taşıyan septik hastada Vankomisin + Sefepim veya Vankomisin + Meropenem tercih edilir.",
    "eliminasyon": "Renal (%70 oranında idrarla değişmeden atılır)",
    "sinerji": [
      {
        "kombinasyon": "Pip-Tazo (4.5 g q6h) + Amikasin / Tobramisin veya Siprofloksasin / Levofloksasin",
        "not": "Dirençli ve nekrotizan Pseudomonas VAP'ta çift kapsama; bakteriyel yükü hızla kırar (tazobaktamın Pseudomonas'a katkısı yok)."
      },
      {
        "kombinasyon": "Pip-Tazo + Tigesiklin",
        "not": "Ağır intraabdominal sepsiste karbapenem-koruyucu rejim."
      }
    ],
    "markalar": [
      "Avitaz",
      "Pipraks",
      "Tazeracin",
      "Tazilix",
      "Tazocin",
      "Tazoject",
      "Tazoper",
      "Tipraxin"
    ],
    "kapsama": [
      "Gr+",
      "Gr-",
      "Aerob",
      "Anaerob"
    ]
  },
  {
    "slug": "sefepim",
    "kategori": "BETA-LAKTAMLAR",
    "kategoriKisa": "Beta-Laktamlar",
    "kategoriRenk": "blue",
    "grup": "4. Kuşak Sefalosporin",
    "etken": "Sefepim",
    "pazar": "Unisef, Maxipime",
    "ozellikler": "Geniş Gram-negatif spektrum (Pseudomonas dahil), iyi Gram-pozitif kapsama. Kromozomal AmpC üreten Enterobacter, Serratia ve Citrobacter suşlarına etkilidir. Zwitterion yapısı sayesinde dış membran porinlerinden hızlı geçer. Kromozomal AmpC hidrolizine dirençlidir ve ESCAPPM grubunda karbapenem esirgeyici seçenektir. Seftazidimin aksine MSSA ve S. pneumoniae üzerinde güçlüdür. Direnç potansiyeli düşüktür: MRSA kolonizasyonunu körüklemez, P. aeruginosa direnci oluşturma riski düşüktür. Zamana bağımlı bakterisidal etki gösterir.",
    "endikasyon": "Nötropenik ateş, nozokomiyal pnömoni (HAP/VAP), sepsis, ürosepsis, komplike intraabdominal enfeksiyon (metronidazol ile), hastane kaynaklı menenjit/ventrikülit.",
    "standartDoz": "Düşük Doz: 1-2 g q12h IV (Hafif-orta İYE, intraabdominal)\nYüksek Doz: 2 g q8h IV (Psödomonal enfeksiyonlar, nötropenik ateş, ağır VAP)\nMenenjit / SSS: 2 g q8h IV (meningeal doz)\nUzatılmış infüzyon: Bakteriyel öldürmeyi artırmak için 3-4 saatlik uzatılmış infüzyon önerilir.",
    "renalDoz": "CrCl >50: Doz ayarı gerekmez.\nCrCl 30-50: 2 g q12h IV.\nCrCl 11-29: 2 g q24h IV.\nCrCl <11: 1 g q24h IV.\nCRRT: 2 g q12h IV.",
    "sinirlamalar": "Anaerobik etkinliği yoktur (Metronidazol eklenmelidir); MRSA, VRE, ESBL ve atipiklere etkisizdir. Acinetobacter ve Listeria doğal dirençlidir; yüksek bakteri yükünde ESBL üreten suşlarda klinik başarısızlık riski vardır.",
    "yanEtki": "Sefepim Ensefalopatisi (ajitasyon, miyoklonus, NCSE), ilaç ateşi. Doz ayarı yapılmayan renal yetmezlikte (CrCl <60) kan-beyin bariyerini geçip SSS'de birikir, GABA-A reseptörlerini antagonize eder; EEG'de trifazik dalgalarla seyreden NCSE yapabilir. Bilinç değişikliğinde ilaç derhal kesilmeli ve acil EEG çekilmelidir.",
    "nefroSeviye": "Düşük",
    "nefroNot": "Renal birikimde nörotoksiktir",
    "eliminasyon": "Renal (Böbrek tübüler sekresyonuyla atılır)",
    "sinerji": [
      {
        "kombinasyon": "Sefepim + Amikasin veya Levofloksasin",
        "not": "DTR Pseudomonas VAP ve nekrotizan nozokomiyal pnömonide ilk 3-5 gün erken bakteriyel yükü azaltır."
      },
      {
        "kombinasyon": "Vankomisin + Sefepim",
        "not": "Ampirik vankomisin + piperasilin-tazobaktam kombinasyonuna göre AKI riski daha düşüktür; renal güvenlik açısından alternatif."
      }
    ],
    "markalar": [
      "Avipim",
      "Ekipim",
      "Maxipime",
      "Roxipime",
      "Unisef"
    ],
    "kapsama": [
      "Gr+",
      "Gr-",
      "Aerob"
    ]
  },
  {
    "slug": "seftazidim",
    "kategori": "BETA-LAKTAMLAR",
    "kategoriKisa": "Beta-Laktamlar",
    "kategoriRenk": "blue",
    "grup": "3. Kuşak Sefalosporin (Antipseudomonal)",
    "etken": "Seftazidim",
    "pazar": "Fortum, Zidim, İesetum",
    "ozellikler": "3. kuşak antipseudomonal sefalosporin (avibaktamsız). P. aeruginosa ve aerobik Gram-negatif basillere (E. coli, Klebsiella, Proteus) etkilidir. Gram-pozitif etkinliği çok zayıftır (MSSA ve S. pneumoniae). Zamana bağımlı bakterisidal etki gösterir; serbest ilaç doz aralığının >%50'sinde MIC üzerinde kalmalıdır.",
    "endikasyon": "Kültürde duyarlı P. aeruginosa enfeksiyonları (pnömoni, ürosepsis, bakteriyemi) ve sefalosporin bazlı hedefe yönelik tedavi. Ampirik HAP/VAP monoterapisinde seftazidim yerine sefepim veya meropenem tercih edilir.",
    "standartDoz": "Standart: 1-2 g q8h IV (30-60 dakika veya 2-3 saatlik uzatılmış infüzyon)\nMenenjit / SSS: 2 g q8h IV (meningeal doz)",
    "renalDoz": "CrCl 31-50: 1 g q12h IV.\nCrCl 16-30: 1 g q24h IV.\nCrCl 6-15: 500 mg q24h IV.\nCrCl <5: 500 mg q48h IV.\nCRRT: 2 g q8h-q12h IV.",
    "sinirlamalar": "Sıfır anaerop aktivitesi vardır; intraabdominal enfeksiyonda mutlaka metronidazol eklenmelidir. Kromozomal AmpC (Enterobacter, Serratia, Citrobacter) ile hızla hidrolize olur; antibiyogramda başlangıçta duyarlı görünse de monoterapide hızla direnç gelişir. ESBL ve karbapenemazlar (KPC, NDM, OXA-48) tarafından etkisizleştirilir. MRSA, Enterococcus, Acinetobacter baumannii ve Stenotrophomonas maltophilia doğal dirençlidir.",
    "yanEtki": "Yüksek direnç potansiyeli: P. aeruginosa direncini en hızlı indükleyen ve solunum yollarında MRSA kolonizasyonunu artırma riski en yüksek antibiyotiklerden biridir.",
    "nefroSeviye": "Düşük",
    "nefroNot": "Aminoglikozit ve potent diüretiklerle (furosemid) birlikte kullanımda nefrotoksisite artar",
    "eliminasyon": "Böbreklerle değişmeden atılır; hemodiyaliz sırasında serum yarı ömrü 3-5 saattir.",
    "markalar": [
      "Fortum",
      "Zidim",
      "Iesetum"
    ],
    "kapsama": [
      "Gr-",
      "Aerob"
    ]
  },
  {
    "slug": "seftazidim-avibaktam",
    "kategori": "BETA-LAKTAMLAR",
    "kategoriKisa": "Beta-Laktamlar",
    "kategoriRenk": "blue",
    "grup": "Yeni Beta-Laktam/İnhibitör",
    "etken": "Seftazidim-Avibaktam",
    "pazar": "Zavicefta",
    "ozellikler": "KPC, OXA-48 ve ESBL üreten dirençli Gram-negatif çomaklar. Sınıf A (KPC), Sınıf C (AmpC) ve bazı Sınıf D (OXA-48) karbapenemazları üreten CRE suşlarını kapsar.",
    "endikasyon": "Dirençli Klebsiella/Pseudomonas sepsisleri, komplike intraabdominal enfeksiyonlar.",
    "standartDoz": "2.5 g q8h IV (2 saatlik infüzyon)",
    "renalDoz": "CrCl >50: Doz ayarı gerekmez.\nCrCl 31-50: 1.25 g q8h IV.\nCrCl 16-30: 0.94 g q12h IV.\nCrCl 6-15: 0.94 g q24h IV.\nCrCl <6: 0.47 g q24h IV.",
    "sinirlamalar": "Metallo-beta-laktamaz (NDM, VIM vb.) üreten bakterilere karşı tek başına tamamen etkisizdir (Aztreonam eklenmelidir). Acinetobacter baumannii, anaeroplar ve MRSA'ya da etkisizdir.",
    "yanEtki": "Coombs testi pozitifliği, baş ağrısı, gastrointestinal intolerans.",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Renal (İdrarla değişmeden atılır)",
    "sinerji": [
      {
        "kombinasyon": "CAZ-AVI + Aztreonam",
        "not": "MBL (NDM, VIM) üreten Enterobacteriaceae'da tercih. MBL aztreonamı parçalayamaz; avibaktam aynı bakterideki ESBL/AmpC'yi bloke eder, aztreonam bakteriyi öldürür."
      },
      {
        "kombinasyon": "CAZ-AVI + Metronidazol",
        "not": "İntraabdominal enfeksiyonda zorunlu; avibaktamın anaerop etkisi yok."
      }
    ],
    "markalar": [
      "Zavicefta"
    ],
    "kapsama": [
      "Gr-",
      "Aerob"
    ]
  },
  {
    "slug": "sefoperazon-sulbaktam",
    "kategori": "BETA-LAKTAMLAR",
    "kategoriKisa": "Beta-Laktamlar",
    "kategoriRenk": "blue",
    "grup": "Kombine Sefalosporin",
    "etken": "Sefoperazon-Sulbaktam",
    "pazar": "Sulperazon, Zonactam",
    "ozellikler": "Gram-negatifler (Pseudomonas, Acinetobacter dahil), Gram-pozitifler ve anaeroblar.",
    "endikasyon": "İntraabdominal sepsis, safra yolu enfeksiyonları, hastane kaynaklı pnömoni.",
    "standartDoz": "Düşük Doz: 2 g q12h IV (Sefoperazon bileşenine göre, standart intraabdominal/safra)\nYüksek Doz: 4 g q12h VEYA 2 g q6h IV (Günlük max 8 g'a kadar; ağır nozokomiyal sepsis, dirençli Acinetobacter veya Pseudomonas)",
    "renalDoz": "Sefoperazon için renal doz ayarı gerekmez (safra ile atılır). Ancak Sulbaktam birikimini önlemek için:\nCrCl 15-30: Max 2 g/gün sulbaktam (örn. 2g q12h 1:1 flakon).\nCrCl <15: Max 1 g/gün sulbaktam (örn. 1g q12h 1:1 flakon).\nKaraciğer yetmezliği veya safra yolu obstrüksiyonunda sefoperazon dozu günlük 4 g'ı geçmemelidir.",
    "sinirlamalar": "MRSA, VRE, Stenotrophomonas maltophilia'ya etkisizdir.",
    "yanEtki": "Disülfiram benzeri reaksiyon (alkol ile), hipoprothrombinemi (K vitamini eksikliğiyle kanama eğilimi). Hipoprotrombinemi mekanizması: sefoperazondaki NMTT halkası K vitamini epoksit redüktazı inhibe eder (PT/INR uzaması, kanama); uzun süreli YBÜ kullanımında haftalık IV K vitamini desteği verilmelidir.",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Dual (%70 Safra/Karaciğer, %30 Böbrekler)",
    "sinerji": [
      {
        "kombinasyon": "Sef-Sulbaktam + Kolistin (veya Polimiksin B)",
        "not": "CRAB'da tercih. Sulbaktam A. baumannii PBP1/PBP3'e bağlanıp bakterisidal etki yapar; polimiksin dış zarı parçalar."
      },
      {
        "kombinasyon": "Sef-Sulbaktam + Yüksek doz Tigesiklin",
        "not": "CRAB'da hücre duvarı + 30S ribozom blokajı; mortaliteyi düşürür."
      }
    ],
    "markalar": [
      "Cefperazon",
      "Sefbaktam",
      "Sulperazon",
      "Sulzon",
      "Zonactam"
    ],
    "kapsama": [
      "Gr+",
      "Gr-",
      "Aerob",
      "Anaerob"
    ]
  },
  {
    "slug": "meropenem",
    "kategori": "BETA-LAKTAMLAR",
    "kategoriKisa": "Beta-Laktamlar",
    "kategoriRenk": "blue",
    "grup": "Karbapenem",
    "etken": "Meropenem",
    "pazar": "Meronem, Mopen",
    "ozellikler": "Son derece geniş spektrum; ESBL üreten Gram-negatifler, anaeroblar ve Gram-pozitifler.",
    "endikasyon": "Ağır intraabdominal sepsis, nozokomiyal pnömoni, menenjit.",
    "standartDoz": "Düşük Doz: 1 g q8h IV (Ağır intraabdominal sepsis, standart HAP/VAP)\nYüksek Doz: 2 g q8h IV (Akut bakteriyel menenjit, kafa travmasına bağlı santral enfeksiyonlar, dirençli Pseudomonas/Acinetobacter sepsisi; 3 saatlik uzatılmış infüzyon)",
    "renalDoz": "CrCl >50: Doz ayarı gerekmez.\nCrCl 26-50: 1-2 g q12h IV.\nCrCl 10-25: 500 mg - 1 g q12h IV.\nCrCl <10: 500 mg q24h IV.\nCRRT: 1 g q12h IV.",
    "sinirlamalar": "MRSA, VRE, Stenotrophomonas maltophilia ve metalo-karbapenemaz üreten suşlara etkisizdir.",
    "yanEtki": "Nöbet eşiğini düşürme (İmipeneme göre belirgin az), döküntü, trombositopeni. Valproik asit etkileşimi: valproat düzeyini 24-48 saatte %60-90 düşürerek dirençli status epileptikusu tetikleyebilir; kaçınılamıyorsa antiepileptik değiştirilmelidir (örn. levetirasetam).",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Renal (%70 glomerüler filtrasyonla değişmeden)",
    "sinerji": [
      {
        "kombinasyon": "Meropenem + Vaborbaktam",
        "not": "KPC üreten suşlarda tercih. Vaborbaktam Sınıf A inhibitörüdür, meropenemin MİK'ini belirgin düşürür."
      },
      {
        "kombinasyon": "Meropenem + Ertapenem (çift karbapenem)",
        "not": "KPC'de tercih. Ertapenem karbapenemaza bağlanıp yem olur, yüksek doz meropenem bakteriyi öldürür."
      },
      {
        "kombinasyon": "Yüksek doz Meropenem (2 g q8h, 3-4 saat infüzyon) + Kolistin veya Amikasin",
        "not": "Sınırda MİK (≤8-16 mcg/mL) suşlarda klinik yanıtı artırır."
      }
    ],
    "markalar": [
      "Maxipen",
      "Meronem",
      "Merosid",
      "Mopem",
      "Mopen",
      "Penerem"
    ],
    "kapsama": [
      "Gr+",
      "Gr-",
      "Aerob",
      "Anaerob"
    ]
  },
  {
    "slug": "imipenem-silastatin",
    "kategori": "BETA-LAKTAMLAR",
    "kategoriKisa": "Beta-Laktamlar",
    "kategoriRenk": "blue",
    "grup": "Karbapenem",
    "etken": "İmipenem-Silastatin",
    "pazar": "Tienam",
    "ozellikler": "Geniş Gram-pozitif, Gram-negatif ve anaerob etkinlik.",
    "endikasyon": "Polimikrobiyal ağır sepsisler, dirençli bakteriyel enfeksiyonlar.",
    "standartDoz": "Düşük Doz: 500 mg q6h IV (Standart sepsis ve intraabdominal enfeksiyonlar)\nYüksek Doz: 1 g q8h VEYA 1 g q6h IV (Dirençli Gram-negatif enfeksiyonlar, ağır şok; nöbet riski nedeniyle menenjitte meropenem tercih edilir)",
    "renalDoz": "CrCl >90: Doz ayarı gerekmez.\nCrCl 50-90: 500 mg q8h IV.\nCrCl 15-50: 250 mg q8h veya 500 mg q12h IV.\nCrCl <15: 250 mg q12h IV.\nCRRT: 500 mg q12h IV.",
    "sinirlamalar": "Meropeneme benzer; ancak nöbet riski taşıdığı için SSS enfeksiyonlarında (menenjit) kullanılmamalıdır.",
    "yanEtki": "Yüksek nöbet riski (%0.9-3), bulantı, kusma (özellikle hızlı infüzyonda).",
    "nefroSeviye": "Düşük-Orta",
    "nefroNot": "Silastatin renal proksimal tübülleri korur",
    "eliminasyon": "Renal (%70 oranında böbreklerden süzülür)",
    "sinerji": [
      {
        "kombinasyon": "İmipenem + Kolistin veya yüksek doz Ampisilin-Sulbaktam",
        "not": "CRAB ve CRE olgularında tercih edilir."
      }
    ],
    "markalar": [
      "Cilapem",
      "Imicil",
      "Rivona",
      "Silanem",
      "Tienam"
    ],
    "kapsama": [
      "Gr+",
      "Gr-",
      "Aerob",
      "Anaerob"
    ]
  },
  {
    "slug": "ertapenem",
    "kategori": "BETA-LAKTAMLAR",
    "kategoriKisa": "Beta-Laktamlar",
    "kategoriRenk": "blue",
    "grup": "Karbapenem (Grup 1)",
    "etken": "Ertapenem",
    "pazar": "Invanz, Ekiperta",
    "ozellikler": "PBP-2 ve PBP-3'e bağlanarak hızlı bakterisidal etki gösterir. ESBL ve AmpC üreten Enterobacterales (E. coli, Klebsiella, Proteus, Enterobacter), anaeroplar (B. fragilis grubu, Fusobacterium, Peptostreptococcus, Clostridium; C. difficile hariç), MSSA ve S. pneumoniae üzerinde etkilidir. Anaerop kapsamı mükemmeldir. Yarı ömrü yaklaşık 4.5 saattir ve günde tek doz uygulanır. Plazma albüminine %95 bağlanır.",
    "endikasyon": "Komplike intraabdominal enfeksiyon (monoterapi), P. aeruginosa şüphesi olmayan ESBL (+) ürosepsis ve komplike İYE, karbapenem koruyucu de-eskalasyon (ampirik meropenem sonrası Pseudomonas/Acinetobacter dışı ESBL (+) Enterobacterales üremesi). Hedefe yönelik ve de-eskalasyon ilacıdır; VAP ve septik şokta ampirik yeri yoktur.",
    "standartDoz": "1 g IV q24h (30 dakikalık infüzyon)\nPD hedefi: Zamana bağımlı etki, serbest ilaç MIC üzerinde kalma süresi (karbapenemler için doz aralığının >%40'ı).\nHipoalbüminemi uyarısı: Albümin <2.5 g/dL ise serbest fraksiyon artar ve hızla atılır; doz aralığının son saatlerinde (18-24. saat) ilaç düzeyi MIC altına düşebilir.",
    "renalDoz": "CrCl >30: 1 g IV q24h (30 dk infüzyon).\nCrCl <30: 500 mg IV q24h (doz %50 azaltılır).\nİHD: 500 mg IV q24h, diyalizden sonra verilir. Doz diyalizden <6 saat önce verildiyse seans sonrası 150 mg ek doz gerekir.\nCRRT: 500 mg - 1 g IV q24h; filtre klirensi ve atık hacmine göre titre edilir.",
    "sinirlamalar": "Pseudomonas aeruginosa, Acinetobacter baumannii ve Enterococcus türlerine (E. faecium, E. faecalis) etkisizdir. MRSA ve Stenotrophomonas maltophilia doğal dirençlidir. Valproik asit alan hastada kesinlikle kullanılmamalıdır; valproat düzeyi dakikalar içinde sıfıra iner ve nöbet riski artar.",
    "yanEtki": "Nöbet riski düşüktür (<%0.1-0.3), ancak ileri yaş, SSS patolojisi (inme, travma, kitle) veya dozu azaltılmamış böbrek yetmezliğinde ensefalopati, konfüzyon, miyoklonus ve non-konvülzif nöbet görülebilir. Karbapenemler valproik asit düzeyini hızla düşürür. Geçici hafif-orta transaminaz yüksekliği, bulantı ve kusma olabilir. Penisilin anafilaksisi öyküsünde çapraz reaksiyon riski minimaldir.",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Ağırlıklı olarak renal. Yarı ömür yaklaşık 4.5 saat, plazma protein bağlanması %95.",
    "markalar": [
      "Invanz",
      "Ekiperta"
    ],
    "kapsama": [
      "Gr+",
      "Gr-",
      "Aerob",
      "Anaerob"
    ]
  },
  {
    "slug": "vankomisin",
    "kategori": "GLİKOPEPTİTLER / LİPOPEPTİTLER / LİNEZOLİD",
    "kategoriKisa": "Glikopeptit / Lipopeptit / Linezolid",
    "kategoriRenk": "purple",
    "grup": "Glikopeptit",
    "etken": "Vankomisin",
    "pazar": "Vancocin, Edicin",
    "ozellikler": "Sadece Gram-pozitif spektrum (MRSA, Ampisiline dirençli Enterokoklar).",
    "endikasyon": "MRSA sepsisi, kateter enfeksiyonları, MRSA VAP, C. difficile koliti (oral).",
    "standartDoz": "Düşük Doz: 15-20 mg/kg q12h IV (Klasik MRSA hedefi: Çukur düzeyi 15-20 mcg/mL)\nYüksek Doz: 25-30 mg/kg Tek Doz Yükleme, ardından TDM eşliğinde yüksek idame (Kritik sepsis, menenjit, endokardit, kemik-eklem enfeksiyonları)\nKritik hastada 20-35 mg/kg (maks 2 g) IV yükleme zorunludur. TDM hedefi: AUC/MIC 400-600 (yalnızca çukur izlenecekse ağır enfeksiyonda 15-20 mcg/mL).",
    "renalDoz": "CrCl >50: Standart q12h.\nCrCl 20-50: q24h veya q48h.\nCrCl <20: Terapötik İlaç İzlemi (TDM) ve serum düzeyine göre dozlanır.\nCRRT: 500 mg - 1 g q24-48h (TDM ile).",
    "sinirlamalar": "Tüm Gram-negatiflere tamamen etkisizdir. Akut böbrek hasarı olanlarda TDM yapılmaksızın kullanılması tehlikelidir.",
    "yanEtki": "Nefrotoksisite (doz ve süre bağımlı), Red Man Sendromu (hızlı infüzyonda), lökopeni. Red Man Sendromu'nu önlemek için infüzyon süresi en az 60-120 dakika olmalıdır; ototoksisite de görülebilir.",
    "nefroSeviye": "Yüksek",
    "nefroNot": "Çukur düzeyi >20 mcg/mL ise hasar katlanır",
    "eliminasyon": "Renal (%80-90 glomerüler filtrasyonla idrardan)",
    "sinerji": [
      {
        "kombinasyon": "Vankomisin + Gentamisin / Streptomisin",
        "not": "Enterokokta tercih. Vankomisin hücre duvarını bozar, aminoglikozit içeri girip bakterisidal klerens sağlar."
      },
      {
        "kombinasyon": "Vankomisin + Rifampisin + Gentamisin",
        "not": "Biyofilm ve protez kapak endokarditinde; rifampisin biyofilme penetre olur, gentamisin ilk 2 hafta."
      }
    ],
    "markalar": [
      "Anko",
      "Edicin",
      "Vamocozin",
      "Vamycin",
      "Vancocin",
      "Vancomax",
      "Vancorin",
      "Vancotek",
      "Vankocent",
      "Vankomyl",
      "Vankopol",
      "Vankurais"
    ],
    "kapsama": [
      "Gr+",
      "Aerob"
    ]
  },
  {
    "slug": "teikoplanin",
    "kategori": "GLİKOPEPTİTLER / LİPOPEPTİTLER / LİNEZOLİD",
    "kategoriKisa": "Glikopeptit / Lipopeptit / Linezolid",
    "kategoriRenk": "purple",
    "grup": "Glikopeptit",
    "etken": "Teikoplanin",
    "pazar": "Targocid",
    "ozellikler": "Dar spektrumlu Gram-pozitif kapsama (MRSA ve Ampisiline duyarlı Enterokoklar dahil). Vankomisine göre çok daha uzun yarı ömre sahiptir.",
    "endikasyon": "Kateter ilişkili enfeksiyonlar, deri-yumuşak doku enfeksiyonları, MRSA sepsisi, kemik-eklem enfeksiyonları.",
    "standartDoz": "Düşük Doz: Yükleme 6 mg/kg q12h (3 doz), ardından 6 mg/kg q24h IV\nYüksek Doz: Yükleme 12 mg/kg q12h (3-5 doz), ardından 12 mg/kg q24h IV\nİdameye geçiş: Son yükleme dozundan 12 saat sonra idame dozuna geçilir.\nAğır stafilokokal endokardit ve kemik enfeksiyonlarında hedef serum düzeyi >20-30 mg/L. IM yoldan da uygulanabilir.",
    "renalDoz": "İlk 3 dozda (yükleme fazında) doz azaltılmaz.\nCrCl 40-60: İdame dozu %50 azaltılır veya 48 saatte bir (q48h) verilir.\nCrCl <40: İdame dozu normalin 1/3'üne azaltılır veya 3 günde bir (q72h) verilir.\nHD/CRRT: Normal yükleme, idame dozu 3 günde bir verilir.",
    "sinirlamalar": "Gram-negatif bakteriler, anaeroblar, VRE (özellikle VanA fenotipi dirençlidir).",
    "yanEtki": "Trombositopeni (özellikle yüksek dozlarda), aşırı duyarlılık (ilaç ateşi), döküntü, geçici karaciğer enzim yüksekliği.",
    "nefroSeviye": "Düşük",
    "nefroNot": "Vankomisine göre belirgin derecede daha az nefrotoksiktir",
    "eliminasyon": "Renal (%90'ı değişmeden idrarla atılır; eliminasyon yarı ömrü 100-150 saattir)",
    "sinerji": [
      {
        "kombinasyon": "Teikoplanin + Gentamisin",
        "not": "Enterokokal endokarditte sinerjik öldürme (vankomisin gibi)."
      },
      {
        "kombinasyon": "Teikoplanin + Rifampisin veya Fosfomisin",
        "not": "Derin doku ve kemik enfeksiyonlarında; hücre içi ve biyofilm etkinliği."
      }
    ],
    "markalar": [
      "Coplanin",
      "Enflanis",
      "Planicid",
      "Repigo",
      "Targocid",
      "Teicoject",
      "Teikopol",
      "Teiplacid",
      "Teklonin",
      "Tekosit",
      "Teoplan",
      "Tizoles"
    ],
    "kapsama": [
      "Gr+",
      "Aerob"
    ]
  },
  {
    "slug": "daptomisin",
    "kategori": "GLİKOPEPTİTLER / LİPOPEPTİTLER / LİNEZOLİD",
    "kategoriKisa": "Glikopeptit / Lipopeptit / Linezolid",
    "kategoriRenk": "purple",
    "grup": "Lipopeptit",
    "etken": "Daptomisin",
    "pazar": "Cubicin",
    "ozellikler": "Gram-pozitif bakteriler (MRSA, VRE - Vancomycin Resistant Enterococci). E. faecium ve E. faecalis kökenli VRE ile VISA/hVISA suşlarına da etkilidir.",
    "endikasyon": "Komplike cilt ve yumuşak doku enfeksiyonları, sağ taraf endokarditi, VRE sepsisi.",
    "standartDoz": "Düşük Doz: 6 mg/kg q24h IV (Komplike deri ve yumuşak doku enfeksiyonları)\nYüksek Doz: 8-12 mg/kg q24h IV (MRSA Bakteremisi, sağ taraf endokarditi; kas toksisitesine karşı haftalık CK takibi şarttır)",
    "renalDoz": "CrCl >=30: Doz ayarı gerekmez.\nCrCl <30: Aynı doz 48 saatte bir (q48h) uygulanır.\nHD/CRRT: Aynı doz 48 saatte bir verilir.",
    "sinirlamalar": "Sürfaktan ile inaktive olduğu için pnömonilerde (VAP dahil) KESİNLİKLE etkisizdir.",
    "yanEtki": "Miyopati (Kreatin Kinaz - CK takibi şarttır!), periferik nöropati, eozinofilik pnömoni. Haftalık CK takibi yapılmalı, CK normalin 5 katını aşarsa ilaç kesilmelidir; statinlerle birlikte kullanılmamalıdır. Rabdomiyoliz riski vardır.",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Renal (%80 idrarla değişmeden atılır)",
    "sinerji": [
      {
        "kombinasyon": "Yüksek doz Daptomisin (10-12 mg/kg) + Seftarolin / Ampisilin / Oksasilin / Ertapenem",
        "not": "Dirençli ve persistan MRSA bakteremisi ile VRE endokarditinde tercih. Beta-laktam membranın pozitif yükünü nötralize eder, daptomisin zara girer."
      },
      {
        "kombinasyon": "Daptomisin + Fosfomisin",
        "not": "Biyofilm ilişkili MRSA ve enterokok bakteremisinde; zar ve hücre duvarını birlikte yıkar."
      }
    ],
    "markalar": [
      "Cubicin",
      "Dapacin",
      "Daptocin",
      "Daptomax",
      "Daptopol",
      "Dupcin",
      "Xapto"
    ],
    "kapsama": [
      "Gr+",
      "Aerob"
    ]
  },
  {
    "slug": "linezolid",
    "kategori": "GLİKOPEPTİTLER / LİPOPEPTİTLER / LİNEZOLİD",
    "kategoriKisa": "Glikopeptit / Lipopeptit / Linezolid",
    "kategoriRenk": "purple",
    "grup": "Oksazolidinon",
    "etken": "Linezolid",
    "pazar": "Zyvoxid, Lizolid",
    "ozellikler": "Gram-pozitif spektrum (MRSA, VRE, penisiline dirençli pnömokoklar). Oral biyoyararlanımı %100'dür; doku, BOS ve akciğer epitel astar sıvısına (ELF) penetrasyonu mükemmeldir.",
    "endikasyon": "MRSA/VRE pnömonisi, dirençli yumuşak doku enfeksiyonları, kateter sepsisi.",
    "standartDoz": "Düşük Doz: 600 mg q12h IV veya PO\nYüksek Doz: 600 mg q12h IV veya PO",
    "renalDoz": "Böbrek yetmezliğinde doz ayarlaması gerekmez.\nHD/CRRT: Doz ayarı gerekmez (hemodiyaliz sonrasında verilmesi tercih edilir).",
    "sinirlamalar": "Gram-negatif aerob ve anaerob bakterilere karşı tamamen etkisizdir.",
    "yanEtki": "Trombositopeni (özellikle >10-14 gün kullanımda), laktik asidoz, periferik/optik nöropati (uzun vadede), Serotonin Sendromu (SSRI ile). Zayıf, geri dönüşlü MAO inhibitörüdür: Serotonin Sendromu SSRI'ın yanı sıra SNRI, MAOI ve opioidlerle (fentanil, tramadol) da tetiklenir. Haftalık hemogram takibi zorunludur.",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Hepatik dışı oksidasyon (%70) ve kısmen renal atılım.",
    "sinerji": [
      {
        "kombinasyon": "Linezolid + Penisilin / Vankomisin",
        "not": "Nekrotizan fasiit, miyozit ve toksik şokta (GAS, PVL+ CA-MRSA) tercih. Eagle etkisinde beta-laktam etkisizleşir; linezolid toksin sentezini hızla durdurur."
      },
      {
        "kombinasyon": "Linezolid + Rifampisin",
        "not": "Dirençli enterokok ve MRSA menenjitinde (kan-beyin bariyerini geçer)."
      }
    ],
    "markalar": [
      "Limexid",
      "Linedor",
      "Lineject",
      "Linexolid",
      "Linezone",
      "Linezosel",
      "Linoxid",
      "Lizolid",
      "Lynozid",
      "Polinoksid",
      "Zizolid",
      "Zyvoxid"
    ],
    "kapsama": [
      "Gr+",
      "Aerob"
    ]
  },
  {
    "slug": "kolistin",
    "kategori": "POLİMİKSİNLER / AMİNOGLİKOZİTLER / TİGESİKLİN",
    "kategoriKisa": "Polimiksin / Aminoglikozit / Tigesiklin",
    "kategoriRenk": "amber",
    "grup": "Polimiksin",
    "etken": "Kolistin",
    "pazar": "Colimycin, Colis",
    "ozellikler": "Dirençli Gram-negatifler (Pseudomonas, Acinetobacter, Klebsiella OXA-48/KPC). Prodrug (CMS) olarak verilir, vücutta aktif kolistine dönüşür. Dozlama mg CBA ile ifade edilmelidir: 1 MÜ ≈ 33 mg CBA ≈ 80 mg CMS; yükleme 300 mg CBA (≈9 MÜ).",
    "endikasyon": "Çoklu dirençli Gram-negatif sepsisleri, ventilatör ilişkili pnömoni (IV + inhaler).",
    "standartDoz": "Yükleme: 9 Milyon IU IV (≈ 300 mg CBA ≈ 720 mg CMS)\nİdame (yüklemeden 12 saat sonra): 2 × 4.5 Milyon IU IV (her doz ≈ 150 mg CBA ≈ 360 mg CMS)",
    "renalDoz": "CrCl >50: 4.5 MIU q12h IV.\nCrCl 30-50: 3.5 MIU q12h IV.\nCrCl 10-29: 2.5 MIU q12h IV.\nCrCl <10: 1.5 - 2 MIU q12h IV.\nCRRT: 2.25 MIU q12h IV.",
    "sinirlamalar": "Proteus, Providencia, Serratia ve Gram-pozitif bakterilere karşı tamamen etkisizdir.",
    "yanEtki": "Ağır nefrotoksisite (tübüler hasar), nöromüsküler blokaj (akut apne riski), paresteziler.",
    "nefroSeviye": "Yüksek",
    "nefroNot": "Ort. serum düzeyi >2 mg/L ise AKI fırlar",
    "eliminasyon": "Renal (Aktif ilaç böbrekten, inaktif CMS böbrek dışı)",
    "sinerji": [
      {
        "kombinasyon": "Kolistin + Meropenem",
        "not": "MİK ≤8-16 mcg/mL olan CRE ve CRAB'da en klasik kombinasyon. (Kolistin LPS'yi bozup gözenek açar, diğer ajanlar içeri girer.)"
      },
      {
        "kombinasyon": "Kolistin + Yüksek doz Tigesiklin",
        "not": "Karbapenem dirençli Acinetobacter ve Klebsiella sepsisinde en sık rejim."
      },
      {
        "kombinasyon": "Kolistin + Rifampisin",
        "not": "In vitro en güçlü sinerjilerden; rifampisin RNA polimerazı kilitler."
      },
      {
        "kombinasyon": "Kolistin + Fosfomisin",
        "not": "Hücre duvarı sentezi erken durur, zar parçalanır."
      }
    ],
    "markalar": [
      "Cofibcol",
      "Colimycin",
      "Colis",
      "Kolistate",
      "Kolistipol",
      "Sodkolis"
    ],
    "kapsama": [
      "Gr-",
      "Aerob"
    ]
  },
  {
    "slug": "polimiksin-b",
    "kategori": "POLİMİKSİNLER / AMİNOGLİKOZİTLER / TİGESİKLİN",
    "kategoriKisa": "Polimiksin / Aminoglikozit / Tigesiklin",
    "kategoriRenk": "amber",
    "grup": "Polimiksin",
    "etken": "Polimiksin B",
    "pazar": "Standart ticari adı belirtilmemiştir",
    "ozellikler": "MDR/XDR Gram-negatifler (CRAB, CRPA, KPC/OXA-48/NDM üreten Enterobacteriaceae); LPS/Lipid A'ya bağlanıp membranı bozar, dolaşımdaki endotoksini de nötralize eder. Kolistin'in aksine doğrudan aktif madde olarak verilir (ön-ilaç değildir), infüzyon biter bitmez pik yapar.",
    "endikasyon": "HAP/VAP, bakteriyemi/sepsis, komplike intraabdominal enfeksiyonlar; SSS enfeksiyonunda intratekal/intraventriküler; septik şokta hemoperfüzyon (Toraymyxin). Direnç gelişimini önlemek için genelde kombinasyon (yüksek doz Meropenem, Fosfomisin, Tigesiklin veya Rifampisin ile) tercih edilir.",
    "standartDoz": "Düşük/Standart Doz: 2.0-2.5 mg/kg (20.000-25.000 IU/kg) IV Yükleme (1 saatte)\nYüksek Doz: 1.25-1.5 mg/kg (12.500-15.000 IU/kg) q12h IV İdame (günlük toplam 2.5-3 mg/kg)",
    "renalDoz": "CrCl/HD/CRRT: Doz ayarı GEREKMEZ — idame dozu TBW ile aynı kalır (güncel konsensüs: Tsuji 2019 / IDSA / ESCMID / SCCM).\nNot: Böbrek yetmezliğinde doz düşürmek subterapötik düzeye ve direnç gelişimine yol açar; Polimiksin B ağırlıklı olarak böbrek dışı yolla elimine edildiği için klirens değişmez.\nKlasik tablo (artık önerilmiyor): CrCl >50: 1-1.25 mg/kg q12h; CrCl 20-50: 1 mg/kg q12h; CrCl 5-19: 0.5 mg/kg q12h; CrCl <5: 0.2 mg/kg q12h; CRRT: 0.5 mg/kg q12h.",
    "sinirlamalar": "Proteus spp., Serratia marcescens, Morganella morganii, Providencia spp., Burkholderia cepacia, tüm Gram-pozitifler ve anaeroblar doğal dirençlidir. İdrar yolu enfeksiyonunda (sistit/piyelonefrit) KULLANILMAZ — aktif ilaç idrarla neredeyse hiç atılmaz; İYE'de bunun yerine Kolistin tercih edilir.",
    "yanEtki": "Nöromüsküler blokaj (dirençli kas güçsüzlüğü, akut apne riski; Myastenia Gravis'te kontrendike), parestezi (yüz/ekstremitede, ~%27), baş-boyunda geri dönüşlü hiperpigmentasyon.",
    "nefroSeviye": "Orta",
    "nefroNot": "Css,avg >2 mg/L üzerinde ATN riski artar, genellikle geri dönüşlüdür; Kolistin'e göre belirgin şekilde daha az nefrotoksik kabul edilir.",
    "eliminasyon": "Esas olarak böbrek dışı (non-renal, hepatik/doku) metabolizma; idrarda değişmeden atılan aktif ilaç <%1 — renal fonksiyon ve diyalizden etkilenmez.",
    "sinerji": [
      {
        "kombinasyon": "Polimiksin B + Meropenem / Tigesiklin / Minosiklin / Amikasin",
        "not": "CRE ve CRAB bakteremilerinde tercih; kolistinle aynı sinerji mekanizması, ön-ilaç değil ve kanda hızla kararlı düzeye ulaşır."
      }
    ],
    "markalar": [
      "Polix"
    ],
    "kapsama": [
      "Gr-",
      "Aerob"
    ]
  },
  {
    "slug": "amikasin",
    "kategori": "POLİMİKSİNLER / AMİNOGLİKOZİTLER / TİGESİKLİN",
    "kategoriKisa": "Polimiksin / Aminoglikozit / Tigesiklin",
    "kategoriRenk": "amber",
    "grup": "Aminoglikozit",
    "etken": "Amikasin",
    "pazar": "Amikozit",
    "ozellikler": "Güçlü Gram-negatif aerob spektrum (Pseudomonas, Acinetobacter, dirençli enterik çomaklar).",
    "endikasyon": "Dirençli sepsislerde kombinasyon tedavisi, dirençli İYE, ampirik şok yönetimi.",
    "standartDoz": "Düşük Doz: 15 mg/kg q24h IV (Standart genişletilmiş aralıklı tek doz)\nYüksek Doz: 25-30 mg/kg q24h IV (Septik şokta pik düzey -Cmax- hedeflemesi, dirençli Pseudomonas/Acinetobacter kombinasyon tedavisi)\nTDM hedefleri: Cmax >60-80 mcg/mL, çukur <2.5-5 mcg/mL.",
    "renalDoz": "Genişletilmiş dozlamada:\nCrCl >50: Doz ayarı gerekmez (q24h).\nCrCl 30-50: Doz q48h'ye uzatılır.\nCrCl <30: Geleneksel bölünmüş dozlama (7.5 mg/kg q12h) ve TDM önerilir.\nCRRT: 7.5-10 mg/kg q24-48h IV.",
    "sinirlamalar": "Anaerobik bakterilere ve asidik/hipoksik dokulara (apselere) nüfuz edemez, etkisizdir.",
    "yanEtki": "Nefrotoksisite (non-oligurik akut tübüler nekroz), irreversibl kohlear/vestibüler ototoksisite. Nöromüsküler blokaj yapabilir.",
    "nefroSeviye": "Yüksek",
    "nefroNot": "Çukur düzeyi >5-10 mcg/mL ise toksisite artar",
    "eliminasyon": "Renal (%90-99 glomerüler filtrasyonla idrardan)",
    "sinerji": [
      {
        "kombinasyon": "Amikasin + Beta-laktam (Sefepim, Meropenem, Pip-Tazo)",
        "not": "Beta-laktam hücre duvarını gevşetir, amikasinin hücreye girişi hızlanır (30S blokajı)."
      },
      {
        "kombinasyon": "IV Amikasin + Nebulize Amikasin",
        "not": "VAP'ta tercih; ELF'de binlerce kat yüksek konsantrasyon, sistemik toksisite olmadan."
      }
    ],
    "markalar": [
      "Amexot",
      "Amijeksin",
      "Amikaver",
      "Amiketem",
      "Amikozit",
      "Kacin",
      "Mikasin",
      "Ryofel"
    ],
    "kapsama": [
      "Gr-",
      "Aerob"
    ]
  },
  {
    "slug": "tigesiklin",
    "kategori": "POLİMİKSİNLER / AMİNOGLİKOZİTLER / TİGESİKLİN",
    "kategoriKisa": "Polimiksin / Aminoglikozit / Tigesiklin",
    "kategoriRenk": "amber",
    "grup": "Glisilsiklin",
    "etken": "Tigesiklin",
    "pazar": "Tygacil",
    "ozellikler": "Aşırı geniş Gram-pozitif/negatif spektrum; anaeroblar, MRSA, VRE, ESBL. Pseudomonas ve Proteus hariçtir. Acinetobacter baumannii (CRAB) dahil dirençli basilleri de kapsar.",
    "endikasyon": "Komplike intraabdominal enfeksiyonlar, ağır yumuşak doku enfeksiyonları, dirençli Acinetobacter sepsisi (kombinasyon içinde).",
    "standartDoz": "Düşük Doz: 100 mg IV Yükleme (stat), ardından 50 mg q12h IV\nYüksek Doz: 200 mg IV Yükleme (stat), ardından 100 mg q12h IV (Ağır dirençli enfeksiyonlarda)",
    "renalDoz": "Böbrek yetmezliğinde doz ayarlaması gerekmez.\nKaraciğer Yetmezliği: Child-Pugh C ise idame dozu 25 mg q12h IV'ye düşürülür.",
    "sinirlamalar": "Pseudomonas aeruginosa, Proteus türleri, Providencia ve Morganella morganii'ye karşı tamamen etkisizdir. Serum seviyesi düşük kaldığından bakteremi ve ürosepsiste tek başına kullanılmamalıdır. Akciğer düzeyi düşük olduğundan VAP'ta da tek başına kullanılmamalıdır.",
    "yanEtki": "Ciddi bulantı/kusma, koagülopati (hipofibrinojenemi, PT/aPTT uzaması), akut pankreatit (ölümcül olabilir). FDA siyah kutu uyarısı: klinik çalışmalarda tüm nedenlere bağlı mortalitede artış saptanmıştır.",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Biliyer/fekal atılım (%59), kısmen renal (%33).",
    "sinerji": [
      {
        "kombinasyon": "Tigesiklin monoterapi yapılmaz",
        "not": "Bakteriyostatik ve serum düzeyi düşük; bakteremik hastada monoterapi mortaliteyi artırır."
      },
      {
        "kombinasyon": "Yüksek doz Tigesiklin + Kolistin (veya Polimiksin B)",
        "not": "CRAB ve CRE için temel omurga."
      },
      {
        "kombinasyon": "Tigesiklin + Yüksek doz Meropenem",
        "not": "MBL ve KPC suşlarında."
      }
    ],
    "markalar": [
      "Mrsacin",
      "Tgixel",
      "Tigecid",
      "Tigeject",
      "Tigenex",
      "Tybicid",
      "Tygacil",
      "Tygepol",
      "Tygex"
    ],
    "kapsama": [
      "Gr+",
      "Gr-",
      "Aerob",
      "Anaerob"
    ]
  },
  {
    "slug": "siprofloksasin",
    "kategori": "FLOROKİNOLONLAR & DİĞERLERİ",
    "kategoriKisa": "Florokinolon ve Diğerleri",
    "kategoriRenk": "green",
    "grup": "Florokinolon",
    "etken": "Siprofloksasin",
    "pazar": "Cipro, Sanset",
    "ozellikler": "Gram-negatif aeroblar (Pseudomonas dahil), atipik patojenler.",
    "endikasyon": "Komplike üriner sepsis, dirençli solunum yolu enfeksiyonları, intraabdominal enfeksiyonlar (kombine).",
    "standartDoz": "Düşük Doz: 400 mg q12h IV VEYA 500 mg q12h PO (Standart İYE veya solunum)\nYüksek Doz: 400 mg q8h IV VEYA 750 mg q12h PO (Ağır nozokomiyal pnömoni, dirençli Pseudomonas)",
    "renalDoz": "CrCl >30: Doz ayarı gerekmez.\nCrCl <=30: 200-400 mg q18-24h IV.\nHD/CRRT: 400 mg q24h IV.",
    "sinirlamalar": "Anaerobik bakterilere (B. fragilis vb.) ve MRSA'ya karşı etkisizdir.",
    "yanEtki": "QTc uzaması / Torsades de Pointes, nöbet eşiğini düşürme, tendon rüptürü riskleri. Konfüzyon/delirium, aort diseksiyonu riskinde artış, myasthenia gravis alevlenmesi.",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Böbrek (%40-50 idrarla), Kısmi Biliyer/Fekal",
    "sinerji": [
      {
        "kombinasyon": "Sefepim veya Pip-Tazo + Siprofloksasin",
        "not": "Ağır Pseudomonas pnömonisinde ilk günlerde; beta-laktam direnci ve heterodirenç gelişimini önler."
      },
      {
        "kombinasyon": "Siprofloksasin + Rifampisin",
        "not": "Stafilokok veya Pseudomonas biyofilminde (protez, yabancı cisim)."
      }
    ],
    "markalar": [
      "Baysip",
      "Ciflosin",
      "Ciprasel",
      "Ciprasid",
      "Cipro",
      "Ciproktan",
      "Cipronatin",
      "Cipropol",
      "Flotic",
      "Roflazin",
      "Roxin",
      "Sanset",
      "Sifloks",
      "Siprobel",
      "Siproject",
      "Siprosan",
      "Vonecip"
    ],
    "kapsama": [
      "Gr+",
      "Gr-",
      "Aerob"
    ]
  },
  {
    "slug": "levofloksasin",
    "kategori": "FLOROKİNOLONLAR & DİĞERLERİ",
    "kategoriKisa": "Florokinolon ve Diğerleri",
    "kategoriRenk": "green",
    "grup": "Florokinolon",
    "etken": "Levofloksasin",
    "pazar": "Tavanic, Kravit",
    "ozellikler": "Geniş Gram-pozitif, Gram-negatif aeroblar ve mükemmel atipik patojen etkinliği. 3. kuşak florokinolon, ofloksasinin aktif L-izomeridir; Pseudomonas aeruginosa dahil. PK/PD hedefi Cmax/MIC ve AUC/MIC (Gram-negatiflerde AUC/MIC >125). Anaerop aktivitesi zayıftır.",
    "endikasyon": "Toplum ve hastane kaynaklı pnömoni, lejyonella enfeksiyonları, komplike İYE. Ürosepsiste anahtar florokinolondur (idrarda çok yüksek aktif konsantrasyon); Legionella'da ilk seçenek IV ajanlardandır; dirençli TB'de 2. hat bileşen.",
    "standartDoz": "Düşük Doz: 500 mg q24h IV/PO (Standart solunum, İYE)\nYüksek Doz: 500 mg q12h IV/PO VEYA 750 mg q24h IV (Ağır nozokomiyal pnömoni, VAP, dirençli pnömoni)\nYBÜ nozokomiyal pnömoni ve Pseudomonas'ta direnç gelişimini önlemek ve doku penetrasyonunu artırmak için 750 mg q24h tercih edilir.\nIV'den PO'ya geçişte biyoyararlanım ~%100'dür, doz değişmez (750 mg IV → 750 mg PO).",
    "renalDoz": "CrCl >=50: Doz ayarı gerekmez.\nCrCl 20-49: İlk gün 500-750 mg, sonra 250 mg q24h veya 500 mg q48h.\nCrCl <20: İlk gün 500-750 mg, sonra 250 mg q48h.",
    "sinirlamalar": "Anaerobik bakterilere zayıf etkilidir; MRSA'ya karşı monoterapi olarak önerilmez. Anaeroplara etkisizdir: intraabdominal enfeksiyonda metronidazolsuz monoterapi olarak KULLANILMAMALIDIR. Pseudomonas aktivitesi siprofloksasinden biraz düşük olsa da 750 mg ile YBÜ'de etkili kapsama sağlar.",
    "yanEtki": "QTc uzaması, nörogirişimsel bozukluklar (özellikle yaşlılarda konfüzyon/halüsinasyon), tendon hasarı. Aort diseksiyonu riskinde artış, myasthenia gravis alevlenmesi, nöbet eşiğinde düşme. Siprofloksasine göre nöbet ve nörotoksisite riski belirgin düşüktür (yaşlı ve renal yetmezlikli hastada yine de konfüzyon, halüsinasyon, NCSE görülebilir). QTc riski moksifloksasinden düşüktür. Aşil tendonu kopması (FDA uyarısı). Dizglisemi (özellikle oral antidiyabetik alanlarda). Mg, Al, Ca, Fe, Zn ile oral emilim bozulur. Siprofloksasinin aksine MRSA kolonizasyonunu uyarmaz.",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Renal (%85 idrarla değişmeden atılır) Yarı ömür 6-8 saat; glomerüler filtrasyon ve tübüler sekresyonla atılır, idrar konsantrasyonu serumun katbekatıdır.",
    "sinerji": [
      {
        "kombinasyon": "Seftriakson / Sefepim / Meropenem + Levofloksasin",
        "not": "Ağır CAP ve VAP'ta; Legionella gibi hücre içi atipikleri kapsar ve klerensi hızlandırır."
      },
      {
        "kombinasyon": "Antipsödomonal beta-laktam (Sefepim, Pip-Tazo, Meropenem, Seftazidim) + Levofloksasin",
        "not": "Dirençli Pseudomonas şüphesinde HAP/VAP ve üroseptik şokta çift kapsama."
      },
      {
        "kombinasyon": "Levofloksasin + Metronidazol veya Klindamisin",
        "not": "İntraabdominal ve pelvik sepsiste anaerop boşluğunu kapatır."
      }
    ],
    "markalar": [
      "Beraxin",
      "Floxilevo",
      "Ilflox",
      "Infecur",
      "Kravit",
      "Lebel",
      "Lefox",
      "Levoflex",
      "Levoject",
      "Levonat",
      "Levonidin",
      "Levosasin",
      "Levoworld",
      "Levoximed",
      "Levoxipolin",
      "Levozer",
      "Lexsan",
      "Lexur",
      "Nevotek",
      "Potant",
      "Ravivo",
      "Tavanic",
      "Voleflok"
    ],
    "kapsama": [
      "Gr+",
      "Gr-",
      "Aerob"
    ]
  },
  {
    "slug": "moksifloksasin",
    "kategori": "FLOROKİNOLONLAR & DİĞERLERİ",
    "kategoriKisa": "Florokinolon ve Diğerleri",
    "kategoriRenk": "green",
    "grup": "Florokinolon (4. Kuşak, Solunum)",
    "etken": "Moksifloksasin",
    "pazar": "Avelox",
    "ozellikler": "DNA giraz ve Topoisomeraz IV inhibisyonu ile konsantrasyona bağımlı bakterisidal etki (Cmax/MIC ve AUC/MIC). Penisiline dirençli S. pneumoniae, atipikler (Legionella, Mycoplasma, Chlamydia), H. influenzae, Moraxella ve Enterobacteriaceae'ya etkilidir. Florokinolonlar arasında belirgin anaerop kapsamı (B. fragilis dahil) olan ender ajandır.",
    "endikasyon": "Ağır CAP (özellikle beta-laktam kullanılamayan/penisilin alerjili hastada), ağır atipik pnömoni (Legionella, Mycoplasma), komplike intraabdominal enfeksiyon (beta-laktam alerjisinde veya düşük riskte), komplike pelvik ve yumuşak doku enfeksiyonları, dirençli TB rejimlerinde 2. seçenek.",
    "standartDoz": "Standart Doz: 400 mg IV veya PO q24h\nYüksek doz önerilmez; 400 mg/gün doku konsantrasyonu için optimize edilmiştir.\nIV'den PO'ya geçişte oral biyoyararlanım ~%100'dür, aynı doz (400 mg q24h) kullanılır.",
    "renalDoz": "CrCl (>50, 10-50, <10): Doz ayarı gerekmez (400 mg q24h); karaciğerden elimine edilir.\nHD: Doz ayarı gerekmez, diyaliz sonrası ek doz verilmez.\nPD: Doz ayarı gerekmez.",
    "sinirlamalar": "Pseudomonas aeruginosa'ya KESİNLİKLE etkisizdir. MRSA'ya etkisizdir. İdrarda aktif ilaç oranı çok düşük olduğu için ürosepsis, piyelonefrit ve komplike sistitte KULLANILMAZ. B. fragilis'te direnç gelişebildiğinden ağır abdominal sepsiste monoterapi riskli olabilir.",
    "yanEtki": "Florokinolonlar içinde en yüksek QTc uzaması ve Torsades de Pointes riski (hipokalemi, hipomagnezemi, Sınıf IA/III antiaritmiklerle artar). Tendinit ve Aşil tendonu kopması (FDA kutu uyarısı). Konfüzyon, ajitasyon, uykusuzluk, halüsinasyon, nöbet eşiğinde düşme. Dizglisemi (hipo ve hiperglisemi). Myastenia gravis'te kontrendikedir. Mg, Al, Ca, Fe, Zn içeren ilaçlarla oral emilimi bozulur (en az 2 saat önce veya 6 saat sonra verilmeli).",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Hepatik (glukuronid ve sülfat konjugasyonu); yarı ömür ~12 saat, böbrek yetmezliğinde birikmez",
    "sinerji": [
      {
        "kombinasyon": "Moksifloksasin + Sefepim / Pip-Tazo / Meropenem",
        "not": "Ağır CAP ve sepsiste tipik + atipik kapsamı genişletir."
      },
      {
        "kombinasyon": "Moksifloksasin + Metronidazol veya Klindamisin",
        "not": "Ağır intraabdominal sepsiste anaerop güvenliğini pekiştirir."
      }
    ],
    "markalar": [
      "Atafloks",
      "Avelox",
      "Emesmox",
      "Kinomox",
      "Mofelox",
      "Moksefen",
      "Moksilox",
      "Moxacin",
      "Moxai",
      "Moxday",
      "Moxicum",
      "Moxiflex",
      "Moxitab",
      "Moxitec",
      "Pitoxil",
      "Pnemox"
    ],
    "kapsama": [
      "Gr+",
      "Gr-",
      "Aerob",
      "Anaerob"
    ]
  },
  {
    "slug": "metronidazol",
    "kategori": "FLOROKİNOLONLAR & DİĞERLERİ",
    "kategoriKisa": "Florokinolon ve Diğerleri",
    "kategoriRenk": "green",
    "grup": "Nitroimidazol",
    "etken": "Metronidazol",
    "pazar": "Nidazol, Flagyl",
    "ozellikler": "Tüm zorunlu anaerob bakteriler (B. fragilis, Clostridium türleri) ve protozoonlar.",
    "endikasyon": "İntraabdominal enfeksiyonlar (kombine), beyin absesi, Clostridioides difficile koliti, aspirasyon pnömonisi.",
    "standartDoz": "Düşük Doz: 500 mg q8h IV (veya 1 g q12h)\nYüksek Doz: 500 mg q6h IV veya 1.5 g q24h tek doz IV (Ağır nekrotizan intraabdominal enfeksiyonlar)",
    "renalDoz": "CrCl >10: Doz ayarı gerekmez.\nCrCl <10 (Ağır yetmezlik): Doz %50 azaltılır veya q12h uygulanır (aktif metabolit birikimini önlemek için).\nHD: Diyaliz sonrası ek doz verilmelidir.\nAğır karaciğer yetmezliğinde doz %50 azaltılır.",
    "sinirlamalar": "Tüm aerobik Gram-pozitif ve Gram-negatif bakterilere karşı tamamen etkisizdir.",
    "yanEtki": "Periferik nöropati (uzun süreli kullanımda), metalik tat, disülfiram benzeri reaksiyon, nörotoksisite (konfüzyon, ensefalopati).",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Hepatik metabolizma (%60-80), renal (%60-80) ve fekal atılım.",
    "sinerji": [
      {
        "kombinasyon": "Seftazidim-Avibaktam + Metronidazol",
        "not": "Komplike intraabdominal enfeksiyonda resmi onaylı kombinasyon (aerobları kapsamadığı için tek başına kullanılmaz)."
      },
      {
        "kombinasyon": "Sefepim veya Levofloksasin + Metronidazol",
        "not": "İntraabdominal sepsis ve aspirasyon pnömonisinde anaerop boşluğunu kapatır."
      },
      {
        "kombinasyon": "Oral Vankomisin (500 mg q6h) + IV Metronidazol (500 mg q8h)",
        "not": "Fulminan C. difficile kolitinde tercih; lümende vankomisin, bağırsak duvarı ve submukozada metronidazol."
      }
    ],
    "markalar": [
      "Azogyl",
      "Fladazol",
      "Flagyl",
      "Laronium",
      "Metrazol",
      "Metrolynx",
      "Neofleks",
      "Nidazol",
      "Polgyl",
      "Turkfleks"
    ],
    "kapsama": [
      "Anaerob"
    ]
  },
  {
    "slug": "trimetoprim-sulfametoksazol",
    "kategori": "FLOROKİNOLONLAR & DİĞERLERİ",
    "kategoriKisa": "Florokinolon ve Diğerleri",
    "kategoriRenk": "green",
    "grup": "Sülfonamid + DHFR İnhibitörü",
    "etken": "Trimetoprim-Sulfametoksazol (Kotrimoksazol)",
    "pazar": "Bactrim",
    "ozellikler": "Sülfonamid + dihidrofolat redüktaz inhibitörü kombinasyonu: trimetoprim dihidrofolat redüktazı inhibe eder, kombinasyon folat sentez yolunu bloke eder. Kritik spektrum: Pneumocystis jirovecii, Stenotrophomonas maltophilia, Burkholderia cepacia, Acinetobacter baumannii, Listeria monocytogenes, CA-MRSA, MR-CoNS, Enterobacter, Serratia, H. influenzae, duyarlı E. coli. BOS penetrasyonu mükemmeldir. Ampul (5 ml): 80 mg TMP / 400 mg SMX.",
    "endikasyon": "PJP tedavisi ve sekonder profilaksisi; penisilin alerjisi veya dirençte Listeria menenjiti; penisilin alerjisinde H. influenzae menenjiti; MDR S. maltophilia, B. cepacia, Acinetobacter, Enterobacter ve Serratia enfeksiyonları; CA-MRSA ve MR-CoNS; komplike olmayan sistit ve piyelonefrit; sirozda SBP profilaksisi.",
    "standartDoz": "PJP (ağır): TMP 15-20 mg/kg/gün (SMX 75-100 mg/kg/gün) IV, q6h veya q8h bölünmüş (20 mg/kg/gün için 4 eşit doz q6h); klinik düzelmede oral geçiş; toplam 21 gün\nPJP kortikosteroid: PaO2 <70 mmHg ise prednizon 40 mg PO q12h (1-5. gün), 40 mg PO q24h (6-10. gün), 20 mg PO q24h (11-21. gün); veya IV metilprednizolon eşdeğeri\nPJP sekonder profilaksi: 1 çift doz tablet (160/800 mg) PO günde 1; CD4 art arda 2 ölçümde >250 olana kadar\nListeria menenjiti: 5 mg/kg IV q6h, 3 hafta; penisilin alerjisinde PO alternatif 5 mg/kg PO q6h, 3 hafta\nMSS enfeksiyonları (genel): 5 mg/kg (TMP bileşeni) IV q6h; 70 kg için 350 mg TMP IV q6h\nSBP profilaksisi (siroz): 1 çift doz tablet PO günde 1\nKomplike olmayan sistit: 160/800 mg PO q12h; kadında 3 gün, erkekte 7 gün\nKomplike olmayan piyelonefrit: 160/800 mg PO q12h, 7-14 gün\nDirençli koagülaz-negatif stafilokok: MR-CoNS için 1 çift doz tablet PO q12h",
    "renalDoz": "CrCl >30: Her 12 saatte bir 2 ampul (10 ml)\nCrCl 15-30: Her 12 saatte bir 1 ampul (5 ml)\nCrCl <15: ÖNERİLMEZ\nNot: Bactrim KÜB ampul dozlaması (erişkin ve 12 yaş üstü çocuk). HD, periton diyalizi ve CRRT dozları eldeki kaynaklarda yok.",
    "sinirlamalar": "Ciddi sistemik Klebsiella enfeksiyonlarında in vitro duyarlı olsa bile klinik olarak etkisiz kalabilir. S. aureus bakteriyemisinde tek başına (monoterapi) uygun değildir. E. coli'de direnç sık, üriner sistemde yüksek direnç potansiyeli vardır. G6PD eksikliğinde hemoliz riski nedeniyle alternatif ajan düşünülmelidir. Karaciğerde belirgin parenkimal hasarı olan hastalarda KONTRENDİKEDİR; şiddetli karaciğer yetmezliğinde emilim ve biyotransformasyon değişebileceğinden dikkatli olunmalıdır (karaciğer fonksiyon bozukluğunda dozla ilişkili veri yok).",
    "yanEtki": "Hiperkalemi: trimetoprim distal tübülde potasyum tutucu diüretik gibi etki eder, yüksek doz PJP tedavisinde ve böbrek yetmezliğinde belirgindir. Hematolojik: kemik iliği süpresyonu, nötropeni, trombositopeni, anemi; G6PD eksikliğinde hemoliz. Aseptik menenjit ve psikoz (özellikle yaşlı ve immünsüprese hastada). İlaç ateşi ve cilt döküntüsü (YBÜ'de en sık nedenlerden); Stevens-Johnson sendromu ve ağır mukokutanöz reaksiyonlar. Hepatit, nefrit, hiponatremi. Etkileşimler: Varfarin ile INR belirgin artar, kanama riski. Siklosporin/Takrolimus ile yüksek dozda sinerjik nefrotoksisite. PJP'de lökovorin eklenmesi önerilmez (kemik iliği baskılanmasını önlemez, tedavi başarısızlığı riskini artırabilir).",
    "nefroSeviye": "Düşük-Orta",
    "nefroNot": "Trimetoprim kreatinin tübüler sekresyonunu bloke eder: GFR gerçekte düşmeden serum kreatinin yalancı yükselebilir. Nefrit yapabilir; yüksek dozda kalsinörin inhibitörleriyle sinerjik nefrotoksisite.",
    "eliminasyon": "",
    "sinerji": [
      {
        "kombinasyon": "TMP-SMX + Kolistin",
        "not": "CRAB izolatlarında in vitro sinerji ve bakterisidal aktivite."
      },
      {
        "kombinasyon": "TMP-SMX + Prednizon / Metilprednizolon",
        "not": "Orta-ağır PJP'de (oda havasında PaO2 <70 mmHg) mortalite ve solunum yetmezliğini azaltmak için."
      }
    ],
    "markalar": [
      "Bactrim",
      "Trimoks"
    ],
    "kapsama": [
      "Gr+",
      "Gr-",
      "Aerob"
    ]
  },
  {
    "slug": "flukonazol",
    "kategori": "ANTİFUNGALLER",
    "kategoriKisa": "Antifungaller",
    "kategoriRenk": "rose",
    "grup": "Triazol Antifungal",
    "etken": "Flukonazol",
    "pazar": "Triflucan, Zolax",
    "ozellikler": "Candida albicans, Candida tropicalis ve Cryptococcus neoformans.",
    "endikasyon": "Kandida sepsisi (duyarlı suşlarda), invaziv kandidiyaz profilaksisi.",
    "standartDoz": "Düşük Doz: 400 mg ilk gün yükleme, ardından 200 mg q24h IV/PO (Standart özofageal/idrar yolu)\nYüksek Doz: 800 mg ilk gün yükleme, ardından 400-800 mg q24h IV/PO (Kandidemi, invaziv kandidiyazis, Kriptokok menenjiti)",
    "renalDoz": "CrCl >50: Doz ayarı gerekmez.\nCrCl <=50: Yükleme sonrası idame dozları %50 azaltılarak uygulanır (100-200 mg q24h).\nHD/CRRT: Her diyaliz sonrası standart idame dozu uygulanır.",
    "sinirlamalar": "Candida krusei (doğal dirençli), Candida glabrata (genelde doz bağımlı dirençli) ve Aspergillus türlerine KESİNLİKLE etkisizdir.",
    "yanEtki": "Karaciğer enzimlerinde (ALT/AST) yükseklik, QTc uzaması, döküntü.",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Renal (%80 idrarla değişmeden atılır)",
    "markalar": [
      "Candidin",
      "Candiflu",
      "Candimax",
      "Candisept",
      "Canzolix",
      "Flucan",
      "Flucofex",
      "Fluject",
      "Flukodeks",
      "Flukol",
      "Flukopol",
      "Flukosel",
      "Flumasin",
      "Fluzamed",
      "Fluzole",
      "Fungan",
      "Kandizol",
      "Triflucan",
      "Zolax"
    ]
  },
  {
    "slug": "vorikonazol",
    "kategori": "ANTİFUNGALLER",
    "kategoriKisa": "Antifungaller",
    "kategoriRenk": "rose",
    "grup": "Geniş Spektrumlu Triazol",
    "etken": "Vorikonazol",
    "pazar": "Vfend",
    "ozellikler": "Aspergillus türleri, Candida glabrata ve krusei dahil dirençli Kandidalar.",
    "endikasyon": "İnvaziv aspergilloz (altın standart), ağır fungal sepsis yönetimi.",
    "standartDoz": "IV Yükleme: 6 mg/kg q12h (ilk 24 saat), IV İdame: 4 mg/kg q12h (PO: 200 mg q12h)",
    "renalDoz": "Oral Vorikonazol için renal doz ayarı gerekmez. Ancak:\nCrCl <50 ise IV formun taşıyıcısı olan SBECD böbrekte biriktiği için IV FORM KULLANILMAMALI, hasta ORAL forma geçirilmelidir.\nKaraciğer Yetmezliği (Hafif-Orta): İdame dozu %50 azaltılır.",
    "sinirlamalar": "Zygomycetes (Mucor vb.) türlerine karşı tamamen etkisizdir.",
    "yanEtki": "Geçici görsel bozukluklar (%30, parlaklık artışı vb.), karaciğer toksisitesi, döküntü, halüsinasyonlar.",
    "nefroSeviye": "Orta",
    "nefroNot": "IV formdaki taşıyıcı madde nedeniyle renal risk",
    "eliminasyon": "Hepatik (CYP2C19, CYP2C9 ve CYP3A4 üzerinden yoğun metabolizma)",
    "markalar": [
      "Nobivor",
      "Trozasin",
      "Vfend",
      "Viprazol",
      "Voranex",
      "Vorazyr",
      "Vorent",
      "Vorifull",
      "Vorigen",
      "Voriject",
      "Vorikandin",
      "Vorisper",
      "Vorix",
      "Vorzol",
      "Vzole"
    ]
  },
  {
    "slug": "kaspofungin",
    "kategori": "ANTİFUNGALLER",
    "kategoriKisa": "Antifungaller",
    "kategoriRenk": "rose",
    "grup": "Ekinokandin",
    "etken": "Kaspofungin",
    "pazar": "Cancidas",
    "ozellikler": "Mükemmel tüm Candida türleri (glabrata/krusei dahil) ve Aspergillus.",
    "endikasyon": "YBÜ ampirik antifungal tedavisi (şoktaki hastalarda ilk tercih), invaziv kandidiyazis.",
    "standartDoz": "Düşük Doz: 70 mg Yükleme, ardından 50 mg q24h IV (Kilo <80 kg olan standart hasta)\nYüksek Doz: 70 mg Yükleme, ardından 70 mg q24h IV (Ağır fungal sepsis/şok veya hasta kilosu >80 kg ise)",
    "renalDoz": "Böbrek yetmezliğinde doz ayarlaması gerekmez (CRRT dahil).\nKaraciğer Yetmezliği (Child-Pugh B): İdame dozu 35 mg q24h'ye düşürülmelidir.",
    "sinirlamalar": "Cryptococcus neoformans ve Mucorales türlerine karşı tamamen etkisizdir.",
    "yanEtki": "Hipoalbüminemi, karaciğer enzimlerinde yükselme, infüzyon ilişkili histamin deşarjı.",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Hepatik metabolizma (böbrekten minimal atılım)",
    "markalar": [
      "Afundas",
      "Cancas",
      "Cancidas",
      "Capifung",
      "Casfucide",
      "Casfugin",
      "Caspobiem",
      "Caspopol",
      "Claxom",
      "Fungidas",
      "Funsocol"
    ]
  },
  {
    "slug": "lipozomal-amfoterisin-b",
    "kategori": "ANTİFUNGALLER",
    "kategoriKisa": "Antifungaller",
    "kategoriRenk": "rose",
    "grup": "Poliyen Antifungal",
    "etken": "Lipozomal Amfoterisin B",
    "pazar": "Ambisome",
    "ozellikler": "Neredeyse tüm patojen mantarlar (Aspergillus, Candida, Mucor, Cryptococcus).",
    "endikasyon": "Dirençli fungal sepsisler, invaziv mukormikoz (ilk tercih), şüpheli kandidiyaz.",
    "standartDoz": "Düşük Doz: 3 mg/kg q24h IV (Standart aspergilloz, kandidiyazis, febril nötropeni)\nYüksek Doz: 5-10 mg/kg q24h IV (Mukormikozis, santral sinir sistemi fungal enfeksiyonları, ağır yaygın fungal sepsisler)",
    "renalDoz": "Böbrek yetmezliğinde doz ayarlaması gerekmez.\nAncak ciddi nefrotoksisite riski nedeniyle böbrek fonksiyonları, potasyum ve magnezyum düzeyleri günlük takip edilmelidir.\nCRRT: Doz ayarı gerekmez.",
    "sinirlamalar": "Neredeyse hiçbir dirençli mantarda etkisiz değildir, ancak ciddi sistemik toksisite sınırlandırıcıdır.",
    "yanEtki": "Ağır nefrotoksisite (tübüler asidoz, K/Mg kaybı), infüzyon ilişkili reaksiyonlar (titreme, ateş, rigor).",
    "nefroSeviye": "Yüksek",
    "nefroNot": "Konvansiyonel forma göre daha düşük ama ICU'da hala yüksektir",
    "eliminasyon": "Hepatik ve Renal dışı (Yarı ömrü çok uzundur, dokularda birikir)",
    "markalar": [
      "Ambisome"
    ]
  },
  {
    "slug": "mikafungin",
    "kategori": "ANTİFUNGALLER",
    "kategoriKisa": "Antifungaller",
    "kategoriRenk": "rose",
    "grup": "Ekinokandin",
    "etken": "Mikafungin",
    "pazar": "Mycamine",
    "ozellikler": "Tüm Candida türleri ve Aspergillus; Candida biyofilmlerine eradikasyon etkisi yüksektir.",
    "endikasyon": "İnvaziv kandidiyazis/kandidemi, özofageal kandidiyazis, kök hücre nakli hastalarında Candida profilaksisi.",
    "standartDoz": "Düşük Doz: 50 mg q24h IV (Profilaksi)\nStandart Doz: 100 mg q24h IV (Kandidemi/invaziv kandidiyazis, yükleme gerektirmez)\nYüksek Doz: 150 mg q24h IV (Özofageal kandidiyazis, Candida endokarditi)",
    "renalDoz": "Böbrek yetmezliğinde, hemodiyalizde veya CRRT'de doz ayarlaması gerekmez.",
    "sinirlamalar": "Cryptococcus, Mucorales, Fusarium, Trichosporon'a etkisizdir; idrara ve BOS'a penetrasyonu yetersizdir (üriner sistem/SSS enfeksiyonlarında kullanılmaz).",
    "yanEtki": "Transaminaz yükseklikleri, hiperbilirubinemi; zayıf CYP3A4 inhibisyonu (takrolimus/sirolimus düzeylerini hafif artırabilir).",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Hepatik (feçes ve safra yoluyla); hafif-orta karaciğer yetmezliğinde doz ayarı gerekmez",
    "markalar": [
      "Mifundex",
      "Mikafungus",
      "Mixagin",
      "Msfungin",
      "Myacit",
      "Myafung",
      "Mycamine"
    ]
  },
  {
    "slug": "anidulafungin",
    "kategori": "ANTİFUNGALLER",
    "kategoriKisa": "Antifungaller",
    "kategoriRenk": "rose",
    "grup": "Ekinokandin",
    "etken": "Anidulafungin",
    "pazar": "Ecalta",
    "ozellikler": "Candida türleri ve Aspergillus; organ yetmezliklerinde en güvenli ekinokandindir.",
    "endikasyon": "İnvaziv kandidiyazis/kandidemi; özellikle karaciğer veya böbrek yetmezliği olan ağır YBÜ hastalarında ilk tercih.",
    "standartDoz": "Standart Doz: 1. gün 200 mg IV yükleme, ardından 100 mg q24h IV idame\nYüksek Doz: 200 mg q24h IV (Candida endokarditi)",
    "renalDoz": "Renal yetmezlik, karaciğer yetmezliği (Child-Pugh A/B/C), hemodiyaliz veya CRRT'de doz ayarı veya ek doz GEREKMEZ (plazmada enzimatik olmayan Hofmann degradasyonu ile elimine edilir).",
    "sinirlamalar": "Cryptococcus, Mucorales, Fusarium, Trichosporon'a, fungal menenjit ve fungal üriner sistem enfeksiyonlarına etkisizdir.",
    "yanEtki": "İnfüzyona bağlı hipotansiyon ve flushing (yavaş infüzyon gerekir); CYP sistemini etkilemediği için ilaç etkileşimi en az olan ekinokandindir.",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Karaciğer/böbrekte metabolize edilmez; plazmada spontan kimyasal yıkımla (Hofmann benzeri) inaktif hale gelir",
    "markalar": [
      "Ecalta"
    ]
  },
  {
    "slug": "isavukonazol",
    "kategori": "ANTİFUNGALLER",
    "kategoriKisa": "Antifungaller",
    "kategoriRenk": "rose",
    "grup": "Yeni Kuşak Triazol",
    "etken": "İsavukonazol",
    "pazar": "Cresemba",
    "ozellikler": "Geniş spektrum: Aspergillus spp., Mucorales ve Candida spp.; vorikonazole eşdeğer etkinlik, daha üstün güvenlik profili.",
    "endikasyon": "İnvaziv aspergilloz; invaziv mukormikoz (Lipozomal AmB tolere edilemediğinde); etkeni netleşmemiş küf enfeksiyonu şüphesinde ampirik köprü tedavisi.",
    "standartDoz": "Yükleme: İlk 48 saat 200 mg IV/PO q8h (toplam 6 doz)\nİdame: 3. günden itibaren 200 mg IV/PO q24h",
    "renalDoz": "Siklodekstrin içermez; renal yetmezlikte veya diyalizde (HD/CRRT) doz ayarı GEREKMEZ. Rutin TDM gerektirmez.",
    "sinirlamalar": "Bazı Candida glabrata ve dirençli suşlarda MİK değerleri yüksek olabilir.",
    "yanEtki": "Diğer azollerin aksine QTc aralığını UZATMAZ, KISALTIR (kalıtsal kısa QT sendromunda kontrendike); vorikonazole göre hepatotoksisite, görsel bozukluk ve halüsinasyon riski çok daha düşüktür.",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Hepatik (CYP3A4/5 ve UGT ile metabolize, feçes/safra ile atılır); yarı ömrü çok uzundur (100-130 saat)",
    "markalar": [
      "Cresemba"
    ]
  },
  {
    "slug": "posakonazol",
    "kategori": "ANTİFUNGALLER",
    "kategoriKisa": "Antifungaller",
    "kategoriRenk": "rose",
    "grup": "Geniş Spektrumlu Triazol",
    "etken": "Posakonazol",
    "pazar": "Noxafil",
    "ozellikler": "Aspergillus spp., Mucorales ve Candida spp.",
    "endikasyon": "AML/MDS veya kök hücre nakli olan yüksek riskli nötropenik hastalarda invaziv küf (Aspergillus ve Mucorales) profilaksisi; diğer antifungallere dirençli invaziv fungal enfeksiyonlar.",
    "standartDoz": "Yükleme: 1. gün 300 mg IV/PO q12h (günde 2 kez)\nİdame: 2. günden itibaren 300 mg q24h IV/PO (gecikmeli salınımlı tablet veya IV)",
    "renalDoz": "IV formunda SBECD çözücü bulunur; ağır böbrek yetmezliğinde (CrCl <50) birikim riski nedeniyle oral tablet forma geçilmesi önerilir.",
    "sinirlamalar": "Fusarium türlerine karşı etkinliği değişken/sınırlıdır; oral süspansiyon formu YBÜ'de tercih edilmemelidir (emilimi değişken, yağlı yemek gerektirir).",
    "yanEtki": "Gastrointestinal yan etkiler, QTc uzaması, hipokalemi, transaminaz yüksekliği; CYP3A4 inhibitörüdür.",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Hepatik (UGT ile glukuronidasyon); %66 değişmeden feçesle atılır",
    "markalar": [
      "Fugafyl",
      "Noxafil",
      "Posagil",
      "Posaksin",
      "Posectio"
    ]
  },
  {
    "slug": "amfoterisin-b-deoksikolat",
    "kategori": "ANTİFUNGALLER",
    "kategoriKisa": "Antifungaller",
    "kategoriRenk": "rose",
    "grup": "Poliyen Antifungal (Konvansiyonel)",
    "etken": "Amfoterisin B Deoksikolat",
    "pazar": "Fungizone",
    "ozellikler": "Çok geniş spektrum: Candida spp., Aspergillus spp., Mucorales, Cryptococcus neoformans, Histoplasma, Blastomyces.",
    "endikasyon": "Kaynakların kısıtlı olduğu ağır invaziv mantar enfeksiyonları; Kriptokok menenjiti indüksiyonu (Flusitozin ile kombine). Yüksek toksisite nedeniyle gelişmiş merkezlerde yerini Lipozomal forma bırakmıştır.",
    "standartDoz": "Standart Doz: 0.5-1.0 mg/kg q24h IV (4-6 saatlik infüzyon)\nYüksek Doz: 1.0-1.5 mg/kg q24h IV (Aspergillus ve dirençli enfeksiyonlar)",
    "renalDoz": "Doz böbrek yetmezliğinde AZALTILMAZ (azaltılırsa tedavi başarısız olur); ancak ilacın kendisi ağır nefrotoksiktir. AKI gelişirse hasta derhal Lipozomal Amfoterisin B'ye geçirilmelidir. HD veya CRRT ile temizlenmez.",
    "sinirlamalar": "Aspergillus terreus (doğal dirençli), Candida lusitaniae (dirençli), Scedosporium spp., Trichosporon spp.",
    "yanEtki": "Ağır nefrotoksisite (renal tübüler asidoz, hipokalemi/hipomagnezemi); şiddetli infüzyon reaksiyonu \"shake and bake\" (ateş, titreme, bronkospazm, hipotansiyon); hızlı infüzyonda kardiyak arrest riski. Premedikasyon ve pre-hidratasyon (500 mL %0.9 NaCl) gerekir.",
    "nefroSeviye": "Yüksek",
    "nefroNot": "Şiddetli vazokonstriksiyon, RTA, masif K/Mg kaybı; Lipozomal forma göre çok daha nefrotoksik",
    "eliminasyon": "Dokularda geniş dağılır; karaciğer ve böbrek yoluyla aylar süren çok yavaş eliminasyon",
    "markalar": [
      "Fungizone"
    ]
  },
  {
    "slug": "flusitozin",
    "kategori": "ANTİFUNGALLER",
    "kategoriKisa": "Antifungaller",
    "kategoriRenk": "rose",
    "grup": "Pirimidin Analoğu",
    "etken": "Flusitozin (5-FC)",
    "pazar": "Ancotil",
    "ozellikler": "Cryptococcus neoformans, Candida spp. Hücre içinde 5-fluorourasile dönüşerek RNA/DNA sentezini inhibe eder.",
    "endikasyon": "Cryptococcus menenjiti indüksiyon tedavisi (Amfoterisin B ile kombine, altın standart); şiddetli Candida endokarditi veya SSS enfeksiyonları (kombinasyon halinde). ASLA TEK BAŞINA KULLANILMAZ — hızla sekonder direnç gelişir.",
    "standartDoz": "100-150 mg/kg/gün PO (günde 4 eşit doza bölünerek, q6h); daima Amfoterisin B veya Flukonazol ile kombine edilir.",
    "renalDoz": "%90 böbrekten atılır, böbrek yetmezliğinde şiddetli toksisite yapar:\nCrCl 20-40: q12h\nCrCl 10-20: q24h\nCrCl <10/HD: q48h veya diyaliz sonrası",
    "sinirlamalar": "Monoterapide hızla direnç gelişir; tek başına KULLANILMAZ.",
    "yanEtki": "Şiddetli ve ölümcül kemik iliği baskılanması (nötropeni, anemi, trombositopeni, aplastik anemi); ciddi enterokolit, diyare, hepatotoksisite. TDM zorunlu: serum zirve düzeyi 25-50 µg/mL tutulmalı (>100 µg/mL ölümcül toksiktir).",
    "nefroSeviye": "Düşük",
    "nefroNot": "Nefrotoksik değildir ancak böbrek yetmezliğinde ilaç birikimi toksisiteyi artırır",
    "eliminasyon": "Renal (%90'dan fazlası değişmeden idrarla atılır)",
    "markalar": [
      "Ancotil"
    ]
  },
  {
    "slug": "asiklovir",
    "kategori": "ANTİVİRALLER",
    "kategoriKisa": "Antiviraller",
    "kategoriRenk": "teal",
    "grup": "Anti-HSV/VZV (Nükleozid Analoğu)",
    "etken": "Asiklovir",
    "pazar": "Zovirax, Asivir",
    "ozellikler": "HSV-1, HSV-2, Varicella-Zoster Virus (VZV). Viral timidin kinaz ile fosforile olup viral DNA polimerazı inhibe eder.",
    "endikasyon": "HSV Ensefaliti/Menenjiti (altın standart, acil IV tedavi), ağır/dissemine VZV enfeksiyonları (pnömoni, ensefalit, immünsüprese hastada zoster), immünkompromize hastada mukokutanöz HSV veya HSV trakeobronşiti.",
    "standartDoz": "Düşük Doz: 5 mg/kg IV q8h (Hafif-orta cilt/mukozal HSV)\nYüksek Doz: 10-15 mg/kg IV q8h (HSV Ensefaliti/SSS: 10 mg/kg q8h 14-21 gün; VZV pnömonisi/dissemine zoster: 10-15 mg/kg q8h 7-10 gün)",
    "renalDoz": "CrCl >50: 10 mg/kg q8h.\nCrCl 25-50: 10 mg/kg q12h.\nCrCl 10-25: 10 mg/kg q24h.\nCrCl <10/HD: 5 mg/kg q24h (HD sonrası verilir, diyalizde %50 temizlenir).\nCRRT: 5-7.5 mg/kg q12h veya q24h.",
    "sinirlamalar": "CMV'ye karşı klinik etkinliği yetersizdir (gansiklovir tercih edilir); EBV, HHV-6 ve tüm RNA virüslerine (İnfluenza, COVID-19) etkisizdir. Timidin kinaz mutasyonlu dirençli HSV/VZV suşlarında etkisizdir (bu durumda Foskarnet kullanılır).",
    "yanEtki": "Kristal nefropatisi/akut renal hasar (hızlı infüzyonda tübüllerde çökme; yavaş infüzyon + bol IV salin ile önlenir), nörotoksisite (konfüzyon, halüsinasyon, tremor, ajitasyon, nöbet — özellikle doz ayarı yapılmayan renal yetmezlikte).",
    "nefroSeviye": "Orta",
    "nefroNot": "Kristal nefropatisi riski; yavaş infüzyon ve hidratasyon şart",
    "eliminasyon": "Renal (%80-90 değişmeden böbreklerden); BOS'a geçişi iyidir (plazmanın %50'si)",
    "markalar": [
      "Aklovir",
      "Asimplex",
      "Asirax",
      "Asivir",
      "Asiviral",
      "Hernovir",
      "Herpevis",
      "Klovireks",
      "Zovalox",
      "Zovirax"
    ]
  },
  {
    "slug": "valasiklovir",
    "kategori": "ANTİVİRALLER",
    "kategoriKisa": "Antiviraller",
    "kategoriRenk": "teal",
    "grup": "Anti-HSV/VZV (Prodrug)",
    "etken": "Valasiklovir",
    "pazar": "Valtrex, Valzer",
    "ozellikler": "Asiklovirin L-valil ester prodrug formu; oral biyoyararlanımı (%55) asiklovire göre 3-5 kat daha yüksek.",
    "endikasyon": "Hafif-orta cilt/mukozal HSV ve VZV enfeksiyonları; stabil hastada oral idame/step-down tedavisi.",
    "standartDoz": "Standart Doz: 1 g PO q8h (Cilt/mukozal HSV, hafif-orta VZV)",
    "renalDoz": "Asiklovir ile aynı mantıkla renal fonksiyona göre doz aralığı uzatılır; ağır renal yetmezlikte oral asiklovire benzer doz ayarı gerekir.",
    "sinirlamalar": "CMV, EBV, HHV-6 ve RNA virüslerine etkisizdir. Ağır/SSS enfeksiyonlarında IV asiklovir tercih edilir (oral biyoyararlanım yetersiz kalabilir).",
    "yanEtki": "Yüksek dozda (özellikle renal yetmezlikte) trombotik mikroanjiyopati (nadir, immünsüprese hastada), bulantı, baş ağrısı, nörotoksisite (asiklovire benzer).",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Hızla asiklovire dönüştürülür; renal yolla atılır",
    "markalar": [
      "Valtrex",
      "Valzer",
      "Vaxvire",
      "Viromed"
    ]
  },
  {
    "slug": "gansiklovir",
    "kategori": "ANTİVİRALLER",
    "kategoriKisa": "Antiviraller",
    "kategoriRenk": "teal",
    "grup": "Anti-CMV",
    "etken": "Gansiklovir",
    "pazar": "Cymevene",
    "ozellikler": "CMV, HSV-1/2, VZV, HHV-6. CMV'nin UL97 kinazı ile monofosfata dönüşüp viral DNA polimerazı güçlü şekilde inhibe eder.",
    "endikasyon": "Kritik immünsüprese/organ nakilli hastada doku invaziv CMV enfeksiyonu (CMV pnömonisi, koliti/enteriti, retiniti/ensefaliti). Not: immünkompetan YBÜ hastasında sepsiste rastlantısal CMV reaktivasyonunda rutin ampirik kullanım mortaliteyi düşürmez.",
    "standartDoz": "İndüksiyon: 5 mg/kg IV q12h (14-21 gün, 1 saatlik infüzyon)\nİdame: 5 mg/kg/gün IV tek doz",
    "renalDoz": "CrCl >50: 5 mg/kg q12h.\nCrCl 25-50: 2.5 mg/kg q12h.\nCrCl 10-25: 1.25 mg/kg q12h veya 2.5 mg/kg q24h.\nCrCl <10/HD: 1.25 mg/kg, haftada 3 gün (diyaliz sonrası).\nCRRT: 2.5 mg/kg q24h veya 1.25 mg/kg q12h.",
    "sinirlamalar": "UL97/UL54 gen mutasyonlu dirençli CMV suşlarında etkisizdir. RNA virüslerine (İnfluenza, COVID-19) hiçbir etkisi yoktur.",
    "yanEtki": "Ağır kemik iliği baskılanması (doza bağımlı, geri dönüşlü nötropeni %20-40, trombositopeni, anemi — hemogram takibi zorunlu), SSS toksisitesi (baş ağrısı, konfüzyon, tremor, ajitasyon, nöbet).",
    "nefroSeviye": "Orta",
    "nefroNot": "",
    "eliminasyon": "Renal (%90'dan fazlası değişmeden)",
    "markalar": [
      "Cymevene",
      "Gansilor",
      "Lotavir",
      "Msglovir",
      "Sikloford",
      "Tamovir"
    ]
  },
  {
    "slug": "valgansiklovir",
    "kategori": "ANTİVİRALLER",
    "kategoriKisa": "Antiviraller",
    "kategoriRenk": "teal",
    "grup": "Anti-CMV (Prodrug)",
    "etken": "Valgansiklovir",
    "pazar": "Valcyte",
    "ozellikler": "Gansiklovirin oral prodrug formu; stabil, emilimi açık hastada IV gansiklovire eşdeğer kan düzeyi sağlar.",
    "endikasyon": "CMV idame/step-down tedavisi; stabil hastada oral indüksiyon.",
    "standartDoz": "Oral İndüksiyon: 900 mg PO q12h\nİdame: 900 mg PO q24h",
    "renalDoz": "CrCl'ye göre doz azaltılır: tipik idame 450 mg q24h veya 450 mg haftada 2 kez; ağır renal yetmezlikte gansiklovir ile aynı prensip uygulanır.",
    "sinirlamalar": "Gansiklovire dirençli CMV suşlarında etkisizdir; RNA virüslerine etkisizdir.",
    "yanEtki": "Gansiklovir ile benzer ağır kemik iliği baskılanması (nötropeni, trombositopeni, anemi); hemogram takibi gerekir.",
    "nefroSeviye": "Orta",
    "nefroNot": "",
    "eliminasyon": "Hızla gansiklovire dönüştürülür; renal yolla atılır",
    "markalar": [
      "Avalcept",
      "Citovir",
      "Valcyte",
      "Valganir"
    ]
  },
  {
    "slug": "foskarnet",
    "kategori": "ANTİVİRALLER",
    "kategoriKisa": "Antiviraller",
    "kategoriRenk": "teal",
    "grup": "Anti-CMV/HSV (Dirençli Suşlar)",
    "etken": "Foskarnet",
    "pazar": "Foscavir",
    "ozellikler": "Gansiklovire dirençli CMV, Asiklovire dirençli HSV ve VZV. Organik pirofosfat analoğu; viral DNA polimerazı viral kinaz aktivasyonuna gerek kalmadan doğrudan bloke eder.",
    "endikasyon": "Gansiklovire dirençli CMV enfeksiyonları veya ağır kemik iliği baskılanması nedeniyle gansiklovir tolere edilemeyen hastalar; Asiklovire dirençli HSV/VZV enfeksiyonları.",
    "standartDoz": "CMV İndüksiyon: 60 mg/kg q8h veya 90 mg/kg q12h IV (2-3 hafta)\nCMV İdame: 90-120 mg/kg/gün IV tek doz\nDirençli HSV/VZV: 40 mg/kg q8h veya q12h IV (2-3 hafta)",
    "renalDoz": "Aşırı nefrotoksik; CrCl'ye göre anlık ve çok sıkı doz titrasyonu şarttır. CrCl <50 mL/dk'da doz %30-60 azaltılır; CrCl <20 mL/dk'da kaçınılmalıdır.",
    "sinirlamalar": "BOS penetrasyonu düşüktür; tek başına SSS tutulumunda etkinliği kısıtlıdır.",
    "yanEtki": "Şiddetli nefrotoksisite (%30-50'sinde akut tübüler nekroz), derin kalsiyum/elektrolit bozuklukları (ağır hipokalsemi, hipomagnezemi, hipokalemi, hipo/hiperfosfatemi → tetani, dirençli aritmiler, nöbet), ağır penil/vajinal ülserasyonlar. Masif IV salin yüklemesi ve yakın elektrolit takibi gerekir.",
    "nefroSeviye": "Yüksek",
    "nefroNot": "Ağır nefrotoksisite + elektrolit krizleri; çok sıkı titrasyon ve izlem şart",
    "eliminasyon": "Renal (%80-90 değişmeden); kemik dokusunda depolanıp yavaşça salınabilir",
    "markalar": [
      "Foscavir"
    ]
  },
  {
    "slug": "sidofovir",
    "kategori": "ANTİVİRALLER",
    "kategoriKisa": "Antiviraller",
    "kategoriRenk": "teal",
    "grup": "Geniş Spektrum DNA Virüs",
    "etken": "Sidofovir",
    "pazar": "Vistide",
    "ozellikler": "CMV, HSV, VZV, Adenovirüs, BK Virüs, JC Virüs, Poxvirüs. Viral kinaza ihtiyaç duymadan direkt aktif difosfat formuna dönüşüp DNA polimerazı inhibe eder.",
    "endikasyon": "Dirençli CMV enfeksiyonları; ağır immünsüprese/kök hücre nakilli hastada dissemine Adenovirüs pnömonisi/hepatiti; ağır BK Virüs nefropatisi/hemorajik sistit.",
    "standartDoz": "5 mg/kg IV haftada 1 kez (2 hafta), ardından 2 haftada bir 5 mg/kg IV",
    "renalDoz": "Serum kreatinin >1.5 mg/dL veya CrCl <55 mL/dk'da KONTRENDİKEDİR. Her uygulamada ZORUNLU protokol: infüzyondan 3 saat önce 2 g oral Probenesid + infüzyondan 2 ve 8 saat sonra 1 g; infüzyon öncesi 1 litre IV %0.9 NaCl.",
    "sinirlamalar": "Renal fonksiyon kısıtlaması nedeniyle ağır böbrek yetmezliğinde kullanılamaz.",
    "yanEtki": "Ağır doza bağımlı nefrotoksisite (proksimal tübüler hasar/Fanconi sendromu), nötropeni (%20), irit/üveit, oküler hipotoni.",
    "nefroSeviye": "Yüksek",
    "nefroNot": "Probenesid + IV hidratasyon protokolü ZORUNLU; protokolsüz uygulanmaz",
    "eliminasyon": "Renal (değişmeden, aktif tübüler sekresyonla)",
    "markalar": [
      "Vistide"
    ]
  },
  {
    "slug": "oseltamivir",
    "kategori": "ANTİVİRALLER",
    "kategoriKisa": "Antiviraller",
    "kategoriRenk": "teal",
    "grup": "Nöraminidaz İnhibitörü (İnfluenza)",
    "etken": "Oseltamivir",
    "pazar": "Tamiflu",
    "ozellikler": "İnfluenza A (H1N1, H3N2, Avian H5N1 dahil) ve İnfluenza B. Nöraminidaz enzimini inhibe ederek viral salınım/yayılımı engeller.",
    "endikasyon": "YBÜ'ye yatırılan ağır/şüpheli/kanıtlanmış tüm İnfluenza pnömonisi ve ARDS hastaları. Kritik ilke: semptom başlangıcından 48 saatten fazla süre geçmiş olsa dahi derhal başlanmalıdır.",
    "standartDoz": "Standart Doz: 75 mg PO/NG q12h (5-10 gün)\nAğır ARDS/İmmünsüprese: Tedavi süresi 10-14 güne uzatılabilir",
    "renalDoz": "CrCl >60: 75 mg q12h.\nCrCl 30-60: 30 mg q12h.\nCrCl 10-30: 30 mg q24h.\nHD: Her diyaliz sonrası 30 mg.\nCRRT: 30 mg q12h veya 75 mg q24h.",
    "sinirlamalar": "İnfluenza dışı solunum virüslerine (RSV, Adenovirüs, Parainfluenza, Coronavirüsler) etkisizdir. H275Y mutasyonlu dirençli suşlarda etkisizdir.",
    "yanEtki": "Bulantı, kusma (NG tüpten verilirken gastrik irritasyon; besinle birlikte vermek toleransı artırır).",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Karaciğerde aktif metabolit oseltamivir karboksilata dönüşür; %90 böbrekler yoluyla atılır",
    "markalar": [
      "Cyovel",
      "Enfluvir",
      "Enzaflu",
      "Etamivir",
      "Fluzavir",
      "Novavir",
      "Oseflu",
      "Oselmir",
      "Ovireflu",
      "Reliflu",
      "Seltavir",
      "Tamiflu"
    ]
  },
  {
    "slug": "peramivir",
    "kategori": "ANTİVİRALLER",
    "kategoriKisa": "Antiviraller",
    "kategoriRenk": "teal",
    "grup": "Nöraminidaz İnhibitörü (IV)",
    "etken": "Peramivir",
    "pazar": "Rapivab",
    "ozellikler": "İnfluenza A ve B. IV yoldan uygulanan nöraminidaz inhibitörü.",
    "endikasyon": "Enteral yol kullanılamayan (ağır GİS kanaması, pasaj bozukluğu, paralitik ileus) veya oral/NG Oseltamivire yanıt vermeyen ağır YBÜ İnfluenza hastaları.",
    "standartDoz": "Standart Doz: 600 mg IV tek doz (30 dakikalık infüzyon)\nYüksek/Uzatılmış: Klinik yanıt alana kadar 5 gün boyunca günde 600 mg IV",
    "renalDoz": "CrCl 30-50: 200 mg IV tek doz/günlük.\nCrCl 10-29: 100 mg IV tek doz/günlük.\nHD: Diyaliz sonrası 100 mg IV.",
    "sinirlamalar": "İnfluenza dışı solunum virüslerine etkisizdir; nöraminidaz direnç mutasyonlarında etkisiz olabilir.",
    "yanEtki": "İshal, nöropati, transaminaz yüksekliği, nötropeni.",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Renal (değişmeden)",
    "markalar": [
      "Rapivab"
    ]
  },
  {
    "slug": "remdesivir",
    "kategori": "ANTİVİRALLER",
    "kategoriKisa": "Antiviraller",
    "kategoriRenk": "teal",
    "grup": "RNA Polimeraz İnhibitörü (SARS-CoV-2)",
    "etken": "Remdesivir",
    "pazar": "Veklury",
    "ozellikler": "SARS-CoV-2 (COVID-19), MERS-CoV, Filovirüsler (Ebola). Adenozin nükleotid analoğu; viral RNA'ya bağımlı RNA polimerazı (RdRp) inhibe eder.",
    "endikasyon": "Erken dönem (semptomların ilk 7-10 günü, akut viral replikasyon fazı) ve oksijen desteği/HFNO/NIV veya mekanik ventilasyon ihtiyacı olan COVID-19 pnömonili YBÜ hastaları.",
    "standartDoz": "1. Gün: 200 mg IV yükleme\n2.-5. Günler: 100 mg/gün IV idame (30-60 dakikalık infüzyon, toplam 5 gün; yetersiz yanıtta 10 güne uzatılabilir)",
    "renalDoz": "IV formda SBECD çözücü bulunur; etikette eGFR <30'da önerilmese de geniş YBÜ çalışmalarında ve diyaliz/CRRT hastalarında 5 günlük kısa kullanımda belirgin ek renal toksisite gösterilmemiştir.",
    "sinirlamalar": "Hastalığın çok geç evrelerinde (örn. 3. haftadan sonra, viral replikasyon bitmiş ama sitokin fırtınası/fibrozis hakimken) tek başına faydasızdır.",
    "yanEtki": "Transaminaz (ALT/AST) yükseklikleri, infüzyon sırasında bradikardi ve hipotansiyon.",
    "nefroSeviye": "Düşük",
    "nefroNot": "eGFR <30'da teorik SBECD birikim riski; kısa süreli kullanımda klinik fayda ön planda",
    "eliminasyon": "Hepatik metabolizma; aktif metabolit renal yolla atılır",
    "markalar": [
      "Veklury"
    ]
  },
  {
    "slug": "ribavirin",
    "kategori": "ANTİVİRALLER",
    "kategoriKisa": "Antiviraller",
    "kategoriRenk": "teal",
    "grup": "Geniş Spektrum RNA Virüs",
    "etken": "Ribavirin",
    "pazar": "Rebetol, Copegus",
    "ozellikler": "RSV, Hantavirüs, Kırım-Kongo Kanamalı Ateşi (KKKA), Lassa Ateşi, Hepatit C. Guanozin analoğu; viral RNA sentezini ve capped mRNA oluşumunu bozar.",
    "endikasyon": "Kök hücre nakilli/ağır immünsüprese YBÜ hastasında ağır RSV alt solunum yolu enfeksiyonu/ARDS (aerosolize form); KKKA ve Hantavirüs kanamalı ateşinde (sistemik IV form).",
    "standartDoz": "Aerosolize (RSV): SPAG-2 jeneratörü ile 2 g q8h veya 6 g/gün sürekli nebulizasyon (3-7 gün)\nSistemik IV (KKKA/ağır viral kanamalı ateş): 30 mg/kg IV yükleme → 16 mg/kg q6h (4 gün) → 8 mg/kg q8h (6 gün)",
    "renalDoz": "CrCl <50 mL/dk'da sistemik IV kullanım kontrendike veya doz %50 azaltılmalı (ağır eritrosit birikimi/toksisite riski).",
    "sinirlamalar": "Diğer RNA/DNA virüslerine (influenza, CMV, HSV vb.) etkisizdir.",
    "yanEtki": "Şiddetli hemolitik anemi (sistemik kullanımda doz kısıtlayıcı), ŞİDDETLİ TERATOJENİTE (gebe sağlık personelinin inhaler uygulama odasına girmesi kesinlikle yasaktır), aerosolize formda ventilatör ekspiryum filtrelerinin tıkanması (filtreler sık değiştirilmeli).",
    "nefroSeviye": "Düşük",
    "nefroNot": "",
    "eliminasyon": "Alyuvar içi depolardan böbrek ve karaciğer yoluyla çok yavaş elimine edilir",
    "markalar": [
      "Copegus",
      "Rebetol"
    ]
  }
];
