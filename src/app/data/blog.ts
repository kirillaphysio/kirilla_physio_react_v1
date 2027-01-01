// Blog content: written posts and the patient-story archive.
//
// BLOG_POSTS are Réka's own revised articles (source: data/blog_revised/blog-1..4, raw text
// reformatted into HTML — content/wording untouched). Body/text carry inline <strong> emphasis
// rendered downstream via [innerHTML] on `.kp-rich` (see styles.scss). A post with `videos`
// renders consent-gated YouTube embeds on its page (see blog-post-page.html).
//
// ⚠️ UNREVIEWED DRAFTS — the patient stories below are realistic Hungarian drafts in Réka's voice,
// written for the redesign. They need Réka's sign-off before they ship. They follow the same rule
// as the landing page's two: real cases, non-identifying, no promised outcome. Do NOT translate or
// reword the copy. Ported verbatim from the design project's ui_kits/website/blog-data.js.

import { CaseStory } from './case';
import type { PlaylistKind } from '../ui/playlist-art/playlist-art-data';

/**
 * A YouTube playlist tile on the blog: `list` is the playlist id, `image` the real thumbnail
 * (served from `public/assets/images/`), `art` the brand SVG poster kept as a fallback.
 */
export interface BlogPlaylist {
  list: string;
  art: PlaylistKind;
  image: string;
  title: string;
  description?: string;
}

export interface BlogVideo {
  /** YouTube video id. */
  id: string;
  /** Accessible title for the embed. */
  title: string;
}

export interface BlogPost {
  id: string;
  category: string;
  date: string;
  read: string;
  title: string;
  /** Search/tab title and meta description, when they should differ from `title` / `lead`. */
  seoTitle?: string;
  seoDescription?: string;
  lead: string;
  /** HTML body (headings, paragraphs, lists, <strong>). Rendered via [innerHTML] on `.kp-rich`. */
  body: string;
  /** YouTube videos embedded under the body (consent-gated `kp-video-embed`), in order. */
  videos?: BlogVideo[];
}

/** A patient story with the blog archive's extra id/label on top of the shared CaseStory shape. */
export interface BlogStory extends CaseStory {
  id: string;
  label: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'befagyott-vall',
    category: 'Váll',
    date: '2027. január 1.',
    read: '5 perc',
    title: 'Befagyott váll – mi okozza, és mit tehetsz ellene?',
    seoDescription: 'Fáj a vállad, és egyre nehezebb felemelni a karod? Megnézzük, mi okozhatja a befagyott vállat, hogyan kezelhető, és mennyi idő alatt javulhat.',
    lead: 'Fáj a vállad, és egyre nehezebb felemelni a karod? Megnézzük, mi állhat a befagyott váll hátterében, hogyan kezelhető, és mennyi idő alatt javulhat.',
    videos: [
      { id: 'sZl3GnnbHYM', title: 'Befagyott váll szindróma – okok, kezelések + 5 otthoni önmasszázs technika' },
      { id: 'hjjZHMLHcpI', title: 'Befagyott váll torna – mobilizáló és erősítő gyakorlatok gyógytornásszal' },
    ],
    body: `
<p>A <strong>befagyott váll szindróma</strong> (orvosi nevén adhezív kapszulitisz) erős fájdalmat és mozgásbeszűkülést okozhat. A vállízületi tok gyulladásával és letapadásaival jár, de a vállat körülvevő izmok és kötőszövetek is érintettek lehetnek.</p>
<p>A gyógyulás általában lassú, ezért türelemre van szükség. Megfelelő kezeléssel és rendszeres mozgással viszont lépésről lépésre javulhat a váll állapota.</p>
<h2>Honnan ismerhető fel a befagyott váll?</h2>
<p>A fájdalom jellemzően a deltaizom környékén vagy az egész felkarban jelentkezik, kezdetben akár éjszaka is. Emellett beszűkül a mozgás, főleg a kar emelésekor és kifelé forgatásakor.</p>
<p>Fontos jel, hogy a váll <strong>segítséggel sem mozdítható ki teljesen</strong>. Ha a terapeuta végig tudja vezetni a karodat a teljes mozgástartományon, akkor inkább más állhat a panasz mögött, például a rotátorköpeny sérülése vagy a bicepszín gyulladása. Ezek a problémák a befagyott vállal együtt is előfordulhatnak.</p>
<h2>Mi okozhatja a befagyott vállat?</h2>
<p>A pontos ok sokszor nem ismert. Ma már egyre többen gondolják úgy, hogy az életmód is szerepet játszhat benne: a stressz, a kevés alvás, az étkezés és a mozgáshiány hozzájárulhat egy alacsony szintű, egész testet érintő gyulladáshoz.</p>
<p>Néhány tényező növelheti a kialakulás kockázatát:</p>
<ul>
<li><strong>Életkor és nem:</strong> 40 és 60 éves kor között gyakoribb, főleg nőknél. Ebben a menopauzával járó ösztrogéncsökkenésnek is szerepe lehet.</li>
<li><strong>Más betegségek:</strong> ilyen a cukorbetegség, a pajzsmirigy alul- vagy túlműködése, az autoimmun betegségek és az anyagcserezavarok.</li>
<li><strong>Korábbi vállprobléma:</strong> sérülés, műtét vagy hosszabb mozgáskiesés után is kialakulhat.</li>
</ul>
<h2>Milyen vizsgálatra lehet szükség?</h2>
<p>Első lépésként általában elég a személyes állapotfelmérés: a panaszok átbeszélése és a váll mozgásának vizsgálata. Képalkotó vizsgálatra nem mindig van szükség.</p>
<ul>
<li><strong>Röntgen:</strong> sérülés után segíthet kizárni például a csonttörést, az ízületi tok elváltozását viszont nem mutatja.</li>
<li><strong>Ultrahang:</strong> a rotátorköpeny sérülése vagy a nyáktömlőgyulladás látható rajta, és utalhat befagyott vállra is.</li>
<li><strong>MR:</strong> ez mutatja a legrészletesebben az ízületi tokot. Főleg akkor jöhet szóba, ha a tünetek nem egyértelműek, vagy sok hónapnyi kezelés sem hoz eredményt.</li>
</ul>
<h2>Hogyan kezelhető a befagyott váll?</h2>
<p>Egyénenként változó, kinek mi válik be, ezért általában több módszert érdemes kombinálni. A legfontosabb a <strong>mozgás és a gyógytorna</strong>, a többi kezelés ezt egészíti ki.</p>
<ul>
<li><strong>Gyógytorna:</strong> eleinte a mozgástartomány növelése és az óvatos izomaktiválás a cél, a nehezebb gyakorlatok később következnek. A heti egy alkalom általában kevés, otthon is érdemes naponta gyakorolni.</li>
<li><strong>Manuális kezelés:</strong> ilyen az FDM, a lágyrésztechnikák és az ízület óvatos kimozgatása. Nemcsak a vállat, hanem a nyakat, a hátat és a lapocka környékét is érdemes kezelni.</li>
<li><strong>Kiegészítő kezelések:</strong> szóba jöhet a köpöly, a kineziotape, az ultrahang, a TENS, a lökéshullám vagy a lágylézer. A gyógytorna kiegészítéseként segíthetnek a gyógyulási folyamatban, azonban önmagukban a legtöbb esetben nem elegendőek.</li>
<li><strong>Orvosi kezelés:</strong> az orvos gyulladáscsökkentő gyógyszert vagy injekciót javasolhat. A műtét végső esetben merül fel, ha a hosszú ideig, kitartóan végzett kezelés sem hoz javulást.</li>
</ul>
<p>A hirtelen rángatással vagy erős fájdalommal járó kezelést érdemes elkerülni, mert többet árthat, mint használhat.</p>
<h2>Mennyi idő alatt gyógyul meg?</h2>
<p>Teljesen normális, ha a gyógyulás több hónapig vagy akár egy évnél is tovább tart. Az interneten látható, egyetlen kezelés utáni látványos javulás befagyott vállnál nem reális elvárás.</p>
<p>A javulás általában fokozatos, és lehetnek benne hullámvölgyek. Az apró változások is számítanak: kevésbé fáj a vállad, jobban alszol, vagy újra meg tudsz fésülködni, be tudod kapcsolni a melltartódat.</p>
<h2>Gyakori kérdések a befagyott vállról</h2>
<h3>Tornázhatok, ha fáj a vállam?</h3>
<p>Óvatosan és fokozatosan igen. Enyhe feszülés rendben van, erős fájdalom viszont ne legyen se gyakorlás közben, se utána.</p>
<h3>A másik vállammal is foglalkozzak?</h3>
<p>Igen, érdemes. Sokaknál később a másik oldalon is megjelenik a panasz, ezért jó, ha az egészséges vállad is rendszeresen átmozgatod.</p>
<h3>Mikor forduljak szakemberhez?</h3>
<p>Ha a vállad egyre merevebb, vagy a fájdalom nem enyhül, érdemes gyógytornásszal vagy orvossal konzultálni. Sérülés után, illetve lázzal, zsibbadással vagy hirtelen gyengeséggel járó vállfájdalomnál mielőbb fordulj orvoshoz. Ha már jársz kezelésre, de 5-10 alkalom után semmilyen javulást nem érzel, érdemes lehet más megközelítést keresni.</p>
<h2>Videók: önmasszázs és gyakorlatok befagyott vállra</h2>
<p>További gyakorlatokat a YouTube-videóimban találsz. Az elsőben öt önmasszázs-technikát mutatok labdával, a másodikban könnyed mobilizáló és erősítő gyakorlatokat:</p>
<p>A videók nem helyettesítik a személyre szabott gyógytornát, ezért ha teheted, dolgozz személyesen is gyógytornásszal.</p>`,
  },
  {
    id: 'teniszkonyok-golfkonyok',
    category: 'Könyök',
    date: '2027. január 1.',
    read: '6 perc',
    title: 'Teniszkönyök és golfkönyök – mi okozza, és mit tehetsz ellene?',
    seoTitle: 'Teniszkönyök és golfkönyök – okok és kezelés',
    seoDescription: 'Fáj a könyököd vagy az alkarod? Megnézzük, miben különbözik a teniszkönyök és a golfkönyök, mi okozhatja, és mi segíthet a gyógyulásban.',
    lead: 'Fáj a könyököd vagy az alkarod gépelés, edzés vagy emelés közben? Megnézzük, miben különbözik a teniszkönyök és a golfkönyök, mi okozhatja, és mi segíthet a gyógyulásban.',
    videos: [{ id: 'i3eTOZBhjv0', title: 'Teniszkönyök, golfkönyök (okok, tesztelés, gyakorlatok)' }],
    body: `
<p>A <strong>teniszkönyök</strong> a könyök külső, a <strong>golfkönyök</strong> a belső oldalán okoz fájdalmat. Nevük ellenére nem csak sportolóknál alakulnak ki: gyakran ismétlődő munkamozdulatok vagy szokatlan terhelés áll mögöttük.</p>
<p>Én is átéltem. Még a gyógytornász tanulmányaim előtt, diákmunkán néhány napig nagyon kemény fagylaltot kellett kanalaznom, és megfájdult a könyököm. Pihentettem, rögzítőt hordtam, mégis több mint egy évig fájt. Ma már tudom, hogy a fokozatos terhelés többet segített volna.</p>
<h2>Miben különbözik a teniszkönyök és a golfkönyök?</h2>
<p>Mindkettőnél az alkar izmainak az eredési pontjánál jelentkezik a panasz, csak a könyök két ellentétes oldalán.</p>
<ul>
<li><strong>Teniszkönyök:</strong> a könyök külső oldala fáj. Innen erednek a csuklófeszítő izmok, amelyek az alkar felső részén futnak végig. Ez a gyakoribb a kettő közül.</li>
<li><strong>Golfkönyök:</strong> a könyök belső oldala fáj. Itt a csuklóhajlító izmok erednek.</li>
</ul>
<p>A fájdalom az alkarba is kisugározhat. Ezért nem elég csak a fájó pontra figyelni, az alkar izmaival és inaival is foglalkozni kell.</p>
<h2>Mi okozhatja a könyökfájdalmat?</h2>
<p>A háttérben legtöbbször <strong>túlterhelés</strong> áll: az izmok és az inak több munkát kapnak, mint amennyihez hozzászoktak. Ez kialakulhat lassan, hosszú idő alatt, de akár néhány nap vagy egyetlen megerőltető edzés után is.</p>
<ul>
<li><strong>Teniszkönyöknél</strong> gyakori kiváltó ok a tenisz, a squash és az ismétlődő kézimunka. A sok gépelés és egérhasználat is hozzájárulhat, főleg ha kevés szünetet tartasz.</li>
<li><strong>Golfkönyöknél</strong> az erős szorítással járó mozgások jellemzőek, például a falmászás, a nagy súlyok emelése vagy a nehéz fizikai munka.</li>
</ul>
<p>Sokan íngyulladásnak hívják ezeket a panaszokat, de tartós fájdalomnál inkább az ín szerkezete változik meg a túlterhelés miatt. Ezért a gyulladás csökkentése önmagában sokszor nem elég.</p>
<h2>Hogyan ellenőrizheted otthon?</h2>
<p>Két egyszerű teszt segíthet eldönteni, melyikről lehet szó. A pontos diagnózishoz szakember vizsgálata kell.</p>
<ul>
<li><strong>Nyomás:</strong> teniszkönyöknél a könyök külső, golfkönyöknél a belső csontos kiemelkedése körül érzékeny a terület.</li>
<li><strong>Ellenállás:</strong> szorítsd ökölbe a kezed, és a másik kezeddel tolj ellene. Ha a csukló hátrafeszítése közben kívül fáj, az teniszkönyökre utalhat. Ha a csukló behajlítása közben belül fáj, az golfkönyökre.</li>
</ul>
<h2>Mikor eredhet máshonnan a fájdalom?</h2>
<p>Ha nem emlékszel túlerőltetésre, vagy feljebb is vannak panaszaid, a <strong>nyak és a váll</strong> is szerepet játszhat. A karba futó idegek a nyaki gerincből lépnek ki, és ha ott vagy a váll környékén nyomás alá kerülnek, a fájdalom a könyökbe és az alkarba is lesugározhat.</p>
<p>Erre utalhat, ha a nyakad vagy a vállad mozgatása fokozza a kar fájdalmát, vagy ha zsibbadást is érzel. Ilyenkor a nyakat és a vállat is érdemes megvizsgáltatni.</p>
<h3>Egy holisztikusabb megközelítés: a viscerális terápia</h3>
<p>Létezik olyan, a hagyományos kínai orvoslásból eredő elmélet is, amely a kétoldali, túlterheléssel nem magyarázható könyökfájdalmat a májjal hozza összefüggésbe. Eszerint nem feltétlenül májbetegségről van szó, hanem például arról, hogy a szerv körüli kötőszövetek feszesebbek.</p>
<p>A <strong>viscerális manuálterápia</strong> ezeket a kötőszöveteket igyekszik óvatosan mobilizálni. Volt olyan páciensem, akinek a kétoldali könyökfájdalma a szokásos kezelésekre nem javult, a máj körüli viscerális kezelés után viszont igen. Ez csupán egy személyes tapasztalat, a módszer hatásosságát a kutatások eddig nem igazolták, ezért legfeljebb kiegészítésként érdemes gondolni rá, a kivizsgálást és a gyógytornát nem helyettesíti.</p>
<h2>Mi segíthet a gyógyulásban?</h2>
<p>A hosszú távú cél az, hogy az alkarod izmai és inai újra jól bírják a terhelést. Ehhez a legfontosabb a <strong>fokozatos erősítés</strong>, a többi kezelés ezt egészíti ki.</p>
<ul>
<li><strong>Gyógytorna:</strong> lazító és nyújtó gyakorlatokkal, majd kis súllyal végzett erősítéssel. Különösen hasznos lehet, ha a súlyt lassan engeded vissza. Nagyon fájdalmas, friss szakaszban még ne erőltesd az erősítést.</li>
<li><strong>Manuális kezelés:</strong> a gyógytorna mellett segíthet a fájdalom csökkentésében.</li>
<li><strong>Kineziotape:</strong> átmenetileg enyhítheti a tüneteket, és közben mozgathatod a karod. Önmagában általában nem elegendő.</li>
<li><strong>Rögzítő és pihentetés:</strong> a fájdalmat kiváltó terhelést érdemes átmenetileg csökkenteni, és egy könyökpánt is adhat enyhülést munka közben. A hosszú, teljes pihentetést viszont nem javaslom, mert közben gyengülnek az izmok és az inak.</li>
<li><strong>Szteroid injekció:</strong> az orvos javasolhatja, és rövid távon csökkentheti a fájdalmat. Teniszkönyöknél viszont <a href="https://research-repository.griffith.edu.au/items/8eb56ec1-9503-45fd-9b4f-543d673d816d" target="_blank" rel="noopener">a kutatások szerint</a> utána gyakrabban kiújul a panasz, ezért érdemes átbeszélni az orvossal az előnyeit és a hátrányait.</li>
</ul>
<h2>Mennyi idő alatt gyógyul meg?</h2>
<p>Egyénenként változó, de inkább hónapokban, mint napokban érdemes gondolkodni. A legtöbb embernél műtét nélkül is jelentősen javul a panasz, sokszor egy éven belül.</p>
<p>A visszatérés esélyét csökkentheti, ha a fájdalom elmúltával sem hagyod abba a gyakorlást. Ha rendszeresen gépelsz, edzel vagy nehéz fizikai munkát végzel, hetente egy-két alkalommal érdemes tovább erősíteni.</p>
<h2>Gyakori kérdések a teniszkönyökről és a golfkönyökről</h2>
<h3>Lehet egyszerre teniszkönyököm és golfkönyököm?</h3>
<p>Igen, előfordulhat. Ha csak az egyik fáj, akkor is érdemes az alkar mindkét oldalát erősíteni.</p>
<h3>Tornázhatok, ha fáj a könyököm?</h3>
<p>Óvatosan és fokozatosan igen. Enyhe, jól tűrhető kellemetlenség belefér, erős vagy gyakorlás után is fokozódó fájdalom viszont nem. Ilyenkor csökkentsd a terhelést.</p>
<h3>Mikor forduljak szakemberhez?</h3>
<p>Ha egy-két hét otthoni gyakorlás után sem érzel enyhülést, érdemes felkeresni egy gyógytornászt, aki megvizsgálja, honnan ered a panasz. Mielőbb fordulj orvoshoz, ha baleset után fáj a könyököd, nem tudod rendesen mozgatni, ha duzzadt, piros és meleg, vagy ha lázad van, illetve ha zsibbad vagy gyengül a kezed.</p>
<p>A videó nem helyettesíti a személyre szabott gyógytornát, ezért ha teheted, dolgozz személyesen is gyógytornásszal.</p>
<h2>Felhasznált kutatások és szakmai források</h2>
<ul>
<li><a href="https://www.orthopt.org/uploads/content_files/files/jospt.2022.0302.pdf" target="_blank" rel="noopener">Teniszkönyök: szakmai irányelv a vizsgálatról és a kezelésről (JOSPT, 2022)</a></li>
<li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5367546" target="_blank" rel="noopener">Teniszkönyök: okok, tünetek, kezelés (EFORT Open Reviews, 2016)</a></li>
<li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5590003" target="_blank" rel="noopener">Belső könyökfájdalom és golfkönyök (EFORT Open Reviews, 2017)</a></li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/16968862/" target="_blank" rel="noopener">A teniszkönyök és a golfkönyök gyakorisága és kockázati tényezői (American Journal of Epidemiology, 2006)</a></li>
<li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6339038/" target="_blank" rel="noopener">Munkahelyi terhelés és könyökpanaszok (összefoglaló tanulmány)</a></li>
<li><a href="https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2023.1269870/pdf" target="_blank" rel="noopener">Sérülések megelőzése falmászóknál (Frontiers in Sports and Active Living, 2023)</a></li>
<li><a href="https://www.mdpi.com/2077-0383/10/17/3968/htm" target="_blank" rel="noopener">Excentrikus erősítés teniszkönyöknél (Journal of Clinical Medicine, 2021)</a></li>
<li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1633771" target="_blank" rel="noopener">Gyógytorna, szteroid injekció vagy kivárás teniszkönyöknél (BMJ, 2006)</a></li>
<li><a href="https://research-repository.griffith.edu.au/items/8eb56ec1-9503-45fd-9b4f-543d673d816d" target="_blank" rel="noopener">Szteroid injekció és gyógytorna teniszkönyöknél (JAMA, 2013)</a></li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34874323/" target="_blank" rel="noopener">A teniszkönyök lefolyása kezelés nélkül (Clinical Orthopaedics and Related Research, 2022)</a></li>
<li><a href="https://link.springer.com/10.1186/s12906-018-2098-8" target="_blank" rel="noopener">A viszcerális terápia megbízhatósága és hatásossága (BMC Complementary and Alternative Medicine, 2018)</a></li>
</ul>`,
  },
  {
    id: 'kattogo-csipo',
    category: 'Csípő',
    date: '2027. január 1.',
    read: '4 perc',
    title: 'Kattogó csípő – mi okozza, és mit tehetsz ellene?',
    lead: 'Kattog a csípőd séta, futás vagy lábkörzés közben? Megnézzük, mi okozhatja, mikor érdemes foglalkozni vele, és milyen gyakorlatok segíthetnek.',
    videos: [{ id: 'wH1R-JrlW7o', title: 'Mitől kattog a csípőm? Mit tegyek? – Gyógytornász válaszol' }],
    body: `
<p>A <strong>kattogó csípő</strong> (angolul snapping hip) gyakori jelenség, és sokakat megijeszt. Kialakulhat fokozatosan vagy váratlanul, korábbi sérülés nélkül is, de megjelenhet húzódás vagy túlterhelés után.</p>
<p>Fontos tudni, hogy a kattogás önmagában nem feltétlenül jelent bajt. Ha nem fáj, és nem akadályoz a mozgásban, általában nem kell aggódni miatta. Ha viszont fájdalommal jár, mindenképp érdemes foglalkozni vele.</p>
<h2>Mi okozhatja a csípő kattogását?</h2>
<p>A háttérben gyakran a csípő körüli izmok egyensúlyának felborulása áll: egyes izmok túl feszesek, mások túl gyengék. Ilyenkor egy feszesebb ín nem siklik át könnyen a csontos kiemelkedésen, hanem átpattan rajta. Ezt érezzük vagy halljuk kattanásként.</p>
<p>Az, hogy hol jelentkezik a kattanás, sokat elárulhat az okáról.</p>
<ul>
<li><strong>Kattogás a csípő külső oldalán:</strong> gyakran az <strong>iliotibiális szalag</strong> (ITB) feszessége okozza, amely a comb oldalsó részén fut végig. Jellemzően séta, futás vagy előre-hátra irányuló lábmozgás közben jelentkezik, és futóknál különösen gyakori.</li>
<li><strong>Kattogás elöl, mélyen a csípőben:</strong> legtöbbször a <strong>csípőhorpasz izom</strong> (iliopsoas) állhat mögötte. Tipikusan körző, csavaró mozdulatoknál érezhető. Ülőmunka mellett gyakori, mert ez az izom ülés közben végig rövidült helyzetben van.</li>
</ul>
<p>A gyenge farizmok is hozzájárulhatnak a panaszhoz. Ha például a középső farizom nem elég erős, könnyebben túlterhelődik a comb külső oldala.</p>
<h2>Hogyan ellenőrizhető a csípőhorpasz feszessége?</h2>
<p>Egy egyszerű teszt otthon is elvégezhető. Hanyatt fekve, nyújtott lábakkal húzd az egyik térdedet a hasadhoz, és figyeld meg, mi történik a másik lábaddal.</p>
<p>Ha a nyújtott láb lent marad a talajon, a csípőhorpasz rugalmassága valószínűleg megfelelő. Ha megemelkedik, az izom feszesebb lehet a kelleténél. Érdemes mindkét oldalt megnézni: ha éppen a kattogó oldal a feszesebb, a kettő összefügghet.</p>
<h2>Mit lehet tenni a kattogó csípő ellen?</h2>
<p>A cél nem feltétlenül az, hogy a kattogás teljesen megszűnjön, hanem hogy fájdalommentesen és szabadon lehessen mozogni. Ehhez a feszes izmokat nyújtani, a gyengéket erősíteni érdemes.</p>
<ul>
<li><strong>Csípőhorpasz nyújtása:</strong> féltérdelő helyzetben, hátrabillentett medencével és egyenes törzzsel, 20-30 másodpercig megtartva.</li>
<li><strong>Comb külső oldalának hengerezése:</strong> lassú gördítés masszázshengerrel a csípőtől a térdig, fél-egy percig.</li>
<li><strong>Farizom erősítése:</strong> medenceemelés hanyatt fekve, 3×10 ismétléssel.</li>
</ul>
<p>Egyetlen alkalom nem elég. Az izmoknak idő kell, ezért a gyakorlatokat heteken, akár hónapokon át, rendszeresen érdemes végezni. Kellemes feszülés rendben van, erős fájdalom nem.</p>
<h2>Gyakori kérdések a kattogó csípőről</h2>
<h3>Veszélyes, ha kattog a csípőm?</h3>
<p>Önmagában általában nem. Ha nem fáj, és nem korlátoz a mozgásban, nem jelenti azt, hogy később baj lesz a csípőddel.</p>
<h3>Elmúlhat teljesen a kattogás?</h3>
<p>Előfordulhat, de nem ez a legfontosabb cél. Rendszeres gyakorlással jó eséllyel csökkenthető.</p>
<h3>Mikor forduljak szakemberhez?</h3>
<p>Ha a kattogás fájdalommal jár, és a gyakorlatoktól sem enyhül, érdemes személyesen gyógytornásszal vagy orvossal konzultálni. Ha a fájdalom inkább a farpofában jelentkezik, és a lábba sugárzik, más ok is állhat mögötte. Erről a <a href="/blog/piriformis-szindroma">piriformis szindrómáról szóló írásban</a> olvashatsz.</p>`,
  },
  {
    id: 'banyapup',
    category: 'Testtartás',
    date: '2026. szeptember 15.',
    read: '4 perc',
    title: 'Banyapúp – mi okozza, és mit tehetsz ellene?',
    lead: 'A nyak és hát találkozásánál kialakuló domborulat gyakran nem egyetlen okra vezethető vissza. Végigveszem, mi állhat mögötte, és mit lehet ellene tenni.',
    videos: [{ id: 'jrYJ84CvHnk', title: 'Banyapúp – mit tehetsz ellene?' }],
    body: `
<p>A „banyapúp” egy hétköznapi elnevezés arra a nyak és hát találkozásánál látható domborulatra, amely sokaknál főként esztétikai problémát jelent, előrehaladottabb esetben azonban mozgásszervi panaszokkal és fájdalommal is társulhat.</p>
<p>Fontos tudni, hogy a banyapúp nem egy pontos orvosi diagnózis, és többféle jelenséget is takarhat. A nyak alsó részén, a <strong>C7-es csigolya</strong> környékén egészséges esetben is lehet egy kisebb dudor (a C7-es csigolya hátsó tővisnyúlványa), de a látványosabb „púp” hátterében állhat a felső háti szakasz fokozott görbülete (<strong>kyphosis</strong>), illetve zsírszövet-felszaporodás is. Utóbbi hivatalos megnevezése <strong>dorsocervicalis zsírszövet-felszaporodás</strong> (dorsocervical fat pad).</p>
<h2>Mi okozhatja a banyapúpot?</h2>
<p>A kialakulásában több tényező is szerepet játszhat. A tartós előrebiccentett fejtartás és előreeső vállak, például sok ülőmunka vagy telefonhasználat mellett, fokozott terhelést jelenthet a nyak alsó és a hát felső szakaszának.</p>
<p>Ha a fej és a vállak hosszú időn keresztül előreeső helyzetben vannak, megváltozhat az izmok működése is. A mellizmok feszesebbé válhatnak, miközben a lapockák körüli és egyes hátizmok gyengébbé válhatnak. Ez hozzájárulhat a testtartás megváltozásához.</p>
<p>A nyak hátsó részén megjelenő zsírfelhalmozódásnak ugyanakkor más okai is lehetnek. Bizonyos hormonális eltérések, például a <strong>Cushing-szindróma</strong>, szintén okozhatnak dorsocervicalis zsírszövet-felszaporodást.</p>
<h2>Lehet-e tenni a banyapúp ellen?</h2>
<p>Igen, de az eredmény nagyban függ attól, mi áll a háttérben.</p>
<p>Ha elsősorban mozgásszervi és tartási tényezők játszanak szerepet, a megfelelően megválasztott <strong>gyógytorna</strong> segíthet a gerinc és a vállöv mozgásának javításában, az elgyengült izmok erősítésében és a feszesebb ízületek mobilizálásában.</p>
<p>Nincs azonban egyetlen tökéletes gyakorlat a banyapúpra. Sok hasznos gyakorlat létezik, és hogy ezek mennyit segítenek a banyapúp enyhítésében vagy akár eltüntetésében, az az adott személy állapotától és a probléma súlyosságától függ.</p>
<p>Az is sokat számíthat, hogy a mindennapokban mennyi időt töltünk egy adott testhelyzetben. Ülőmunka esetén például érdemes a monitort megfelelő magasságba állítani, és a telefon használatakor is kerülni a hosszú ideig fennálló, erősen előrebillentett fejtartást.</p>
<p>Ha a banyapúp mellett fájdalom, zsibbadás vagy más tartós panasz is jelentkezik, érdemes személyesen konzultálni orvossal/gyógytornásszal.</p>`,
  },
  {
    id: 'piriformis-szindroma',
    category: 'Csípő',
    date: '2026. szeptember 8.',
    read: '4 perc',
    title: 'Piriformis szindróma – csípő és ülőideg fájdalom',
    lead: 'A farpofában és a comb hátsó részén jelentkező, üléstől erősödő fájdalom hátterében gyakran a piriformis izom és az ülőideg kapcsolata áll. Megnézzük, mit jelent ez, és mit lehet vele kezdeni.',
    videos: [{ id: 'S3Zd1YdsED4', title: 'Piriformis szindróma, csípő és ülőideg fájdalom – mit csinálj?' }],
    body: `
<p>A piriformis szindróma egy olyan mozgásszervi probléma, amelynél a farpofa területén jelentkező fájdalomhoz akár az <strong>ülőideg</strong> irritációja is társulhat. A fájdalom emiatt nemcsak a farpofában, hanem a comb hátsó részén is érezhető lehet, és sokaknál az ülés fokozza a panaszokat.</p>
<p>A piriformis szindrómát gyakran az úgynevezett <strong>mély farizom szindróma</strong> (deep gluteal syndrome) részeként említik. Ez egy tágabb fogalom, amely több olyan állapotot is magában foglal, amikor a farpofa mélyén az ülőideg érintetté válik.</p>
<h2>Mi az a piriformis izom?</h2>
<p>A <strong>piriformis</strong> egy mélyen elhelyezkedő farizom, amely a keresztcsonttól a combcsont felső részéhez fut. Anatómiai elhelyezkedése miatt közel van az ülőideghez, ezért bizonyos esetekben szerepet játszhat az ideg irritációjában vagy kompressziójában.</p>
<p>Fontos azonban, hogy nem minden farpofába vagy lábba sugárzó fájdalom piriformis szindróma. Hasonló panaszokat okozhat például a gerincből kiinduló idegi érintettség vagy a mély farizom területének más problémája is.</p>
<h2>Milyen tünetei lehetnek?</h2>
<p>A leggyakoribb panasz a farpofában jelentkező fájdalom vagy érzékenység, amely esetenként a comb hátsó részébe is kisugározhat. Jellemző lehet, hogy a tünetek:</p>
<ul>
<li>hosszabb ülés után erősödnek</li>
<li>bizonyos csípőmozgásoknál fokozódnak</li>
<li>a farpofa mélyén jelentkeznek</li>
<li>esetenként zsibbadó, bizsergő vagy idegi jellegű érzéssel is társulnak</li>
</ul>
<h2>Hogyan lehet kezelni?</h2>
<p>A kezelés mindig attól függ, hogy mi okozza az adott panaszokat. Ha a tünetek hátterében a mély farizom területének problémája és az ülőideg érintettsége áll, a konzervatív kezelés része lehet az érintett izmok és idegek megfelelő mozgatása, valamint a provokáló tevékenységek módosítása.</p>
<p>Ha a fájdalom tartósan fennáll, erősödik, zsibbadással vagy más idegi tünetekkel jár, érdemes személyesen orvossal vagy gyógytornásszal konzultálni.</p>`,
  },
  {
    id: 'uloideg-fajdalom-isiasz',
    category: 'Ülőideg',
    date: '2026. szeptember 1.',
    read: '4 perc',
    title: 'Ülőideg fájdalom, isiász – a nyújtás nem mindig jó megoldás',
    lead: 'Isiász esetén ösztönösen nyújtanánk a feszülő combhátsót, de idegérintettség esetén ez sokszor inkább árt, mint használ. Megnézzük, miért, és mi segíthet helyette.',
    videos: [{ id: 'NBh60da2ZTY', title: 'Idegmobilizáló gyakorlatok ülőideg fájdalom ellen | Ezért ne nyújtsd!' }],
    body: `
<p>Az ülőideg fájdalom, más néven <strong>isiász</strong> vagy ülőidegzsába, sok ember életét megkeserítheti. Tipikus tünet, amikor a derékból a csípőn és a comb hátsó részén keresztül akár a lábszárig sugárzó, éles vagy égő fájdalom jelentkezik, amelyhez zsibbadás vagy bizsergés is társulhat.</p>
<h2>Mi okozhatja az ülőideg fájdalmat?</h2>
<p>Az ülőideg fájdalmának többféle oka lehet. A panasz hátterében állhat például <strong>porckorongsérv</strong>, amely irritálhatja az ideggyököt, a gerinc degeneratív elváltozása miatt kialakuló szűkület, vagy a farizmok területén (például a <strong>piriformis izom</strong> környékén) jelentkező idegirritáció.</p>
<p>A fájdalom helye nem feltétlenül mutatja meg azt, hogy pontosan hol van a probléma. Bár az irritáció gyakran a derék vagy a farpofa területén alakul ki, a fájdalom az ülőideg lefutása mentén egészen a lábszárig is sugározhat.</p>
<h2>Miért nem mindig jó ötlet nyújtani az ülőideg fájdalmat?</h2>
<p>Ha a comb hátsó részén vagy a farpofában feszülést érzünk, könnyű arra gondolni, hogy egyszerűen meg kell nyújtani az izmokat. Idegérintettség esetén azonban a hosszan tartó, intenzív nyújtás akár fokozhatja is a panaszokat.</p>
<p>Az idegrendszer egy összefüggő rendszert alkot, ezért az ideg egyik szakaszának mozgatása a tőle távolabb eső részekre is hatással lehet.</p>
<p>Ilyenkor bizonyos esetekben a nyújtás helyett az <strong>ideg mobilizálása</strong>, vagyis az ideg kíméletes mozgatása lehet megfelelőbb megközelítés.</p>
<h2>Mit lehet tenni ülőideg fájdalom esetén?</h2>
<p>A megfelelő kezelés mindig attól függ, mi okozza az idegirritációt. Ennek része lehet az <strong>idegmobilizáció</strong> is, amely bizonyos esetekben segíthet a tünetek enyhítésében.</p>
<p>A gyakorlatok végzése során fontos figyelni a tünetekre: ha egy mozdulat fokozza a fájdalmat vagy a zsibbadást, nem érdemes erőltetni.</p>
<p>Ha az ülőideg fájdalma nem javul, vagy a tünetek erősödnek, érdemes személyesen konzultálni gyógytornásszal vagy orvossal.</p>`,
  },
  {
    id: 'emesztest-segito-gyakorlatok',
    category: 'Emésztés',
    date: '2026. augusztus 25.',
    read: '4 perc',
    title: 'Emésztést segítő gyakorlatok – puffadás, hasfájás és székrekedés enyhítése',
    lead: 'A puffadás, hasfájás és székrekedés nemcsak étrendi kérdés: a törzs mozgása és a mély légzés is hatással van a hasi szervek működésére. Néhány egyszerű gyakorlattal ez otthon is támogatható.',
    videos: [{ id: 'sST1MrrEyw8', title: 'Emésztést segítő gyakorlatok – puffadás, hasfájás, székrekedés' }],
    body: `
<p>A puffadás, hasfájás és székrekedés gyakori emésztőrendszeri panaszok, amelyekre a mozgás is hatással lehet. A törzs mozgatása és a mély légzés ugyanis a hasi szervek mozgását is befolyásolhatja, és bizonyos gyakorlatok jótékonyan hathatnak az emésztésre.</p>
<h2>Hogyan segítheti a mozgás az emésztést?</h2>
<p>A hasüregben található szerveket kötőszövetes struktúrák veszik körül, és a test, különösen a törzs mozgása ezekre is hatással van.</p>
<p>A törzs mozgatása mellett a mély hasi légzés is segíthet a belső szervek mobilizálásában. Belégzéskor a <strong>rekeszizom</strong> lefelé mozdul, kilégzéskor pedig visszatér eredeti helyzetébe. Ez a mozgás a rekeszizom alatt elhelyezkedő hasi szervek helyzetére is hatással van.</p>
<h2>Milyen gyakorlatok segíthetnek puffadás és székrekedés esetén?</h2>
<p>Az emésztést segítő gyakorlatok között lehetnek olyanok, amelyek a has területének kíméletes önmasszázsával, mély légzéssel, törzsrotációval vagy a hasi terület enyhe kompressziójával támogathatják a beleket.</p>
<p>A has önmasszázsa például végezhető a vastagbél lefutását követve, míg bizonyos mozgásoknál a törzs helyzete és a mély légzés együttesen adhat ingert a hasi szerveknek.</p>
<h2>A stressz és az étkezés is szerepet játszhat</h2>
<p>A stressz is hatással lehet az emésztésre, ezért érdemes megfigyelni, hogy stresszes időszakokban rosszabbodnak-e az emésztési panaszaid. Ha azt tapasztalod, hogy a puffadás, hasfájás vagy egyéb emésztési panaszok ilyenkor erősebbek, érdemes a stressz kezelésével is foglalkozni.</p>
<p>Emellett az elfogyasztott ételek is okozhatnak panaszokat. Ha gyakran tapasztalsz puffadást, hasfájást vagy székrekedést, érdemes lehet megfigyelni, hogy milyen ételek után jelentkeznek a tünetek. Tartós vagy visszatérő panaszok esetén dietetikus segíthet a táplálkozás személyre szabásában.</p>
<p>Ha az emésztési panaszaid tartósan fennállnak, érdemes orvossal konzultálni, hogy kizárhatók legyenek az esetleges háttérben álló egészségügyi problémák.</p>`,
  },
];

// The patient-story archive — Réka's revised cases. The first two are the ones the landing page
// shows (ContentService.cases() returns BLOG_STORIES.slice(0, 2)); the rest extend the set.
// Non-identifying, no promised outcome. Block text carries <strong> emphasis and, where a case led
// to a program, an <a> link — both rendered via [innerHTML] on `.kp-rich`.
export const BLOG_STORIES: BlogStory[] = [
  {
    id: 'konyok-visceralis',
    label: 'Könyök',
    meta: 'Tinédzser zongorista · kétoldali könyökfájás · több hónapos panasz',
    title: 'Könyökfájás, ami nem a könyökből eredt',
    blocks: [
      {
        label: 'Panasz',
        text: 'Egy fiatal zongorista fiú körülbelül fél éve küzdött kétoldali könyök/alkar fájdalommal és görcsökkel, amikor hozzám került állapotfelmérésre.',
      },
      {
        label: 'Mit találtam',
        text: 'A panaszai közvetlenül egy betegség után kezdődtek, amikor sok gyógyszert szedett. Se a pihentetés, se a hagyományos fizioterápiás kezelések (kitartó nyújtás, erősítés, masszázs, kinezio tape) nem segítettek. A kórtörténet és a viscerális terápián tanultak alapján a kétoldali, terápiarezisztens könyökfájás hátterében a <strong>máj körüli kötőszövetek "diszfunkciójára"</strong> kezdtem gyanakodni.',
      },
      {
        label: 'Mit tettünk',
        text: 'A májra fókuszált <strong>viscerális terápiával</strong> hétről hétre fokozatosan oldódott az alkar táji fájdalom és a görcs.',
      },
    ],
    outcome:
      'Az 5. kezelés végére teljesen elmúltak a panaszok, és a fiú végre újra tudott zongorázni.',
    therapies: ['Viscerális terápia'],
  },
  {
    id: 'fejfajas-stressz',
    label: 'Fejfájás',
    meta: '30 év körüli vállalkozó nő · rendszeres fejfájás · stresszes mindennapok',
    title: 'Fejfájás a folyamatos stressz mögött',
    blocks: [
      {
        label: 'Panasz',
        text: 'Rendszeres fejfájás miatt jelentkezett hozzám egy hölgy, akiről az állapotfelmérés során kiderült, hogy rendkívül stresszesek a mindennapjai.',
      },
      {
        label: 'Mit találtam',
        text: 'A nyak, állkapocs és halánték környékén kifejezetten feszesek, tónusosak voltak az izmai.',
      },
      {
        label: 'Mit tettünk',
        text: '<strong>Manuális technikákkal</strong> kezdtem lazítani a feszes izmokat. A stressz okozta szimpatikus tónus oldására <strong>vagus (bolygóideg) technikákkal</strong> egészítettem ki a kezelést. Heti 1 kezeléssel folytattuk 5 héten keresztül, mellette kapott pár perces, naponta végzendő házi feladatokat.',
      },
    ],
    outcome:
      'A fejfájások ritkultak, enyhültek, majd teljesen megszűntek — a mindennapokba beépített házi gyakorlatokkal hosszú távon is fenntartható lett ez az állapot.',
    therapies: ['Cranio FDM', 'Vagus terápia'],
  },
  {
    id: 'derekfajas-stabilizacio',
    label: 'Derékfájás',
    meta: 'Évek óta tartó derékfájás · a korábbi kezelések nem segítettek',
    title: 'Derékfájás, amin a nyújtás nem segített',
    blocks: [
      {
        label: 'Panasz',
        text: 'Évek óta tartó derékfájás miatt fordult hozzám egy páciensem, akinek a masszázs és a nyújtó gyakorlatok nem oldották meg a panaszait.',
      },
      {
        label: 'Mit találtam',
        text: 'A tesztek alapján a mozgástartományával nem volt probléma, a <strong>gerincstabilizáló izmai</strong> viszont gyengébbek voltak, ami miatt instabilabb lehetett az ágyéki gerince.',
      },
      {
        label: 'Mit tettünk',
        text: 'Az állapotának megfelelő, könnyebb <strong>gerincstabilizáló gyakorlatokkal</strong> kezdtünk, majd hétről hétre egyre nehezebb gyakorlatokat kapott. Az izomereje szépen fejlődött, és ezzel együtt a derékfájása is végre elmúlt.',
      },
    ],
    outcome: 'A derékfájás elmúlt, ahogy a gerincstabilizáló izmok fokozatosan megerősödtek.',
    course: {
      text: 'A pácienseimnél legjobban bevált gerincstabilizáló gyakorlatokat összegyűjtöttem, és rendszerbe szedve, fokozatosan felépítve egy videós online tananyagba csomagoltam. Így már azok is tornázhatnak velem, akik személyesen nem tudnak eljönni hozzám:',
      name: 'Stabil Gerinc Program',
      href: 'https://oktatas.kirillareka.hu/products/course/stabil-gerinc-program-12-het',
    },
    therapies: ['Gyógytorna', 'Gerincstabilizáció'],
  },
  {
    id: 'terdfajas-fascia',
    label: 'Térd',
    meta: 'Futó páciens · térdfájás · igazolt porckopás',
    title: 'Térdfájás porckopással, mégis fájdalommentes futás',
    blocks: [
      {
        label: 'Panasz',
        text: 'Egy futó páciensem térdfájás miatt keresett fel. Képalkotó vizsgálaton is volt, porckopást találtak a térdében.',
      },
      {
        label: 'Mit tettünk',
        text: 'A térde körül (vádli-, comb- és farizomnál) <strong>manuális fascia technikákat</strong> alkalmaztam. A fascia kezelés magát a porckopást nem fordítja vissza, a fájdalomérzetre és a funkcióra viszont hatással lehet. A hosszú távú siker érdekében megtanítottam neki az <strong>SMR henger</strong> és a <strong>trigger labda</strong> használatát is, így otthon is tud karbantartó fascia technikákat végezni a térd körüli izmain.',
      },
    ],
    outcome: 'Újra fájdalom nélkül tudott futni.',
    course: {
      text: 'Az SMR henger és trigger labda használatáról egy online videós kurzust is készítettem, amiben elsajátíthatod az otthoni eszközös fascia technikákat a teljes testen:',
      name: 'Hengerezz Okosan',
      href: 'https://oktatas.kirillareka.hu/products/course/hengerezz-okosan',
    },
    therapies: ['FDM', 'SMR henger'],
  },
];

// The real YouTube playlists on the channel. `art` names the brand poster (see PlaylistArt);
// order is editorial — body regions from the spine down, then stress, then the personal vlogs.
export const BLOG_PLAYLISTS: BlogPlaylist[] = [
  {
    list: 'PL88GCL4sFg6WSPVyvKiTFOjDdPxn_Hb3U',
    art: 'spine',
    image: 'assets/images/gerinc.JPG',
    title: 'Gerinc/derékfájás',
    description: 'Napi rutin gyakorlatok és magyarázatok a gerincről és a derékfájásról.',
  },
  {
    list: 'PL88GCL4sFg6VyDscEDRWCPRwJEV29IJP2',
    art: 'neck',
    image: 'assets/images/nyak-vall-lapocka.JPG',
    title: 'Nyak-váll-lapocka',
  },
  {
    list: 'PL88GCL4sFg6XJnw_L2ztNxWoJQ2-e-Mnj',
    art: 'hip',
    image: 'assets/images/csipo.JPG',
    title: 'Csípő',
  },
  {
    list: 'PL88GCL4sFg6XAyx9mSnMizhIJ5fAS0wKK',
    art: 'knee',
    image: 'assets/images/terd.JPG',
    title: 'Térd',
  },
  {
    list: 'PL88GCL4sFg6WULa6tOq5DBH5GA56RvxwV',
    art: 'foot',
    image: 'assets/images/labfej-sarok-talp.JPG',
    title: 'Lábfej-sarok-talp',
  },
  {
    list: 'PL88GCL4sFg6U-OPty2kAnHOptNyXGDryz',
    art: 'hand',
    image: 'assets/images/konyok-csuklo-kez.JPG',
    title: 'Könyök-csukló-kéz',
  },
  {
    list: 'PLKr-ARwW4tO0',
    art: 'stress',
    image: 'assets/images/stressz.JPG',
    title: 'Stressz',
    description:
      'Feszültségoldás, légzés és paraszimpatikus hangolás — otthon is elvégezhető gyakorlatokkal.',
  },
  {
    list: 'PL88GCL4sFg6XKFGftYYODQBdMqTiq_ZXQ',
    art: 'vlog',
    image: 'assets/images/vlog.JPG',
    title: 'Vlog/sztori',
  },
];

/** Lookup one post by id (used by /blog/:id and its prerender params). */
export function blogPostById(id: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.id === id);
}
