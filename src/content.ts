/**
 * All page text, in German (default) and English.
 *
 * Facts come only from Ahmed's CV (lebenslauf_de.tex) and his project reports.
 * Do not add results, numbers or experience that are not in those sources.
 */

export type Lang = 'de' | 'en';

export interface Figure {
  src: string;
  w: number;
  h: number;
  alt: string;
  caption: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Step {
  title: string;
  text: string;
  tools: string[];
}

export interface MapEntry {
  title: string;
  region: string;
  year: string;
  scale: string;
  text: string;
  figure: Figure;
}

const img = {
  scenario: { src: 'img/bt-ghetool-scenario.webp', w: 590, h: 620 },
  load: { src: 'img/bt-ghetool-load.webp', w: 785, h: 700 },
  feflowModel: { src: 'img/bt-feflow-model.webp', w: 1000, h: 545 },
  feflowTemp: { src: 'img/bt-feflow-temperature.webp', w: 1396, h: 617 },
  proctor: { src: 'img/ig-proctor.webp', w: 509, h: 725 },
  kf: { src: 'img/ig-kf.webp', w: 453, h: 293 },
  mapBaerlas: { src: 'img/map-baerlas-benk.webp', w: 1136, h: 738 },
  mapHuettental: { src: 'img/map-huettental-puderbach.webp', w: 1140, h: 724 },
  mapWeissenborn: { src: 'img/map-weissenborn-luederbach.webp', w: 1138, h: 713 },
};

const de = {
  meta: {
    title: 'Ahmed Achour – Geotechnologie | Geothermie & Ingenieurgeologie',
    description:
      'Portfolio von Ahmed Achour, B.Sc. Geotechnologie (TU Berlin): Bachelorarbeit zum geothermischen Potenzial (QGIS, GHEtool, FEFLOW), ingenieurgeologische Standorterkundung und geologische Kartierungen.',
  },
  ui: {
    skip: 'Zum Inhalt springen',
    menu: 'Menü',
    langSwitch: 'English',
    langSwitchShort: 'EN',
    enlarge: 'Abbildung vergrößern',
    close: 'Schließen',
    prev: 'Vorherige Abbildung',
    next: 'Nächste Abbildung',
    figure: 'Abb.',
    cvGermanHero: 'Lebenslauf (PDF)',
    cvGermanContact: 'Lebenslauf herunterladen (PDF)',
  },
  nav: [
    { id: 'profil', label: 'Profil' },
    { id: 'bachelorarbeit', label: 'Bachelorarbeit' },
    { id: 'erkundung', label: 'Baugrund' },
    { id: 'kartierung', label: 'Kartierung' },
    { id: 'kenntnisse', label: 'Kenntnisse' },
    { id: 'kontakt', label: 'Kontakt' },
  ],
  hero: {
    eyebrow: 'Portfolio · Berlin',
    title: 'B.Sc. Geotechnologie | Geothermie & Ingenieurgeologie',
    lead:
      'Ich studiere Geotechnologie an der TU Berlin. Hier zeige ich Projekte aus meinem Studium: von der Auslegung eines Erdwärmesondenfelds über die Baugrunderkundung bis zur geologischen Kartierung.',
    ctaProjects: 'Projekte ansehen',
    ctaContact: 'Kontakt',
    cv: 'Lebenslauf (PDF)',
    facts: ['TU Berlin', 'Abschluss 03/2027', 'Deutsch C1 (telc)'],
    photoAlt: 'Porträtfoto von Ahmed Achour',
  },
  profile: {
    label: 'Profil',
    heading: 'Untergrund verstehen, Energie nutzbar machen',
    text: [
      'Angehender Geowissenschaftler (B.Sc. Geotechnologie, TU Berlin) mit Schwerpunkt oberflächennahe Geothermie und Ingenieurgeologie. Erfahrung in geothermischer Potenzialbewertung und Sondenfeldauslegung (QGIS, GHEtool, FEFLOW), geotechnischen Feld- und Laborversuchen nach DIN sowie geologischer Kartierung.',
      'Nach meinem Abitur in Tunesien studiere ich in Deutschland vollständig auf Deutsch. Ich suche Praktika und Einstiegspositionen in Geothermie, Ingenieurgeologie und Hydrogeologie.',
    ],
    focus: [
      {
        title: 'Geothermie',
        text: 'Potenzialbewertung, Sondenfeldauslegung, numerische Modellierung, offene und geschlossene Systeme',
      },
      {
        title: 'Ingenieurgeologie',
        text: 'Baugrunderkundung mit Sondierungen, Plattendruckversuch und Schurf, Bodenklassifikation',
      },
      {
        title: 'Geländearbeit',
        text: 'Kartierung, Gefügemessung (Geologenkompass), Aufschlussaufnahme, Probenahme, Profile',
      },
    ],
  },
  thesis: {
    label: 'Bachelorarbeit · laufend',
    heading:
      'Bestimmung des geothermischen Potenzials auf dem Gelände des DRK Klinikums Berlin Westend – Vergleich offener und geschlossener Systeme',
    meta: ['TU Berlin', 'Betreuer: Felix Schumann', '09/2026 – 03/2027'],
    intro:
      'Die Arbeit bestimmt das geothermische Potenzial auf dem Klinikgelände und vergleicht ein offenes System (Förder- und Schluckbrunnen) mit einem geschlossenen System (Erdwärmesonden).',
    stats: [
      { value: '9,86 GWh/a', label: 'Heizwärmebedarf' },
      { value: '5,5 MW', label: 'Spitzenlast (5.477,3 kW)' },
      { value: '3 Szenarien', label: '1.030 / 1.099 / 1.177 Erdwärmesonden' },
      { value: '224,9–258,3 m', label: 'erforderliche Sondentiefe' },
    ] as Stat[],
    stepsHeading: 'Vorgehen',
    steps: [
      {
        title: 'GIS-Analyse in QGIS',
        text: 'Ermittlung der nutzbaren Flächen für Erdwärmesonden nach den Berliner Vorgaben (Geoportal Berlin) sowie der maximalen Sondenanzahl und ihrer Leistung.',
        tools: ['QGIS', 'Geoportal Berlin'],
      },
      {
        title: 'Dimensionierung mit GHEtool',
        text: 'Auslegung des Erdwärmesondenfelds für 9,86 GWh/a Heizwärmebedarf und 5,5 MW Spitzenlast in drei Szenarien, Simulationszeitraum 25 Jahre. Erforderliche Tiefe: 258,3 m (1.030 Sonden), 242,1 m (1.099 Sonden), 224,9 m (1.177 Sonden).',
        tools: ['GHEtool'],
      },
      {
        title: 'Modellierung mit FEFLOW',
        text: 'Simulation der Temperaturentwicklung des offenen Systems mit Förder- und Schluckbrunnen über 20 Jahre (7.300 Tage) in einem Untergrundmodell mit sechs Schichten.',
        tools: ['FEFLOW'],
      },
      {
        title: 'Systemvergleich',
        text: 'Gegenüberstellung von offenem System (Förder- und Schluckbrunnen) und geschlossenem System (Erdwärmesonden).',
        tools: ['in Bearbeitung'],
      },
    ] as Step[],
    paramsHeading: 'Randbedingungen GHEtool',
    params: [
      ['Wärmeleitfähigkeit Untergrund', '2,30 W/(m·K)'],
      ['Untergrundtemperatur', '11,5 °C'],
      ['Sondentyp', 'Doppel-U-Rohr DN32, Bohrloch 140 mm'],
      ['Wärmeträger', '25 % Monoethylenglykol'],
      ['Wärmepumpe', 'SCOP 4,0 (Heizen)'],
      ['Grenzen Fluidtemperatur', '−3 °C bis 25 °C'],
    ],
    figuresHeading: 'Ergebnisse aus GHEtool und FEFLOW',
    figures: [
      {
        ...img.scenario,
        alt: 'GHEtool-Bericht, Szenario 2.2: Lageplan des Sondenfelds, Eingabedaten und Diagramm der mittleren Fluidtemperatur über 25 Jahre',
        caption:
          'GHEtool, Szenario mit 1.099 Erdwärmesonden: Sondentiefe 242,1 m, Sondenabstand 6,1 m. Die mittlere Fluidtemperatur sinkt über 25 Jahre bis auf die Grenze von −3,00 °C.',
      },
      {
        ...img.load,
        alt: 'GHEtool-Tabelle der monatlichen Heizlast von Januar bis Dezember mit Grund- und Spitzenlast',
        caption:
          'GHEtool, Lastdaten: 9.862.000 kWh/a Heizwärmebedarf, monatlich verteilt; Spitzenlast 5.477,3 kW, kein Kühlbedarf.',
      },
      {
        ...img.feflowModel,
        alt: '3D-Ansicht des FEFLOW-Modells mit sechs farbigen Schichten von Auffüllung bis Ton/Schluff',
        caption:
          'FEFLOW-Modell des offenen Systems: sechs Schichten von Auffüllung/Oberboden über Sand bis Ton/Schluff, mit verfeinertem Netz um die Brunnen.',
      },
      {
        ...img.feflowTemp,
        alt: 'FEFLOW-Diagramm der mittleren Temperatur über 7.300 Tage mit jährlichen Schwankungen',
        caption: 'FEFLOW, Temperaturentwicklung des offenen Systems über 7.300 Tage (20 Jahre).',
      },
    ] as Figure[],
  },
  site: {
    label: 'Projektmodul · SS 2025',
    heading: 'Ingenieurgeologische Standorterkundung Grunewald & Rudow',
    meta: ['Projektmodul „Ingenieurgeologische Erkundung“, TU Berlin', '05/2025 – 06/2025'],
    intro:
      'Erkundung von zwei Standorten in Berlin mit Feld- und Laborversuchen, Bodenklassifikation und Erstellung eines Standortgutachtens.',
    groups: [
      {
        title: 'Feldversuche',
        items: [
          'Schurf mit Probenahme (DIN EN ISO 22475-1)',
          'Rammsondierung (DPL, PANDA)',
          'Dynamischer Plattendruckversuch',
          'Rammkernsondierung',
          'Densitometer',
          'Nivellement',
        ],
      },
      {
        title: 'Laborversuche',
        items: [
          'Wassergehalt, Glühverlust, Kalkgehalt',
          'Dichte und Proctorversuch',
          'Atterberg-Grenzen',
          'Sieb- und Schlämmanalyse',
          'nach DIN EN ISO 17892 und DIN 18125–18129',
        ],
      },
      {
        title: 'Auswertung',
        items: [
          'Bodenklassifikation nach DIN EN ISO 14688-1 und DIN 18196',
          'Auswertung mit GGU-Software',
          'Bewertung von Tragfähigkeit und Lagerungsdichte',
          'Standortgutachten',
        ],
      },
    ],
    figures: [
      {
        ...img.proctor,
        alt: 'Proctorkurve aus GGU-COMPACT: Trockendichte über Wassergehalt mit Maximum bei 11,2 Prozent',
        caption:
          'Proctorkurve nach DIN 18127 (GGU-COMPACT), Grunewald, Schicht 1: Proctordichte ρPr = 2,097 g/cm³ bei optimalem Wassergehalt wPr = 11,2 %.',
      },
      {
        ...img.kf,
        alt: 'Balkendiagramm der Durchlässigkeitsbeiwerte kf für die Proben 1 bis 4',
        caption: 'Durchlässigkeitsbeiwerte kf [m/s] der Proben 1–4.',
      },
    ] as Figure[],
  },
  maps: {
    label: 'Geländearbeit · 2025 – 2026',
    heading: 'Geologische Kartierung in drei Gebieten',
    intro:
      'Drei eigenständige Kartierungen mit je einem Kartierbericht und einer geologischen Karte. Die Karten habe ich in QGIS aus eigenen Geländedaten erstellt: Aufschlüsse, Gesteinseinheiten und Störungen.',
    open: 'Karte öffnen',
    entries: [
      {
        title: 'Bärlas–Benk',
        region: 'Münchberger Gneismasse, Bayern',
        year: '2026',
        scale: '1:30.000',
        text: 'Metamorphe Einheiten (Amphibolit, Paragneis, Prasinit, Phyllit); Gefüge- und Störungsmessungen mit Stereonet, tektonische Deutung der Deckenstapelung.',
        figure: {
          ...img.mapBaerlas,
          alt: 'Geologische Karte Bärlas–Benk bei Weißdorf mit Paragneis, Randamphibolit, Bänderamphibolit, Prasinit und Phyllit, Störungen und Profillinie',
          caption: 'Geologische Karte Bärlas–Benk (Weißdorf), Münchberger Gneismasse, 1:30.000, QGIS.',
        },
      },
      {
        title: 'Hüttental–Puderbach',
        region: 'Rheinisches Schiefergebirge, NRW',
        year: '2026',
        scale: '1:30.000',
        text: 'Schichtfolge vom Devon bis zum Unterkarbon; Faltenanalyse mit Stereonet, geologisches Profil, Bestimmung der Schichtmächtigkeiten.',
        figure: {
          ...img.mapHuettental,
          alt: 'Geologische Karte Hüttental–Puderbach mit Kulm-Schiefern, Dasberg-Schichten, Rotschiefer und Nehden-Sandstein, Streichmessungen und Profillinie',
          caption: 'Geologische Karte Hüttental–Puderbach, Rheinisches Schiefergebirge, 1:30.000, QGIS.',
        },
      },
      {
        title: 'Weißenborn–Lüderbach',
        region: 'Netra-Graben, Hessen',
        year: '2025',
        scale: '1:10.000',
        text: 'Trias-Schichtfolge vom Buntsandstein bis zum Keuper; Aufschlussdokumentation mit Koordinaten, Lagerungsmessungen, Störungen im Netra-Graben.',
        figure: {
          ...img.mapWeissenborn,
          alt: 'Geologische Karte Weißenborn–Lüderbach mit Schichten von der Detfurth-Folge bis zum Rhätkeuper und sieben Aufschlüssen',
          caption: 'Geologische Karte Weißenborn–Lüderbach, Trias, 1:10.000, QGIS.',
        },
      },
    ] as MapEntry[],
  },
  lab: {
    label: 'Laborpraktikum · 06/2025 – 07/2025',
    heading: 'Laborpraktikum Geotechnologie',
    items: [
      {
        title: 'Wärmeleitfähigkeit von Lockergestein',
        text: 'Messung mit dem TEMPOS-Messgerät (Nadelsonde) an Sand: bei gleichem Wassergehalt und steigender Verdichtung sowie bei gleicher Verdichtung und steigendem Wassergehalt; Fehlerrechnung nach Gauß.',
        tag: 'TEMPOS',
      },
      {
        title: 'Polarisationsmikroskopie',
        text: 'Optische Eigenschaften anisotroper Minerale: Doppelbrechung, Pleochroismus und Interferenzfarben.',
        tag: 'Mineralogie',
      },
    ],
  },
  skills: {
    label: 'Kenntnisse',
    heading: 'Software, Methoden und Sprachen',
    groups: [
      {
        title: 'Software',
        items: ['QGIS', 'FEFLOW', 'GHEtool', 'GGU-Software (SIEVE, ATTERBERG, COMPACT u. a.)', 'Stereonet', 'MS Office'],
      },
      {
        title: 'GIS',
        items: ['Geologische Karten', 'Digitalisierung', 'Flächenanalyse für Erdwärmesonden', 'Geoportal Berlin'],
      },
      {
        title: 'Normen',
        items: ['DIN EN ISO 14688-1', 'DIN 18196', 'DIN EN ISO 17892', 'DIN 18125–18129', 'DIN EN ISO 22475-1'],
      },
    ],
    languagesTitle: 'Sprachen',
    languages: [
      ['Arabisch', 'Muttersprache'],
      ['Deutsch', 'C1 (telc)'],
      ['Englisch', 'B2'],
      ['Französisch', 'B2'],
    ],
    educationTitle: 'Ausbildung',
    education: [
      {
        title: 'B.Sc. Geotechnologie',
        place: 'Technische Universität Berlin',
        date: '10/2022 – 03/2027',
        text: 'Schwerpunkte: Ingenieurgeologie und Bodenmechanik, Geothermie, Geologische Kartierung, Mineralogie',
      },
      {
        title: 'Abitur (Baccalauréat), Experimentalwissenschaften',
        place: 'Djerba, Tunesien',
        date: '2019',
        text: '',
      },
    ],
  },
  contact: {
    label: 'Kontakt',
    heading: 'Ich freue mich auf Ihre Nachricht',
    text: 'Für Praktika und Einstiegspositionen in Geothermie, Ingenieurgeologie und Hydrogeologie erreichen Sie mich am besten per E-Mail.',
    email: 'E-Mail',
    phone: 'Telefon',
    location: 'Standort',
    cv: 'Lebenslauf herunterladen (PDF)',
  },
  footer: {
    note: 'Die Abbildungen stammen aus Studienprojekten an der TU Berlin.',
  },
};

type Content = typeof de;

const en: Content = {
  meta: {
    title: 'Ahmed Achour – Geotechnology | Geothermal Energy & Engineering Geology',
    description:
      'Portfolio of Ahmed Achour, B.Sc. Geotechnology (TU Berlin): bachelor thesis on geothermal potential (QGIS, GHEtool, FEFLOW), engineering geology site investigation and geological mapping.',
  },
  ui: {
    skip: 'Skip to content',
    menu: 'Menu',
    langSwitch: 'Deutsch',
    langSwitchShort: 'DE',
    enlarge: 'Enlarge figure',
    close: 'Close',
    prev: 'Previous figure',
    next: 'Next figure',
    figure: 'Fig.',
    cvGermanHero: 'German CV (PDF)',
    cvGermanContact: 'Download German CV (PDF)',
  },
  nav: [
    { id: 'profil', label: 'Profile' },
    { id: 'bachelorarbeit', label: 'Thesis' },
    { id: 'erkundung', label: 'Site investigation' },
    { id: 'kartierung', label: 'Mapping' },
    { id: 'kenntnisse', label: 'Skills' },
    { id: 'kontakt', label: 'Contact' },
  ],
  hero: {
    eyebrow: 'Portfolio · Berlin',
    title: 'B.Sc. Geotechnology | Geothermal Energy & Engineering Geology',
    lead:
      'I study Geotechnology at TU Berlin. This site shows projects from my studies: from sizing a borehole heat exchanger field to site investigation and geological mapping.',
    ctaProjects: 'View projects',
    ctaContact: 'Contact',
    cv: 'CV (PDF)',
    facts: ['TU Berlin', 'Graduation 03/2027', 'German C1 (telc)'],
    photoAlt: 'Portrait photo of Ahmed Achour',
  },
  profile: {
    label: 'Profile',
    heading: 'Understanding the subsurface, putting its energy to use',
    text: [
      'Geoscience student (B.Sc. Geotechnology, TU Berlin) focusing on shallow geothermal energy and engineering geology. Experience in geothermal potential assessment and borehole field design (QGIS, GHEtool, FEFLOW), geotechnical field and laboratory tests to DIN standards, and geological mapping.',
      'After my school-leaving exam in Tunisia, I have been studying in Germany entirely in German. I am looking for internships and entry-level positions in geothermal energy, engineering geology and hydrogeology.',
    ],
    focus: [
      {
        title: 'Geothermal energy',
        text: 'Potential assessment, borehole field design, numerical modelling, open- and closed-loop systems',
      },
      {
        title: 'Engineering geology',
        text: 'Site investigation with soundings, plate load tests and test pits, soil classification',
      },
      {
        title: 'Fieldwork',
        text: 'Mapping, structural measurements (geological compass), outcrop logging, sampling, cross-sections',
      },
    ],
  },
  thesis: {
    label: 'Bachelor thesis · ongoing',
    heading:
      'Geothermal potential of the DRK Klinikum Berlin Westend site – comparing open- and closed-loop systems',
    meta: ['TU Berlin', 'Supervisor: Felix Schumann', '09/2026 – 03/2027'],
    intro:
      'The thesis determines the geothermal potential of the hospital site and compares an open-loop system (production and injection wells) with a closed-loop system (borehole heat exchangers).',
    stats: [
      { value: '9.86 GWh/a', label: 'heating demand' },
      { value: '5.5 MW', label: 'peak load (5,477.3 kW)' },
      { value: '3 scenarios', label: '1,030 / 1,099 / 1,177 borehole heat exchangers' },
      { value: '224.9–258.3 m', label: 'required borehole depth' },
    ],
    stepsHeading: 'Approach',
    steps: [
      {
        title: 'GIS analysis in QGIS',
        text: 'Identification of the areas usable for borehole heat exchangers under Berlin regulations (Geoportal Berlin), and of the maximum number of boreholes and their output.',
        tools: ['QGIS', 'Geoportal Berlin'],
      },
      {
        title: 'Sizing with GHEtool',
        text: 'Design of the borehole field for a heating demand of 9.86 GWh/a and a peak load of 5.5 MW in three scenarios, simulated over 25 years. Required depth: 258.3 m (1,030 boreholes), 242.1 m (1,099 boreholes), 224.9 m (1,177 boreholes).',
        tools: ['GHEtool'],
      },
      {
        title: 'Modelling with FEFLOW',
        text: 'Simulation of the temperature development of the open-loop system with production and injection wells over 20 years (7,300 days) in a six-layer subsurface model.',
        tools: ['FEFLOW'],
      },
      {
        title: 'System comparison',
        text: 'Open-loop system (production and injection wells) versus closed-loop system (borehole heat exchangers).',
        tools: ['in progress'],
      },
    ],
    paramsHeading: 'GHEtool boundary conditions',
    params: [
      ['Ground thermal conductivity', '2.30 W/(m·K)'],
      ['Ground temperature', '11.5 °C'],
      ['Borehole type', 'Double U-tube DN32, 140 mm borehole'],
      ['Heat transfer fluid', '25 % monoethylene glycol'],
      ['Heat pump', 'SCOP 4.0 (heating)'],
      ['Fluid temperature limits', '−3 °C to 25 °C'],
    ],
    figuresHeading: 'Results from GHEtool and FEFLOW',
    figures: [
      {
        ...img.scenario,
        alt: 'GHEtool report, scenario 2.2: borehole field layout, input data and chart of the average fluid temperature over 25 years',
        caption:
          'GHEtool, scenario with 1,099 borehole heat exchangers: depth 242.1 m, spacing 6.1 m. Over 25 years the average fluid temperature falls to the −3.00 °C limit.',
      },
      {
        ...img.load,
        alt: 'GHEtool table of the monthly heating load from January to December with base and peak load',
        caption:
          'GHEtool, load data: 9,862,000 kWh/a heating demand distributed by month; peak load 5,477.3 kW, no cooling demand.',
      },
      {
        ...img.feflowModel,
        alt: '3D view of the FEFLOW model with six coloured layers from made ground to clay/silt',
        caption:
          'FEFLOW model of the open-loop system: six layers from made ground/topsoil through sand to clay/silt, with a refined mesh around the wells.',
      },
      {
        ...img.feflowTemp,
        alt: 'FEFLOW chart of the average temperature over 7,300 days with annual cycles',
        caption: 'FEFLOW, temperature development of the open-loop system over 7,300 days (20 years).',
      },
    ],
  },
  site: {
    label: 'Project module · summer 2025',
    heading: 'Engineering geology site investigation Grunewald & Rudow',
    meta: ['Project module “Engineering Geological Investigation”, TU Berlin', '05/2025 – 06/2025'],
    intro:
      'Investigation of two sites in Berlin with field and laboratory tests, soil classification and a site report.',
    groups: [
      {
        title: 'Field tests',
        items: [
          'Test pit with sampling (DIN EN ISO 22475-1)',
          'Dynamic probing (DPL, PANDA)',
          'Dynamic plate load test',
          'Driven core sampling',
          'Densitometer',
          'Levelling',
        ],
      },
      {
        title: 'Laboratory tests',
        items: [
          'Water content, loss on ignition, lime content',
          'Density and Proctor test',
          'Atterberg limits',
          'Sieve and hydrometer analysis',
          'to DIN EN ISO 17892 and DIN 18125–18129',
        ],
      },
      {
        title: 'Evaluation',
        items: [
          'Soil classification to DIN EN ISO 14688-1 and DIN 18196',
          'Evaluation with GGU software',
          'Assessment of bearing capacity and relative density',
          'Site report',
        ],
      },
    ],
    figures: [
      {
        ...img.proctor,
        alt: 'Proctor curve from GGU-COMPACT: dry density against water content with a maximum at 11.2 percent',
        caption:
          'Proctor curve to DIN 18127 (GGU-COMPACT), Grunewald, layer 1: Proctor density ρPr = 2.097 g/cm³ at an optimum water content wPr = 11.2 %.',
      },
      {
        ...img.kf,
        alt: 'Bar chart of the hydraulic conductivity kf for samples 1 to 4',
        caption: 'Hydraulic conductivity kf [m/s] of samples 1–4.',
      },
    ],
  },
  maps: {
    label: 'Fieldwork · 2025 – 2026',
    heading: 'Geological mapping in three areas',
    intro:
      'Three independent mapping projects, each with a mapping report and a geological map. I built the maps in QGIS from my own field data: outcrops, rock units and faults.',
    open: 'Open map',
    entries: [
      {
        title: 'Bärlas–Benk',
        region: 'Münchberg Gneiss Complex, Bavaria',
        year: '2026',
        scale: '1:30,000',
        text: 'Metamorphic units (amphibolite, paragneiss, prasinite, phyllite); fabric and fault measurements with Stereonet, tectonic interpretation of the nappe stack.',
        figure: {
          ...img.mapBaerlas,
          alt: 'Geological map Bärlas–Benk near Weißdorf with paragneiss, marginal amphibolite, banded amphibolite, prasinite and phyllite, faults and section line',
          caption: 'Geological map Bärlas–Benk (Weißdorf), Münchberg Gneiss Complex, 1:30,000, QGIS.',
        },
      },
      {
        title: 'Hüttental–Puderbach',
        region: 'Rhenish Massif, North Rhine-Westphalia',
        year: '2026',
        scale: '1:30,000',
        text: 'Devonian to Lower Carboniferous succession; fold analysis with Stereonet, geological cross-section, determination of bed thicknesses.',
        figure: {
          ...img.mapHuettental,
          alt: 'Geological map Hüttental–Puderbach with Kulm shales, Dasberg beds, red shales and Nehden sandstone, strike measurements and section line',
          caption: 'Geological map Hüttental–Puderbach, Rhenish Massif, 1:30,000, QGIS.',
        },
      },
      {
        title: 'Weißenborn–Lüderbach',
        region: 'Netra Graben, Hesse',
        year: '2025',
        scale: '1:10,000',
        text: 'Triassic succession from Buntsandstein to Keuper; outcrop documentation with coordinates, bedding measurements, faults in the Netra Graben.',
        figure: {
          ...img.mapWeissenborn,
          alt: 'Geological map Weißenborn–Lüderbach with units from the Detfurth Formation to the Rhaetian Keuper and seven outcrops',
          caption: 'Geological map Weißenborn–Lüderbach, Triassic, 1:10,000, QGIS.',
        },
      },
    ],
  },
  lab: {
    label: 'Lab course · 06/2025 – 07/2025',
    heading: 'Geotechnology lab course',
    items: [
      {
        title: 'Thermal conductivity of unconsolidated sediment',
        text: 'Measurements with the TEMPOS meter (needle probe) on sand: at constant water content with increasing compaction, and at constant compaction with increasing water content; Gaussian error propagation.',
        tag: 'TEMPOS',
      },
      {
        title: 'Polarising microscopy',
        text: 'Optical properties of anisotropic minerals: birefringence, pleochroism and interference colours.',
        tag: 'Mineralogy',
      },
    ],
  },
  skills: {
    label: 'Skills',
    heading: 'Software, methods and languages',
    groups: [
      {
        title: 'Software',
        items: ['QGIS', 'FEFLOW', 'GHEtool', 'GGU software (SIEVE, ATTERBERG, COMPACT and others)', 'Stereonet', 'MS Office'],
      },
      {
        title: 'GIS',
        items: ['Geological maps', 'Digitising', 'Area analysis for borehole heat exchangers', 'Geoportal Berlin'],
      },
      {
        title: 'Standards',
        items: ['DIN EN ISO 14688-1', 'DIN 18196', 'DIN EN ISO 17892', 'DIN 18125–18129', 'DIN EN ISO 22475-1'],
      },
    ],
    languagesTitle: 'Languages',
    languages: [
      ['Arabic', 'native'],
      ['German', 'C1 (telc)'],
      ['English', 'B2'],
      ['French', 'B2'],
    ],
    educationTitle: 'Education',
    education: [
      {
        title: 'B.Sc. Geotechnology',
        place: 'Technische Universität Berlin',
        date: '10/2022 – 03/2027',
        text: 'Focus: engineering geology and soil mechanics, geothermal energy, geological mapping, mineralogy',
      },
      {
        title: 'Baccalauréat (school-leaving exam), Experimental Sciences',
        place: 'Djerba, Tunisia',
        date: '2019',
        text: '',
      },
    ],
  },
  contact: {
    label: 'Contact',
    heading: 'I look forward to hearing from you',
    text: 'For internships and entry-level positions in geothermal energy, engineering geology and hydrogeology, email is the best way to reach me.',
    email: 'Email',
    phone: 'Phone',
    location: 'Location',
    cv: 'Download CV (PDF)',
  },
  footer: {
    note: 'The figures come from study projects at TU Berlin.',
  },
};

export const content: Record<Lang, Content> = { de, en };
