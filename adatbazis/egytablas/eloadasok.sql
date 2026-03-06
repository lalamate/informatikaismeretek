-- phpMyAdmin SQL Dump
-- version 4.7.0
-- https://www.phpmyadmin.net/
--
-- Gép: 127.0.0.1
-- Létrehozás ideje: 2020. Ápr 05. 10:27
-- Kiszolgáló verziója: 10.1.25-MariaDB
-- PHP verzió: 7.1.7

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Adatbázis: `konferencia`
--

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `eloadasok`
--

CREATE TABLE `eloadasok` (
  `azon` int(11) NOT NULL,
  `tema` varchar(250) COLLATE utf8_hungarian_ci NOT NULL,
  `hossz` int(11) NOT NULL,
  `eloado` varchar(50) COLLATE utf8_hungarian_ci NOT NULL,
  `tudomanyag` varchar(50) COLLATE utf8_hungarian_ci NOT NULL,
  `jegy` int(11) NOT NULL,
  `resztvevok` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

--
-- A tábla adatainak kiíratása `eloadasok`
--

INSERT INTO `eloadasok` (`azon`, `tema`, `hossz`, `eloado`, `tudomanyag`, `jegy`, `resztvevok`) VALUES
(1, 'Mindennapi kenyerünk, mindennapi kalóriánk', 55, 'Ádám Veronika', 'természettudományok', 7, 211),
(2, 'Híd – mérnöki szerkezet vagy szobor?', 48, 'Agócs Zoltán', 'műszaki tudományok', 8, 910),
(3, 'Élet az Univerzumban: szabály vagy kivétel?', 83, 'Almár Iván', 'természettudományok', 6, 161),
(4, 'Tárgyi kultúra és hagyomány', 53, 'Andrásfalvy Bertalan', 'bölcsésztudományok', 9, 486),
(5, 'Genetikailag módosított szervezetek – tények, remények, fikció?', 67, 'Balázs Ervin', 'agrártudományok', 5, 750),
(6, 'Van-e az irodalomnak neme?', 42, 'Bán Zsófia', 'bölcsésztudományok', 6, 175),
(7, 'Behálózva – A hálózatok csodálatos világa a sejtektől a világhálóig', 46, 'Barabási Albert-László', 'természettudományok', 6, 602),
(8, 'Az éghajlat változása – bizonyosságok és bizonytalanságok', 73, 'Bartholy Judit', 'természettudományok', 8, 471),
(9, 'Mit várhatunk egy modern államtól – és ez mibe kerül nekünk?', 62, 'Békesi László', 'társadalomtudományok', 4, 711),
(10, 'A politikum sajátossága', 42, 'Bence György', 'társadalomtudományok', 8, 441),
(11, 'Kell-e félnünk a nukleáris energiától?', 85, 'Bencze Gyula', 'természettudományok', 5, 933),
(12, 'A globalizáció és hatása a centrum-periféria kapcsolatokra Európában', 47, 'Berend T. Iván', 'társadalomtudományok', 7, 651),
(13, 'Az emlődaganatok diagnózisa és kezelése', 83, 'Besznyák István', 'orvostudományok', 6, 182),
(14, 'Alkotmányos rendszerváltás', 51, 'Bihari Mihály', 'társadalomtudományok', 3, 927),
(15, 'Hatalmas hálózatok – internetes közösségek, társas hálózatok', 83, 'Bodó Balázs', 'természettudományok', 3, 502),
(16, 'Hatalmas hálózatok – internetes közösségek, társas hálózatok', 83, 'Pléh Csaba', 'bölcsésztudományok', 7, 120),
(17, 'Énszerkezet, önteremtés – József Attila üzenete', 68, 'Bókay Antal', 'bölcsésztudományok', 7, 292),
(18, 'A mindentudó fénysugár: a lézer', 84, 'Bor Zsolt', 'természettudományok', 8, 660),
(19, 'A növények társadalma', 54, 'Borhidi Attila', 'természettudományok', 6, 820),
(20, 'A nemek kialakulásának zavarai az emberben', 74, 'Borsos Antal', 'orvostudományok', 4, 795),
(21, 'Az internet szabadsága', 44, 'Cerf, Vint', 'műszaki tudományok', 9, 732),
(22, 'Lehet-e „zöld” a műanyag?', 85, 'Czvikovszky Tibor', 'műszaki tudományok', 7, 487),
(23, 'Az emberi természet biológiai gyökerei', 41, 'Csányi Vilmos', 'természettudományok', 4, 488),
(24, 'Miért csak az ember olvas?', 68, 'Csépe Valéria', 'bölcsésztudományok', 9, 640),
(25, 'Hálózatok sejtjeinkben és körülöttünk', 89, 'Csermely Péter', 'természettudományok', 8, 748),
(26, 'Van esélyünk az agyvérzéssel szemben?', 74, 'Csiba László', 'orvostudományok', 7, 815),
(27, 'Lehet-e a molekulákra csomót kötni? – A biofizika eszköztárának szerepe a jövő orvostudományában', 47, 'Damjanovich Sándor', 'orvostudományok', 9, 474),
(28, 'A gömbtől a geoidig – A Föld és az űrkutatás', 65, 'Detrekői Ákos', 'természettudományok', 5, 562),
(29, 'A növények szexuális életének molekuláris titkai', 90, 'Dudits Dénes', 'természettudományok', 8, 548),
(30, 'Hogyan véd és mikor árt immunrendszerünk?', 43, 'Erdei Anna', 'orvostudományok', 9, 962),
(31, 'Húsvét: a Feltámadás ünnepe', 44, 'Erdő Péter', 'hittudomány', 6, 457),
(32, 'Húsvét: a Feltámadás ünnepe', 44, 'Schweitzer József', 'hittudomány', 6, 624),
(33, 'A szavak csodálatos életéből', 75, 'Esterházy Péter', 'bölcsésztudományok', 7, 256),
(34, 'Mire jó a röntgenvonalzó? – Az atomi szerkezet meghatározása röntgensugárzással', 75, 'Faigel Gyula', 'természettudományok', 6, 387),
(35, 'Génjeink: sors vagy valószínűség? – „Az őssejtig vagyok minden ős”', 43, 'Falus András', 'természettudományok', 7, 275),
(36, 'Miért vadászunk?', 62, 'Faragó Sándor', 'természettudományok', 4, 767),
(37, 'A társadalom, amelyben élünk', 42, 'Ferge Zsuzsa', 'társadalomtudományok', 4, 996),
(38, 'A természetes sejthalál titkai', 63, 'Fésüs László', 'orvostudományok', 8, 184),
(39, 'A világ keletkezése és az elemi részek fizikája', 51, 'Fodor Zoltán', 'természettudományok', 6, 843),
(40, 'Együtt vagy külön? Cigányok, romák, magyarok és az iskola', 47, 'Forray R. Katalin', 'társadalomtudományok', 4, 568),
(41, 'Hullámtörés – a marihuána hatása az agyhullámokra és a memóriára', 61, 'Freund Tamás', 'természettudományok', 7, 406),
(42, 'Forradalom a gyógyszerkutatásban', 69, 'Furka Árpád', 'orvostudományok', 4, 968),
(43, 'A karácsonyi evangélium háromféle „kameraállásból”', 73, 'Gáncs Péter', 'hittudomány', 8, 989),
(44, 'A karácsonyi evangélium háromféle „kameraállásból”', 73, 'Szabó István', 'hittudomány', 8, 986),
(45, 'Mi a nemzet? – A népek életéről és haláláról', 71, 'Gángó Gábor', 'bölcsésztudományok', 6, 365),
(46, 'A magyar népi irodalom', 88, 'Görömbei András', 'bölcsésztudományok', 6, 298),
(47, 'Fehérjeszobrászat – Az alkotás öröme és haszna', 73, 'Gráf László', 'természettudományok', 9, 294),
(48, 'Tudatboncolás PET-tel', 48, 'Gulyás Balázs', 'orvostudományok', 4, 119),
(49, 'Kényszerpályás rendszerváltások Magyarországon, 1945–1949', 50, 'Gyarmati György', 'bölcsésztudományok', 5, 904),
(50, 'Az információtechnológia természettörvényei, avagy meddig véletlen a véletlen', 68, 'Györfi László', 'természettudományok', 6, 499),
(51, 'Az emberiség útja a nanovilág felé', 67, 'Gyulai József', 'természettudományok', 7, 962),
(52, 'Mit tud az emberi agy?', 74, 'Hámori József', 'természettudományok', 5, 367),
(53, 'A számítógéptől az információs társadalomig', 83, 'Havass Miklós', 'műszaki tudományok', 5, 270),
(54, 'Mi a modernitás?', 79, 'Heller Ágnes', 'bölcsésztudományok', 4, 975),
(55, 'Transzgénikus növények – az emberiség diadala vagy félelme?', 77, 'Heszky László', 'természettudományok', 7, 850),
(56, 'Agrárgazdaság – EU-kitekintéssel', 46, 'Horn Péter', 'agrártudományok', 6, 480),
(57, 'Lopakodó járvány – A nemi érintkezéssel terjedő fertőző betegségek', 53, 'Horváth Attila', 'orvostudományok', 9, 796),
(58, 'Balassi Bálint és a számítógépes irodalomkutatás', 69, 'Horváth Iván', 'bölcsésztudományok', 3, 951),
(59, 'Mikrokozmosz – világunk építőköveinek kutatása', 82, 'Horváth Zalán', 'természettudományok', 8, 503),
(60, 'A nemzetek jelleme és a nemzeti sztereotípiák', 89, 'Hunyady György', 'bölcsésztudományok', 3, 286),
(61, 'Öregedés: Örök Ifjúság?', 72, 'Iván László', 'orvostudományok', 9, 234),
(62, 'A pénz nyugtalan természete', 42, 'Jaksity György', 'társadalomtudományok', 4, 740),
(63, 'Agybaj-biológia – a kedélyvesztéstől a tébolyig', 55, 'Janka Zoltán', 'orvostudományok', 6, 430),
(64, 'Az orvostudomány csodája: a szervátültetés', 75, 'Járay Jenő', 'orvostudományok', 5, 463),
(65, 'Sugárözönben élünk', 50, 'Jéki László', 'természettudományok', 9, 892),
(66, 'Miért baj a cukorbaj?', 83, 'Jermendy György', 'orvostudományok', 3, 679),
(67, 'Hol végződik a sakktábla?', 52, 'Kállai Gábor', 'társadalomtudományok', 7, 161),
(68, 'A delhi vasoszloptól a molekuláris építészetig – Új perspektívák a kémiában', 49, 'Kálmán Erika', 'természettudományok', 6, 809),
(69, 'Újra győz az evolúcióelmélet?', 67, 'Kampis György', 'természettudományok', 6, 410),
(70, 'Infarktus és koleszterin', 51, 'Karádi István', 'orvostudományok', 9, 197),
(71, 'Hogyan lett „magyar matematika” a kombinatorika?', 82, 'Katona Gyula', 'természettudományok', 8, 246),
(72, '1956 – a szabadságharc katonapolitikája', 53, 'Király Béla', 'bölcsésztudományok', 9, 962),
(73, 'Boszorkányok, bűnbakok: hogyan működik a vádaskodás logikája?', 75, 'Klaniczay Gábor', 'bölcsésztudományok', 7, 380),
(74, 'Önvédelem a növényvilágban', 59, 'Klement Zoltán', 'természettudományok', 5, 267),
(75, 'A csillagbelső hangjai – a modern szférák zenéje', 86, 'Kolláth Zoltán', 'természettudományok', 7, 135),
(76, 'A társadalmi mobilitás forrásai', 58, 'Kolosi Tamás', 'társadalomtudományok', 8, 974),
(77, 'Bank és kockázat', 67, 'Kondor Imre', 'társadalomtudományok', 4, 698),
(78, 'Közép-Kelet-Európa nagy átalakulása – Sikerek és csalódások', 85, 'Kornai János', 'társadalomtudományok', 4, 567),
(79, 'A média szerepe a gyerekek fejlődésében', 50, 'Kósa Éva', 'bölcsésztudományok', 9, 525),
(80, 'Mit ígér és mit tud már ma is a genetika?', 44, 'Kosztolányi György', 'orvostudományok', 7, 315),
(81, 'Meddig és mit bányásszunk?', 65, 'Kovács Ferenc', 'műszaki tudományok', 9, 401),
(82, 'Mennyi ész kell a látáshoz?', 52, 'Kovács Ilona', 'bölcsésztudományok', 3, 640),
(83, 'Hol vannak a fizikai tudás határai?', 58, 'Kroó Norbert', 'természettudományok', 4, 947),
(84, 'A fény fizikája', 47, 'Kroó Norbert', 'természettudományok', 8, 324),
(85, 'Kelet-Európa az 1950-es években: reformok és visszarendeződés', 70, 'Kun Miklós', 'bölcsésztudományok', 7, 996),
(86, 'Mi a matematika? – A matematikai igazságról', 76, 'Laczkovich Miklós', 'természettudományok', 9, 358),
(87, 'Az euró – Politikai kezdeményezés vagy gazdasági szükségszerűség?', 60, 'Lámfalussy Sándor', 'társadalomtudományok', 9, 981),
(88, 'Környezetvédelem – fenntartható fejlődés', 83, 'Láng István', 'természettudományok', 6, 907),
(89, 'Mit kívánnak a számítógépek a matematikától, és mit adnak neki?', 72, 'Lovász László', 'természettudományok', 8, 307),
(90, 'Állam, nemzet, nép', 76, 'Lukacs, John', 'bölcsésztudományok', 5, 210),
(91, 'A szerves gondolkodásról, a szerves építészetről', 76, 'Makovecz Imre', 'műszaki tudományok', 6, 397),
(92, 'Hálózatok hálózata: az internet', 60, 'Máray Tamás', 'műszaki tudományok', 4, 849),
(93, 'Művészettörténet – az emlékezés tudománya?', 67, 'Marosi Ernő', 'bölcsésztudományok', 4, 198),
(94, 'Az arabok mint a görög tudományok örökösei', 74, 'Maróth Miklós', 'bölcsésztudományok', 6, 919),
(95, 'A földi élet fenntarthatóságának kérdései', 57, 'Meskó Attila', 'természettudományok', 4, 243),
(96, 'Van-e jövőjük a megújuló energiaforrásoknak – és van-e jövőnk nélkülük?', 85, 'Meskó Attila', 'természettudományok', 7, 251),
(97, 'Van-e jövőjük a megújuló energiaforrásoknak – és van-e jövőnk nélkülük?', 85, 'Mézes Lili', 'természettudományok', 7, 980),
(98, 'A lakható bolygó', 55, 'Mészáros Ernő', 'természettudományok', 8, 343),
(99, 'Mire jó a kvantumfizika?', 53, 'Mihály György', 'természettudományok', 9, 589),
(100, 'Miért változik a nyelv?', 72, 'Nádasdy Ádám', 'bölcsésztudományok', 5, 990),
(101, 'Einstein hatása a 20. század fizikájára', 64, 'Nagy Károly', 'természettudományok', 3, 719),
(102, 'Meddig leszünk még allergiásak?', 62, 'Nékám Kristóf', 'orvostudományok', 8, 658),
(103, 'Enciklopédikus tudás a 21. században', 43, 'Nyíri Kristóf', 'bölcsésztudományok', 6, 604),
(104, 'Van-e történelem?', 52, 'Ormos Mária', 'bölcsésztudományok', 4, 126),
(105, 'A fény a biológiában', 82, 'Ormos Pál', 'természettudományok', 4, 311),
(106, 'Európai integráció', 59, 'Palánkai Tibor', 'társadalomtudományok', 4, 978),
(107, 'Intelligens járművek', 45, 'Palkovics László', 'műszaki tudományok', 9, 634),
(108, 'A magyar tudós-zsenik', 83, 'Palló Gábor', 'természettudományok', 5, 807),
(109, 'A technika új csodája: a globális helymeghatározás', 48, 'Pap László', 'műszaki tudományok', 8, 987),
(110, 'Élet a megszületés előtt: a magzat mint páciens', 70, 'Papp Zoltán', 'orvostudományok', 6, 591),
(111, 'A Mindenség mérése', 51, 'Patkós András', 'természettudományok', 5, 903),
(112, 'A Nap kapujában', 61, 'Petrovay Kristóf', 'természettudományok', 3, 210),
(113, 'Nyelvében gondolkodik-e az ember?', 71, 'Pléh Csaba', 'bölcsésztudományok', 7, 180),
(114, 'Az adathalmoktól a rendezett információs hálózatokig – Bioinformatika és rendszerbiológia', 78, 'Pongor Sándor', 'természettudományok', 7, 779),
(115, 'Teljesítményfokozás, dopping és sport', 71, 'Pucsok József', 'orvostudományok', 4, 886),
(116, 'Jó ízlés, rossz ízlés', 81, 'Radnóti Sándor', 'bölcsésztudományok', 7, 416),
(117, 'Hogyan védenek az immunrendszer őrszemei?', 87, 'Rajnavölgyi Éva', 'orvostudományok', 5, 992),
(118, 'Genetikai időutazás – Az emberi populációk eredetének nyomában', 78, 'Raskó István', 'természettudományok', 7, 201),
(119, 'Miért élnek jobban az emberek a Dunántúlon, mint az Alföldön? – Regionális különbségek és kezelési technikák', 77, 'Rechnitzer János', 'társadalomtudományok', 5, 867),
(120, 'Eredeti vagy hamis? – A műértés tudományos alapjairól', 49, 'Rényi András', 'bölcsésztudományok', 9, 387),
(121, 'A történetíró dilemmája: megismerjük vagy csináljuk-e a történelmet?', 45, 'Romsics Ignác', 'bölcsésztudományok', 5, 522),
(122, 'Nép és nyelv – A magyarság kialakulása', 86, 'Róna-Tas András', 'bölcsésztudományok', 3, 614),
(123, 'Elliptikus görbék – a geometriától a titkos kommunikációig', 48, 'Rónyai Lajos', 'természettudományok', 7, 262),
(124, 'Info-bionika és érzékelő számítógépek', 46, 'Roska Tamás', 'műszaki tudományok', 4, 321),
(125, 'Miért büntetünk? – Értelem, érzelem és ésszerűtlenség a társadalom szabályozásában', 73, 'Sajó András', 'társadalomtudományok', 4, 906),
(126, 'A vírusok és a rák', 85, 'Schaff Zsuzsa', 'orvostudományok', 7, 608),
(127, 'Kulcs a molekulaszerkezethez: mágneses magrezonancia- (NMR-) spektroszkópia', 61, 'Sohár Pál', 'természettudományok', 8, 343),
(128, 'Az alacsony hőmérsékletek titkai', 79, 'Sólyom Jenő', 'természettudományok', 3, 505),
(129, 'Az alkotmány őrei', 66, 'Sólyom László', 'társadalomtudományok', 5, 182),
(130, 'Egy mestermű rejtett üzenete', 87, 'Somfai László', 'művészetek', 9, 333),
(131, 'Az értől az óceánig – A víz: a jövő kihívása', 77, 'Somlyódy László', 'természettudományok', 7, 661),
(132, 'Az állatok mozgásának elemzése – A csirke kikelésétől a Spanyol Lovasiskoláig', 53, 'Sótonyi Péter Tamás', 'agrártudományok', 8, 814),
(133, 'Hogyan győznek a provinciák? – A Fogság c. regény történelmi hátteréről', 72, 'Spiró György', 'bölcsésztudományok', 5, 754),
(134, 'Anyai öröklődés, anyai hatás', 66, 'Szabad János', 'természettudományok', 4, 914),
(135, 'Kamikázemolekulák – A szabad gyökök befolyásolása a C-vitamintól a Viagráig', 79, 'Szabó Csaba', 'orvostudományok', 9, 506),
(136, 'Milyen messzire esett Newton almája? – A fizikai gondolkodásmód és a természettudományok', 63, 'Szabó Gábor', 'természettudományok', 5, 360),
(137, 'Hogyan lehet egyszerre játékos és tudományos a fizika?', 57, 'Szabó Gábor', 'természettudományok', 5, 163),
(138, 'Légiuralom-elmélet – légi fegyverkezés – a Magyar Királyi Légierő az 1930-as években', 41, 'Szabó Miklós', 'társadalomtudományok', 4, 392),
(139, 'Egy népvándorlás anatómiája – A történettudomány és a régészet szembesítése', 67, 'Szabó Miklós', 'bölcsésztudományok', 7, 485),
(140, 'Gyógyszereink és a szimmetria', 47, 'Szántay Csaba', 'természettudományok', 6, 662),
(141, 'Talált pénz – Opciók a mindennapokban és a pénzügyi piacokon', 79, 'Száz János', 'társadalomtudományok', 5, 151),
(142, 'Nemzeti irodalom és világirodalom a 21. században', 90, 'Szegedy-Maszák Mihály', 'bölcsésztudományok', 7, 952),
(143, 'Környezetünk: a Naprendszer', 60, 'Szegő Károly', 'természettudományok', 9, 868),
(144, 'A jelentésvilág szerkezete', 67, 'Szilágyi N. Sándor', 'bölcsésztudományok', 6, 659),
(145, 'Akciók és szankciók az agykéregben', 64, 'Tamás Gábor', 'orvostudományok', 6, 370),
(146, 'Mi van a konnektor mögött?', 70, 'Tombor Antal', 'műszaki tudományok', 9, 502),
(147, 'Egészségtudat és tudatos egészség', 77, 'Tompa Anna', 'orvostudományok', 5, 238),
(148, 'Kell nekünk régió?', 40, 'Tóth József', 'társadalomtudományok', 9, 195),
(149, 'A depresszió: kor-kór?', 73, 'Tringer László', 'bölcsésztudományok', 5, 350),
(150, 'Megelőzhetők-e a civilizációs betegségek?', 46, 'Tulassay Tivadar', 'orvostudományok', 9, 109),
(151, 'Madárinfluenza: járvány vagy hisztéria?', 72, 'Varga János', 'agrártudományok', 7, 981),
(152, 'Populációk és gének vándorúton', 64, 'Varga Zoltán', 'természettudományok', 3, 228),
(153, 'Liszt Ferenc – a médium és a média', 74, 'Vásáry Tamás', 'művészetek', 9, 932),
(154, 'Mennyiben szuverén egy EU-tagállam jogalkotása? – Magánjogi kodifikáció az EU küszöbén', 87, 'Vékás Lajos', 'társadalomtudományok', 9, 678),
(155, 'Megismerhetők és megváltoztathatók-e a génjeink?', 54, 'Venetianer Pál', 'természettudományok', 4, 644),
(156, 'Rend és rendezetlen', 43, 'Vicsek Tamás', 'természettudományok', 7, 283),
(157, 'A városok világa', 72, 'Vidor Ferenc', 'műszaki tudományok', 4, 402),
(158, 'A membrán-tutajoktól a lipidterápiáig: mindennapi stresszeink és betegségeink új megközelítésben', 89, 'Vígh László', 'természettudományok', 9, 742),
(159, 'Az időjárás előrejelzése: jóslás vagy tudomány?', 42, 'Vissy Károly', 'természettudományok', 8, 196),
(160, 'Egy életem, egy halálom?', 49, 'Vizi E. Szilveszter', 'orvostudományok', 8, 910),
(161, 'Kábítószerek – a kreativitás mítosza és a rombolás valósága', 57, 'Vizi E. Szilveszter', 'orvostudományok', 3, 358),
(162, 'A négymilliárd éves nanotechnológia', 72, 'Vonderviszt Ferenc', 'természettudományok', 3, 390),
(163, 'Véletlen rendszerek', 51, 'Werner, Wendelin', 'természettudományok', 4, 748),
(164, 'Fehérjék – a szerkezettől a funkcióig, a fizikától a biológiáig', 70, 'Závodszky Péter', 'természettudományok', 4, 277),
(165, 'Magfúzió – energiaforrás a jövőnek', 43, 'Zoletnik Sándor', 'természettudományok', 8, 137),
(166, 'A 21. század anyagai: az intelligens anyagok', 89, 'Zrínyi Miklós', 'műszaki tudományok', 3, 1061);

--
-- Indexek a kiírt táblákhoz
--

--
-- A tábla indexei `eloadasok`
--
ALTER TABLE `eloadasok`
  ADD PRIMARY KEY (`azon`);

--
-- A kiírt táblák AUTO_INCREMENT értéke
--

--
-- AUTO_INCREMENT a táblához `eloadasok`
--
ALTER TABLE `eloadasok`
  MODIFY `azon` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=167;COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
