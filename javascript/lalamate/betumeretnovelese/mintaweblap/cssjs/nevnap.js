  var ido = new Date();
  var ev = ido.getYear();
  var ho = ido.getMonth();
  var nap = ido.getDate();
  var napszam = ido.getDay();

  if (ev<1900) {
    ev+=1900;
  }

  function honev(ho) {
    var month = new Array("január", "február", "március", "április", "május", "június",
    "július", "augusztus", "szeptember", "október", "november", "december");
    return month[ho];
  }

  function napnev(szam) {
    var napnevek = new Array("vasárnap", "hétfõ", "kedd", "szerda", "csütörtök",
    "péntek", "szombat", "vasárnap");
    return napnevek[szam];
  }

  function nevnap(evben,hoban,napon) {
    if (hoban==1) {
      var napok = new Array("Fruzsina", "Ábel", "Genovéva és Benjámin", "Titusz és Leona",
      "Simon", "Boldizsár", "Attila és Ramóna", "Gyöngyvér", "Marcell", "Melánia", "Ágota",
      "Ernõ", "Veronika", "Bódog", "Lóránt és Loránd", "Gusztáv", "Antal és Antónia",
      "Piroska", "Sára és Márió", "Fábián és Sebestyén", "Ágnes", "Vince és Artúr",
      "Zelma és Rajmund", "Timót", "Pál", "Vanda és Paula", "Angelika", "Károly és Karola",
      "Adél", "Martina és Gerda", "Marcella", "Ignác");
    }
    else if (hoban==2) {
      if (evben!=2008 && evben!=2012) {
        var napok=new Array("Ignác", "Karolina és Aida", "Balázs", "Ráhel és Csenge",
          "Ágota és Ingrid",
          "Dorottya és Dóra", "Tódor és Rómeó", "Aranka", "Abigél és Alex", "Elvira",
          "Bertold és Marietta", "Lívia és Lídia", "Ella és Linda", "Bálint és Valentin",
          "Kolos és Georgina", "Julianna és Lilla", "Donát", "Bernadett", "Zsuzsanna",
          "Aladár és Álmos", "Eleonóra", "Gerzson", "Alfréd",
          "Mátyás", "Géza", "Edina", "Ákos és Bátor", "Elemér", "Albin")
      }
      else {
        var napok=new Array("Ignác", "Karolina és Aida", "Balázs", "Ráhel és Csenge",
          "Ágota és Ingrid",
          "Dorottya és Dóra", "Tódor és Rómeó", "Aranka", "Abigél és Alex", "Elvira",
          "Bertold és Marietta", "Lívia és Lídia", "Ella és Linda", "Bálint és Valentin",
          "Kolos és Georgina", "Julianna és Lilla", "Donát", "Bernadett", "Zsuzsanna",
          "Aladár és Álmos", "Eleonóra", "Gerzson", "Alfréd",
          "senki sem (szõkõnap)", "Mátyás", "Géza", "Edina", "Ákos és Bátor", "Elemér",
          "Albin")
      }
    }
    else if (hoban==3) {
      var napok=new Array("Albin", "Lujza", "Kornélia", "Kázmér", "Adorján és Adrián",
        "Leonóra és Inez",
        "Tamás", "Zoltán", "Franciska és Fanni", "Ildikó", "Szilárd",
        "Gergely", "Krisztián és Ajtony", "Matild", "Kristóf",
        "Henrietta", "Gertrúd és Patrik", "Sándor és Ede", "József és Bánk", "Klaudia",
        "Benedek", "Beáta és Izolda", "Emõke", "Gábor és Karina", "Irén és Irisz",
        "Emánuel", "Hajnalka", "Gedeon és Johanna", "Auguszta", "Zalán", "Árpád", "Hugó")
    }
    else if (hoban==4) {
      var napok=new Array("Hugó", "Áron", "Buda és Richárd", "Izidor", "Vince",
        "Vilmos és Bíborka",
        "Herman", "Dénes", "Erhard", "Zsolt", "Leó és Szaniszló", "Gyula", "Ida",
        "Tibor", "Anasztázia és Tas", "Csongor", "Rudolf", "Andrea és Ilma", "Emma",
        "Tivadar", "Konrád", "Csilla és Noémi", "Béla", "György", "Márk", "Ervin",
        "Zita", "Valéria", "Péter", "Katalin és Kitti", "Fülöp és Jakab")
    }
    else if (hoban==5) {
      var napok=new Array("Fülöp és Jakab", "Zsigmond", "Tímea és Irma", "Mónika és Flórián",
        "Györgyi", "Ivett és Frida", "Gizella", "Mihály", "Gergely", "Ármin és Pálma",
        "Ferenc", "Pongrác", "Szervác és Imola", "Bonifác", "Zsófia és Szonja",
        "Mózes és Botond", "Paszkál", "Erik és Alexandra", "Ivó és Milán",
        "Bernát és Felícia", "Konstantin", "Júlia és Rita", "Dezsõ", "Eszter és Eliza",
        "Orbán", "Fülöp és Evelin", "Hella", "Emil és Csanád", "Magdolna",
        "Janka és Zsanett", "Angéla és Petronella", "Tünde")
    }
    else if (hoban==6) {
      var napok=new Array("Tünde", "Kármen és Anita", "Klotild", "Bulcsú", "Fatime",
        "Norbert és Cintia",
        "Róbert", "Medárd", "Félix", "Margit és Gréta", "Barnabás", "Villõ",
        "Antal és Anett", "Vazul", "Jolán és Vid", "Jusztin", "Laura és Alida",
        "Arnold és Levente", "Gyárfás", "Rafael", "Alajos és Leila", "Paulina",
        "Zoltán", "Iván", "Vilmos", "János és Pál", "László", "Levente és Irén",
        "Péter és Pál", "Pál", "Tihamér és Annamária")
    }
    else if (hoban==7) {
      var napok=new Array("Tihamér és Annamária", "Ottó", "Kornél és Soma", "Ulrik",
        "Emese és Sarolta",
        "Csaba", "Appolónia", "Ellák", "Lukrécia", "Amália", "Nóra és Lili",
        "Izabella és Dalma", "Jenõ", "Õrs és Stella", "Henrik és Roland", "Valter",
        "Endre és Elek", "Frigyes", "Emília", "Illés", "Dániel és Daniella",
        "Magdolna", "Lenke", "Kinga és Kincsõ", "Kristóf és Jakab", "Anna és Anikó",
        "Olga és Liliána", "Szabolcs", "Márta és Flóra", "Judit és Xénia", "Oszkár", "Boglárka")
    }
    else if (hoban==8) {
      var napok=new Array("Boglárka", "Lehel", "Hermina", "Domonkos és Dominika", "Krisztina",
        "Berta és Bettina", "Ibolya", "László", "Emõd", "Lörinc",
        "Zsuzsanna és Tiborc", "Klára", "Ipoly", "Marcell", "Mária", "Ábrahám",
        "Jácint", "Ilona", "Huba", "István", "Sámuel és Hajna",
        "Menyhért és Mirjam", "Bence", "Bertalan", "Lajos és Patrícia", "Izsó",
        "Gáspár", "Ágoston", "Beatrix és Erna", "Rózsa", "Erika és Bella", "Egyed és Egon")
    }
    else if (hoban==9) {
      var napok= new Array("Egyed és Egon", "Rebeka és Dorina", "Hilda", "Rozália",
        "Viktor és Lõrinc",
        "Zakariás", "Regina", "Mária és Adrienn", "Ádám", "Nikolett és Hunor",
        "Teodóra", "Mária", "Kornél", "Szeréna és Roxána", "Enikõ és Melitta", "Edit",
        "Zsófia", "Diána", "Vilhelmina", "Friderika", "Máté és Mirella", "Móric",
        "Tekla", "Gellért és Mercédesz", "Eufrozina és Kende", "Jusztina", "Adalbert",
        "Vencel", "Mihály", "Jeromos", "Malvin")
    }
    else if (hoban==10) {
      var napok= new Array("Malvin", "Petra", "Helga", "Ferenc", "Aurél", "Brúnó és Renáta",
        "Amália",
        "Koppány", "Dénes", "Gedeon", "Brigitta", "Miksa", "Kálmán és Ede", "Helén",
        "Teréz", "Gál", "Hedvig", "Lukács", "Nándor", "Vendel", "Orsolya", "Elõd",
        "Gyöngyi", "Salamon", "Blanka és Bianka", "Dömötör",
        "Szabina", "Simon és Szimonetta", "Nárcisz", "Alfonz", "Farkas", "Marianna")
    }
    else if (hoban==11) {
      var napok=new Array("Marianna", "Achilles", "Gyõzõ", "Károly", "Imre", "Lénárd",
        "Rezsõ",
        "Zsombor", "Tivadar", "Réka", "Márton", "Jónás és Renátó", "Szilvia",
        "Aliz", "Albert és Lipót", "Ödön", "Hortenzia és Gergõ", "Jenõ", "Erzsébet",
        "Jolán", "Olivér", "Cecília", "Kelemen és Klementina", "Emma", "Katalin",
        "Virág", "Virgil", "Stefánia", "Taksony", "András és Andor", "Elza")
    }
    else if (hoban==12) {
      var napok=new Array("Elza", "Melinda és Vivien", "Ferenc és Olívia", "Borbála és Barbara",
        "Vilma",
        "Miklós", "Ambrus", "Mária", "Natália", "Judit", "Árpád", "Gabriella",
        "Luca és Otília", "Szilárda", "Valér", "Etelka és Aletta", "Lázár és Olimpia",
        "Auguszta", "Viola", "Teofil", "Tamás", "Zéno", "Viktória", "Ádám és Éva",
        "Eugénia", "István", "János", "Kamilla", "Tamás és Tamara", "Dávid", "Szilveszter",
        "Fruzsina")
    }

    return napok[napon];
  }

