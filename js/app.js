/**
 * ========================================================
 * APP SHALOM CHOFERES - MOTOR DE SIMULACIÓN Y CAPACITACIÓN
 * ========================================================
 */

// Motor de respuesta háptica real (vibración nativa en celular)
const haptics = {
  light() {
    if ('vibrate' in navigator) {
      try { navigator.vibrate(12); } catch (e) {}
    }
  },
  medium() {
    if ('vibrate' in navigator) {
      try { navigator.vibrate(25); } catch (e) {}
    }
  },
  success() {
    if ('vibrate' in navigator) {
      try { navigator.vibrate([15, 60, 25]); } catch (e) {}
    }
  },
  alert() {
    if ('vibrate' in navigator) {
      try { navigator.vibrate([35, 75, 35]); } catch (e) {}
    }
  }
};

// Sonidos sintéticos con Web Audio API (0 dependencias externas)
const soundFx = {
  ctx: null,
  enabled: true,

  init() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    } catch (e) {
      console.warn('AudioContext no soportado:', e);
    }
  },

  playTone(freq, type = 'sine', duration = 0.1, gainVal = 0.1) {
    if (!this.enabled) return;
    if (!this.ctx) this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (err) {
      console.error(err);
    }
  },

  tap() {
    haptics.light();
    this.playTone(600, 'sine', 0.05, 0.08);
  },

  success() {
    haptics.success();
    if (!this.enabled) return;
    setTimeout(() => this.playTone(523.25, 'triangle', 0.1, 0.15), 0); // C5
    setTimeout(() => this.playTone(659.25, 'triangle', 0.1, 0.15), 100); // E5
    setTimeout(() => this.playTone(783.99, 'triangle', 0.25, 0.2), 200); // G5
  },

  shutter() {
    haptics.medium();
    if (!this.enabled) return;
    this.playTone(1200, 'square', 0.04, 0.25);
    setTimeout(() => this.playTone(800, 'sawtooth', 0.08, 0.2), 50);
  },

  alert() {
    haptics.alert();
    if (!this.enabled) return;
    this.playTone(300, 'sawtooth', 0.15, 0.2);
    setTimeout(() => this.playTone(250, 'sawtooth', 0.15, 0.2), 150);
  }
};

const KNOWN_DRIVERS = {
  "10106710": {
    "name": "MIGUEL GELACIO GONZALES CASTRO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "934912266"
  },
  "40333818": {
    "name": "JUAN CARLOS CURAY CHUMO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "904187580"
  },
  "40577547": {
    "name": "ROGER ROLANDO CAÑARI TORREJON",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "963004164"
  },
  "40740033": {
    "name": "HERNAN SANTANA ONOFRE",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "927169419"
  },
  "41422665": {
    "name": "EDWIN MELCHOR GALARZA AMARILLO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "953873549"
  },
  "41996764": {
    "name": "DANIEL MENA QUEREVALU",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "939747131"
  },
  "42302289": {
    "name": "MILTON ENRRIQUE MAGUIÑA HUERTA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "997856489"
  },
  "42303794": {
    "name": "MANUEL ANTONIO COLCA YALICO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "903505836"
  },
  "42360200": {
    "name": "HEBERT MARTIN JULCAPOMA VILCARANA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "989641254"
  },
  "42389591": {
    "name": "LUIGY GINO RETAMOZO REYNOSO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "930968219"
  },
  "42404170": {
    "name": "ANGELO HUMBERTO LOPEZ TINTA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "993763213"
  },
  "42701498": {
    "name": "JUAN PABLO PAUCAR MEJIA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "973713582"
  },
  "42965493": {
    "name": "HEBERT CHUQUILIN ESPINOZA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "951252786"
  },
  "43288288": {
    "name": "GILBERT VERA CAMPOS",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "922406301"
  },
  "43392311": {
    "name": "JORGE WASHIGTON VEGAS AGUIRRE",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "960 170 062"
  },
  "43513263": {
    "name": "LUIS ENRIQUE BUENO DUEÑAS",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "926483187"
  },
  "43764195": {
    "name": "MOISES AUQUI RAMOS",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "968185913"
  },
  "44326525": {
    "name": "JHON ALBERTO SANCHEZ FALCON",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "985754522"
  },
  "44423382": {
    "name": "CARLOS ABRAHN MUÑOZ ZEGOVIA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "961156344"
  },
  "44903968": {
    "name": "LUIS FERNANDO CORDOVA GUERRERO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "941868335"
  },
  "45057058": {
    "name": "LUIS ALBERTO ESCAJADILLO ALMESTAR",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "904376841"
  },
  "45089929": {
    "name": "PEDRO GUSTAVO PORRAS RAMOS",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "944114068"
  },
  "45507420": {
    "name": "DIEGO EDUARDO SAAVEDRA SILVA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "917248968"
  },
  "45690081": {
    "name": "EDINSON PUELLES OYIYA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "920900170"
  },
  "45932077": {
    "name": "REYNER CHOCCELAHUA LLACCTA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "992091500"
  },
  "46069954": {
    "name": "JOSE LUIS MOSQUERA ALDANA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "934845475"
  },
  "46211892": {
    "name": "LENIN STALIN LEON ROJAS",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "910106187"
  },
  "46479260": {
    "name": "WILSON RAMOS JANAMPA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "910601499"
  },
  "46492414": {
    "name": "FERNANDO CANCHURICRA SINCHE",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "902794114"
  },
  "46571842": {
    "name": "DANIEL VARGAS FERRO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "998182665"
  },
  "46587445": {
    "name": "HECTOR ALBERTO CCALLONCUNTO CONDE",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "993317555"
  },
  "46639246": {
    "name": "CESAR AUGUSTO DEL AGUILA FALCON",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "952958556"
  },
  "46793998": {
    "name": "BRUCE VENTURA PANDURO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "957383204"
  },
  "46944425": {
    "name": "JUAN CARLOS CORDOVA RAMOS",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "929073929"
  },
  "47000890": {
    "name": "ELDER RAUL CHUQUIMANGO GUEVARA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "915076085"
  },
  "47003571": {
    "name": "RAUL INGA SOLANO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "951126786"
  },
  "47118250": {
    "name": "PRIMITIVO AROSTEGUI ESTELA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "977740877"
  },
  "47329490": {
    "name": "NOLBERTO ARIRAMA LINARES",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "917008443"
  },
  "47366896": {
    "name": "EDUARDO NUÑEZ TRUJILLO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "960208512"
  },
  "47452936": {
    "name": "EZEQUIEL VARGAS FERRO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "918089685"
  },
  "47691101": {
    "name": "ALADINO MARTINEZ MONTALVO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "949365219"
  },
  "47766516": {
    "name": "JHON FELIX LLENQUE SILUPU",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "912200102"
  },
  "47767584": {
    "name": "JAIME YVAN CAMPOS MOLERO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "934060645"
  },
  "47894407": {
    "name": "JEEN MITCHEL NORIEGA MORI",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "991686702"
  },
  "48011571": {
    "name": "ERWIN RICHARD SIFUENTES AGREDA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "943742519"
  },
  "48145193": {
    "name": "RUBEN VILA HUAMAN",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "927558045"
  },
  "48173369": {
    "name": "LIMBER CRISTHIAN FIGUEREDO PUJAY",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "949669216"
  },
  "48220701": {
    "name": "CRISTHIAN JAVIER FLORES POMA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "993826089"
  },
  "48225143": {
    "name": "YERSON CARRASCO SAIRITUPAC",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "920327047"
  },
  "60296833": {
    "name": "OMAR IRVIN HUARACCALLO HUACCHO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "908020749"
  },
  "63726046": {
    "name": "JIMMY JONATHAN CUADROS PARRA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "981544189"
  },
  "70083118": {
    "name": "FREED WILLIAMS PHOWELL RAMOS",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "949924948"
  },
  "70088238": {
    "name": "CHRISTIAN RAUL MENDOZA QUINTO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "963 435 622"
  },
  "70332026": {
    "name": "JORGE PAUCAR ZUÑIGA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "986593503"
  },
  "70508996": {
    "name": "ELMER EDUARDO CHATE QUISPE",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "979807217"
  },
  "70679086": {
    "name": "ANDERSON PEREZ HUANCA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "927 931 876"
  },
  "70768168": {
    "name": "CHRISTOPHER JUNIOR REYES VERA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "916621099"
  },
  "70782447": {
    "name": "ANTHONY LEVI RIVERA CHOQUICAHUA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "906542795"
  },
  "70783477": {
    "name": "MELVIN CRIOLLO DIAZ",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "928456576"
  },
  "71194608": {
    "name": "VIDAL PARI ROJAS",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "988377153"
  },
  "71281515": {
    "name": "SEGUNDO MOISES RIOS MANIHUARI",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "989018310"
  },
  "71633954": {
    "name": "JEFERSON AQUINO FABIAN",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "992540945"
  },
  "71741520": {
    "name": "CRISTIAN GABRIEL MISARI CARHUANCHO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "980519489"
  },
  "71898153": {
    "name": "TEDDY TARAZONA COCA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "901075981"
  },
  "72128429": {
    "name": "RENZO MOISES CHAMAYA JIMENEZ",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "989334345"
  },
  "72248538": {
    "name": "DIONICIO GUERRERO RIMARACHIN",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "932176469"
  },
  "72779664": {
    "name": "JEFFERY MAYCK CALDERON PAULINO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "902131724"
  },
  "72837880": {
    "name": "CARLOS LEONARDO UGARTE VILCHEZ",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "902817275"
  },
  "73035802": {
    "name": "EDWARD HENRY PORRAS FLORES",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "924079741"
  },
  "73214755": {
    "name": "LUIS FERNANDO CULQUI CIRIACO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "929318929"
  },
  "73245756": {
    "name": "RONALDO JOE BERNAOLA VARGAS",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "908689331"
  },
  "73465477": {
    "name": "JORCH BRANDO REATEGUI OLORTEGUI",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "968754994"
  },
  "73537501": {
    "name": "CRHIS ALBERT CONDORI CCAPCHA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "942094186"
  },
  "73574925": {
    "name": "WILLIAM RONY RODRIGUEZ PRADA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "971267973"
  },
  "73595665": {
    "name": "EDUARDO KEVIN MALLQUI REYES",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "945953542"
  },
  "73936556": {
    "name": "DAVID FELIPE VILCHEZ MUÑOZ",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "902940288"
  },
  "74038328": {
    "name": "JAVIER MODEJA MERCADO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "964823370"
  },
  "74127697": {
    "name": "RONALDO SOLIS PACHECO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "982585663"
  },
  "74205363": {
    "name": "JORGE LUIS QUISPE HUAYHUAMEZA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "944 326 200"
  },
  "74393650": {
    "name": "JOSE MANUEL ISIDRO ROJAS",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "983141397"
  },
  "74501329": {
    "name": "EDUARDO DANIEL MONDRAGON CASTAÑEDA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "956736281"
  },
  "74604723": {
    "name": "RUBEN EVARISTO VENTURA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "924814720"
  },
  "74718709": {
    "name": "WILLIAM LUIS FERNANDEZ ROMAN",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "993556515"
  },
  "74729229": {
    "name": "LINDER BENANCIO LEANDRO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "977964583"
  },
  "74894346": {
    "name": "MOISES EDUARDO GUTIERREZ ALVA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "900886945"
  },
  "75050452": {
    "name": "JOSE LUIS MORENO MASHUCURI",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "930550688"
  },
  "75146634": {
    "name": "DARWIN ESMIT GUEVARA GONZALES",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "912068485"
  },
  "75206252": {
    "name": "JOSE FERNANDO QUISPE CUSIHUAMAN",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "938226459"
  },
  "75209436": {
    "name": "HAROLD MAEDSON RAMIREZ TOMAS",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "928443726"
  },
  "75246865": {
    "name": "JEAN CARLOS ARTEMIO TENORIO DIAZ",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "955096279"
  },
  "75388860": {
    "name": "DANILO ESPINOZA TRUJILLO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "987762129"
  },
  "75561465": {
    "name": "CHRISTIAN GABRIEL PARIONA YACE",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "901204075"
  },
  "75605509": {
    "name": "YILMER LORENZO EUSCATE GARCIA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "944154186"
  },
  "75776479": {
    "name": "RONALDIÑO DAMIAN SALAZAR TOLENTINO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "947781397"
  },
  "75904481": {
    "name": "JOHAN HUMBERTO CARHUAS ZUÑIGA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "948712293"
  },
  "75927527": {
    "name": "MARCO LEODAN LEYVA TASILLA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "948811002"
  },
  "76083716": {
    "name": "LEVI BENJAMIN MENDEZ PASTRANA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "926952186"
  },
  "76553171": {
    "name": "JHON ANTONY MIRAVAL GOMEZ",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "920418928"
  },
  "76742663": {
    "name": "JAYMY BRAYAN HERNANDEZ CALLE",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "945737019"
  },
  "76744865": {
    "name": "FERNANDO MIGUEL CCASANI SAEZ",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "904891899"
  },
  "76777678": {
    "name": "JOEL JOSEPH ANCELMO FLORES",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "925096353"
  },
  "76861996": {
    "name": "YERSON ROMERO GUTIERREZ",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "923397193"
  },
  "76958696": {
    "name": "IVAN ANCELMO FLORES",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "926571499"
  },
  "77129681": {
    "name": "CLINTON DANIEL FLORES ROJAS",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "981 930 905"
  },
  "77130356": {
    "name": "LUCHO RAUL POMA CONDOR",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "931993980"
  },
  "77131786": {
    "name": "NILTON GREGORIO MARCOS TRINIDAD",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "914667506"
  },
  "77333929": {
    "name": "JEFERSON ARTURO AQUINO URETA",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "902394691"
  },
  "77386840": {
    "name": "LUCIO VERDE CERVANTES",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "930278153"
  },
  "77416600": {
    "name": "JOSTIN ALONSO CAJAÑAUPA RIQUEZ",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "982241835"
  },
  "77499250": {
    "name": "LUIS LOPEZ CUADROS",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "988183351"
  },
  "77681316": {
    "name": "DAVID ADERIANO JUSTO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "946459405"
  },
  "77691498": {
    "name": "ANDY HUAMANI SARMIENTO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "902 277 381"
  },
  "77923353": {
    "name": "BORIS AUGUSTO SUAREZ ESPEJO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "906199450"
  },
  "79380918": {
    "name": "VLADIMIRO ANGEL QUISPE YGNACIO",
    "categoria": "A3C",
    "grupo": "HUACHIPA CO",
    "celular": "970133315"
  },
  "99999999": {
    "name": "pruebashalom",
    "categoria": "A3C",
    "grupo": "CAPACITACION-SHALOM",
    "placa": "CCY-904",
    "celular": "999888777"
  }
};

const PROVEEDORES_CATALOG = [
  // Peajes / Concesionarias Viales
  { ruc: '20511465061', name: 'CONCESIONARIA VIAL DEL PERU S.A', tipo: 'PEAJE' },
  { ruc: '20523947957', name: 'CONCESIONARIA VIAL DEL SOL S.A', tipo: 'PEAJE' },
  { ruc: '20557644416', name: 'CONCESIONARIA VIAL SIERRA NORTE S.A.', tipo: 'PEAJE' },
  { ruc: '20369377142', name: 'RED VIAL 5 S.A.', tipo: 'PEAJE' },
  { ruc: '20505269650', name: 'AUTOPISTA DEL NORTE S.A.C.', tipo: 'PEAJE' },
  { ruc: '20509198207', name: 'RUTAS DE LIMA S.A.C.', tipo: 'PEAJE' },
  { ruc: '20524627310', name: 'LIMA EXPRESA S.A.C.', tipo: 'PEAJE' },
  { ruc: '20514659675', name: 'DEVIANDES PERU S.A.C.', tipo: 'PEAJE' },
  { ruc: '20517372587', name: 'COVIPERU S.A.', tipo: 'PEAJE' },
  { ruc: '20508843683', name: 'SURVIAL S.A.', tipo: 'PEAJE' },
  // Grifos / Combustible (Diésel, GNV, GNL)
  { ruc: '20601717591', name: 'INVERSIONES CHICLAYO E HIJOS S.A.C.', tipo: 'GRIFO' },
  { ruc: '20566041857', name: 'ARRESTALDI COMBUSTIBLES S.A.C.', tipo: 'GRIFO' },
  { ruc: '20512528458', name: 'COESTI S.A. (PRIMAX)', tipo: 'GRIFO' },
  { ruc: '20100128218', name: 'PETROLEOS DEL PERU - PETROPERU S.A.', tipo: 'GRIFO' },
  { ruc: '20330033313', name: 'REPSOL COMERCIAL S.A.C.', tipo: 'GRIFO' },
  { ruc: '20504743307', name: 'GAZEL PERU S.A.C. (GNV / GNL)', tipo: 'GRIFO', isGas: true },
  { ruc: '20516724749', name: 'EVA ENERGY S.A.C. (GNL)', tipo: 'GRIFO', isGas: true },
  { ruc: '20600978251', name: 'ESTACION DE SERVICIOS SAN JOSE S.A.C.', tipo: 'GRIFO' },
  // Otros servicios de ruta / Lavado / Mantenimiento (Módulo 4)
  { ruc: '10445396783', name: 'AARON SULLITA Q', tipo: 'LAVADO' },
  { ruc: '20601400231', name: 'ARKANO TRADING S.A.C.', tipo: 'LAVADO' },
  { ruc: '20455483507', name: 'AUTOMOTRIZ PANCHITO E.I.R.L.', tipo: 'MANTENIMIENTO' },
  { ruc: '20602451120', name: 'AUTOPARTES LIMPIAR S.A.C.', tipo: 'OTROS' },
  { ruc: '20611837265', name: 'BALBOA MOTORS S.A.C.', tipo: 'OTROS' },
  { ruc: '20548123901', name: 'SERVICIOS GENERALES RUTA PERU S.A.C.', tipo: 'OTROS' }
];

// Categorías de gasto que requieren registrar primero una Demora para habilitar su ítem PENDIENTE
const DEMORA_LINKED_CATEGORIES = ['GRIFO', 'LAVADO', 'MANTENIMIENTO', 'PARCHADO', 'UREA', 'BALSA'];

const DEMORA_MOTIVO_TO_CATEGORY = {
  'Demora por abastecimiento grifo': 'GRIFO',
  'Demora por Lavado': 'LAVADO',
  'Fallas mecánicas': 'MANTENIMIENTO',
  'Parchado de llantas': 'PARCHADO',
  'Demora por abastecimiento úrea': 'UREA',
  'Demora por balsa': 'BALSA'
};

const TERMINALES_LIST = [
  'HUACHIPA CO',
  'MAGDALENA DEL MAR',
  'AV. LA MARINA',
  'OVALO HUANCHACO CO',
  'EMANCIPACION CO DOS DE MAYO',
  'AV MEXICO CO',
  'AV. LAS PALMERAS',
  'TRUJILLO'
];

function getFreshRoutes(isDemo) {
  return {
    IDA: {
      title: 'IDA - HUACHIPA CO - LA MARINA - MAGDALENA',
      progNumber: '948836',
      status: 'PENDIENTE',
      kmInicio: '',
      kmFin: '',
      candados: '',
      candadosFin: '',
      montoInicial: 0,
      evidenciaAdjuntada: false,
      gastos: [],
      demoras: [],
      gastoSinDemoraLogged: {},
      escalas: [
        { name: 'HUACHIPA CO', isOrigin: true, isDest: false, status: 'PENDIENTE', km: '', llegada: null, salida: null, precinto: '2', embarcados: 97, grt: 95, llegadaPrev: '--:--', salidaPrev: '12:50' },
        { name: 'MAGDALENA DEL MAR', isOrigin: false, isDest: false, status: 'PENDIENTE', km: '', llegada: null, salida: null, precinto: '', embarcados: 0, grt: 0, llegadaPrev: '13:00', salidaPrev: '13:10' },
        { name: 'AV. LA MARINA', isOrigin: false, isDest: true, status: 'PENDIENTE', km: '', llegada: null, salida: null, precinto: '', embarcados: 0, grt: 0, llegadaPrev: '13:30', salidaPrev: '--:--' }
      ]
    },
    RET: {
      title: 'RET- LA MARINA - HUACHIPA 1',
      progNumber: '948836',
      status: 'BLOQUEADO',
      kmInicio: '',
      kmFin: '',
      candados: '',
      candadosFin: '',
      montoInicial: 0,
      evidenciaAdjuntada: false,
      gastos: [],
      demoras: [],
      gastoSinDemoraLogged: {},
      escalas: [
        { name: 'AV. LA MARINA', isOrigin: true, isDest: false, status: 'PENDIENTE', km: '', llegada: null, salida: null, precinto: '', embarcados: 370, grt: 368, llegadaPrev: '--:--', salidaPrev: '15:00' },
        { name: 'HUACHIPA CO', isOrigin: false, isDest: true, status: 'PENDIENTE', km: '', llegada: null, salida: null, precinto: '', embarcados: 0, grt: 0, llegadaPrev: '15:30', salidaPrev: '--:--' }
      ]
    }
  };
}

const app = {
  state: {
    isDemoMode: false,
    activeRouteKey: 'IDA',
    selectedEscalaIdx: 0,
    swipeTriggered: false,
    driverDni: '99999999',
    driverName: 'pruebashalom',
    driverCategoria: 'A3C',
    driverGrupo: 'HUACHIPA CO',
    driverPlaca: 'BFS-863',
    driverCelular: '',
    fotoTomada: false,
    fotoDataUrl: null,
    photoTarget: 'ESCALA',
    modoGuiado: false,
    guideModule: 'M1',
    currentStepIdx: 1,
    cameraStream: null,
    gastosReturnScreen: 'P04',
    listaGastosFilter: null,
    listaGastosReturnScreen: 'GASTOS-MENU',
    currentGastoCategory: 'PEAJE',
    editingGastoId: null,
    gastoModalidad: 'CONTADO',
    gastoProveedorSelected: null,
    gastoFotoUrl: null,
    grifoPracticeMode: 'DIESEL',
    grifoTicketUsed: false,
    activeDemoraId: null,
    demoraFotoUrl: null,
    incidenciaEscalaIdx: 0,
    androidAlertCallback: null,
    profiles: {},
    routes: getFreshRoutes(false)
  },

  init() {
    this.loadProfilesFromStorage();
    this.bindEvents();
    this.initFontSize();
    this.renderEscalasView();
    this.startClock();
    this.updateGuiaPaso();
    this.flushPendingErrors();

    // Limpiar cachés antiguos y forzar recarga inmediata cuando se actualiza el Service Worker
    if ('caches' in window) {
      caches.keys().then(keys => {
        keys.forEach(k => {
          if (k !== 'shalom-choferes-v26') {
            caches.delete(k);
          }
        });
      });
    }

    if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!refreshing) {
          refreshing = true;
          window.location.reload();
        }
      });
      navigator.serviceWorker.register('./sw.js?v=26', { updateViaCache: 'none' }).then(reg => {
        reg.update();
      }).catch(err => {
        console.log('SW no registrado:', err);
      });
    }
  },

  getNowDateStr() {
    if (this.state.isDemoMode) return '2026-06-19';
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  },

  getNowTimeStr(withSeconds = true) {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, '0');
    const min = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    return withSeconds ? `${hh}:${min}:${ss}` : `${hh}:${min}`;
  },

  startClock() {
    const updateTime = () => {
      const d = new Date();
      const shortTime = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const clockEl = document.getElementById('top-clock');
      if (clockEl) clockEl.innerText = shortTime;

      const dateStr = this.getNowDateStr();
      const fullTimeStr = this.state.isDemoMode ? '10:20:12' : this.getNowTimeStr(true);

      document.querySelectorAll('.live-date-label').forEach(el => {
        el.innerText = dateStr;
      });
      if (!this.state.isDemoMode) {
        document.querySelectorAll('.live-time-label').forEach(el => {
          el.innerText = fullTimeStr;
        });
        const gastoDt = document.getElementById('gasto-form-datetime');
        if (gastoDt) gastoDt.innerText = `${dateStr} ${fullTimeStr}`;
        const r = this.state.routes[this.state.activeRouteKey];
        if (r && r.status === 'PENDIENTE') {
          const p04InFecha = document.getElementById('p04-inicio-fecha');
          const p04InHora = document.getElementById('p04-inicio-hora');
          if (p04InFecha) p04InFecha.innerText = dateStr;
          if (p04InHora) p04InHora.innerText = fullTimeStr;
        }
        if (r && r.status !== 'COMPLETADO') {
          const p04FinFecha = document.getElementById('p04-fin-fecha');
          const p04FinHora = document.getElementById('p04-fin-hora');
          if (p04FinFecha) p04FinFecha.innerText = dateStr;
          if (p04FinHora) p04FinHora.innerText = fullTimeStr;
        }
      }
    };
    updateTime();
    setInterval(updateTime, 1000);
  },

  // ================== GESTIÓN DE PERFILES Y AUDITORÍA DE ERRORES ==================
  loadProfilesFromStorage() {
    try {
      const raw = localStorage.getItem('shalom_profiles_v1');
      this.state.profiles = raw ? JSON.parse(raw) : {};
    } catch (e) {
      this.state.profiles = {};
    }
  },

  saveProfilesToStorage() {
    try {
      localStorage.setItem('shalom_profiles_v1', JSON.stringify(this.state.profiles));
    } catch (e) {
      console.warn('No se pudo guardar en localStorage:', e);
    }
  },

  ensureProfile(dni, name) {
    const known = KNOWN_DRIVERS[dni] || {};
    const officialName = (name && !name.startsWith('CONDUCTOR DNI')) ? name : (known.name || name || `CONDUCTOR DNI ${dni}`);
    
    if (!this.state.profiles[dni]) {
      this.state.profiles[dni] = {
        dni,
        name: officialName,
        categoria: known.categoria || 'A3C',
        grupo: known.grupo || 'HUACHIPA CO',
        placa: known.placa || 'BFS-863',
        celular: known.celular || '',
        attempts: 1,
        errors: [],
        lastLogin: new Date().toISOString()
      };
    } else {
      if (officialName && !officialName.startsWith('CONDUCTOR DNI')) {
        this.state.profiles[dni].name = officialName;
      }
      if (known.celular && !this.state.profiles[dni].celular) {
        this.state.profiles[dni].celular = known.celular;
      }
      this.state.profiles[dni].lastLogin = new Date().toISOString();
    }
    this.saveProfilesToStorage();
    return this.state.profiles[dni];
  },

  recordError(code, title, detail, severity = 'GRAVE', screen = '') {
    const dni = this.state.driverDni || '99999999';
    const profile = this.ensureProfile(dni, this.state.driverName);
    const penalty = severity === 'CRÍTICO' ? -25 : (severity === 'GRAVE' ? -15 : (severity === 'MEDIO' ? -10 : -5));
    const errEntry = {
      id: Date.now() + Math.random().toString(36).slice(2, 6),
      timestamp: new Date().toISOString(),
      fecha: this.getNowDateStr(),
      hora: this.getNowTimeStr(true),
      dni: dni,
      nombre: this.state.driverName,
      placa: this.state.driverPlaca || 'BFS-863',
      ruta: this.state.activeRouteKey,
      pantalla: screen || this.state.activeRouteKey,
      codigo: code,
      gravedad: severity,
      descripcion: title,
      detalle: detail,
      penalizacion: penalty
    };
    profile.errors.unshift(errEntry);
    this.saveProfilesToStorage();
    this.updateTopErrorBadge();
    this.enqueuePendingError(errEntry);
    this.sendErrorToGoogleSheets(errEntry);
  },

  DEFAULT_WEBHOOK_URL: 'https://script.google.com/macros/s/AKfycbw3WvpKlowMz5voMLtnhX90D1VipStcnzlk1sqN19ifpG9TZxf2aLSspF6YYfvYUf5ddg/exec',

  enqueuePendingError(entry) {
    try {
      const q = JSON.parse(localStorage.getItem('shalom_pending_sheet_errors') || '[]');
      q.push(entry);
      localStorage.setItem('shalom_pending_sheet_errors', JSON.stringify(q));
    } catch (e) {}
  },

  flushPendingErrors() {
    const webhookUrl = localStorage.getItem('shalom_sheets_webhook_url') || this.DEFAULT_WEBHOOK_URL;
    if (!webhookUrl) return;
    try {
      const q = JSON.parse(localStorage.getItem('shalom_pending_sheet_errors') || '[]');
      if (!q.length) return;
      q.forEach(entry => this.sendErrorToGoogleSheets(entry, false));
      localStorage.setItem('shalom_pending_sheet_errors', '[]');
    } catch (e) {}
  },

  sendErrorToGoogleSheets(entry, canQueue = true) {
    const webhookUrl = localStorage.getItem('shalom_sheets_webhook_url') || this.DEFAULT_WEBHOOK_URL;
    if (!webhookUrl) return;
    try {
      fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry)
      }).catch(err => {
        console.warn('Error enviando a Google Sheets Webhook:', err);
      });
    } catch (e) {
      console.warn('Excepción enviando a Google Sheets:', e);
    }
  },

  configureSheetsWebhook() {
    const current = localStorage.getItem('shalom_sheets_webhook_url') || this.DEFAULT_WEBHOOK_URL || '';
    const pendingCount = (JSON.parse(localStorage.getItem('shalom_pending_sheet_errors') || '[]')).length;
    const val = prompt(
      `CONFIGURACIÓN DE GOOGLE SHEETS WEBHOOK\n\nEstado actual: ${current ? 'CONECTADO ✅' : 'SIN CONECTAR ⚠️'}\nErrores en cola pendientes: ${pendingCount}\n\nPegue la URL de la aplicación web de Google Apps Script (termina en /exec):\n(O deje en blanco para limpiar)`,
      current
    );
    if (val !== null) {
      const clean = val.trim();
      localStorage.setItem('shalom_sheets_webhook_url', clean);
      if (clean) {
        alert('URL de Webhook conectada exitosamente.\nSe sincronizarán los errores con la hoja de cálculo.');
        this.flushPendingErrors();
      } else {
        alert('Webhook desactivado.');
      }
    }
  },

  showOperativeErrorModal(title, message) {
    // Silenciado por requerimiento: los choferes no deben ver ninguna alerta de error en pantalla.
    // Los errores se registran únicamente en segundo plano hacia Google Sheets.
  },

  updateTopErrorBadge() {
    const dni = this.state.driverDni;
    const profile = this.state.profiles[dni];
    const count = profile && Array.isArray(profile.errors) ? profile.errors.length : 0;
    const badge = document.getElementById('top-error-badge');
    const countEl = document.getElementById('top-error-count');
    if (countEl) countEl.innerText = count;
    if (badge) {
      badge.classList.add('hidden');
      badge.classList.remove('flex');
    }
  },

  onLoginDniInput(val) {
    const errEl = document.getElementById('login-error-msg');
    if (errEl) errEl.classList.add('hidden');
  },

  fillQuickLogin(dni) {
    soundFx.tap();
    const uEl = document.getElementById('login-input-user');
    const pEl = document.getElementById('login-input-pass');
    if (uEl) uEl.value = dni;
    if (pEl) pEl.value = dni;
    this.onLoginDniInput(dni);
  },

  SHALOM_FLEET_PLACAS: [
    'BFS-863', 'CCY-904', 'BTR-721', 'D4O-812', 'C7M-745', 
    'B9V-834', 'AYI-890', 'F3U-789', 'T8C-942', 'V2K-815', 
    'B8Q-910', 'C5D-723', 'F8M-719', 'C3L-841', 'W2P-860'
  ],

  getRandomPlaca() {
    const list = this.SHALOM_FLEET_PLACAS;
    return list[Math.floor(Math.random() * list.length)];
  },

  async loginSubmit() {
    const user = (document.getElementById('login-input-user')?.value || '').trim();
    const pass = (document.getElementById('login-input-pass')?.value || '').trim();
    const errEl = document.getElementById('login-error-msg');
    const submitBtn = document.getElementById('btn-login-submit');

    if (!user) {
      document.getElementById('login-input-user')?.focus();
      return;
    }

    if (user !== pass) {
      this.state.driverDni = user;
      this.recordError(
        'ERR_LOGIN_FALLIDO',
        'Error de autenticación (DNI ≠ Contraseña)',
        `El usuario ingresó el DNI ${user} pero la clave no coincidió con su DNI.`,
        'LEVE',
        'LOGIN'
      );
    }

    if (errEl) errEl.classList.add('hidden');

    const isDemo = (user === '99999999');
    this.state.isDemoMode = false;
    this.state.driverDni = user;

    // Asignar placa aleatoria de la flota Shalom en cada inicio de sesión (incluyendo pruebashalom)
    const assignedPlaca = this.getRandomPlaca();

    const known = KNOWN_DRIVERS[user];
    const cachedName = this.state.profiles[user]?.name;
    const isCachedFallback = !cachedName || cachedName.startsWith('CONDUCTOR DNI');
    let resolvedName = isDemo
      ? 'pruebashalom'
      : (!isCachedFallback ? cachedName : ((known && known.name) || `CONDUCTOR DNI ${user}`));
    let resolvedCel = (known && known.celular) || '';
    let resolvedCat = (known && known.categoria) || 'A3C';
    let resolvedGrupo = (known && known.grupo) || 'HUACHIPA CO';

    if (!isDemo && this.DEFAULT_WEBHOOK_URL) {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner animate-spin mr-1"></i> VALIDANDO...';
      }
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2000);
        const res = await fetch(`${this.DEFAULT_WEBHOOK_URL}?action=getDriver&dni=${encodeURIComponent(user)}`, {
          signal: controller.signal
        });
        clearTimeout(timeoutId);
        if (res.ok) {
          const info = await res.json();
          if (info && info.found && info.name) {
            resolvedName = info.name;
            if (info.celular) resolvedCel = info.celular;
            if (info.categoria) resolvedCat = info.categoria;
            if (info.branch) resolvedGrupo = info.branch;
          }
        }
      } catch (e) {
        console.log('Driver remote lookup skipped or timeout:', e);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = 'INGRESAR';
        }
      }
    }

    const profile = this.ensureProfile(user, resolvedName);
    profile.placa = assignedPlaca;
    if (resolvedCel) profile.celular = resolvedCel;
    profile.categoria = resolvedCat;
    if (resolvedGrupo) profile.grupo = resolvedGrupo;

    this.state.driverName = profile.name;
    this.state.driverCategoria = profile.categoria;
    this.state.driverGrupo = profile.grupo;
    this.state.driverPlaca = profile.placa;
    this.state.driverCelular = profile.celular || '';

    // Reiniciar estado de rutas según el modo (Demo = valores predeterminados; Evaluación = campos vacíos)
    this.state.activeRouteKey = 'IDA';
    this.state.selectedEscalaIdx = 0;
    this.state.routes = getFreshRoutes(isDemo);

    this.syncDriverUI();
    this.updateTopErrorBadge();

    soundFx.success();
    this.showScreen('P01');

    // Mostrar popup oficial "Hola \n [NOMBRE COMPLETO]" (Frame 4 del video)
    const holaNameEl = document.getElementById('modal-hola-name');
    if (holaNameEl) holaNameEl.innerText = this.state.driverName;
    document.getElementById('modal-hola')?.classList.remove('hidden');
  },

  closeModalHola() {
    soundFx.tap();
    document.getElementById('modal-hola')?.classList.add('hidden');
  },

  logout() {
    soundFx.tap();
    this.showScreen('LOGIN');
  },

  syncDriverUI() {
    const dni = this.state.driverDni;
    const name = this.state.driverName;
    const placa = this.state.driverPlaca || 'BFS-863';
    const isDemo = this.state.isDemoMode;
    const dateStr = this.getNowDateStr();
    const timeStr = isDemo ? '10:20:20' : this.getNowTimeStr(true);

    // Subtítulo en Programación y vistas secundarias
    const subTitle = document.getElementById('p02-driver-subtitle');
    if (subTitle) subTitle.innerText = `${dni} - ${name} - Q${dni}`;

    document.querySelectorAll('.driver-header-subtitle').forEach(el => {
      el.innerText = `${dni} - ${name}`;
    });

    const pdfCond = document.getElementById('pdf-conductor-cell');
    if (pdfCond) pdfCond.innerText = name;

    // Tarjetas en P02
    const p02IdaFecha = document.getElementById('p02-ida-fecha');
    const p02RetFecha = document.getElementById('p02-ret-fecha');
    const p02IdaPlaca = document.getElementById('p02-ida-placa');
    const p02RetPlaca = document.getElementById('p02-ret-placa');

    if (p02IdaFecha) p02IdaFecha.innerText = isDemo ? '2026-06-19 10:00:00' : `${dateStr} 10:00:00`;
    if (p02RetFecha) p02RetFecha.innerText = isDemo ? '2026-06-19 12:50:06' : `${dateStr} 12:50:06`;
    if (p02IdaPlaca) p02IdaPlaca.innerText = placa;
    if (p02RetPlaca) p02RetPlaca.innerText = placa;

    // Resetear badges y botones swipe de tarjetas en P02
    const badgeIda = document.getElementById('badge-p02-ida');
    if (badgeIda) {
      badgeIda.innerText = 'PENDIENTE';
      badgeIda.className = 'px-2 py-0.5 rounded text-[10px] font-black bg-app-fucsia text-white';
    }
    const badgeRet = document.getElementById('badge-p02-ret');
    if (badgeRet) {
      badgeRet.innerText = 'BLOQUEADO';
      badgeRet.className = 'px-2 py-0.5 rounded text-[10px] font-black bg-slate-300 text-slate-600';
    }
    document.getElementById('card-p02-ret')?.classList.add('opacity-60');
    document.getElementById('p02-ida-details-closed')?.classList.add('hidden');
    document.getElementById('p02-ret-details-closed')?.classList.add('hidden');
    const difIda = document.getElementById('lbl-p02-ida-difkm');
    if (difIda) difIda.innerText = '0';
    const difRet = document.getElementById('lbl-p02-ret-difkm');
    if (difRet) difRet.innerText = '0';
    const galIda = document.getElementById('lbl-p02-ida-galones');
    if (galIda) galIda.innerText = '0';
    const galRet = document.getElementById('lbl-p02-ret-galones');
    if (galRet) galRet.innerText = '0';
    this.updateRouteSwipeActions('IDA');
    this.updateRouteSwipeActions('RET');

    // Datos de Chofer 1 en P04 (Inicio y Fin de Ruta)
    const p04Dni = document.getElementById('p04-driver-dni');
    const p04Name = document.getElementById('p04-driver-name');
    const p04FinDni = document.getElementById('p04-fin-driver-dni');
    const p04FinName = document.getElementById('p04-fin-driver-name');
    if (p04Dni) p04Dni.innerText = dni;
    if (p04Name) p04Name.innerText = name;
    if (p04FinDni) p04FinDni.innerText = dni;
    if (p04FinName) p04FinName.innerText = name;

    // Fechas y horas en P04
    const p04InFecha = document.getElementById('p04-inicio-fecha');
    const p04InHora = document.getElementById('p04-inicio-hora');
    const p04FinFecha = document.getElementById('p04-fin-fecha');
    const p04FinHora = document.getElementById('p04-fin-hora');
    if (p04InFecha) p04InFecha.innerText = dateStr;
    if (p04InHora) p04InHora.innerText = timeStr;
    if (p04FinFecha) p04FinFecha.innerText = dateStr;
    if (p04FinHora) p04FinHora.innerText = isDemo ? '12:34:45' : timeStr;

    const p04HeaderSub = document.getElementById('p04-header-sub');
    if (p04HeaderSub) p04HeaderSub.innerText = `- ${placa} - ${dateStr} 10:00:00`;
  },

  renderPerfilView() {
    const dni = this.state.driverDni;
    const profile = this.ensureProfile(dni, this.state.driverName);

    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.innerText = val;
    };
    setTxt('perfil-nombre', profile.name);
    setTxt('perfil-alias', profile.dni);
    setTxt('perfil-brevete', `Q${profile.dni}`);
    setTxt('perfil-categoria', profile.categoria || 'A2B');
    setTxt('perfil-grupo', profile.grupo || 'SUCURSALES-HUACHIPA');

    const celInput = document.getElementById('perfil-celular');
    if (celInput) celInput.value = profile.celular || '';
  },

  reiniciarIntentoConductor() {
    soundFx.tap();
    const dni = this.state.driverDni;
    const profile = this.ensureProfile(dni, this.state.driverName);
    profile.attempts = (profile.attempts || 1) + 1;
    this.saveProfilesToStorage();

    this.state.activeRouteKey = 'IDA';
    this.state.selectedEscalaIdx = 0;
    this.state.activeDemoraId = null;
    this.state.editingGastoId = null;
    this.removeDemoraFoto();
    this.removeGastoFoto();
    this.state.routes = getFreshRoutes(this.state.isDemoMode);
    this.syncDriverUI();
    this.renderPerfilView();
    this.openExitoModal('Se ha iniciado un nuevo intento con los campos en blanco para el conductor.', () => {
      this.showScreen('P02');
    });
  },

  limpiarErroresConductor() {
    soundFx.tap();
    const dni = this.state.driverDni;
    const profile = this.ensureProfile(dni, this.state.driverName);
    profile.errors = [];
    profile.attempts = 1;
    this.saveProfilesToStorage();
    this.updateTopErrorBadge();
    this.renderPerfilView();
  },

  showScreen(screenId) {
    this.closeAllSwipes();
    soundFx.tap();
    const allScreens = [
      'login', 'p01', 'p02', 'p04', 'p05', 'p07',
      'perfil', 'cargueros', 'pdf', 'cdtalleres', 'lavado', 'grifos', 'manifiesto', 'evaluaciones',
      'gastos-menu', 'gasto-form', 'lista-gastos', 'demora', 'lista-demoras'
    ];
    allScreens.forEach(s => {
      const el = document.getElementById(`view-${s}`);
      if (el) el.classList.add('hidden');
    });
    const norm = screenId.toLowerCase();
    const quickBar = document.getElementById('quick-modules-bar');
    if (quickBar) {
      quickBar.classList.toggle('hidden', norm === 'login');
    }
    if (norm === 'perfil') {
      this.renderPerfilView();
    }
    const target = document.getElementById(`view-${norm}`);
    if (target) {
      target.classList.remove('hidden');
      target.classList.remove('slide-in-right');
      void target.offsetWidth;
      target.classList.add('slide-in-right');
    }
    this.closeDropdown();
    this.updateGuiaPaso();
  },

  togglePassVisibility() {
    const passInput = document.getElementById('login-input-pass');
    const eye = document.getElementById('login-eye-icon');
    if (passInput.type === 'password') {
      passInput.type = 'text';
      eye.className = 'fa-solid fa-eye-slash text-xs';
    } else {
      passInput.type = 'password';
      eye.className = 'fa-solid fa-eye text-xs';
    }
  },

  showVideoModal() {
    soundFx.tap();
    document.getElementById('modal-videos').classList.remove('hidden');
  },

  setVideosTab(tab) {
    soundFx.tap();
    const isTrans = tab !== 'distribucion';
    document.getElementById('videos-panel-transporte')?.classList.toggle('hidden', !isTrans);
    document.getElementById('videos-panel-distribucion')?.classList.toggle('hidden', isTrans);
    const btnT = document.getElementById('btn-videos-tab-transporte');
    const btnD = document.getElementById('btn-videos-tab-distribucion');
    const activeCls = 'py-1.5 px-2 rounded-md text-[11px] font-bold bg-app-header text-white shadow-sm';
    const inactiveCls = 'py-1.5 px-2 rounded-md text-[11px] font-bold text-slate-600 hover:bg-white/70';
    if (btnT) btnT.className = isTrans ? activeCls : inactiveCls;
    if (btnD) btnD.className = isTrans ? inactiveCls : activeCls;
  },

  openEvaluacionModal() {
    soundFx.tap();
    document.getElementById('modal-evaluacion').classList.remove('hidden');
  },

  toggleMute() {
    soundFx.enabled = !soundFx.enabled;
    const icon = document.getElementById('btn-sound-icon');
    if (icon) {
      icon.className = soundFx.enabled ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark text-red-400';
    }
  },

  cycleFontSize() {
    const scales = ['1', '1.18', '1.35'];
    let cur = this.state.fontScale || '1';
    let idx = scales.indexOf(cur);
    let next = scales[(idx + 1) % scales.length];
    this.setFontSize(next);
  },

  setFontSize(val) {
    this.state.fontScale = val;
    document.documentElement.style.setProperty('--font-scale', val);
    const indicator = document.getElementById('font-size-indicator');
    const labels = { '1': 'A', '1.18': 'A+', '1.35': 'A++' };
    if (indicator) indicator.innerText = labels[val] || 'A';
    localStorage.setItem('shalom_font_scale', val);
    soundFx.tap();
  },

  initFontSize() {
    const saved = localStorage.getItem('shalom_font_scale') || '1';
    this.setFontSize(saved);
  },

  toggleFullscreen() {
    const box = document.getElementById('main-phone-box');
    if (box) {
      box.classList.toggle('fullscreen-mode');
    }
  },

  setGuideModule(mod) {
    soundFx.tap();
    this.state.guideModule = mod;
    ['M1', 'M2', 'M3', 'M4'].forEach(m => {
      const btn = document.getElementById(`btn-guide-${m.toLowerCase()}`);
      if (!btn) return;
      if (m === mod) {
        btn.className = 'px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-amber-500 text-white shadow-sm';
      } else {
        btn.className = 'px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-white/15 text-blue-100 hover:bg-white/25';
      }
    });
    // Si estamos en ticket de práctica grifo, mostrar hint en modo guiado
    const hintD = document.getElementById('ticket-hint-diesel');
    const hintG = document.getElementById('ticket-hint-gnv');
    if (hintD) hintD.classList.toggle('hidden', !this.state.modoGuiado);
    if (hintG) hintG.classList.toggle('hidden', !this.state.modoGuiado);
    this.updateGuiaPaso();
  },

  toggleModoGuiado() {
    this.state.modoGuiado = !this.state.modoGuiado;
    const banner = document.getElementById('training-guide-banner');
    if (banner) {
      banner.style.display = this.state.modoGuiado ? 'flex' : 'none';
    }
    const hintD = document.getElementById('ticket-hint-diesel');
    const hintG = document.getElementById('ticket-hint-gnv');
    if (hintD) hintD.classList.toggle('hidden', !this.state.modoGuiado);
    if (hintG) hintG.classList.toggle('hidden', !this.state.modoGuiado);
    this.updateGuiaPaso();
  },

  updateGuiaPaso() {
    const banner = document.getElementById('training-guide-banner');
    if (!this.state.modoGuiado) {
      document.querySelectorAll('.highlight-step').forEach(el => el.classList.remove('highlight-step'));
      if (banner) banner.style.display = 'none';
      return;
    }
    if (banner) banner.style.display = 'flex';

    const textEl = document.getElementById('guia-step-text');
    if (!textEl) return;

    document.querySelectorAll('.highlight-step').forEach(el => el.classList.remove('highlight-step'));

    const r = this.state.routes[this.state.activeRouteKey];
    const mod = this.state.guideModule || 'M1';
    let msg = '';

    const isVisible = id => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('hidden');
    };

    if (isVisible('view-login')) {
      msg = 'Ingresa tu DNI en Usuario y tu mismo DNI en Contraseña, luego pulsa INGRESAR.';
      document.getElementById('btn-login-submit')?.classList.add('highlight-step');
    } else if (isVisible('view-p01')) {
      msg = 'Selecciona "Programación" para iniciar tu ruta y practicar los 4 módulos.';
      document.getElementById('btn-to-programacion')?.classList.add('highlight-step');
    } else if (isVisible('view-p02')) {
      if (r.status === 'PENDIENTE') {
        msg = 'Desliza la tarjeta de RUTA IDA a la izquierda y pulsa INGRESAR.';
      } else if (r.status === 'PROCESO') {
        if (mod === 'M2') {
          msg = 'M2: Desliza la tarjeta EN PROCESO y pulsa GASTOS (o INGRESAR -> menú ⋮ -> Gastos).';
        } else if (mod === 'M4') {
          msg = 'M4: Desliza la tarjeta EN PROCESO y pulsa INGRESAR -> menú ⋮ -> Demora (Lavado/Mantenimiento/Parchado/Úrea/Balsa).';
        } else {
          msg = 'Continúa en la RUTA IDA: desliza a la izquierda y pulsa INGRESAR.';
        }
      } else {
        msg = '¡Ruta IDA completada! Ahora desliza el RETORNO y pulsa INGRESAR.';
      }
    } else if (isVisible('view-p04')) {
      if (r.status === 'PENDIENTE') {
        msg = 'Escribe el KILOMETRAJE inicial y N° CANDADOS, luego pulsa "GRABAR INICIO DE RUTA".';
        document.getElementById('btn-p04-grabar-inicio')?.classList.add('highlight-step');
      } else if (mod === 'M2') {
        msg = 'M2: Pulsa el menú de 3 puntos (⋮) y selecciona "Gastos" para registrar Peaje o Viáticos.';
        document.getElementById('btn-p04-menu')?.classList.add('highlight-step');
      } else if (mod === 'M3') {
        const hasGrifoPending = (r.gastos || []).some(g => g.categoria === 'GRIFO' && g.monto === 0);
        if (!hasGrifoPending) {
          msg = 'M3 (Paso 1): Pulsa ⋮ y elige "Demora" antes de registrar abastecimiento de grifo.';
        } else {
          msg = 'M3 (Paso 2): Ya registraste la demora. Ahora entra a ⋮ -> "Gastos" -> "GRIFO".';
        }
        document.getElementById('btn-p04-menu')?.classList.add('highlight-step');
      } else if (mod === 'M4') {
        const hasM4Pending = (r.gastos || []).some(g => ['LAVADO', 'MANTENIMIENTO', 'PARCHADO', 'UREA', 'BALSA'].includes(g.categoria) && Number(g.monto) === 0);
        if (hasM4Pending) {
          msg = 'M4 (Paso 2): Demora iniciada. Ahora entra a ⋮ -> "Gastos" -> elige tu categoría (LAVADO, MANTENIMIENTO, etc.).';
        } else if (this.state.activeDemoraId) {
          msg = 'M4 (Paso 3): Ya actualizaste el gasto. Ahora entra a ⋮ -> "Demora" y toca "FIN" para cerrarla.';
        } else {
          msg = 'M4 (Paso 1): Pulsa ⋮ y elige "Demora" (Lavado, Fallas mecánicas, Parchado, Úrea o Balsa) antes del gasto.';
        }
        document.getElementById('btn-p04-menu')?.classList.add('highlight-step');
      } else {
        const allEscalasDone = r.escalas.every(e => e.status === 'COMPLETADO');
        if (allEscalasDone && r.status !== 'COMPLETADO') {
          msg = 'Todas las escalas están completadas. Ingresa KM Final y pulsa "GRABAR FINAL DE RUTA".';
          document.getElementById('btn-p04-grabar-fin')?.classList.add('highlight-step');
        } else if (r.status === 'COMPLETADO') {
          msg = 'Ruta finalizada. Regresa a programación con la flecha izquierda.';
        } else {
          msg = 'Pulsa el menú de 3 puntos (arriba derecha) y elige "Hoja de ruta".';
          document.getElementById('btn-p04-menu')?.classList.add('highlight-step');
        }
      }
    } else if (isVisible('view-p05')) {
      const pendingEsc = r.escalas.find(e => e.status !== 'COMPLETADO');
      if (pendingEsc) {
        msg = `Desliza la escala "${pendingEsc.name}" a la izquierda y pulsa INGRESAR.`;
      } else {
        msg = 'Todas las escalas listas. Regresa con la flecha a Inicio/Fin.';
      }
    } else if (isVisible('view-p07')) {
      const esc = r.escalas[this.state.selectedEscalaIdx];
      if (esc.isOrigin && !r.evidenciaAdjuntada) {
        msg = 'Lámina 59: Adjunta la evidencia fotográfica antes de marcar SALIDA.';
        document.getElementById('btn-p07-adjuntar-evidencia')?.classList.add('highlight-step');
      } else if (esc.isOrigin && r.evidenciaAdjuntada && !esc.salida) {
        msg = 'Evidencia lista: Pulsa el botón fucsia de "SALIDA".';
        document.getElementById('p07-btn-box-salida')?.classList.add('highlight-step');
      } else if (!esc.isOrigin && !esc.isDest && !esc.llegada) {
        msg = 'Marca la "LLEGADA" a la agencia.';
        document.getElementById('p07-btn-box-llegada')?.classList.add('highlight-step');
      } else if (!esc.isOrigin && !esc.isDest && esc.llegada && !esc.salida) {
        msg = 'Marca la "SALIDA" de la agencia.';
        document.getElementById('p07-btn-box-salida')?.classList.add('highlight-step');
      } else if (esc.isDest && !esc.llegada) {
        msg = 'Marca la "LLEGADA" al destino final.';
        document.getElementById('p07-btn-box-llegada')?.classList.add('highlight-step');
      } else if (esc.isDest && esc.llegada && esc.status !== 'COMPLETADO') {
        msg = 'Primer Cierre (Lámina 60): Pulsa "CONFIRMAR CIERRE DE ESCALA".';
        document.getElementById('btn-p07-cierre-escala')?.classList.add('highlight-step');
      } else {
        msg = 'Escala finalizada. Regresa con la flecha superior.';
      }
    } else if (isVisible('view-gastos-menu')) {
      if (mod === 'M3') {
        const hasGrifo = (r.gastos || []).some(g => g.categoria === 'GRIFO');
        msg = hasGrifo
          ? 'M3: Entra a "GRIFO" para editar el abastecimiento generado por tu demora.'
          : 'M3: Recuerda registrar primero la Demora por abastecimiento grifo antes de entrar a GRIFO.';
        document.getElementById('btn-gasto-cat-grifo')?.classList.add('highlight-step');
      } else if (mod === 'M4') {
        const hasM4 = (r.gastos || []).some(g => ['LAVADO', 'MANTENIMIENTO', 'PARCHADO', 'UREA', 'BALSA'].includes(g.categoria));
        msg = hasM4
          ? 'M4: Entra a LAVADO, MANTENIMIENTO, PARCHADO, UREA o BALSA para editar el registro generado por tu demora.'
          : 'M4: Registra primero la Demora (Lavado, Fallas mecánicas, etc.) en ⋮ -> Demora antes de entrar a estas categorías.';
        document.getElementById('btn-gasto-cat-lavado')?.classList.add('highlight-step');
      } else {
        msg = 'M2: Selecciona "PEAJE" o "VIATICOS" para registrar tu gasto y foto de comprobante.';
        document.getElementById('btn-gasto-cat-peaje')?.classList.add('highlight-step');
      }
    } else if (isVisible('view-gasto-form')) {
      const cat = this.state.currentGastoCategory;
      if (cat === 'GRIFO') {
        msg = 'M3: Si es GNV/GNL, divide los m³ entre 3.785 antes de colocar GALONES. Adjunta foto y pulsa ACTUALIZAR GASTO.';
      } else if (cat === 'UREA') {
        msg = 'M4 Úrea: Selecciona proveedor, ingresa SERIE, N° DOC, GALONES y MONTO/COSTO, adjunta foto y pulsa ACTUALIZAR GASTO.';
      } else if (['LAVADO', 'MANTENIMIENTO', 'PARCHADO', 'BALSA'].includes(cat)) {
        msg = `M4 ${cat}: Ingresa SERIE, N° DOCUMENTO, PROVEEDOR (RUC/Nombre), MONTO, adjunta foto y pulsa ACTUALIZAR GASTO.`;
      } else if (cat === 'VIATICOS') {
        msg = 'M2 Viáticos: Ingresa MONTO, observaciones, adjunta foto del comprobante y pulsa REGISTRAR GASTO.';
      } else {
        msg = 'M2 Peaje: Ingresa SERIE, N° DOCUMENTO, PROVEEDOR, MONTO, adjunta foto y pulsa REGISTRAR GASTO.';
      }
    } else if (isVisible('view-lista-gastos')) {
      const fCat = this.state.listaGastosFilter;
      if (fCat && DEMORA_LINKED_CATEGORIES.includes(fCat)) {
        const items = (r.gastos || []).filter(g => g.categoria === fCat);
        const modTag = fCat === 'GRIFO' ? 'M3' : 'M4';
        const motivoMatch = Object.keys(DEMORA_MOTIVO_TO_CATEGORY).find(k => DEMORA_MOTIVO_TO_CATEGORY[k] === fCat) || 'la demora correspondiente';
        msg = items.length
          ? `${modTag}: Desliza el registro de ${fCat} hacia la izquierda y pulsa "Editar" (verde) o "Eliminar" (rojo).`
          : `${modTag}: Lista vacía porque falta registrar la Demora ("${motivoMatch}"). Regresa y abre Demora.`;
      } else {
        msg = 'Historial de gastos registrados con fecha, hora, monto y comprobante.';
      }
    } else if (isVisible('view-demora')) {
      if (!this.state.activeDemoraId) {
        msg = mod === 'M4'
          ? 'M4 (Paso 1): Elige Tipo ("Demora De Transporte"), Motivo ("Demora por Lavado", "Fallas mecánicas", "Parchado de llantas", etc.), terminales, Obs. y toca INICIO.'
          : 'M3 (Paso 1): Elige Tipo ("Demora De Transporte"), Motivo ("Demora por abastecimiento grifo"), terminales, pon "." en Obs. y toca INICIO.';
        document.getElementById('btn-demora-inicio')?.classList.add('highlight-step');
      } else {
        const pendingItem = (r.gastos || []).some(g => g.demoraId === this.state.activeDemoraId && g.estado === 'PENDIENTE');
        if (pendingItem) {
          msg = `${mod === 'M4' ? 'M4' : 'M3'} (Paso 2): Demora iniciada. Ve a Gastos, edita el registro PENDIENTE y luego vuelve aquí para tocar FIN.`;
        } else {
          msg = `${mod === 'M4' ? 'M4' : 'M3'} (Paso final): Al terminar, toca la tarjeta rosa "FIN" para cerrar la demora.`;
          document.getElementById('btn-demora-fin')?.classList.add('highlight-step');
        }
      }
    } else if (isVisible('view-perfil')) {
      msg = 'Aquí puedes consultar los datos del conductor y el vehículo asignado.';
    } else {
      msg = 'Módulo informativo oficial de Shalom Choferes.';
    }

    textEl.innerText = msg;
  },

  closeAllSwipes() {
    document.querySelectorAll('.swipe-row').forEach(row => {
      row.classList.remove('open-programacion', 'open-escalas', 'open-gastos');
    });
  },

  bindEvents() {
    document.getElementById('btn-to-programacion')?.addEventListener('click', () => this.showScreen('P02'));
    document.getElementById('btn-back-to-p01')?.addEventListener('click', () => this.showScreen('P01'));

    document.getElementById('btn-p04-menu')?.addEventListener('click', (e) => {
      e.stopPropagation();
      soundFx.tap();
      document.getElementById('dropdown-p04-menu')?.classList.toggle('hidden');
    });
    window.addEventListener('click', () => this.closeDropdown());

    document.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.swipe-btns')) return;
      const hasOpen = document.querySelector('.swipe-row.open-programacion, .swipe-row.open-escalas, .swipe-row.open-gastos');
      if (hasOpen && !e.target.closest('.swipe-row.open-programacion, .swipe-row.open-escalas, .swipe-row.open-gastos')) {
        this.closeAllSwipes();
        haptics.light();
      }
    });

    this.initSwipeHandlers();
  },

  closeDropdown() {
    const dd = document.getElementById('dropdown-p04-menu');
    if (dd) dd.classList.add('hidden');
  },

  goToHojaRuta() {
    this.closeDropdown();
    this.closeAllSwipes();
    const r = this.state.routes[this.state.activeRouteKey];
    if (r.status === 'PENDIENTE') {
      this.recordError(
        'ERR_HOJA_RUTA_SIN_INICIO',
        'Intentó abrir Hoja de Ruta sin grabar Inicio de Ruta',
        `El conductor intentó entrar a las escalas de ${this.state.activeRouteKey} antes de grabar el Inicio de Ruta (kilometraje y candados).`,
        'GRAVE',
        'P04_INICIO_RUTA'
      );
    }
    document.getElementById('modal-p03')?.classList.add('hidden');
    document.getElementById('modal-confirm-inicio')?.classList.add('hidden');
    this.renderEscalasView();
    this.showScreen('P05');
  },

  initSwipeHandlers() {
    document.querySelectorAll('.swipe-row').forEach(row => {
      if (row.dataset.swipeBound === 'true') return;
      row.dataset.swipeBound = 'true';

      let startX = 0;
      let startY = 0;
      let currentX = 0;
      let isMoving = false;

      row.addEventListener('touchstart', e => {
        if (e.target.closest('.swipe-btns')) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        currentX = startX;
        isMoving = false;
      }, { passive: true });

      row.addEventListener('touchmove', e => {
        if (e.target.closest('.swipe-btns')) return;
        currentX = e.touches[0].clientX;
        const diffX = startX - currentX;
        const diffY = Math.abs(startY - e.touches[0].clientY);
        if (diffY > Math.abs(diffX) && !isMoving) return;

        isMoving = true;
        const cls = row.classList.contains('escala-row')
          ? 'open-escalas'
          : (row.classList.contains('gasto-row') ? 'open-gastos' : 'open-programacion');
        const isOpen = row.classList.contains(cls);

        if (diffX > 30) {
          if (!isOpen) {
            this.closeAllSwipes();
            row.classList.add(cls);
            haptics.light();
          }
          this.state.swipeTriggered = true;
        } else if (diffX < -15) {
          if (isOpen) {
            row.classList.remove(cls);
            haptics.light();
          }
          this.state.swipeTriggered = true;
        }
      }, { passive: true });

      row.addEventListener('touchend', e => {
        if (e.target.closest('.swipe-btns')) return;
        const diffX = startX - currentX;
        const cls = row.classList.contains('escala-row')
          ? 'open-escalas'
          : (row.classList.contains('gasto-row') ? 'open-gastos' : 'open-programacion');
        if (diffX < -15 && row.classList.contains(cls)) {
          row.classList.remove(cls);
          haptics.light();
        }
        setTimeout(() => { this.state.swipeTriggered = false; }, 100);
      });

      let isDown = false;
      row.addEventListener('mousedown', e => {
        if (e.target.closest('.swipe-btns')) return;
        isDown = true;
        startX = e.clientX;
      });

      window.addEventListener('mousemove', e => {
        if (!isDown) return;
        const diffX = startX - e.clientX;
        const cls = row.classList.contains('escala-row')
          ? 'open-escalas'
          : (row.classList.contains('gasto-row') ? 'open-gastos' : 'open-programacion');

        if (diffX > 25) {
          this.closeAllSwipes();
          row.classList.add(cls);
          isDown = false;
          this.state.swipeTriggered = true;
          haptics.light();
        } else if (diffX < -15) {
          row.classList.remove(cls);
          isDown = false;
          this.state.swipeTriggered = true;
          haptics.light();
        }
      });

      window.addEventListener('mouseup', () => {
        isDown = false;
        if (this.state.swipeTriggered) {
          setTimeout(() => { this.state.swipeTriggered = false; }, 150);
        }
      });
    });
  },

  handleCardClick(event, routeKey) {
    // Solo permitir abrir deslizando (swipe); al hacer clic simple no se abre la pestaña de ingreso
    if (event && event.target && event.target.closest('.swipe-btns')) return;
    if (this.state.swipeTriggered) return;
  },

  handleEscalaCardClick(event, idx) {
    // Solo permitir abrir deslizando (swipe); al hacer clic simple no se abre la pestaña de ingreso
    if (event && event.target && event.target.closest('.swipe-btns')) return;
    if (this.state.swipeTriggered) return;
  },

  actionProgramacionIngresar(routeKey) {
    this.closeAllSwipes();
    const r = this.state.routes[routeKey];
    if (r.status === 'BLOQUEADO') {
      this.recordError(
        'ERR_RUTA_RETORNO_BLOQUEADA',
        'Intentó ingresar a RUTA RETORNO sin cerrar RUTA IDA',
        'El conductor intentó abrir la programación de RETORNO cuando la RUTA IDA aún no ha sido completada (Lámina 62).',
        'GRAVE',
        'P02_PROGRAMACION'
      );
      r.status = 'PENDIENTE';
    }
    soundFx.tap();
    this.state.activeRouteKey = routeKey;

    if (r.status === 'PENDIENTE') {
      const p03Txt = document.getElementById('modal-p03-text');
      if (p03Txt) p03Txt.innerText = `Está seguro iniciar la ruta: ${r.title} se registrará la fecha y hora.`;
      document.getElementById('modal-p03')?.classList.remove('hidden');
    } else {
      this.setupP04();
      this.showScreen('P04');
    }
  },

  confirmModalP03() {
    soundFx.tap();
    document.getElementById('modal-p03')?.classList.add('hidden');
    this.setupP04();
    this.showScreen('P04');
  },

  enableEditKmInicio() {
    soundFx.tap();
    const kmIn = document.getElementById('input-p04-km-inicio');
    if (kmIn) {
      kmIn.disabled = false;
      kmIn.focus();
    }
  },

  enableEditKmFin() {
    soundFx.tap();
    const kmFin = document.getElementById('input-p04-km-fin');
    if (kmFin) {
      kmFin.disabled = false;
      kmFin.focus();
    }
  },

  setupP04() {
    const r = this.state.routes[this.state.activeRouteKey];
    const hTitle = document.getElementById('p04-header-title');
    if (hTitle) {
      hTitle.innerText = this.state.activeRouteKey === 'IDA' ? 'IDA - HUACHIPA CO - LA MA...' : 'RET - LA MARINA - HUACHIPA 1';
    }
    const hSub = document.getElementById('p04-header-sub');
    if (hSub) {
      hSub.innerText = `- ${this.state.driverPlaca || 'BFS-863'} - ${this.getNowDateStr()} 10:00:00`;
    }

    const kmIn = document.getElementById('input-p04-km-inicio');
    if (kmIn) kmIn.value = r.kmInicio !== undefined && r.kmInicio !== null ? r.kmInicio : '';
    const canIn = document.getElementById('input-p04-candados-inicio');
    if (canIn) canIn.value = r.candados !== undefined && r.candados !== null ? r.candados : '';

    const btnGrabarInicio = document.getElementById('btn-p04-grabar-inicio');
    const pencilInicio = document.getElementById('p04-pencil-inicio');

    const montoInicioEl = document.getElementById('input-p04-monto-inicio');
    const montoFinEl = document.getElementById('input-p04-monto-fin');
    const montoIniVal = Number(r.montoInicial || 0);
    const totalContado = (r.gastos || [])
      .filter(g => g.modalidad === 'CONTADO' && Number(g.monto) > 0)
      .reduce((acc, g) => acc + Number(g.monto), 0);
    if (montoInicioEl) montoInicioEl.value = montoIniVal.toFixed(2);
    if (montoFinEl) {
      montoFinEl.value = totalContado > 0 ? (montoIniVal - totalContado).toFixed(0) : '0';
    }

    if (r.status === 'PROCESO' || r.status === 'COMPLETADO') {
      pencilInicio?.classList.remove('hidden');
      btnGrabarInicio?.classList.add('bg-slate-400', 'cursor-not-allowed');
      if (btnGrabarInicio) btnGrabarInicio.disabled = true;
    } else {
      pencilInicio?.classList.add('hidden');
      btnGrabarInicio?.classList.remove('bg-slate-400', 'cursor-not-allowed');
      if (btnGrabarInicio) btnGrabarInicio.disabled = false;
    }

    const boxFin = document.getElementById('box-p04-fin-ruta');
    const btnFin = document.getElementById('btn-p04-grabar-fin');
    const kmFinInput = document.getElementById('input-p04-km-fin');
    const candadosFinInput = document.getElementById('input-p04-candados-fin');
    const pencilFin = document.getElementById('p04-pencil-fin');

    if (r.status !== 'COMPLETADO') {
      boxFin?.classList.remove('opacity-50');
      if (kmFinInput) {
        kmFinInput.disabled = false;
        kmFinInput.value = r.kmFin !== undefined && r.kmFin !== null ? r.kmFin : '';
      }
      if (candadosFinInput) {
        candadosFinInput.disabled = false;
        candadosFinInput.value = r.candadosFin !== undefined && r.candadosFin !== null ? r.candadosFin : '';
      }
      if (btnFin) {
        btnFin.classList.remove('bg-slate-400', 'cursor-not-allowed');
        btnFin.classList.add('bg-app-header', 'hover:bg-blue-900');
      }
      pencilFin?.classList.add('hidden');
    } else {
      boxFin?.classList.remove('opacity-50');
      pencilFin?.classList.remove('hidden');
      if (kmFinInput) kmFinInput.disabled = true;
      if (candadosFinInput) candadosFinInput.disabled = true;
      if (btnFin) {
        btnFin.classList.add('bg-slate-400', 'cursor-not-allowed');
      }
    }

    this.updateGuiaPaso();
  },

  submitP04Inicio() {
    const r = this.state.routes[this.state.activeRouteKey];
    if (r.status !== 'PENDIENTE') return;

    const kmVal = (document.getElementById('input-p04-km-inicio')?.value || '').trim();
    const canVal = (document.getElementById('input-p04-candados-inicio')?.value || '').trim();

    if (!kmVal || isNaN(Number(kmVal)) || Number(kmVal) <= 0) {
      this.recordError(
        'ERR_KM_INICIO_VACIO',
        'Intentó grabar Inicio de Ruta sin Kilometraje válido',
        `El conductor presionó GRABAR INICIO DE RUTA dejando el campo KILOMETRAJE vacío o en cero (${kmVal || 'vacío'}).`,
        'MEDIO',
        'P04_INICIO_RUTA'
      );
    }

    if (canVal === '' || isNaN(Number(canVal)) || Number(canVal) < 0) {
      this.recordError(
        'ERR_CANDADOS_INICIO_VACIO',
        'Intentó grabar Inicio de Ruta sin N° de Candados',
        'El conductor presionó GRABAR INICIO DE RUTA sin registrar la cantidad de candados.',
        'MEDIO',
        'P04_INICIO_RUTA'
      );
    }

    // Si estamos en RETORNO, validar que el KM de inicio no sea menor al KM final de IDA
    if (this.state.activeRouteKey === 'RET') {
      const idaFinKm = Number(this.state.routes.IDA.kmFin) || 0;
      if (idaFinKm > 0 && kmVal !== '' && Number(kmVal) > 0 && Number(kmVal) < idaFinKm) {
        this.recordError(
          'ERR_KM_INICIO_RET_INCOHERENTE',
          'Kilometraje inicial de Retorno menor al final de Ida',
          `Ingresó ${kmVal} Km en inicio de Retorno, el cual es menor al Km final de Ida (${idaFinKm} Km).`,
          'GRAVE',
          'P04_INICIO_RUTA'
        );
      }
    }

    r.kmInicio = (kmVal !== '' && !isNaN(Number(kmVal))) ? Number(kmVal) : '';
    r.candados = (canVal !== '' && !isNaN(Number(canVal))) ? Number(canVal) : '';
    // En la primera escala (Origen), su KM base es el KM de inicio de ruta
    if (r.escalas && r.escalas[0] && r.kmInicio !== '') {
      r.escalas[0].km = r.kmInicio;
    }

    soundFx.tap();
    const txt = document.getElementById('modal-confirm-inicio-txt');
    if (txt) txt.innerText = `Está seguro iniciar el proceso de INICIO DE RUTA ${r.title}`;
    document.getElementById('modal-confirm-inicio')?.classList.remove('hidden');
  },

  confirmarInicioDefinitivo() {
    document.getElementById('modal-confirm-inicio')?.classList.add('hidden');
    const r = this.state.routes[this.state.activeRouteKey];
    r.status = 'PROCESO';

    const p04InFecha = document.getElementById('p04-inicio-fecha');
    const p04InHora = document.getElementById('p04-inicio-hora');
    if (p04InFecha) p04InFecha.innerText = this.getNowDateStr();
    if (p04InHora) p04InHora.innerText = this.state.isDemoMode ? '10:20:20' : this.getNowTimeStr(true);

    if (this.state.activeRouteKey === 'IDA') {
      const badge = document.getElementById('badge-p02-ida');
      if (badge) {
        badge.innerText = 'PROCESO';
        badge.className = 'px-2 py-0.5 rounded text-[10px] font-black bg-app-ambar text-white';
      }
      const difKm = document.getElementById('lbl-p02-ida-difkm');
      if (difKm) difKm.innerText = `${r.kmInicio}`;
    } else {
      const badge = document.getElementById('badge-p02-ret');
      if (badge) {
        badge.innerText = 'PROCESO';
        badge.className = 'px-2 py-0.5 rounded text-[10px] font-black bg-app-ambar text-white';
      }
      const difKm = document.getElementById('lbl-p02-ret-difkm');
      if (difKm) difKm.innerText = `${r.kmInicio}`;
    }

    this.updateRouteSwipeActions(this.state.activeRouteKey);
    this.setupP04();
    this.openExitoModal('Inicio de ruta registrado con éxito.', () => {});
  },

  renderEscalasView() {
    const r = this.state.routes[this.state.activeRouteKey];
    const container = document.getElementById('p05-escalas-list');
    if (!container) return;
    container.innerHTML = '';
    const sub = document.getElementById('p05-subtitle');
    const placa = this.state.driverPlaca || 'BFS-863';
    if (sub) sub.innerText = `${placa} - ${r.title}`;

    r.escalas.forEach((esc, idx) => {
      const card = document.createElement('div');
      const isDone = esc.status === 'COMPLETADO';
      const multiCls = isDone ? 'escala-multi-2' : 'escala-multi-3';
      card.className = `swipe-row escala-row ${multiCls} rounded-md shadow-sm border border-slate-200 bg-white`;

      let badgeBg = 'bg-[#E0226C] text-white';
      if (esc.status === 'PROCESO') badgeBg = 'bg-app-ambar text-white';
      if (esc.status === 'COMPLETADO') badgeBg = 'bg-app-verde text-white';

      const kmLabel = esc.km !== '' && esc.km !== null && esc.km !== undefined ? `${esc.km} Km` : '';
      const cancelLabel = esc.status === 'PROCESO' ? 'CANCELAR' : 'OMITIR';
      const cancelIcon = esc.status === 'PROCESO' ? 'fa-circle-xmark' : 'fa-ban';

      card.innerHTML = `
        <div class="swipe-btns">
          <button onclick="app.actionEscalaClick(${idx})" class="bg-[#2196F3] hover:bg-[#1E88E5] text-white px-1 font-medium text-[10px] flex flex-col items-center justify-center space-y-1">
            <i class="fa-solid fa-arrow-right text-sm"></i>
            <span>INGRESAR</span>
          </button>
          <button onclick="app.openIncidenciaEscala(${idx})" class="bg-[#3949AB] hover:bg-[#303F9F] text-white px-1 font-medium text-[10px] flex flex-col items-center justify-center space-y-1">
            <i class="fa-solid fa-triangle-exclamation text-sm"></i>
            <span>INCIDENCIAS</span>
          </button>
          ${!isDone ? `
          <button onclick="app.actionOmitirEscala(${idx})" class="bg-[#E53935] hover:bg-[#C62828] text-white px-1 font-medium text-[10px] flex flex-col items-center justify-center space-y-1">
            <i class="fa-solid ${cancelIcon} text-sm"></i>
            <span>${cancelLabel}</span>
          </button>` : ''}
        </div>

        <div onclick="app.handleEscalaCardClick(event, ${idx})" class="swipe-body p-3.5 space-y-2.5 bg-white">
          <div class="flex justify-between items-start">
            <span class="px-2.5 py-1 rounded bg-[#5A7190] text-white text-[11px] font-normal uppercase tracking-wide">
              ${esc.name}
            </span>
            <span class="px-2.5 py-1 rounded text-[10px] font-normal uppercase ${badgeBg}">
              ${esc.status}
            </span>
          </div>

          <div class="text-[11px] font-bold text-slate-900 flex items-center space-x-1.5">
            <i class="fa-solid fa-arrow-up-right-from-square text-xs text-slate-900"></i>
            ${kmLabel ? `<span class="font-mono">${kmLabel}</span>` : ''}
          </div>

          <div class="bg-[#E2E3E5] rounded-2xl p-3 grid grid-cols-2 gap-y-2.5 gap-x-2 text-[10px]">
            <div>
              <span class="text-[#1E88E5] font-normal block text-[10px]">&rsaquo; LLEGADA ESTABLECIDA</span>
              <span class="text-slate-700 font-mono pl-2">${esc.llegadaPrev && esc.llegadaPrev !== '--:--' ? esc.llegadaPrev : ''}</span>
            </div>
            <div>
              <span class="text-[#1E88E5] font-normal block text-[10px]">&rsaquo; LLEGADA REAL</span>
              <span class="text-slate-700 font-mono pl-2">${esc.llegada ? esc.llegada.time : ''}</span>
            </div>
            <div>
              <span class="text-[#1E88E5] font-normal block text-[10px]">&rsaquo; SALIDA ESTABLECIDA</span>
              <span class="text-slate-700 font-mono pl-2">${esc.salidaPrev && esc.salidaPrev !== '--:--' ? esc.salidaPrev : ''}</span>
            </div>
            <div>
              <span class="text-[#1E88E5] font-normal block text-[10px]">&rsaquo; SALIDA REAL</span>
              <span class="text-slate-700 font-mono pl-2">${esc.salida ? esc.salida.time : ''}</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-x-2 gap-y-1 text-[10px] text-[#335DA5] pt-0.5">
            <span>T. ATENCIÓN ESTABLECIDA: -</span>
            <span>REAL: -</span>
            <span>TRÁNSITO PROPUESTO: -</span>
            <span>REAL: -</span>
          </div>

          <div class="grid grid-cols-2 gap-2 text-center pt-1">
            <div>
              <span class="text-[10px] text-[#FB8C00] font-normal block uppercase">CANT. EMBARCADOS:</span>
              <div class="mt-1 py-1 px-5 bg-[#C2E7EF] rounded-lg text-slate-700 font-normal text-xs inline-block min-w-[54px]">
                ${esc.embarcados}
              </div>
            </div>
            <div>
              <span class="text-[10px] text-[#FB8C00] font-normal block uppercase">CANT. GRT EMITIDAS:</span>
              <div class="mt-1 py-1 px-5 bg-[#C2E7EF] rounded-lg text-slate-700 font-normal text-xs inline-block min-w-[54px]">
                ${esc.grt}
              </div>
            </div>
          </div>
        </div>
      `;
      container.appendChild(card);
    });

    this.initSwipeHandlers();
    this.updateGuiaPaso();
  },

  actionEscalaClick(idx) {
    this.closeAllSwipes();
    const r = this.state.routes[this.state.activeRouteKey];
    const esc = r.escalas[idx];

    // Validación extraída del APK oficial (libapp.so):
    // Validación extraída del APK oficial (libapp.so):
    // Registra silenciosamente si intenta iniciar una escala posterior sin haber completado la anterior
    for (let i = 0; i < idx; i++) {
      if (r.escalas[i].status !== 'COMPLETADO') {
        this.recordError(
          'ERR_ORDEN_ESCALAS',
          `Intentó ingresar a "${esc.name}" sin completar "${r.escalas[i].name}"`,
          `Mensaje oficial de la app: "No puede ingresar porque aun tiene una ESCALA en PROCESO" (${r.escalas[i].name} está ${r.escalas[i].status}).`,
          'GRAVE',
          'P05_ESCALAS'
        );
        break;
      }
    }

    this.state.selectedEscalaIdx = idx;
    soundFx.tap();

    if (esc.status === 'PENDIENTE') {
      const p06Txt = document.getElementById('modal-p06-text');
      if (p06Txt) p06Txt.innerText = `Está seguro iniciar la escala: ${esc.name} se dará inicio a la escala esta acción es irreversible.`;
      document.getElementById('modal-p06')?.classList.remove('hidden');
    } else {
      this.setupP07();
      this.showScreen('P07');
    }
  },

  confirmarInicioEscala() {
    soundFx.tap();
    document.getElementById('modal-p06')?.classList.add('hidden');
    const r = this.state.routes[this.state.activeRouteKey];
    const esc = r.escalas[this.state.selectedEscalaIdx];
    esc.status = 'PROCESO';
    this.setupP07();
    this.showScreen('P07');
  },

  setupP07() {
    const r = this.state.routes[this.state.activeRouteKey];
    const esc = r.escalas[this.state.selectedEscalaIdx];
    const dateStr = this.getNowDateStr();

    const titleEl = document.getElementById('p07-title');
    if (titleEl) titleEl.innerText = `ESCALA: ${esc.name}`;
    const subEl = document.getElementById('p07-sub');
    if (subEl) subEl.innerText = `- ${r.title}`;
    const bultosEl = document.getElementById('p07-bultos-text');
    if (bultosEl) bultosEl.innerText = `${esc.embarcados} Paquetes ${esc.grt} Guias`;

    const embFecha = document.getElementById('p07-embarque-fecha');
    const desFecha = document.getElementById('p07-desembarque-fecha');
    if (embFecha) embFecha.innerText = dateStr;
    if (desFecha) desFecha.innerText = dateStr;

    const boxLlegada = document.getElementById('p07-btn-box-llegada');
    const boxSalida = document.getElementById('p07-btn-box-salida');
    const btnCierre = document.getElementById('btn-p07-cierre-escala');
    const btnEvidencia = document.getElementById('btn-p07-adjuntar-evidencia');
    const boxEvidenciaStatus = document.getElementById('box-evidencia-status');

    // Estado del botón y badge de Evidencia (Sólo origen requiere evidencia según Canva 59)
    if (esc.isOrigin) {
      btnEvidencia?.classList.remove('hidden');
      if (r.evidenciaAdjuntada) {
        boxEvidenciaStatus?.classList.remove('hidden');
      } else {
        boxEvidenciaStatus?.classList.add('hidden');
      }
    } else {
      btnEvidencia?.classList.add('hidden');
      boxEvidenciaStatus?.classList.add('hidden');
    }

    const kmDisplay = (esc.km !== '' && esc.km !== null && esc.km !== undefined) ? `${esc.km}Km` : '-- Km';

    // LLEGADA
    if (esc.isOrigin) {
      if (boxLlegada) {
        boxLlegada.className = 'p-2.5 rounded-xl bg-slate-300 text-slate-500 cursor-not-allowed text-left flex flex-col justify-between h-20';
        boxLlegada.disabled = true;
      }
      document.getElementById('p07-txt-llegada-fecha').innerText = dateStr;
      document.getElementById('p07-txt-llegada-hora').innerText = '--:--';
      document.getElementById('p07-txt-llegada-km').innerText = 'N/A';
    } else if (esc.llegada) {
      if (boxLlegada) {
        boxLlegada.className = 'p-2.5 rounded-xl bg-slate-300 text-slate-600 cursor-not-allowed text-left flex flex-col justify-between h-20 shadow-none';
        boxLlegada.disabled = true;
      }
      document.getElementById('p07-txt-llegada-fecha').innerText = dateStr;
      document.getElementById('p07-txt-llegada-hora').innerText = esc.llegada.time;
      document.getElementById('p07-txt-llegada-km').innerText = `${esc.llegada.km || esc.km}Km`;
    } else {
      if (boxLlegada) {
        boxLlegada.className = 'p-2.5 rounded-xl bg-app-llegada text-white text-left shadow flex flex-col justify-between h-20 active:scale-95';
        boxLlegada.disabled = false;
      }
      document.getElementById('p07-txt-llegada-fecha').innerText = dateStr;
      document.getElementById('p07-txt-llegada-hora').innerText = this.state.isDemoMode ? '12:01' : this.getNowTimeStr(false);
      document.getElementById('p07-txt-llegada-km').innerText = kmDisplay;
    }

    // SALIDA Y BOTÓN DE CIERRE
    if (esc.isDest) {
      if (boxSalida) {
        boxSalida.className = 'p-2.5 rounded-xl bg-slate-300 text-slate-500 cursor-not-allowed text-left flex flex-col justify-between h-20';
        boxSalida.disabled = true;
      }
      document.getElementById('p07-txt-salida-fecha').innerText = dateStr;
      document.getElementById('p07-txt-salida-hora').innerText = '--:--';
      document.getElementById('p07-txt-salida-km').innerText = 'N/A';
      if (esc.status !== 'COMPLETADO') {
        btnCierre?.classList.remove('hidden');
      } else {
        btnCierre?.classList.add('hidden');
      }
    } else if (esc.salida) {
      if (boxSalida) {
        boxSalida.className = 'p-2.5 rounded-xl bg-slate-300 text-slate-600 cursor-not-allowed text-left flex flex-col justify-between h-20 shadow-none';
        boxSalida.disabled = true;
      }
      btnCierre?.classList.add('hidden');
      document.getElementById('p07-txt-salida-fecha').innerText = dateStr;
      document.getElementById('p07-txt-salida-hora').innerText = esc.salida.time;
      document.getElementById('p07-txt-salida-km').innerText = `${esc.salida.km || esc.km}Km`;
    } else {
      if (boxSalida) {
        boxSalida.className = 'p-2.5 rounded-xl bg-app-fucsia text-white text-left shadow flex flex-col justify-between h-20 active:scale-95';
        boxSalida.disabled = false;
      }
      btnCierre?.classList.add('hidden');
      document.getElementById('p07-txt-salida-fecha').innerText = dateStr;
      document.getElementById('p07-txt-salida-hora').innerText = this.state.isDemoMode ? '12:01' : this.getNowTimeStr(false);
      document.getElementById('p07-txt-salida-km').innerText = kmDisplay;
    }

    this.updateGuiaPaso();
  },

  getMinAllowedKmForEscala(idx, isSalida = false) {
    const r = this.state.routes[this.state.activeRouteKey];
    const esc = r.escalas[idx];
    if (isSalida && esc.llegada && esc.llegada.km) {
      return Number(esc.llegada.km);
    }
    if (idx > 0) {
      const prev = r.escalas[idx - 1];
      if (prev.salida && prev.salida.km) return Number(prev.salida.km);
      if (prev.llegada && prev.llegada.km) return Number(prev.llegada.km);
      if (prev.km) return Number(prev.km);
    }
    return Number(r.kmInicio) || 0;
  },

  handleLlegadaClick() {
    const r = this.state.routes[this.state.activeRouteKey];
    const esc = r.escalas[this.state.selectedEscalaIdx];
    if (esc.isOrigin || esc.llegada) return;

    soundFx.tap();
    document.getElementById('modal-p08-title').innerText = `LLEGADA: ${esc.name}`;
    document.getElementById('modal-p08-sub').innerText = `Registre el proceso de LLEGADA: para - ${r.title}`;
    const kmInput = document.getElementById('input-p08-km');
    if (kmInput) {
      kmInput.value = this.state.isDemoMode ? esc.km : (esc.km || '');
    }
    document.getElementById('modal-p08-date').innerText = this.getNowDateStr();
    document.getElementById('modal-p08-clock').innerText = this.getNowTimeStr(true);
    document.getElementById('modal-p08')?.classList.remove('hidden');
  },

  handleSalidaClick() {
    const r = this.state.routes[this.state.activeRouteKey];
    const esc = r.escalas[this.state.selectedEscalaIdx];
    if (esc.isDest || esc.salida) return;

    // 1. VALIDACIÓN SILENCIOSA DE EVIDENCIA EN PRIMERA SALIDA (CANVA PÁG 59)
    if (esc.isOrigin && !r.evidenciaAdjuntada) {
      this.recordError(
        'ERR_FALTA_EVIDENCIA_ORIGEN',
        `Intentó marcar SALIDA en ${esc.name} sin adjuntar evidencia fotográfica`,
        'Lámina 59: En el punto de origen es obligatorio tomar y adjuntar la foto del precinto/candado antes de registrar la SALIDA.',
        'CRITICO',
        `P07_${esc.name}`
      );
    }

    // 2. En escalas intermedias, registra silenciosamente si marca SALIDA sin haber marcado LLEGADA primero
    if (!esc.isOrigin && !esc.llegada) {
      this.recordError(
        'ERR_SALIDA_SIN_LLEGADA',
        `Intentó marcar SALIDA en ${esc.name} sin registrar primero su LLEGADA`,
        `El conductor presionó el botón SALIDA en la escala intermedia ${esc.name} cuando aún no había registrado la LLEGADA.`,
        'GRAVE',
        `P07_${esc.name}`
      );
    }

    soundFx.tap();
    document.getElementById('modal-p09-title').innerText = `SALIDA: ${esc.name}`;
    document.getElementById('modal-p09-sub').innerText = r.title;
    const kmInput = document.getElementById('input-p09-km');
    if (kmInput) {
      kmInput.value = this.state.isDemoMode ? esc.km : (esc.llegada?.km || esc.km || '');
    }
    const precInput = document.getElementById('input-p09-precinto');
    if (precInput) {
      if (esc.name === 'HUACHIPA CO') {
        // En salida Huachipa CO solo debe ir el número 2
        precInput.value = (esc.precinto !== undefined && esc.precinto !== '') ? esc.precinto : '2';
      } else {
        // En las salidas de las agencias o escalas ya no lleva precinto (se deja sin número)
        precInput.value = esc.precinto || '';
      }
    }
    document.getElementById('modal-p09-date').innerText = this.getNowDateStr();
    document.getElementById('modal-p09-clock').innerText = this.getNowTimeStr(true);
    const tipoSel = document.getElementById('select-p09-tipo');
    const oriSel = document.getElementById('select-p09-orientacion');
    if (tipoSel) tipoSel.value = '';
    if (oriSel) oriSel.value = '';
    document.getElementById('modal-p09')?.classList.remove('hidden');
  },

  irDirectoAdjuntarEvidencia() {
    soundFx.tap();
    document.getElementById('modal-alerta-evidencia')?.classList.add('hidden');
    this.openModalFoto('ESCALA');
  },

  openModalFoto(target = 'ESCALA') {
    soundFx.tap();
    this.state.photoTarget = target || 'ESCALA';
    this.state.fotoTomada = false;
    this.state.fotoDataUrl = null;
    document.getElementById('foto-preview-box')?.classList.remove('hidden');
    document.getElementById('foto-capturada-box')?.classList.add('hidden');
    document.getElementById('foto-video-container')?.classList.add('hidden');

    const btnConf = document.getElementById('btn-confirmar-foto');
    if (btnConf) {
      btnConf.disabled = true;
      btnConf.className = 'flex-1 py-2.5 bg-slate-300 text-slate-500 font-bold rounded-lg text-xs transition flex items-center justify-center space-x-1';
    }
    document.getElementById('modal-foto')?.classList.remove('hidden');
  },

  closeModalFoto() {
    soundFx.tap();
    this.stopCamera();
    document.getElementById('modal-foto')?.classList.add('hidden');
  },

  async activarCamaraReal() {
    try {
      const constraints = {
        video: { facingMode: { ideal: 'environment' } },
        audio: false
      };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      this.state.cameraStream = stream;
      const video = document.getElementById('camera-feed');
      if (video) {
        video.srcObject = stream;
        video.play();
        document.getElementById('foto-preview-box')?.classList.add('hidden');
        document.getElementById('foto-capturada-box')?.classList.add('hidden');
        document.getElementById('foto-video-container')?.classList.remove('hidden');
      }
    } catch (err) {
      console.warn('No se pudo acceder a la cámara:', err);
      this.simularTomaFoto();
    }
  },

  stopCamera() {
    if (this.state.cameraStream) {
      this.state.cameraStream.getTracks().forEach(track => track.stop());
      this.state.cameraStream = null;
    }
    const video = document.getElementById('camera-feed');
    if (video) video.srcObject = null;
  },

  capturarFotoCamaraReal() {
    const video = document.getElementById('camera-feed');
    const canvas = document.getElementById('camera-canvas');
    if (!video || !canvas) {
      this.simularTomaFoto();
      return;
    }

    soundFx.shutter();
    this.dispararFlash();

    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg');

    this.stopCamera();
    this.state.fotoTomada = true;
    this.state.fotoDataUrl = dataUrl;

    const capturadaBox = document.getElementById('foto-capturada-box');
    if (capturadaBox) {
      capturadaBox.style.backgroundImage = `url('${dataUrl}')`;
      capturadaBox.classList.remove('hidden');
    }
    document.getElementById('foto-video-container')?.classList.add('hidden');

    const btnConf = document.getElementById('btn-confirmar-foto');
    if (btnConf) {
      btnConf.disabled = false;
      btnConf.className = 'flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow transition flex items-center justify-center space-x-1 active:scale-95';
    }
  },

  simularTomaFoto() {
    soundFx.shutter();
    this.dispararFlash();

    this.stopCamera();
    this.state.fotoTomada = true;
    document.getElementById('foto-preview-box')?.classList.add('hidden');
    document.getElementById('foto-video-container')?.classList.add('hidden');

    const target = this.state.photoTarget || 'ESCALA';
    const dataUrl = target === 'ESCALA'
      ? "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=400&q=80"
      : this.buildSampleReceiptDataUrl(this.state.currentGastoCategory === 'GRIFO' ? 'GRIFO' : 'PEAJE');
    this.state.fotoDataUrl = dataUrl;

    const capturadaBox = document.getElementById('foto-capturada-box');
    if (capturadaBox) {
      capturadaBox.style.backgroundImage = `url('${dataUrl}')`;
      capturadaBox.classList.remove('hidden');
    }

    const btnConf = document.getElementById('btn-confirmar-foto');
    if (btnConf) {
      btnConf.disabled = false;
      btnConf.className = 'flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow transition flex items-center justify-center space-x-1 active:scale-95';
    }
  },

  dispararFlash() {
    const flash = document.getElementById('camera-flash-overlay');
    if (flash) {
      flash.classList.remove('flash-active');
      void flash.offsetWidth;
      flash.classList.add('flash-active');
    }
  },

  confirmarFotoEvidencia() {
    if (!this.state.fotoTomada) return;
    this.stopCamera();
    const target = this.state.photoTarget || 'ESCALA';
    const dataUrl = this.state.fotoDataUrl || this.buildSampleReceiptDataUrl('PEAJE');
    document.getElementById('modal-foto')?.classList.add('hidden');

    if (target === 'GASTO') {
      this.applyGastoFoto(dataUrl);
      this.state.photoTarget = 'ESCALA';
      return;
    }

    if (target === 'DEMORA') {
      this.applyDemoraFoto(dataUrl);
      this.state.photoTarget = 'ESCALA';
      return;
    }

    const r = this.state.routes[this.state.activeRouteKey];
    r.evidenciaAdjuntada = true;

    this.openExitoModal('Evidencia fotográfica adjuntada con éxito. Ahora puede marcar su SALIDA.', () => {
      this.setupP07();
    });
  },

  submitModalLlegada() {
    const idx = this.state.selectedEscalaIdx;
    const r = this.state.routes[this.state.activeRouteKey];
    const esc = r.escalas[idx];
    const kmVal = (document.getElementById('input-p08-km')?.value || '').trim();
    const minKm = this.getMinAllowedKmForEscala(idx, false);

    if (!kmVal || isNaN(Number(kmVal)) || Number(kmVal) <= 0) {
      this.recordError(
        'ERR_KM_LLEGADA_VACIO',
        `Kilometraje de LLEGADA vacío en ${esc.name}`,
        `El conductor intentó registrar LLEGADA en ${esc.name} sin digitar el kilometraje.`,
        'MEDIO',
        `P07_${esc.name}`
      );
    } else if (Number(kmVal) <= minKm) {
      this.recordError(
        'ERR_KM_LLEGADA_MENOR_IGUAL',
        `Kilometraje de LLEGADA incoherente en ${esc.name}`,
        `Ingresó ${kmVal} Km en LLEGADA a ${esc.name}, igual o menor al kilometraje del punto previo (${minKm} Km). Debe existir avance en el odómetro entre agencias.`,
        'GRAVE',
        `P07_${esc.name}`
      );
    }

    document.getElementById('modal-p08')?.classList.add('hidden');
    const nowTime = this.getNowTimeStr(false);
    const parsedKm = (kmVal !== '' && !isNaN(Number(kmVal))) ? Number(kmVal) : '';
    esc.km = parsedKm;
    esc.llegada = { time: nowTime, km: parsedKm };

    this.openExitoModal('Llegada registrada con exito!', () => {
      this.setupP07();
    });
  },

  submitModalSalida() {
    const idx = this.state.selectedEscalaIdx;
    const r = this.state.routes[this.state.activeRouteKey];
    const esc = r.escalas[idx];
    const kmVal = (document.getElementById('input-p09-km')?.value || '').trim();
    const precVal = (document.getElementById('input-p09-precinto')?.value || '').trim();
    const minKm = this.getMinAllowedKmForEscala(idx, true);

    if (!kmVal || isNaN(Number(kmVal)) || Number(kmVal) <= 0) {
      this.recordError(
        'ERR_KM_SALIDA_VACIO',
        `Kilometraje de SALIDA vacío en ${esc.name}`,
        `El conductor intentó registrar SALIDA en ${esc.name} sin digitar el kilometraje.`,
        'MEDIO',
        `P07_${esc.name}`
      );
    } else if (Number(kmVal) < minKm) {
      this.recordError(
        'ERR_KM_SALIDA_MENOR',
        `Kilometraje de SALIDA menor al previo en ${esc.name}`,
        `Ingresó ${kmVal} Km al salir de ${esc.name}, menor al kilometraje registrado previamente (${minKm} Km).`,
        'GRAVE',
        `P07_${esc.name}`
      );
    }

    // Requerimiento: Por el momento no deben registrar el precinto (no es obligatorio)
    document.getElementById('modal-p09')?.classList.add('hidden');
    const nowTime = this.getNowTimeStr(false);
    const parsedKm = (kmVal !== '' && !isNaN(Number(kmVal))) ? Number(kmVal) : '';
    esc.km = parsedKm;
    esc.precinto = precVal || '';
    esc.salida = { time: nowTime, km: parsedKm };
    esc.status = 'COMPLETADO';

    this.openExitoModal('Salida registrada con exito!', () => {
      this.setupP07();
    });
  },

  // PRIMER CIERRE: CIERRE DE ESCALA (CANVA PÁG 60)
  submitCierreEscala() {
    const r = this.state.routes[this.state.activeRouteKey];
    const esc = r.escalas[this.state.selectedEscalaIdx];
    if (!esc.llegada) {
      this.recordError(
        'ERR_CIERRE_SIN_LLEGADA',
        `Intentó cerrar la escala destino ${esc.name} sin registrar primero su LLEGADA`,
        `El conductor presionó CIERRE DE ESCALA en ${esc.name} sin haber registrado previamente su llegada.`,
        'GRAVE',
        `P07_${esc.name}`
      );
    }
    esc.status = 'COMPLETADO';

    this.openExitoModal('Primer Cierre: Escala finalizada con éxito.', () => {
      this.setupP07();
    });
  },

  backFromP07() {
    soundFx.tap();
    this.renderEscalasView();
    this.showScreen('P05');
  },

  backFromP05() {
    soundFx.tap();
    this.setupP04();
    this.showScreen('P04');
  },

  backFromP04() {
    soundFx.tap();
    this.showScreen('P02');
  },

  submitP04Fin() {
    const r = this.state.routes[this.state.activeRouteKey];
    if (r.status === 'COMPLETADO') return;

    const openDemora = (r.demoras || []).find(d => !d.finHora);
    if (openDemora || this.state.activeDemoraId) {
      this.recordError(
        'ERR_DEMORA_SIN_CERRAR',
        'Intentó grabar Final de Ruta con una Demora sin cerrar (sin presionar FIN)',
        `El conductor dejó una demora abierta (${openDemora?.motivo || 'en curso'}) sin registrar FIN antes de cerrar la ruta.`,
        'GRAVE',
        'P04_FIN_RUTA'
      );
    }

    const allEscalasDone = r.escalas.every(e => e.status === 'COMPLETADO');
    if (!allEscalasDone) {
      const pendingNames = r.escalas.filter(e => e.status !== 'COMPLETADO').map(e => e.name).join(', ');
      this.recordError(
        'ERR_CIERRE_PREMATURO',
        'Intentó grabar Final de Ruta con escalas sin completar',
        `Lámina 61: El conductor presionó GRABAR FINAL DE RUTA cuando aún faltaban completar las escalas: ${pendingNames}.`,
        'GRAVE',
        'P04_FIN_RUTA'
      );
    }

    const kmFinVal = (document.getElementById('input-p04-km-fin')?.value || '').trim();
    const canFinVal = (document.getElementById('input-p04-candados-fin')?.value || '').trim();
    const lastEsc = r.escalas[r.escalas.length - 1];
    const minFinKm = Number(lastEsc?.llegada?.km || lastEsc?.km || r.kmInicio || 0);

    if (!kmFinVal || isNaN(Number(kmFinVal)) || Number(kmFinVal) <= 0) {
      this.recordError(
        'ERR_KM_FIN_VACIO',
        'Intentó grabar Final de Ruta sin Kilometraje Final',
        'El conductor presionó GRABAR FINAL DE RUTA dejando el campo KILOMETRAJE final en blanco.',
        'MEDIO',
        'P04_FIN_RUTA'
      );
    } else if (Number(kmFinVal) < minFinKm) {
      this.recordError(
        'ERR_KM_FIN_MENOR',
        'Kilometraje Final menor al kilometraje de las escalas',
        `El conductor ingresó ${kmFinVal} Km en Fin de Ruta, menor al último kilometraje registrado en la ruta (${minFinKm} Km).`,
        'GRAVE',
        'P04_FIN_RUTA'
      );
    }

    if (canFinVal === '' || isNaN(Number(canFinVal)) || Number(canFinVal) < 0) {
      this.recordError(
        'ERR_CANDADOS_FIN_VACIO',
        'Intentó grabar Final de Ruta sin N° de Candados finales',
        'El conductor presionó GRABAR FINAL DE RUTA dejando vacío el campo N° CANDADOS.',
        'MEDIO',
        'P04_FIN_RUTA'
      );
    }

    r.kmFin = (kmFinVal !== '' && !isNaN(Number(kmFinVal))) ? Number(kmFinVal) : '';
    r.candadosFin = (canFinVal !== '' && !isNaN(Number(canFinVal))) ? Number(canFinVal) : '';

    soundFx.tap();
    const txt = document.getElementById('modal-confirm-fin-txt');
    if (txt) txt.innerText = `Está seguro iniciar el proceso de FIN DE RUTA ${r.title}`;
    document.getElementById('modal-confirm-fin')?.classList.remove('hidden');
  },

  procesarCargandoFin() {
    soundFx.tap();
    document.getElementById('modal-confirm-fin')?.classList.add('hidden');
    document.getElementById('modal-cargando')?.classList.remove('hidden');
  },

  mostrarExitoFin() {
    document.getElementById('modal-cargando')?.classList.add('hidden');
    this.openExitoModal('Segundo Cierre: Final de ruta registrado con éxito.', () => {
      this.completarRutaActual();
    });
  },

  // SEGUNDO CIERRE Y DESBLOQUEO DE RETORNO (CANVA PÁG 61-62)
  completarRutaActual() {
    const key = this.state.activeRouteKey;
    const r = this.state.routes[key];
    r.status = 'COMPLETADO';

    const p04FinFecha = document.getElementById('p04-fin-fecha');
    const p04FinHora = document.getElementById('p04-fin-hora');
    if (p04FinFecha) p04FinFecha.innerText = this.getNowDateStr();
    if (p04FinHora) p04FinHora.innerText = this.state.isDemoMode ? '12:34:45' : this.getNowTimeStr(true);

    document.getElementById('p04-pencil-fin')?.classList.remove('hidden');
    const btnFin = document.getElementById('btn-p04-grabar-fin');
    if (btnFin) {
      btnFin.classList.remove('bg-app-header', 'hover:bg-blue-900');
      btnFin.classList.add('bg-slate-400', 'cursor-not-allowed');
    }

    const diff = Math.max(0, Number(r.kmFin) - Number(r.kmInicio));

    if (key === 'IDA') {
      // Desbloquear RETORNO (Lámina 62)
      const rRet = this.state.routes.RET;
      rRet.status = 'PENDIENTE';
      if (this.state.isDemoMode) {
        rRet.kmInicio = r.kmFin;
      }
      const cardRet = document.getElementById('card-p02-ret');
      if (cardRet) cardRet.classList.remove('opacity-60');

      const badgeRet = document.getElementById('badge-p02-ret');
      if (badgeRet) {
        badgeRet.innerText = 'PENDIENTE';
        badgeRet.className = 'px-2 py-0.5 rounded text-[10px] font-black bg-app-fucsia text-white';
      }

      const badgeIda = document.getElementById('badge-p02-ida');
      if (badgeIda) {
        badgeIda.innerText = 'COMPLETADO';
        badgeIda.className = 'px-2 py-0.5 rounded text-[10px] font-black bg-app-verde text-white';
      }
      const kminEl = document.getElementById('lbl-p02-ida-kmin');
      const kmfinEl = document.getElementById('lbl-p02-ida-kmfin');
      const difClosedEl = document.getElementById('lbl-p02-ida-difkm-closed');
      if (kminEl) kminEl.innerText = `${r.kmInicio} Km`;
      if (kmfinEl) kmfinEl.innerText = `${r.kmFin} Km`;
      if (difClosedEl) difClosedEl.innerText = `${diff}`;
      document.getElementById('p02-ida-details-closed')?.classList.remove('hidden');
    } else {
      const badgeRet = document.getElementById('badge-p02-ret');
      if (badgeRet) {
        badgeRet.innerText = 'COMPLETADO';
        badgeRet.className = 'px-2 py-0.5 rounded text-[10px] font-black bg-app-verde text-white';
      }
      const kminEl = document.getElementById('lbl-p02-ret-kmin');
      const kmfinEl = document.getElementById('lbl-p02-ret-kmfin');
      const difClosedEl = document.getElementById('lbl-p02-ret-difkm-closed');
      if (kminEl) kminEl.innerText = `${r.kmInicio} Km`;
      if (kmfinEl) kmfinEl.innerText = `${r.kmFin} Km`;
      if (difClosedEl) difClosedEl.innerText = `${diff}`;
      document.getElementById('p02-ret-details-closed')?.classList.remove('hidden');
    }

    this.updateRouteSwipeActions(key);
    if (key === 'IDA') {
      this.updateRouteSwipeActions('RET');
    }
    this.setupP04();
  },

  // ================== ACCIONES SWIPE EXTRA MÓDULO 1 ==================
  async launchTrainingModule(mod) {
    soundFx.tap();
    const loginView = document.getElementById('view-login');
    if (loginView && !loginView.classList.contains('hidden')) {
      this.fillQuickLogin('99999999');
      await this.loginSubmit();
      this.closeModalHola();
    }
    this.state.modoGuiado = true;
    this.setGuideModule(mod);
    if (mod === 'M1') {
      this.showScreen('P02');
    } else if (mod === 'M2') {
      this.openGastosFromRoute(this.state.activeRouteKey || 'IDA');
    } else if (mod === 'M3' || mod === 'M4') {
      this.goToDemora();
    }
  },

  updateRouteSwipeActions(routeKey) {
    const k = routeKey.toLowerCase();
    const card = document.getElementById(`card-p02-${k}`);
    const btnGastos = document.getElementById(`btn-swipe-${k}-gastos`);
    const btnRelevos = document.getElementById(`btn-swipe-${k}-relevos`);
    const btnIng = document.getElementById(`btn-swipe-${k}-ingresar`);
    const r = this.state.routes[routeKey];
    if (!card || !r) return;

    if (r.status === 'PENDIENTE' || r.status === 'PROCESO') {
      card.classList.add('multi-3');
      btnGastos?.classList.remove('hidden');
      btnRelevos?.classList.remove('hidden');
      if (btnIng) {
        if (r.status === 'PROCESO') {
          btnIng.classList.remove('bg-[#2196F3]', 'hover:bg-[#1E88E5]');
          btnIng.classList.add('bg-[#43a047]', 'hover:bg-[#388e3c]');
        } else {
          btnIng.classList.remove('bg-[#43a047]', 'hover:bg-[#388e3c]');
          btnIng.classList.add('bg-[#2196F3]', 'hover:bg-[#1E88E5]');
        }
      }
    } else {
      card.classList.remove('multi-3');
      btnGastos?.classList.add('hidden');
      btnRelevos?.classList.add('hidden');
      if (btnIng) {
        btnIng.classList.remove('bg-[#43a047]', 'hover:bg-[#388e3c]');
        btnIng.classList.add('bg-[#2196F3]', 'hover:bg-[#1E88E5]');
      }
    }
  },

  openRelevosInfo(routeKey) {
    this.closeDropdown();
    this.closeAllSwipes();
    soundFx.tap();
    const rk = routeKey || this.state.activeRouteKey;
    const r = this.state.routes[rk];
    const txt = document.getElementById('modal-relevo-text');
    if (txt && r) {
      txt.innerText = `Programación ${r.title}: No se registran relevos asignados en este turno.`;
    }
    document.getElementById('modal-relevo-info')?.classList.remove('hidden');
  },

  openIncidenciaEscala(idx) {
    this.closeAllSwipes();
    soundFx.tap();
    this.state.incidenciaEscalaIdx = idx;
    const r = this.state.routes[this.state.activeRouteKey];
    const esc = r.escalas[idx];
    const titleEl = document.getElementById('modal-incidencia-title');
    if (titleEl && esc) titleEl.innerText = `Incidencia: ${esc.name}`;
    const obsEl = document.getElementById('input-incidencia-obs');
    if (obsEl) obsEl.value = '';
    document.getElementById('modal-incidencia-escala')?.classList.remove('hidden');
  },

  submitIncidenciaEscala() {
    document.getElementById('modal-incidencia-escala')?.classList.add('hidden');
    this.openExitoModal('Incidencia registrada en la escala.', () => {});
  },

  actionOmitirEscala(idx) {
    this.closeAllSwipes();
    const r = this.state.routes[this.state.activeRouteKey];
    const esc = r.escalas[idx];
    this.recordError(
      'ERR_INTENTO_OMITIR_ESCALA',
      `Intentó omitir/cancelar la escala ${esc?.name || ''}`,
      `El conductor presionó OMITIR/CANCELAR en la escala ${esc?.name || ''} de la ruta ${r.title}.`,
      'MEDIO',
      'P05_ESCALAS'
    );
    this.showAndroidAlert('Alerta', `No es posible omitir la escala "${esc?.name || ''}" programada en su hoja de ruta.`, false);
  },

  // ================== MÓDULO 2: GASTOS (MENÚ, FORMULARIOS, LISTA) ==================
  openGastosFromRoute(routeKey) {
    this.closeAllSwipes();
    this.state.activeRouteKey = routeKey;
    this.state.gastosReturnScreen = 'P02';
    this.openGastosMenuView();
  },

  goToGastosMenu() {
    this.closeDropdown();
    this.closeAllSwipes();
    this.state.gastosReturnScreen = 'P04';
    this.openGastosMenuView();
  },

  openGastosMenuView() {
    const r = this.state.routes[this.state.activeRouteKey];
    const subEl = document.getElementById('gastos-menu-subtitle');
    if (subEl && r) {
      subEl.innerText = `${this.state.driverPlaca || 'BFS-863'} - ${r.title}`;
    }
    this.showScreen('GASTOS-MENU');
  },

  backFromGastosMenu() {
    soundFx.tap();
    const backTo = this.state.gastosReturnScreen || 'P04';
    if (backTo === 'P04') this.setupP04();
    this.showScreen(backTo);
  },

  selectCategoriaGasto(categoria) {
    soundFx.tap();
    // Videos 3 y 4: Categorías vinculadas a Demora abren Lista de gastos donde se editan/eliminan los ítems PENDIENTE creados por la Demora
    if (DEMORA_LINKED_CATEGORIES.includes(categoria)) {
      this.openListaGastos(categoria, 'GASTOS-MENU');
      return;
    }
    this.openGastoForm(categoria, null);
  },

  openGastoForm(categoria, existingGasto = null) {
    this.state.currentGastoCategory = categoria;
    this.state.editingGastoId = existingGasto ? existingGasto.id : null;
    this.state.grifoTicketUsed = false;

    const titleEl = document.getElementById('gasto-form-header-title');
    const dniSubEl = document.getElementById('gasto-form-header-dni');
    const catLbl = document.getElementById('gasto-form-cat-label');
    const submitBtn = document.getElementById('btn-submit-gasto');
    const dtEl = document.getElementById('gasto-form-datetime');

    if (titleEl) titleEl.innerText = existingGasto ? 'Edición de Gasto' : 'Registro de Gasto';
    if (dniSubEl) dniSubEl.innerText = this.state.driverDni || '99999999';
    if (catLbl) catLbl.innerText = categoria;
    if (submitBtn) submitBtn.innerText = existingGasto ? 'ACTUALIZAR GASTO' : 'REGISTRAR GASTO';
    if (dtEl) dtEl.innerText = `${this.getNowDateStr()} ${this.getNowTimeStr(true)}`;

    // Configurar visibilidad por categoría
    const isViaticos = categoria === 'VIATICOS';
    const isConductor = categoria === 'GASTO CONDUCTOR';
    const isGrifo = categoria === 'GRIFO';
    const isCombustible = isGrifo || categoria === 'UREA';

    const wrapTipoDoc = document.getElementById('wrap-gasto-tipodoc');
    const boxSerieNum = document.getElementById('box-gasto-serie-num');
    const boxDni = document.getElementById('box-gasto-dni');
    const boxProv = document.getElementById('box-gasto-proveedor');
    const boxRucGrifo = document.getElementById('box-gasto-ruc-grifo');
    const boxCombRow = document.getElementById('box-gasto-combustible-row');
    const boxMontoStd = document.getElementById('box-gasto-monto-std');
    const boxKm = document.getElementById('box-gasto-km');
    const btnQr = document.getElementById('btn-qr-gasto');
    const boxPractice = document.getElementById('box-grifo-practice-wrapper');

    wrapTipoDoc?.classList.toggle('hidden', isViaticos || isConductor);
    boxSerieNum?.classList.toggle('hidden', isViaticos || isConductor);
    boxDni?.classList.toggle('hidden', !(isViaticos || isConductor));
    boxProv?.classList.toggle('hidden', isViaticos || isConductor || isGrifo);
    boxRucGrifo?.classList.toggle('hidden', !isGrifo);
    boxCombRow?.classList.toggle('hidden', !isCombustible);
    boxMontoStd?.classList.toggle('hidden', isCombustible);
    boxKm?.classList.toggle('hidden', !isGrifo);
    btnQr?.classList.toggle('hidden', isViaticos || isConductor);
    boxPractice?.classList.toggle('hidden', !isGrifo);

    // Poblar selector DNI para viáticos
    const dniSelect = document.getElementById('select-gasto-dni');
    if (dniSelect) {
      const dni = this.state.driverDni || '99999999';
      dniSelect.innerHTML = `<option value="${dni}">${dni} - ${this.state.driverName || ''}</option>`;
    }

    // Poblar selector Tipo Documento
    const tipoSelect = document.getElementById('select-gasto-tipodoc');
    if (tipoSelect) {
      if (isGrifo) {
        tipoSelect.innerHTML = '<option value="FA">FA</option><option value="VALE">VALE</option>';
      } else {
        tipoSelect.innerHTML = '<option value="FA">FA</option><option value="BV">BV</option><option value="TK">TK</option>';
      }
    }

    // Cargar valores iniciales o existentes
    const g = existingGasto || {};
    this.setGastoModalidad(g.modalidad || 'CONTADO');

    if (tipoSelect) {
      tipoSelect.value = g.tipoDoc || 'FA';
      this.onGastoTipoDocChange(tipoSelect.value, true);
    }

    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v ?? ''; };
    setVal('input-gasto-serie', g.serie || '');
    setVal('input-gasto-numdoc', g.numDoc && g.numDoc !== '000000' ? g.numDoc : '');
    setVal('input-gasto-monto', g.monto && Number(g.monto) > 0 ? g.monto : '');
    setVal('input-gasto-galones', g.galones && Number(g.galones) > 0 ? g.galones : '');
    setVal('input-gasto-costogalon', g.costoGalon && Number(g.costoGalon) > 0 ? g.costoGalon : '0');
    setVal('input-gasto-monto-grifo', g.monto && Number(g.monto) > 0 ? g.monto : '0');
    setVal('input-gasto-km', g.km || '');
    this.onGastoKmInput(document.getElementById('input-gasto-km'));
    setVal('input-gasto-obs', g.obs || '');

    if (g.ruc && g.proveedor) {
      this.state.gastoProveedorSelected = { ruc: g.ruc, name: g.proveedor, isGas: /GAZEL|EVA|GNV|GNL/i.test(g.proveedor) };
    } else {
      this.state.gastoProveedorSelected = null;
    }
    this.syncGastoProveedorUI();

    if (g.fotoUrl) {
      this.applyGastoFoto(g.fotoUrl);
    } else {
      this.removeGastoFoto();
    }

    // Reset ticket visor
    document.getElementById('grifo-practice-ticket')?.classList.add('hidden');
    this.showScreen('GASTO-FORM');
  },

  backFromGastoForm() {
    soundFx.tap();
    if (this.state.editingGastoId) {
      this.openListaGastos(this.state.currentGastoCategory, 'GASTOS-MENU');
    } else {
      this.showScreen('GASTOS-MENU');
    }
  },

  toggleGastoModalidad() {
    soundFx.tap();
    const next = this.state.gastoModalidad === 'CONTADO' ? 'CRÉDITO' : 'CONTADO';
    this.setGastoModalidad(next);
  },

  setGastoModalidad(mod) {
    this.state.gastoModalidad = mod;
    const sw = document.getElementById('btn-gasto-modalidad-toggle');
    const lbl = document.getElementById('lbl-gasto-modalidad');
    if (sw) sw.classList.toggle('is-credito', mod === 'CRÉDITO');
    if (lbl) lbl.innerText = mod;
  },

  onGastoTipoDocChange(tipoDoc, skipModalidadAuto = false) {
    const wrapSerie = document.getElementById('wrap-gasto-serie');
    const wrapNum = document.getElementById('wrap-gasto-numdoc');
    const isVale = tipoDoc === 'VALE';

    if (wrapSerie) wrapSerie.classList.toggle('hidden', isVale);
    if (wrapNum) {
      wrapNum.classList.toggle('col-span-8', !isVale);
      wrapNum.classList.toggle('col-span-12', isVale);
    }
    if (isVale) {
      const sEl = document.getElementById('input-gasto-serie');
      if (sEl) sEl.value = '';
    }
    if (!skipModalidadAuto && this.state.currentGastoCategory === 'GRIFO') {
      this.setGastoModalidad(isVale ? 'CRÉDITO' : 'CONTADO');
    }
  },

  onGastoKmInput(el) {
    if (!el) return;
    el.value = el.value.replace(/\D/g, '').slice(0, 7);
    const cnt = document.getElementById('lbl-gasto-km-count');
    if (cnt) cnt.innerText = `${el.value.length}/7`;
  },

  recalcGrifoCostoGalon() {
    const gal = parseFloat(document.getElementById('input-gasto-galones')?.value || '0');
    const monto = parseFloat(document.getElementById('input-gasto-monto-grifo')?.value || '0');
    const cgEl = document.getElementById('input-gasto-costogalon');
    if (cgEl && gal > 0 && monto > 0) {
      cgEl.value = (monto / gal).toFixed(2);
    }
  },

  openProveedorModal(filterMode = null) {
    soundFx.tap();
    const cat = this.state.currentGastoCategory;
    const autoFilter = ['PEAJE', 'GRIFO', 'LAVADO', 'MANTENIMIENTO'].includes(cat) ? cat : null;
    this.state.proveedorModalFilter = filterMode || autoFilter;
    const qEl = document.getElementById('input-proveedor-search-query');
    if (qEl) qEl.value = '';
    this.renderProveedorList('');
    document.getElementById('modal-proveedor-search')?.classList.remove('hidden');
    setTimeout(() => qEl?.focus(), 80);
  },

  renderProveedorList(query = '') {
    const container = document.getElementById('proveedor-search-list');
    if (!container) return;
    const q = (query || '').trim().toLowerCase();
    const filterTipo = this.state.proveedorModalFilter;

    let items = PROVEEDORES_CATALOG.slice();
    if (!q && filterTipo) {
      const preferred = items.filter(p => p.tipo === filterTipo);
      const rest = items.filter(p => p.tipo !== filterTipo);
      items = [...preferred, ...rest];
    }
    if (q) {
      items = items.filter(p => p.ruc.includes(q) || p.name.toLowerCase().includes(q));
    }

    if (!items.length) {
      container.innerHTML = '<div class="py-6 text-center text-slate-400 text-xs">No se encontraron proveedores</div>';
      return;
    }

    container.innerHTML = items.map(p => `
      <button type="button" onclick="app.selectProveedor('${p.ruc}')" class="w-full text-left py-2.5 px-2 hover:bg-blue-50 transition flex flex-col">
        <span class="text-[11px] font-bold text-slate-800">${p.ruc} - ${p.name}</span>
      </button>
    `).join('');
  },

  selectProveedor(ruc) {
    soundFx.tap();
    const prov = PROVEEDORES_CATALOG.find(p => p.ruc === ruc) || null;
    this.state.gastoProveedorSelected = prov;
    this.syncGastoProveedorUI();
    document.getElementById('modal-proveedor-search')?.classList.add('hidden');
  },

  syncGastoProveedorUI() {
    const prov = this.state.gastoProveedorSelected;
    const lblStd = document.getElementById('lbl-gasto-proveedor');
    const rucGrifo = document.getElementById('input-gasto-ruc-readonly');
    const lblGrifo = document.getElementById('lbl-gasto-grifo-prov');

    if (prov) {
      if (lblStd) lblStd.innerText = `${prov.ruc} - ${prov.name}`;
      if (rucGrifo) rucGrifo.value = prov.ruc;
      if (lblGrifo) lblGrifo.innerText = `${prov.ruc} ×`;
    } else {
      if (lblStd) lblStd.innerText = 'Seleccione';
      if (rucGrifo) rucGrifo.value = '';
      if (lblGrifo) lblGrifo.innerText = 'Seleccione';
    }
  },

  toggleGrifoPracticeTicket() {
    soundFx.tap();
    const box = document.getElementById('grifo-practice-ticket');
    const chev = document.getElementById('icon-grifo-ticket-chevron');
    if (!box) return;
    const willOpen = box.classList.contains('hidden');
    box.classList.toggle('hidden');
    if (chev) chev.className = willOpen ? 'fa-solid fa-chevron-up text-[10px]' : 'fa-solid fa-chevron-down text-[10px]';
    if (willOpen) {
      this.state.grifoTicketUsed = true;
      this.setGrifoPracticeMode(this.state.grifoPracticeMode || 'DIESEL');
    }
  },

  setGrifoPracticeMode(mode) {
    soundFx.tap();
    this.state.grifoPracticeMode = mode;
    this.state.grifoTicketUsed = true;
    const tabD = document.getElementById('tab-ticket-diesel');
    const tabG = document.getElementById('tab-ticket-gnv');
    const contD = document.getElementById('ticket-content-diesel');
    const contG = document.getElementById('ticket-content-gnv');
    const hintD = document.getElementById('ticket-hint-diesel');
    const hintG = document.getElementById('ticket-hint-gnv');

    if (mode === 'GNV') {
      tabG.className = 'flex-1 py-1.5 rounded text-[10px] font-bold bg-app-header text-white';
      tabD.className = 'flex-1 py-1.5 rounded text-[10px] font-bold bg-white text-slate-700 border border-slate-300';
      contD?.classList.add('hidden');
      contG?.classList.remove('hidden');
    } else {
      tabD.className = 'flex-1 py-1.5 rounded text-[10px] font-bold bg-app-header text-white';
      tabG.className = 'flex-1 py-1.5 rounded text-[10px] font-bold bg-white text-slate-700 border border-slate-300';
      contG?.classList.add('hidden');
      contD?.classList.remove('hidden');
    }
    if (hintD) hintD.classList.toggle('hidden', !this.state.modoGuiado);
    if (hintG) hintG.classList.toggle('hidden', !this.state.modoGuiado);
  },

  openArchivoOrigenModal(target = 'GASTO') {
    soundFx.tap();
    this.state.photoTarget = target;
    document.getElementById('modal-archivo-origen')?.classList.remove('hidden');
  },

  chooseArchivoOrigen(source) {
    soundFx.tap();
    document.getElementById('modal-archivo-origen')?.classList.add('hidden');
    if (source === 'CAMARA') {
      this.openModalFoto(this.state.photoTarget || 'GASTO');
    } else {
      document.getElementById('modal-galeria-picker')?.classList.remove('hidden');
    }
  },

  onGalleryFileSelected(event) {
    const file = event?.target?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      const dataUrl = e.target?.result;
      document.getElementById('modal-galeria-picker')?.classList.add('hidden');
      if (this.state.photoTarget === 'DEMORA') {
        this.applyDemoraFoto(dataUrl);
      } else {
        this.applyGastoFoto(dataUrl);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  },

  pickSampleReceipt(kind) {
    soundFx.tap();
    const url = this.buildSampleReceiptDataUrl(kind);
    document.getElementById('modal-galeria-picker')?.classList.add('hidden');
    if (this.state.photoTarget === 'DEMORA') {
      this.applyDemoraFoto(url);
    } else {
      this.applyGastoFoto(url);
    }
  },

  buildSampleReceiptDataUrl(kind = 'PEAJE') {
    const isGrifo = kind === 'GRIFO';
    const title = isGrifo ? 'NOTA DE DESPACHO GRIFO' : 'COMPROBANTE ELECTRONICO';
    const line1 = isGrifo ? 'PRODUCTO: COMBUSTIBLE' : 'CONCESIONARIA VIAL PERU';
    const line2 = isGrifo ? 'VALE / FA ELECTRONICA' : 'SERIE F123 - N° 54876';
    const line3 = isGrifo ? 'TOTAL: S/ 1,954.12' : 'IMPORTE: S/ 45.00';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="400" viewBox="0 0 320 400">
      <rect width="320" height="400" fill="#e2e8f0"/>
      <rect x="28" y="24" width="264" height="352" rx="6" fill="#fefce8" stroke="#cbd5e1" stroke-width="2"/>
      <text x="160" y="66" text-anchor="middle" font-family="monospace" font-size="14" font-weight="bold" fill="#0f172a">SHALOM EMPRESARIAL</text>
      <text x="160" y="88" text-anchor="middle" font-family="monospace" font-size="11" fill="#334155">${title}</text>
      <line x1="46" y1="104" x2="274" y2="104" stroke="#94a3b8" stroke-dasharray="4 4"/>
      <text x="48" y="138" font-family="monospace" font-size="11" fill="#1e293b">${line1}</text>
      <text x="48" y="166" font-family="monospace" font-size="11" fill="#1e293b">${line2}</text>
      <text x="48" y="210" font-family="monospace" font-size="14" font-weight="bold" fill="#1d4ed8">${line3}</text>
      <line x1="46" y1="242" x2="274" y2="242" stroke="#94a3b8" stroke-dasharray="4 4"/>
      <text x="160" y="285" text-anchor="middle" font-family="monospace" font-size="10" fill="#64748b">COMPROBANTE LEGIBLE OK</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  },

  applyGastoFoto(url) {
    this.state.gastoFotoUrl = url;
    const box = document.getElementById('box-gasto-foto-preview');
    const img = document.getElementById('img-gasto-foto-thumb');
    if (img) img.src = url;
    box?.classList.remove('hidden');
  },

  removeGastoFoto() {
    this.state.gastoFotoUrl = null;
    const box = document.getElementById('box-gasto-foto-preview');
    const img = document.getElementById('img-gasto-foto-thumb');
    if (img) img.src = '';
    box?.classList.add('hidden');
  },

  applyDemoraFoto(url) {
    this.state.demoraFotoUrl = url;
    const box = document.getElementById('box-demora-foto-preview');
    const img = document.getElementById('img-demora-foto-thumb');
    if (img) img.src = url;
    box?.classList.remove('hidden');
  },

  removeDemoraFoto() {
    this.state.demoraFotoUrl = null;
    const box = document.getElementById('box-demora-foto-preview');
    const img = document.getElementById('img-demora-foto-thumb');
    if (img) img.src = '';
    box?.classList.add('hidden');
  },

  clearCurrentGastoForm() {
    soundFx.tap();
    ['input-gasto-serie', 'input-gasto-numdoc', 'input-gasto-monto', 'input-gasto-galones', 'input-gasto-km', 'input-gasto-obs'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    const cg = document.getElementById('input-gasto-costogalon');
    if (cg) cg.value = '0';
    const mg = document.getElementById('input-gasto-monto-grifo');
    if (mg) mg.value = '0';
    this.onGastoKmInput(document.getElementById('input-gasto-km'));
    this.state.gastoProveedorSelected = null;
    this.syncGastoProveedorUI();
    this.removeGastoFoto();
  },

  scanQrGastoDemo() {
    soundFx.tap();
    try {
      const a = new Audio('assets/sounds/qr_beep_pitido_fuerte.wav');
      a.volume = 0.35;
      if (soundFx.enabled) a.play().catch(() => {});
    } catch (e) {}

    const cat = this.state.currentGastoCategory;
    if (cat === 'GRIFO') {
      const nd = document.getElementById('input-gasto-numdoc');
      const s = document.getElementById('input-gasto-serie');
      if (document.getElementById('select-gasto-tipodoc')?.value === 'FA' && s && !s.value) s.value = 'F001';
      if (nd && !nd.value) nd.value = '938';
    } else {
      const s = document.getElementById('input-gasto-serie');
      const nd = document.getElementById('input-gasto-numdoc');
      if (s && !s.value) s.value = 'F123';
      if (nd && !nd.value) nd.value = '54876';
    }
  },

  submitGastoForm() {
    soundFx.tap();
    const cat = this.state.currentGastoCategory;
    const isCombustible = cat === 'GRIFO' || cat === 'UREA';
    const montoVal = isCombustible
      ? parseFloat(document.getElementById('input-gasto-monto-grifo')?.value || '0')
      : parseFloat(document.getElementById('input-gasto-monto')?.value || '0');
    const formatted = isNaN(montoVal) ? '0.00' : montoVal.toFixed(2);

    const isEdit = Boolean(this.state.editingGastoId);
    const titleEl = document.getElementById('modal-confirm-gasto-title');
    const msgEl = document.getElementById('modal-confirm-gasto-msg');
    if (titleEl) titleEl.innerText = isEdit ? 'Actualizar Gasto' : 'Registrar Gasto';
    if (msgEl) {
      msgEl.innerText = isEdit
        ? `¿Está seguro de querer actualizar el gasto de S/. ${formatted}?`
        : `¿Está seguro de querer registrar el gasto de S/. ${formatted}?`;
    }
    document.getElementById('modal-confirm-gasto')?.classList.remove('hidden');
  },

  confirmSubmitGasto() {
    document.getElementById('modal-confirm-gasto')?.classList.add('hidden');
    const r = this.state.routes[this.state.activeRouteKey];
    const cat = this.state.currentGastoCategory;
    const isEdit = Boolean(this.state.editingGastoId);
    const isViaticos = cat === 'VIATICOS' || cat === 'GASTO CONDUCTOR';
    const isGrifo = cat === 'GRIFO';
    const isCombustible = isGrifo || cat === 'UREA';

    const tipoDoc = isViaticos ? '' : (document.getElementById('select-gasto-tipodoc')?.value || 'FA');
    const serie = isViaticos || tipoDoc === 'VALE' ? '' : (document.getElementById('input-gasto-serie')?.value || '').trim().toUpperCase();
    const numDoc = isViaticos ? '000000' : (document.getElementById('input-gasto-numdoc')?.value || '').trim();
    const monto = isCombustible
      ? parseFloat(document.getElementById('input-gasto-monto-grifo')?.value || '0')
      : parseFloat(document.getElementById('input-gasto-monto')?.value || '0');
    const galones = isCombustible ? parseFloat(document.getElementById('input-gasto-galones')?.value || '0') : 0;
    const costoGalon = isCombustible ? parseFloat(document.getElementById('input-gasto-costogalon')?.value || '0') : 0;
    const km = isGrifo ? (document.getElementById('input-gasto-km')?.value || '').trim() : '';
    const obs = (document.getElementById('input-gasto-obs')?.value || '').trim();
    const prov = this.state.gastoProveedorSelected;

    // Validaciones silenciosas para evaluación en Google Sheets
    if (r.status === 'PENDIENTE') {
      this.recordError(
        'ERR_GASTO_SIN_RUTA_INICIADA',
        `Registró gasto de ${cat} sin haber grabado Inicio de Ruta`,
        `El conductor registró un gasto (${cat}) cuando la ruta ${this.state.activeRouteKey} aún estaba PENDIENTE.`,
        'GRAVE',
        `GASTO_${cat}`
      );
    }

    if (!this.state.gastoFotoUrl) {
      this.recordError(
        'ERR_GASTO_SIN_FOTO',
        `Registró gasto de ${cat} sin adjuntar foto del comprobante`,
        `Faltó adjuntar la fotografía legible del comprobante para el gasto de ${cat} por S/. ${(monto || 0).toFixed(2)}.`,
        'CRITICO',
        `GASTO_${cat}`
      );
    }

    if (!isViaticos) {
      if ((tipoDoc !== 'VALE' && !serie) || !numDoc || !prov || !(monto > 0)) {
        this.recordError(
          isGrifo ? 'ERR_GRIFO_DATOS_INCOMPLETOS' : 'ERR_GASTO_DATOS_INCOMPLETOS',
          `Datos incompletos en comprobante de ${cat}`,
          `Faltaron campos obligatorios en ${cat} (serie="${serie}", doc="${numDoc}", prov="${prov?.ruc || ''}", monto=${monto || 0}).`,
          'MEDIO',
          `GASTO_${cat}`
        );
      }
    } else if (!(monto > 0)) {
      this.recordError(
        'ERR_VIATICO_MONTO_INVALIDO',
        'Registró Viático sin monto válido',
        `Ingresó monto "${monto || 0}" en el formulario de Viáticos.`,
        'MEDIO',
        'GASTO_VIATICOS'
      );
    }

    if (isGrifo) {
      if (!(galones > 0) || !km) {
        this.recordError(
          'ERR_GRIFO_GALONES_O_KM_VACIO',
          'Faltó ingresar Galones o Kilometraje en Grifo',
          `En abastecimiento de Grifo registró galones=${galones || 0} y km="${km}".`,
          'MEDIO',
          'GASTO_GRIFO'
        );
      }
      // Validación crítica del Módulo 3: Conversión GNV / GNL (m³ / 3.785)
      const isGnvPractice = (this.state.grifoTicketUsed && this.state.grifoPracticeMode === 'GNV') || Boolean(prov && prov.isGas);
      if (isGnvPractice && galones >= 570 && galones <= 580) {
        this.recordError(
          'ERR_GNV_METROS_CUBICOS_SIN_CONVERTIR',
          'Ingresó metros cúbicos (m³) sin dividir entre 3.785 en GNV/GNL',
          `En abastecimiento GNV/GNL ingresó ${galones} directo en GALONES en lugar de convertir m³ ÷ 3.785 (ej. 575 ÷ 3.785 = 151.92).`,
          'CRITICO',
          'GASTO_GRIFO'
        );
      }
    }

    const recordData = {
      id: isEdit ? this.state.editingGastoId : `g_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      categoria: cat,
      modalidad: this.state.gastoModalidad || 'CONTADO',
      tipoDoc: tipoDoc,
      serie: serie,
      numDoc: numDoc || '000000',
      ruc: prov ? prov.ruc : '',
      proveedor: prov ? prov.name : '',
      galones: isNaN(galones) ? 0 : galones,
      costoGalon: isNaN(costoGalon) ? 0 : costoGalon,
      monto: isNaN(monto) ? 0 : Number(monto.toFixed(2)),
      km: km,
      obs: obs,
      fotoUrl: this.state.gastoFotoUrl,
      estado: 'APROBADO',
      fecha: this.getNowDateStr(),
      hora: this.getNowTimeStr(true)
    };

    if (!r.gastos) r.gastos = [];
    if (isEdit) {
      const idx = r.gastos.findIndex(item => item.id === this.state.editingGastoId);
      if (idx >= 0) {
        r.gastos[idx] = { ...r.gastos[idx], ...recordData };
      } else {
        r.gastos.unshift(recordData);
      }
    } else {
      r.gastos.unshift(recordData);
    }

    this.syncRouteGalonesUI(this.state.activeRouteKey);

    const msg = isEdit
      ? 'El gasto ha sido actualizado.'
      : 'El gasto ha sido registrado y monto final actualizado';
    this.openExitoModal(msg, () => {
      this.openListaGastos(DEMORA_LINKED_CATEGORIES.includes(cat) ? cat : null, 'GASTOS-MENU');
    });
  },

  syncRouteGalonesUI(routeKey) {
    const r = this.state.routes[routeKey];
    if (!r) return;
    const totalGal = (r.gastos || [])
      .filter(g => g.categoria === 'GRIFO' && Number(g.galones) > 0)
      .reduce((acc, g) => acc + Number(g.galones), 0);
    const lbl = document.getElementById(`lbl-p02-${routeKey.toLowerCase()}-galones`);
    if (lbl) lbl.innerText = totalGal > 0 ? Number(totalGal.toFixed(2)) : '0';
  },

  openListaGastos(filterCategory = null, returnTo = 'GASTOS-MENU') {
    this.state.listaGastosFilter = filterCategory;
    this.state.listaGastosReturnScreen = returnTo;
    const r = this.state.routes[this.state.activeRouteKey];
    const subEl = document.getElementById('lista-gastos-subtitle');
    if (subEl) {
      subEl.innerText = filterCategory ? filterCategory : (this.state.driverDni || '99999999');
    }

    const items = (r.gastos || []).filter(g => !filterCategory || g.categoria === filterCategory);

    // Regla Módulos 3 y 4: Categorías vinculadas requieren registrar primero la Demora correspondiente
    if (!r.gastoSinDemoraLogged) r.gastoSinDemoraLogged = {};
    if (filterCategory && DEMORA_LINKED_CATEGORIES.includes(filterCategory) && items.length === 0 && !r.gastoSinDemoraLogged[filterCategory]) {
      r.gastoSinDemoraLogged[filterCategory] = true;
      const isGrifoCat = filterCategory === 'GRIFO';
      const motivoReq = Object.keys(DEMORA_MOTIVO_TO_CATEGORY).find(k => DEMORA_MOTIVO_TO_CATEGORY[k] === filterCategory) || 'Demora correspondiente';
      this.recordError(
        isGrifoCat ? 'ERR_GRIFO_SIN_DEMORA_PREVIA' : `ERR_${filterCategory}_SIN_DEMORA_PREVIA`,
        `Ingresó a Gasto ${filterCategory} sin registrar primero la Demora`,
        `${isGrifoCat ? 'Módulo 3' : 'Módulo 4'}: Intentó registrar gasto de ${filterCategory} sin haber iniciado primero la demora "${motivoReq}".`,
        'GRAVE',
        `GASTO_${filterCategory}`
      );
    }

    this.renderListaGastos(items, filterCategory);
    this.showScreen('LISTA-GASTOS');
  },

  backFromListaGastos() {
    soundFx.tap();
    this.showScreen(this.state.listaGastosReturnScreen || 'GASTOS-MENU');
  },

  renderListaGastos(items, filterCategory) {
    const container = document.getElementById('lista-gastos-container');
    if (!container) return;

    if (!items.length) {
      const isDemoraLinked = filterCategory && DEMORA_LINKED_CATEGORIES.includes(filterCategory);
      const motivoMatch = isDemoraLinked
        ? (Object.keys(DEMORA_MOTIVO_TO_CATEGORY).find(k => DEMORA_MOTIVO_TO_CATEGORY[k] === filterCategory) || 'la demora correspondiente')
        : '';
      const modLabel = filterCategory === 'GRIFO' ? 'Módulo 3' : 'Módulo 4';
      const hintHtml = isDemoraLinked && this.state.modoGuiado
        ? `<div class="mt-3 bg-amber-50 border border-amber-300 rounded-xl p-3 text-left text-[11px] text-amber-900">
             <b>${modLabel}:</b> Para habilitar el registro en <b>${filterCategory}</b>, primero debes ir al menú <b>⋮ → Demora</b> y registrar una demora con motivo <i>"${motivoMatch}"</i>.
           </div>`
        : '';
      container.innerHTML = `
        <div class="bg-white rounded-xl border border-slate-200 p-6 text-center space-y-2 mt-4">
          <i class="fa-regular fa-folder-open text-3xl text-slate-300"></i>
          <div class="text-xs font-bold text-slate-600">Sin registros en ${filterCategory || 'gastos'}</div>
          <p class="text-[11px] text-slate-400">Los comprobantes registrados en esta ruta aparecerán aquí.</p>
          ${hintHtml}
        </div>
      `;
      return;
    }

    const dni = this.state.driverDni || '99999999';
    container.innerHTML = items.map(g => {
      const docBadge = g.tipoDoc
        ? `${g.tipoDoc} ${g.serie ? g.serie + ' ' : ''}- ${g.numDoc}`
        : `- ${g.numDoc || '000000'}`;
      const statusCls = g.estado === 'APROBADO' ? 'bg-[#43a047] text-white' : 'bg-slate-400 text-white';
      const galInfo = g.categoria === 'GRIFO'
        ? `<span class="text-[10px] text-slate-500 ml-2">Galones: <b>${g.galones || 0}</b></span>`
        : '';
      const thumbHtml = g.fotoUrl
        ? `<img src="${g.fotoUrl}" alt="Comprobante" class="w-11 h-12 rounded border border-slate-200 object-cover shrink-0">`
        : `<div class="w-9 h-9 rounded-full bg-slate-500 text-white flex items-center justify-center shrink-0"><i class="fa-solid fa-exclamation text-sm"></i></div>`;

      const canSwipeEdit = DEMORA_LINKED_CATEGORIES.includes(g.categoria);
      const innerCard = `
        <div class="${canSwipeEdit ? 'swipe-body' : ''} bg-white p-3 flex items-center justify-between space-x-2">
          <div class="space-y-1.5 min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2 py-0.5 rounded bg-[#5A7190] text-white text-[10px] font-bold">${docBadge}</span>
              <span class="px-2 py-0.5 rounded bg-[#43a047] text-white text-[10px] font-bold">${g.categoria}</span>
              <span class="px-2 py-0.5 rounded ${statusCls} text-[10px] font-bold">${g.estado}</span>
            </div>
            <div class="flex items-center space-x-2 text-xs text-slate-800">
              <i class="fa-solid fa-wallet text-slate-800"></i>
              <span class="font-bold">s/.${g.monto}</span>
              <i class="fa-solid fa-user text-[#2196F3] text-[11px]"></i>
              <span class="text-[11px] text-slate-600 font-mono">${dni}</span>
              ${galInfo}
            </div>
            <div class="flex items-center space-x-3 text-[10px] text-slate-600">
              <span><i class="fa-regular fa-calendar text-blue-600 mr-1"></i>Fecha: ${g.fecha}</span>
              <span><i class="fa-regular fa-clock text-blue-600 mr-1"></i>Hora: ${g.hora}</span>
            </div>
          </div>
          ${thumbHtml}
        </div>
      `;

      if (!canSwipeEdit) {
        return `<div class="rounded-lg shadow-sm border border-slate-200 overflow-hidden bg-white">${innerCard}</div>`;
      }

      return `
        <div class="swipe-row gasto-row gasto-swipe-2 rounded-lg shadow-sm border border-slate-200 bg-white">
          <div class="swipe-btns">
            <button type="button" onclick="app.openEditGasto('${g.id}')" class="bg-[#43a047] hover:bg-[#388e3c] text-white px-2 font-medium text-[11px] flex flex-col items-center justify-center space-y-1">
              <i class="fa-solid fa-pencil text-sm"></i>
              <span>Editar</span>
            </button>
            <button type="button" onclick="app.deleteGastoItem('${g.id}')" class="bg-[#e53935] hover:bg-[#c62828] text-white px-2 font-medium text-[11px] flex flex-col items-center justify-center space-y-1">
              <i class="fa-solid fa-trash text-sm"></i>
              <span>Eliminar</span>
            </button>
          </div>
          ${innerCard}
        </div>
      `;
    }).join('');

    this.initSwipeHandlers();
  },

  openEditGasto(gastoId) {
    this.closeAllSwipes();
    const r = this.state.routes[this.state.activeRouteKey];
    const g = (r.gastos || []).find(item => item.id === gastoId);
    if (!g) return;
    this.openGastoForm(g.categoria, g);
  },

  deleteGastoItem(gastoId) {
    this.closeAllSwipes();
    const r = this.state.routes[this.state.activeRouteKey];
    const g = (r.gastos || []).find(item => item.id === gastoId);
    if (!g) return;
    this.showAndroidAlert(
      'Alerta',
      `¿Está seguro de eliminar este registro de ${g.categoria}?`,
      true,
      () => {
        r.gastos = (r.gastos || []).filter(item => item.id !== gastoId);
        this.syncRouteGalonesUI(this.state.activeRouteKey);
        this.openListaGastos(this.state.listaGastosFilter, this.state.listaGastosReturnScreen || 'GASTOS-MENU');
      }
    );
  },

  // ================== MÓDULO 3: DEMORAS Y VÍNCULO CON GRIFO ==================
  goToDemora() {
    this.closeDropdown();
    this.closeAllSwipes();
    soundFx.tap();
    const dniEl = document.getElementById('demora-header-dni');
    if (dniEl) dniEl.innerText = this.state.driverDni || '99999999';

    // Poblar terminales de salida y llegada
    const r = this.state.routes[this.state.activeRouteKey];
    const routeTerms = (r?.escalas || []).map(e => e.name);
    const allTerms = Array.from(new Set([...TERMINALES_LIST, ...routeTerms]));

    const selOrg = document.getElementById('select-demora-origen');
    const selDst = document.getElementById('select-demora-destino');
    if (selOrg) {
      selOrg.innerHTML = '<option value="">Seleccione terminal de salida</option>' +
        allTerms.map(t => `<option value="${t}">${t}</option>`).join('');
    }
    if (selDst) {
      selDst.innerHTML = '<option value="">Seleccione terminal de llegada</option>' +
        allTerms.map(t => `<option value="${t}">${t}</option>`).join('');
    }

    this.syncDemoraCardsUI();
    this.showScreen('DEMORA');
  },

  backFromDemora() {
    soundFx.tap();
    this.setupP04();
    this.showScreen('P04');
  },

  onDemoraTipoChange(val) {
    this.updateGuiaPaso();
  },

  syncDemoraCardsUI() {
    const r = this.state.routes[this.state.activeRouteKey];
    const active = (r.demoras || []).find(d => d.id === this.state.activeDemoraId);
    const inFecha = document.getElementById('demora-inicio-fecha');
    const inHora = document.getElementById('demora-inicio-hora');
    const iconIn = document.getElementById('icon-demora-inicio');

    if (active) {
      inFecha?.classList.remove('live-date-label');
      inHora?.classList.remove('live-time-label');
      if (inFecha) inFecha.innerText = active.inicioFecha;
      if (inHora) inHora.innerText = active.inicioHora;
      if (iconIn) iconIn.className = 'fa-solid fa-check';
    } else {
      inFecha?.classList.add('live-date-label');
      inHora?.classList.add('live-time-label');
      if (inFecha) inFecha.innerText = this.getNowDateStr();
      if (inHora) inHora.innerText = this.getNowTimeStr(true);
      if (iconIn) iconIn.className = 'fa-solid fa-pencil';
    }
  },

  submitInicioDemora() {
    soundFx.tap();
    if (this.state.activeDemoraId) {
      this.showAndroidAlert('Alerta', 'Ya tienes una demora en curso. Presiona FIN para cerrarla.', false);
      return;
    }
    const r = this.state.routes[this.state.activeRouteKey];
    const tipo = document.getElementById('select-demora-tipo')?.value || '';
    const motivo = document.getElementById('select-demora-motivo')?.value || '';
    const origen = document.getElementById('select-demora-origen')?.value || '';
    const destino = document.getElementById('select-demora-destino')?.value || '';
    const obs = (document.getElementById('input-demora-obs')?.value || '').trim();

    if (!tipo || !motivo || !origen || !destino || !obs) {
      this.recordError(
        'ERR_DEMORA_CAMPOS_INCOMPLETOS',
        'Intentó iniciar Demora con campos vacíos',
        `Faltaron datos al iniciar demora (tipo="${tipo}", motivo="${motivo}", origen="${origen}", destino="${destino}", obs="${obs}").`,
        'MEDIO',
        'DEMORA'
      );
      this.showAndroidAlert('Alerta', 'Complete tipo, motivo, terminales y observaciones para iniciar la demora.', false);
      return;
    }

    const demora = {
      id: `dem_${Date.now()}`,
      tipo,
      motivo,
      origen,
      destino,
      obs,
      fotoUrl: this.state.demoraFotoUrl,
      inicioFecha: this.getNowDateStr(),
      inicioHora: this.getNowTimeStr(true),
      finFecha: null,
      finHora: null
    };

    if (!r.demoras) r.demoras = [];
    r.demoras.unshift(demora);
    this.state.activeDemoraId = demora.id;

    // Regla clave Videos 3 y 4: Demoras de Grifo, Lavado, Mantenimiento, Parchado, Úrea y Balsa crean su apartado PENDIENTE en Lista de gastos
    const linkedCategory = DEMORA_MOTIVO_TO_CATEGORY[motivo];
    if (linkedCategory) {
      if (!r.gastos) r.gastos = [];
      r.gastos.unshift({
        id: `${linkedCategory.toLowerCase()}_${Date.now()}`,
        categoria: linkedCategory,
        modalidad: 'CONTADO',
        tipoDoc: 'FA',
        serie: '',
        numDoc: '000000',
        ruc: '',
        proveedor: '',
        galones: 0,
        costoGalon: 0,
        monto: 0,
        km: '',
        obs: '',
        fotoUrl: null,
        estado: 'PENDIENTE',
        fecha: demora.inicioFecha,
        hora: demora.inicioHora,
        demoraId: demora.id
      });
    }

    this.syncDemoraCardsUI();
    this.updateGuiaPaso();
    this.showAndroidAlert('Alerta', 'Inicio de demora registrada con éxito', false);
  },

  promptFinDemora() {
    soundFx.tap();
    if (!this.state.activeDemoraId) {
      this.recordError(
        'ERR_FIN_DEMORA_SIN_INICIO',
        'Intentó marcar FIN de demora sin haber iniciado una demora',
        'El conductor presionó FIN en Registro de demora antes de registrar el INICIO.',
        'MEDIO',
        'DEMORA'
      );
      this.showAndroidAlert('Alerta', 'Primero debes registrar el INICIO de la demora.', false);
      return;
    }

    this.showAndroidAlert('Alerta', '¿Está seguro de querer registrar fin de demora?', true, () => {
      this.confirmFinDemora();
    });
  },

  confirmFinDemora() {
    const r = this.state.routes[this.state.activeRouteKey];
    const dem = (r.demoras || []).find(d => d.id === this.state.activeDemoraId);
    if (dem) {
      dem.finFecha = this.getNowDateStr();
      dem.finHora = this.getNowTimeStr(true);
    }
    this.state.activeDemoraId = null;
    this.removeDemoraFoto();

    // Limpiar selects y observaciones para una nueva demora
    ['select-demora-tipo', 'select-demora-motivo', 'select-demora-origen', 'select-demora-destino', 'input-demora-obs'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });

    this.syncDemoraCardsUI();
    this.updateGuiaPaso();
    this.showAndroidAlert('Alerta', 'Fin de demora registrada con éxito', false);
  },

  openListaDemoras() {
    soundFx.tap();
    const r = this.state.routes[this.state.activeRouteKey];
    const sub = document.getElementById('lista-demoras-subtitle');
    if (sub) sub.innerText = this.state.driverDni || '99999999';
    const cont = document.getElementById('lista-demoras-container');
    if (cont) {
      const items = r.demoras || [];
      if (!items.length) {
        cont.innerHTML = `
          <div class="bg-white rounded-xl border border-slate-200 p-6 text-center space-y-2 mt-4">
            <i class="fa-regular fa-clock text-3xl text-slate-300"></i>
            <div class="text-xs font-bold text-slate-600">Sin demoras registradas</div>
          </div>`;
      } else {
        cont.innerHTML = items.map(d => `
          <div class="bg-white rounded-lg border border-slate-200 p-3 space-y-1.5 shadow-sm">
            <div class="flex items-center justify-between">
              <span class="px-2 py-0.5 rounded bg-[#5A7190] text-white text-[10px] font-bold">${d.tipo}</span>
              <span class="px-2 py-0.5 rounded ${d.finHora ? 'bg-[#43a047]' : 'bg-app-ambar'} text-white text-[10px] font-bold">
                ${d.finHora ? 'COMPLETADO' : 'EN CURSO'}
              </span>
            </div>
            <div class="text-xs font-bold text-slate-800">${d.motivo}</div>
            <div class="text-[10px] text-slate-600">${d.origen} → ${d.destino}</div>
            <div class="flex items-center space-x-3 text-[10px] text-slate-500 font-mono">
              <span>Inicio: ${d.inicioHora}</span>
              <span>Fin: ${d.finHora || '--:--:--'}</span>
            </div>
          </div>
        `).join('');
      }
    }
    this.showScreen('LISTA-DEMORAS');
  },

  showAndroidAlert(title, message, showCancel = false, onOk = null) {
    const tEl = document.getElementById('modal-android-alert-title');
    const mEl = document.getElementById('modal-android-alert-msg');
    const cBtn = document.getElementById('btn-android-alert-cancel');
    if (tEl) tEl.innerText = title || 'Alerta';
    if (mEl) mEl.innerText = message || '';
    if (cBtn) cBtn.classList.toggle('hidden', !showCancel);
    this.state.androidAlertCallback = onOk;
    document.getElementById('modal-android-alert')?.classList.remove('hidden');
  },

  closeAndroidAlert(confirmed) {
    soundFx.tap();
    document.getElementById('modal-android-alert')?.classList.add('hidden');
    const cb = this.state.androidAlertCallback;
    this.state.androidAlertCallback = null;
    if (confirmed && typeof cb === 'function') {
      cb();
    }
  },

  openExitoModal(msg, callback) {
    soundFx.success();
    const msgEl = document.getElementById('modal-exito-mensaje');
    if (msgEl) msgEl.innerText = msg;
    document.getElementById('modal-exito')?.classList.remove('hidden');
    this._callback = callback;
  },

  cerrarModalExito() {
    soundFx.tap();
    document.getElementById('modal-exito')?.classList.add('hidden');
    if (this._callback) {
      this._callback();
      this._callback = null;
    }
    this.updateGuiaPaso();
  },

  reset() {
    soundFx.alert();
    if (confirm('¿Desea reiniciar el intento actual de la ruta? (El historial de errores del DNI se conservará en Perfil)')) {
      this.reiniciarIntentoConductor();
    }
  }
};

document.addEventListener('DOMContentLoaded', () => app.init());
