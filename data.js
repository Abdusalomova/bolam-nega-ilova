// Bolam nega? ilova ma'lumotlari: ko'nikmalar (test savollari) va mashqlar.
// Ko'nikmalar CDC "Learn the Signs. Act Early." (2022) va WHO motor rivojlanish oynalari asosida soddalashtirilgan.
// [id, soha, savol, odatda_dan_oy, odatda_gacha_oy]
window.SKILLS = [
 ['h1','h',"Qornida yotganda boshini biroz ko'taradi",0,2],
 ['h2','h',"Qornida yotganda boshini tik ushlab turadi",2,4],
 ['h3','h',"Qornida yotib, qo'llariga tayanib ko'kragini ko'taradi",3,5],
 ['h4','h',"Qornidan chalqanchasiga ag'dariladi",4,6],
 ['h5','h',"O'yinchoqni bir qo'lidan ikkinchisiga o'tkazadi",5,7],
 ['h6','h',"Chalqanchasidan qorniga ag'dariladi",5,7],
 ['h7','h',"Tayanmasdan bir oz o'tira oladi",6,9],
 ['h8','h',"Emaklaydi yoki qornida sudraladi",7,10],
 ['h9','h',"Narsani ushlab, tik turadi",8,10],
 ['h10','h',"Mayda narsani bosh va ko'rsatkich barmog'i bilan oladi",8,12],
 ['h11','h',"Mebelni ushlab, yon tomonga qadam tashlaydi",9,12],
 ['a1','a',"Yuzingizga tikilib qaraydi",0,2],
 ['a2','a',"Harakatlanayotgan o'yinchoqni ko'zi bilan kuzatadi",2,3],
 ['a3','a',"Yoqqan o'yinchoqqa qo'l cho'zadi",3,5],
 ['a4','a',"Narsalarni og'ziga solib o'rganadi",4,6],
 ['a5','a',"Tushib ketgan narsani ko'zi bilan qidiradi",6,8],
 ['a6','a',"Ro'mol ostiga yashirilgan o'yinchoqni topadi",8,10],
 ['a7','a',"Ikki narsani bir-biriga urib o'ynaydi",8,10],
 ['a8','a',"Narsani idishga solib, qayta chiqaradi",10,12],
 ['n1','n',"Ovozingizni eshitsa tinchlanadi yoki qaraydi",0,2],
 ['n2','n',"\"Agu\", \"a-a\" kabi tovushlar chiqaradi",2,3],
 ['n3','n',"Ovoz chiqarib kuladi",3,5],
 ['n4','n',"Siz gapirsangiz, tovush bilan javob qaytaradi",4,6],
 ['n5','n',"Ismini eshitsa, qarab qo'yadi",5,7],
 ['n6','n',"\"Ba-ba\", \"ma-ma\" kabi bo'g'inlarni takrorlaydi",6,9],
 ['n7','n',"\"Yo'q\" degan so'zni tushunib, bir lahza to'xtaydi",8,10],
 ['n8','n',"Qo'l silkitib xayrlashadi",9,12],
 ['n9','n',"\"Ona\" yoki \"dada\"ni ma'no bilan aytadi",10,13],
 ['t1','t',"Ko'tarib olsangiz yoki gapirsangiz tinchlanadi",0,2],
 ['t2','t',"Sizni ko'rganda o'zi jilmayadi",2,3],
 ['t3','t',"Odamlarga qarab kuladi, e'tiboringizni tortadi",3,5],
 ['t4','t',"Tanish odamlarni taniydi, ularga talpinadi",4,6],
 ['t5','t',"Ko'zgudagi aksiga qiziqadi, kuladi",5,7],
 ['t6','t',"Notanish odamdan uyaladi yoki qo'rqadi",7,10],
 ['t7','t',"\"Ku-ku\" o'yinini yoqtiradi",8,10],
 ['t8','t',"Siz ketsangiz xavotirlanadi, sizga talpinadi",9,12]
];

// Mashqlar: [id, soha, dan_oy, gacha_oy, nomi, daqiqa, nega, qadamlar[], kerak, ko'nikma_idlar[]]
window.ACTS = [
 ['ko-krak','h',0,3,"Ko'krakda yotish",3,"Qornida yotishni yoqtirmaydigan chaqaloq uchun eng yumshoq boshlanish: bo'yin va yelka mushaklari kuchayadi.",["Divanga orqangizni suyab, yarim yotib oling.","Bolani ko'kragingizga qorni bilan yotqizing, qo'lingizni orqasiga qo'ying.","U bilan gaplashing: boshini ko'tarib sizga qarashga harakat qiladi.","Bir-ikki daqiqadan boshlang, kuniga bir necha marta."],"Hech narsa kerak emas",['h1','h2']],
 ['valik','h',2,5,"Sochiq valigi ustida",3,"Ko'krak ostidagi valik boshni ko'tarishni osonlashtiradi, bola qornida uzoqroq o'ynaydi.",["Kichik sochiqni o'rab valik qiling.","Bolani gilamga qornida yotqizib, valikni ko'kragi ostiga qo'ying.","Oldiga rangli o'yinchoq qo'ying.","Yoningizdan ketmang, charchasa chalqanchasiga oling."],"Sochiq, o'yinchoq",['h2','h3']],
 ['yon','h',3,6,"Yon tomonga o'yinchoq",3,"O'yinchoqqa qo'l cho'zib, bola yonga burilishni o'rganadi. Bu ag'darilishning birinchi qadami.",["Bolani gilamga chalqancha yotqizing.","O'yinchoqni bir yoniga, qo'li zo'rg'a yetadigan joyga qo'ying.","Sekin silkiting, bola qarab, qo'lini cho'zsin.","Kerak bo'lsa tizzasini bukib, sonidan yengil itaring. Ikkala tomonda takrorlang."],"Rangli o'yinchoq yoki shaqildoq",['h4','h6','a3']],
 ['yostiq','h',5,8,"Yostiqlar orasida o'tirish",4,"Bola o'tirishda muvozanatni ushlashni o'rganadi, qo'llari o'yin uchun bo'shaydi.",["Gilamga o'tqazib, orqasi va yonlariga yostiq qo'ying.","Oldiga ikkita o'yinchoq qo'ying.","U o'ynayotganda yoningizda bo'ling.","Yiqilsa yumshoq tushsin, darrov tuzating."],"2-3 ta yostiq, o'yinchoqlar",['h7','h5']],
 ['emakla','h',7,11,"O'yinchoq ortidan emaklash",4,"Yetib bo'lmaydigan o'yinchoq bolani oldinga siljishga undaydi.",["Bolani qornida yotqizing.","Sevimli o'yinchoqni 30-40 sm oldiga qo'ying.","\"Ol-chi!\" deb rag'batlantiring.","Yetib olsa, maqtab, o'yinchoqni bering."],"Sevimli o'yinchoq",['h8']],
 ['divan','h',9,12,"Divan bo'ylab qadam",4,"Mebelni ushlab yurish birinchi mustaqil qadamlarga tayyorlaydi.",["Bolani divanni ushlatib turg'izing.","Divan ustiga, uning yoniga bir oz uzoqroq o'yinchoq qo'ying.","U yonlama qadam tashlab o'yinchoqqa yetsin.","O'tkir burchaklarni oldindan to'sib qo'ying."],"Divan, o'yinchoq",['h9','h11']],
 ['qora-oq','a',0,3,"Qora-oq rasmlar",2,"Yangi tug'ilgan chaqaloq kuchli qarama-qarshi ranglarni eng yaxshi ko'radi.",["Qog'ozga qora rangda yo'l-yo'l, doira, katak chizing.","Bolaning yuzidan 20-30 sm uzoqlikda ushlang.","Sekin chapga, o'ngga suring.","Ko'zini olsa, dam bering."],"Oq qog'oz, qora flomaster",['a1','a2']],
 ['shaq','a',2,4,"Shaqildoqni kuzatish",2,"Ko'z bilan kuzatish va tovush qayerdan kelayotganini topishni o'rgatadi.",["Shaqildoqni ko'zi oldida 30 sm masofada ushlang.","Sekin chapga, keyin o'ngga olib boring.","Bir yonda ko'rsatmasdan silkiting: boshini bursinmi?"],"Shaqildoq",['a2','n1']],
 ['halqa','a',3,6,"Halqani ushlash",3,"Ko'rgan narsasini qo'li bilan olish: ko'z va qo'l birga ishlashni o'rganadi.",["Bolani yarim o'tirgan holatda ushlang.","Yengil halqa yoki tishlagichni ko'krak ro'parasida tuting.","U qo'l cho'zib ushlashini kuting.","Ushlab olsa, og'ziga solishiga ruxsat bering, toza bo'lsin."],"Halqa yoki tishlagich",['a3','a4','h5']],
 ['qayerda','a',6,9,"Qayerga ketdi?",3,"Narsa ko'rinmay qolsa ham borligini tushunish: muhim aqliy qadam.",["O'yinchoqni ko'rsating.","Ko'z oldida ro'mol bilan yarim yoping.","\"Qayerda?\" deb so'rang, topsa quvoning.","Keyin to'liq yopib ko'ring."],"Ro'mol, o'yinchoq",['a5','a6']],
 ['taq','a',7,11,"Taq-taq",2,"Ikki narsani urish: sabab va natijani o'rganadi, ritmni sezadi.",["Ikkita yog'och yoki plastik qoshiq bering.","O'zingiz bir-biriga urib ko'rsating.","U takrorlasa, birga ritm qiling.","Sekin va tez urishni almashtiring."],"Ikki qoshiq",['a7']],
 ['sol','a',9,12,"Solib, chiqar",4,"Idishga solib chiqarish qo'l harakatini va \"ichida-tashqarida\"ni o'rgatadi.",["Kosaga 3-4 ta katta kubik yoki to'p soling.","Bittasini chiqarib, qayta solib ko'rsating.","Navbat bilan o'ynang.","Yutib yuboradigan mayda narsa bermang."],"Kosa, katta kubiklar",['a8','h10']],
 ['aa','n',1,4,"\"A-a, u-u\" suhbati",2,"Tovushlarini takrorlasangiz, bola gaplashishda navbatni o'rganadi.",["Bolaga yuzma-yuz bo'ling.","U tovush chiqarsa, xuddi shunday takrorlang.","Pauza qiling, javobini kuting.","Yangi tovush qo'shing: \"o-o\", \"ma\"."],"Hech narsa kerak emas",['n2','n4']],
 ['aytib','n',0,12,"Nima qilyapmiz? Aytib bering",3,"Ko'p so'z eshitgan bola keyinroq ko'p so'z aytadi.",["Kiyintirayotganda, cho'miltirayotganda nima qilayotganingizni ayting.","\"Endi paypog'ingni kiyamiz\" kabi oddiy gaplar.","Uning qarashi va tovushlariga javob bering."],"Hech narsa kerak emas",['n1','n4','n6']],
 ['kitob','n',3,12,"Rasmli kitob",4,"Kitob o'qish nutqni rivojlantirishning eng kuchli usullaridan biri.",["Katta rasmli qattiq kitobni oling.","Rasmni ko'rsatib, nomini ayting: \"Mana mushuk. Miyov!\"","Bola sahifani o'zi aylantirishga harakat qilsin.","Har kuni bir oz, bir xil kitobni takrorlash ham yaxshi."],"Qattiq sahifali kitob",['n3','n5','a3']],
 ['ism','n',4,7,"Ismini chaqirish",2,"Bola o'z ismini taniy boshlaydi, tovush tomonga buriladi.",["Bola o'ynayotganda yon tomondan ismini ayting.","Qarasa, jilmayib maqtang.","Har xil tomondan takrorlang."],"Hech narsa kerak emas",['n5']],
 ['baba','n',6,10,"\"Ba-ba, ma-ma\" o'yini",3,"Bo'g'inlarni takrorlash birinchi so'zlarga tayyorlaydi.",["Yuzma-yuz o'tiring.","\"Ba-ba-ba\" deb, lablaringiz harakatini ko'rsating.","U takrorlasa, quvonib javob bering.","Keyin \"ma-ma\", \"da-da\"."],"Hech narsa kerak emas",['n6','n9']],
 ['xayr','n',8,12,"Xayr-xayr",2,"Imo-ishora so'zdan oldin keladi: qo'l silkitish muloqot boshlanishi.",["Kimdir ketayotganda \"Xayr!\" deb qo'l silkiting.","Bolaning qo'lini yengil silkitib ko'rsating.","Har kuni bir xil vaziyatda takrorlang."],"Hech narsa kerak emas",['n8','n7']],
 ['yuzma','t',0,3,"Yuzma-yuz jilmayish",2,"Yuzingiz bolaning eng sevimli \"o'yinchog'i\". Bog'lanish shu yerdan boshlanadi.",["Bolani tizzangizga yotqizing, yuzlaringiz 25-30 sm.","Jilmayib, sekin gapiring.","U jilmaysa, sizam katta jilmayib javob bering."],"Hech narsa kerak emas",['t1','t2','a1']],
 ['massaj','t',0,6,"Yengil massaj",4,"Teginish bolani tinchlantiradi va ishonch hissini kuchaytiradi.",["Iliq xonada, ovqatdan bir soat keyin qiling.","Qo'lingizga bolalar moyi surting.","Oyoqlari, qo'llari va qornini soat yo'nalishida yengil siylang.","Yoqmasa to'xtating."],"Bolalar moyi",['t1','t3']],
 ['ko-zgu','t',3,7,"Ko'zgu oldida salom",3,"Bola yuzlarga qiziqadi, kulish va his-tuyg'ularni ko'rsatishni o'rganadi.",["Bolani tizzangizga o'tqazib, ko'zguga qarating.","Ko'zgudagi aksiga salom bering.","Kuling, qosh qoqing, reaksiyasini kuting."],"Sinmaydigan ko'zgu",['t5','t3']],
 ['kuku','t',6,10,"Ku-ku",2,"Yo'qolib, qaytib kelish o'yini: xavotirni kamaytiradi va kulgi beradi.",["Yuzingizni qo'lingiz yoki ro'mol bilan yoping.","\"Qayerda oyi?\" deb so'rang.","\"Ku-ku!\" deb oching va jilmaying.","Keyin bolaning yuziga ro'molni yengil qo'yib, o'zi olsin."],"Ro'mol",['t7','a6']],
 ['yuzlar','t',6,12,"Xursand, hayron yuzlar",2,"Bola sizning yuzingizdan his-tuyg'ularni o'qishni o'rganadi.",["Turli yuz ifodalarini ko'rsating: xursand, hayron, o'ychan.","Har birini nomlang: \"Oyi xursand!\"","Bola sizni takrorlasa, quvoning."],"Hech narsa kerak emas",['t3','t6']],
 ['tanish','t',8,12,"Yangi odam bilan sekin tanishish",3,"Notanishdan qo'rqish normal. Sekin tanishtirish xavfsizlik hissini beradi.",["Bolani quchog'ingizda ushlab turing.","Mehmon avval siz bilan gaplashsin, bolaga darrov qo'l cho'zmasin.","Bola o'zi qiziqsa, o'yinchoq orqali tanishsin."],"Hech narsa kerak emas",['t6','t8']]
];
window.AREAS = {h:["Harakat",'#f6d9cb','#d9704a'],a:["Aql",'#dff2ea','#3f9c7c'],n:["Nutq",'#fcebc6','#c98a12'],t:["His-tuyg'u",'#f3dbe6','#b8507a']};

// Oyma-oy video darslar: [id, oy, nom, qisqa izoh, soha, video fayl, davomiyligi]
window.LESSONS = [
  ['01oy-01',1,"1 oylik: jismoniy rivojlanish","Bo'yin, teginish, ovoz va qidirish refleksi",'h','dars-01oy-01',"1:01"],
  ['01oy-02',1,"1 oylik: aqliy rivojlanish","Naqshlar, ovozingiz va yig'i bilan muloqot",'a','dars-01oy-02',"0:56"],
  ['01oy-03',1,"1 oylik: nutq rivojlanishi","Yig'i ma'nosi, birinchi tovushlar va javob qaytarish",'n','dars-01oy-03',"1:02"],
  ['01oy-04',1,"1 oylik: his-tuyg'u rivojlanishi","Yuzlarga qiziqish, ovozingiz va birinchi tabassum",'t','dars-01oy-04',"1:03"],
  ['01oy-05',1,"Ko'zgu bilan o'yin","Tizzada, qorinda, bilakda va qo'l cho'zish: 4 ta o'yin",'a','dars-01oy-05',"1:00"],
  ['01oy-06',1,"Yuz ifodalarining kuchi","Tabassum, hayrat, kulgi va ovoz bilan o'yin",'t','dars-01oy-06',"0:56"],
 ['1oy-01',2,"Qo'llardan devor","Oyoq tirash refleksi: tana sezgisi va oyoq kuchi",'h','dars-1oy-01',"1:18"],
 ['1oy-02',2,"Qorinda itarilib siljish","Oyoq tirash refleksi bilan oldinga birinchi harakat",'h','dars-1oy-02',"1:23"],
 ['1oy-03',2,"Tizzada tik turish","Oyoqqa tayanish va qadam refleksi: oyoq sezgisi va kuchi",'h','dars-1oy-03',"1:19"],
 ['1oy-04',2,"Vannada devorga tirash","Cho'milishda oyoq bilan itarilib suzish: oyoq kuchi va tana sezgisi",'h','dars-1oy-04',"1:10"],
 ['1oy-05',2,"Oyoq tagida qattiq yuza","Bola o'zi itarib mashq qiladigan joy: oyoq kuchi va 'men qildim' hissi",'h','dars-1oy-05',"1:08"],
 ['1oy-06',2,"To'rt yuza, to'rt itarish","Kaft, kitob, koptok, sochiq: oyoq tagi sezgisini rivojlantirish",'h','dars-1oy-06',"1:00"],
  ['1oy-07',2,"Mushtchani ochamiz","Qo'l mushaklarini bo'shashtirish va ushlash refleksi",'h','dars-1oy-07',"1:04"],
  ['1oy-08',2,"Qo'lda ham, oyoqda ham","Ushlash refleksini kashf qilamiz: lenta, shaqildoq va oyoq tagi",'h','dars-1oy-08',"1:03"],
  ['1oy-09',2,"Ikki tomonga qarash","Bosh yassilanishining oldini olish: uyqu joyi, o'yinchoq, qorinda yotish",'h','dars-1oy-09',"0:57"],
];

// Haftalik reyting serveri (Supabase, faqat ochiq "anon" kalit; maxfiy kalit bu yerga QO'YILMAYDI)
window.LB_CONF = {url: 'https://yolkyihkbjfsnwrshybg.supabase.co', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlvbGt5aWhrYmpmc253cnNoeWJnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2NDg5MTIsImV4cCI6MjExMjIyNDkxMn0.flDWH66hnVvrZMsXtGEoTjJY7mkEcBRvVfllMjFASYs'};

// To'lov: bir martalik, doimiy kirish. Haqiqiy narx serverdagi PRICE sozlamasidan olinadi; bu faqat zaxira qiymat.
window.PAY_CONF = {price: 250000};
